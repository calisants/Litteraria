"""Corta o que sobra depois da última palavra. Uso: corta.py textos.json <idioma> <pasta> <chaves.json (saida do sobra.py)>
Fim da palavra: Whisper. O corte cai no ponto mais silencioso entre 0,06 e 0,45 s depois dele, com saída suave. Guarda o original em <pasta>_antes."""
import json,sys,os,shutil,librosa,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import lameenc
from faster_whisper import WhisperModel
tx,l,d,ch=sys.argv[1:5];K=json.load(open(ch));m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4);os.makedirs(d+'_antes',exist_ok=True)
for n,k in enumerate(K):
    p=os.path.join(d,k+'.mp3');shutil.copy(p,d+'_antes')
    w,_=librosa.load(p,sr=24000);s,_=m.transcribe(librosa.resample(w,orig_sr=24000,target_sr=16000),language=l,beam_size=1,word_timestamps=True,condition_on_previous_text=False);W=[x for g in s for x in g.words]
    if not W:continue
    h=240;e=np.sqrt((w[:len(w)//h*h].reshape(-1,h)**2).mean(1));e=np.convolve(e,np.ones(5)/5,'same');a=int(W[-1].end*100)+6;j=e[a:a+39]
    if len(j)<8:continue
    c=(a+int(np.argmin(j)))*h;w=w[:c].copy();f=min(c,1440);w[-f:]*=np.linspace(1,0,f)**1.5;w=np.concatenate([w,np.zeros(1900)])
    E=lameenc.Encoder();E.set_bit_rate(56);E.set_in_sample_rate(24000);E.set_out_sample_rate(24000);E.set_channels(1);E.set_quality(2);E.silence()
    open(p,'wb').write(bytes(E.encode((np.clip(w,-1,1)*32767).astype(np.int16).tobytes())+E.flush()))
    if n%25==0:print(n,K[k][1],'fim',round(W[-1].end,2),'corte',round(c/24000,2),'dB depois da palavra',[int(20*np.log10(x/e.max()+1e-6)) for x in e[a-10:a+80:5]],flush=True)
