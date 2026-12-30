"""Confere os áudios sem ouvido humano: o Whisper (small) transcreve cada MP3 e o som da transcrição (espeak) é comparado com o do texto.
Uso:  python3 -I tools/audio/conferir.py textos.json <idioma> <parte> <partes> <segundos> <saida.json> [chaves a reconferir]
Saída: {chave:[nota 0 a 1, texto, o que o programa ouviu]}. Nota baixa = refazer com gerar.py; não prova que a pronúncia é boa, só que se entende."""
import json,sys,os,time,re,difflib
import librosa,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer.backend import EspeakBackend
import numpy as np,ctranslate2
from faster_whisper import WhisperModel
from faster_whisper.audio import pad_or_trim
from faster_whisper.tokenizer import Tokenizer
EspeakWrapper.set_library(espeakng_loader.get_library_path());EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
here=os.path.dirname(os.path.abspath(__file__));dest=os.path.join(here,'..','..','..','audio')
o=json.load(open(sys.argv[1],encoding='utf8'));l=sys.argv[2];i,n=int(sys.argv[3]),int(sys.argv[4]);fim=time.time()+float(sys.argv[5]);out=sys.argv[6]
redo=set(open(sys.argv[7]).read().split()) if len(sys.argv)>7 else None
E=EspeakBackend({'fr':'fr-fr','en':'en-gb','it':'it','de':'de'}[l],with_stress=False);ph=lambda t:re.sub(r'\([a-z-]+\)|[\sː.,!?-]','',E.phonemize([t])[0])
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=1);r=json.load(open(out)) if os.path.exists(out) else {}
tok=Tokenizer(m.hf_tokenizer,True,task='transcribe',language=l);pr=[*tok.sot_sequence,tok.no_timestamps];dir=os.environ.get('DIR') or os.path.join(dest,l)
def ouve(Y,N):   # janela do tamanho do áudio, em vez dos 30 s padrão: ~8 vezes mais rápido
    f=np.stack([pad_or_trim(m.feature_extractor(y),N) for y in Y]).astype(np.float32);e=m.model.encode(ctranslate2.StorageView.from_array(f))
    return [tok.decode(x.sequences_ids[0]).strip() for x in m.model.generate(e,[pr]*len(Y),beam_size=1,max_length=100)]
nota=lambda t,h:round(difflib.SequenceMatcher(None,ph(t),ph(h) if h else '',autojunk=False).ratio(),2)
L=[(os.path.getsize(os.path.join(dir,x[3]+'.mp3')),x[0],x[3]) for x in o[l][i::n] if (x[3] in redo if redo is not None else x[3] not in r) and os.path.exists(os.path.join(dir,x[3]+'.mp3'))];L.sort()
for z in range(0,len(L),16):
    if time.time()>fim:break
    b=L[z:z+16];Y=[librosa.load(os.path.join(dir,k+'.mp3'),sr=16000)[0] for _,_,k in b];N=min(3000,max(600,(max(len(y) for y in Y)//160//200+2)*200))
    for (_,t,k),y,h in zip(b,Y,ouve(Y,N)):
        q=nota(t,h)
        if q<.9:
            h2=ouve([y],1600 if N<1500 else 3000)[0];q2=nota(t,h2)
            if q2>q:q,h=q2,h2
        r[k]=[q,t,h]
    json.dump(r,open(out,'w',encoding='utf8'),ensure_ascii=False)
print(l,i,len(r))
