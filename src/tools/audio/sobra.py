"""Acha som sobrando depois da última palavra (o Chatterbox às vezes murmura). Uso: sobra.py textos.json <idioma> <pasta> <saida.json> [chaves]
LIM=.085 examina só as frases compridas demais para o texto (~15%). Saída: {chave:[sobra em s, texto]} com sobra maior que 0,5 s."""
import json,sys,os,librosa,numpy as np
from faster_whisper import WhisperModel
tx,l,d,out=sys.argv[1:5];so=set(open(sys.argv[5]).read().split()) if len(sys.argv)>5 else None
L=[(x[0],x[3],os.path.join(d,x[3]+'.mp3')) for x in json.load(open(tx,encoding='utf8'))[l] if x[2]=='frase' and (so is None or x[3] in so) and os.path.exists(os.path.join(d,x[3]+'.mp3'))]
s=[(os.path.getsize(p)/5000-.3)/(len(t)+4) for t,_,p in L];lim=float(os.environ.get('LIM','0'));m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2);R={}
C=[x for x,v in zip(L,s) if v>lim];print('suspeitas',len(C),'de',len(L),flush=True)
for t,k,p in C:
    y,_=librosa.load(p,sr=16000);sg,_=m.transcribe(y,language=l,beam_size=1,word_timestamps=True,condition_on_previous_text=False);W=[w for x in sg for w in x.words]
    g=len(y)/16000-(W[-1].end if W else 0)
    if g>.5:R[k]=[round(g,2),t]
json.dump(R,open(out,'w',encoding='utf8'),ensure_ascii=False);print(len(R),list(R.values())[:12])
