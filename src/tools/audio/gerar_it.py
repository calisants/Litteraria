"""Frases em italiano: Chatterbox Multilingual (MIT), voz F escolhida pela Camila (29/12/2026). A referência é a voz sintética M1 do Supertonic
dizendo «Buongiorno! Che cosa le porto oggi? Ah, che bella idea!» (tools/audio/ref_it.wav), que é a mesma voz das palavras (gerar.py).
Lento: ~6 s de processador por segundo de fala. Continua de onde parou. Nunca mudar a velocidade do áudio (ela achou esquisito).
Uso:  python3 -I tools/audio/gerar_it.py textos.json <parte> <partes> <segundos> [arquivo com chaves a refazer] [semente]"""
import json,sys,os,time,glob
here=os.path.dirname(os.path.abspath(__file__));dest=os.path.join(here,'..','..','..','audio','it');sys.path.insert(0,here)
import torch
torch.set_num_threads(2 if int(sys.argv[3])<3 else 1)
from gerar import mp3
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
o=json.load(open(sys.argv[1],encoding='utf8'));i,n=int(sys.argv[2]),int(sys.argv[3]);fim=time.time()+float(sys.argv[4])
redo=set(open(sys.argv[5]).read().split()) if len(sys.argv)>5 else None;torch.manual_seed(int(sys.argv[6]) if len(sys.argv)>6 else 2+i)
os.makedirs(dest,exist_ok=True)
m=C.from_local(glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--ResembleAI--chatterbox/snapshots/*/'))[0],'cpu')
m.prepare_conditionals(os.path.join(here,'ref_it.wav'),exaggeration=.75);c=0
for txt,v,k,key in [x for x in o['it'] if x[2]=='frase'][i::n]:
    f=os.path.join(dest,key+'.mp3')
    if (redo is not None and key not in redo) or (redo is None and os.path.exists(f)):continue
    if time.time()>fim:break
    t=txt.replace('«','').replace('»','').replace('…','...').strip();t=t if t[-1] in '.!?' else t+'.'
    w=m.generate(t[0].upper()+t[1:],language_id='it',exaggeration=.75,cfg_weight=.35)
    open(f+'.tmp','wb').write(mp3(w.squeeze().numpy(),m.sr));os.replace(f+'.tmp',f);c+=1
print('it',i,'feitos agora',c,flush=True)
