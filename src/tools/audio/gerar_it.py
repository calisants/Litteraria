"""Frases em italiano: Chatterbox Multilingual (MIT), voz F escolhida pela Camila (29/12/2026). A referência é a voz sintética M1 do Supertonic
dizendo «Buongiorno! Che cosa le porto oggi? Ah, che bella idea!» (ref_it.wav), que é a mesma voz das palavras (gerar.py).
Gera várias frases ao mesmo tempo (bf16; o tempo por lote quase não muda com o tamanho). Não usar pesos de 8 bits: a fala sai trocada.
Continua de onde parou. Nunca mudar a velocidade do áudio (ela achou esquisito).
Uso:  python3 -I tools/audio/gerar_it.py textos.json <segundos> [arquivo com chaves a refazer] [semente]"""
import json,sys,os,time,glob
here=os.path.dirname(os.path.abspath(__file__));dest=os.environ.get('DEST') or os.path.join(here,'..','..','..','audio','it');sys.path.insert(0,here)
import torch,torch.nn.functional as F
from gerar import mp3,limpa
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C,punc_norm
from chatterbox.models.s3tokenizer import drop_invalid_tokens
from chatterbox.models.t3.inference.alignment_stream_analyzer import AlignmentStreamAnalyzer as A,LLAMA_ALIGNED_HEADS as H
from transformers.generation.logits_process import TopPLogitsWarper,MinPLogitsWarper,RepetitionPenaltyLogitsProcessor
BF=torch.bfloat16;SIL=4299;LOTE=int(os.environ.get('LOTE','16'));CFG=.35
class Olho(A):   # o mesmo vigia de repetição e fim do Chatterbox, um por frase
    def _add_attention_spy(self,*a):pass
    def step(self,l,next_token=None):
        i,j=self.text_tokens_slice;return l if j-i<=6 else super().step(l,next_token)   # texto de 1 ou 2 letras: o vigia não funciona
o=json.load(open(sys.argv[1],encoding='utf8'));fim=time.time()+float(sys.argv[2])
redo=set(open(sys.argv[3]).read().split()) if len(sys.argv)>3 else None;torch.manual_seed(int(sys.argv[4]) if len(sys.argv)>4 else 2)
os.makedirs(dest,exist_ok=True)
m=C.from_local(glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--ResembleAI--chatterbox/snapshots/*/'))[0],'cpu')
m.prepare_conditionals(os.path.join(here,os.environ.get('REF','ref_it.wav')),exaggeration=.75);t3=m.t3;T=t3.tfmr.to(BF);T.config._attn_implementation='eager'
olhos=[None]*len(H)
for q,(cam,cab) in enumerate(H):T.layers[cam].self_attn.register_forward_hook(lambda mod,i,s,q=q,cab=cab:olhos.__setitem__(q,s[1][:,cab].float()))
est=m.s3gen.flow.decoder.estimator;base=est.forward
def fwd(*a,**k):
    with torch.autocast('cpu',BF):return base(*a,**k).float()
est.forward=fwd
def fala(textos):
    E=[];an=[];n=len(textos)
    for t in textos:
        k=m.tokenizer.text_to_tokens(punc_norm(t),language_id='it');k=F.pad(F.pad(k,(1,0),value=t3.hp.start_text_token),(0,1),value=t3.hp.stop_text_token)
        bos=torch.tensor([[t3.hp.start_speech_token]]);e,lc=t3.prepare_input_embeds(t3_cond=m.conds.t3,text_tokens=torch.cat([k,k]),speech_tokens=bos.repeat(2,1),cfg_weight=CFG)
        b=t3.speech_emb(bos)+t3.speech_pos_emb.get_fixed_embedding(0);E.append(torch.cat([e,b.expand(2,-1,-1)],1));an.append((lc,lc+k.shape[1]))
    M=max(e.shape[1] for e in E);x=torch.cat([F.pad(e,(0,0,M-e.shape[1],0)) for e in E]);mask=torch.cat([F.pad(torch.ones(2,e.shape[1],dtype=torch.long),(M-e.shape[1],0)) for e in E])
    an=[Olho(None,None,(M-e.shape[1]+i,M-e.shape[1]+j),eos_idx=t3.hp.stop_speech_token) for e,(i,j) in zip(E,an)]
    pos=(mask.cumsum(-1)-1).clamp(min=0);ids=[[t3.hp.start_speech_token] for _ in E];pronto=[False]*n;past=None
    pen,minp,topp=RepetitionPenaltyLogitsProcessor(2.0),MinPLogitsWarper(min_p=.05),TopPLogitsWarper(top_p=1.0)
    lim=60+8*max(len(t) for t in textos)//2   # ~4 vezes o tempo normal de fala
    for s in range(min(lim,600)):
        r=T(inputs_embeds=x.to(BF),attention_mask=mask,position_ids=pos,past_key_values=past,use_cache=True,output_attentions=True);past=r.past_key_values
        L=t3.speech_head(r.last_hidden_state[:,-1].float());nx=[]
        for q in range(n):
            if pronto[q]:nx.append(t3.hp.stop_speech_token);continue
            l=(L[2*q]+CFG*(L[2*q]-L[2*q+1]))[None];an[q].last_aligned_attns=[a[2*q] for a in olhos];l=an[q].step(l,next_token=ids[q][-1])
            I=torch.tensor([ids[q]]);l=topp(I,minp(I,pen(I,l)/.8));v=int(torch.multinomial(l.softmax(-1),1));ids[q].append(v);nx.append(v);pronto[q]=v==t3.hp.stop_speech_token
        if all(pronto):break
        x=(t3.speech_emb(torch.tensor(nx)[:,None])+t3.speech_pos_emb.get_fixed_embedding(s+1)).repeat_interleave(2,0)
        mask=F.pad(mask,(0,1),value=1);pos=pos[:,-1:]+1
    return [drop_invalid_tokens(torch.tensor(i)) for i in ids]
def grava(fila):   # o decodificador também é caro por chamada: junta as frases, com silêncio entre elas, e corta depois
    pad=torch.full((6,),SIL,dtype=torch.long);seq=[pad];p=[];n0=6
    for _,t in fila:p.append((n0,n0+len(t)));seq+=[t,pad];n0+=len(t)+6
    w,_=m.s3gen.inference(speech_tokens=torch.cat(seq),ref_dict=m.conds.gen);w=w.squeeze().float().cpu().numpy()
    for (f,t),(a,b) in zip(fila,p):
        if len(t)<8:print('it curto demais',f,flush=True);continue
        x=m.watermarker.apply_watermark(w[(a-3)*960:(b+3)*960].copy(),sample_rate=m.sr);open(f+'.tmp','wb').write(mp3(limpa(x,m.sr),m.sr));os.replace(f+'.tmp',f)
from gerar import curta
lista=[]
for txt,v,k,key in o['it']:
    f=os.path.join(dest,key+'.mp3')
    if k!='frase' or curta(txt) or (redo is not None and (key not in redo or (os.environ.get('DEST') and os.path.exists(f)))) or (redo is None and os.path.exists(f)):continue
    t=txt.replace('«','').replace('»','').replace('…','...').strip();t=t if t[-1] in '.!?' else t+'.';lista.append((t[0].upper()+t[1:],f))
lista.sort(key=lambda x:len(x[0]));c=0
with torch.inference_mode():
    while lista and time.time()<fim:
        a=time.time();L,lista=lista[:LOTE],lista[LOTE:];tk=fala([t for t,_ in L]);b=time.time();k=0
        while k<len(L):   # no máximo ~25 s de fala por chamada do decodificador
            j,tot=k,0
            while j<len(L) and (j==k or tot+len(tk[j])<600):tot+=len(tk[j])+6;j+=1
            grava([(L[z][1],tk[z]) for z in range(k,j)]);k=j
        c+=len(L);print('it',c,'faltam',len(lista),'fala',round(b-a),'som',round(time.time()-b),flush=True)
