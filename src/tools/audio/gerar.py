"""Gera os MP3 com o Supertonic 3 (pip install supertonic lameenc numpy). Continua de onde parou: pula o que já existe.
Uso:  python3 -I tools/audio/gerar.py textos.json <idioma> <parte> <partes> <segundos> [arquivo com chaves a refazer]"""
import json,sys,os,time
import numpy as np,lameenc
from supertonic import TTS
here=os.path.dirname(os.path.abspath(__file__));dest=os.environ.get('DEST') or os.path.join(here,'..','..','..','audio')
VOZ={'fr':{'p':'F2','f':'M2'},'en':{'p':'F2','f':'M1'},'de':{'p':'F2','f':'M2'},
     'it':{'p':'M1'}}  # italiano: palavras aqui; frases em gerar_it.py (voz F).  # escolha da Camila (29/12/2026)
def curta(t):return len(t.split())<3 and t[-1] not in '.!?…»'   # em italiano, o Chatterbox erra pedaços de uma ou duas palavras
def limpa(w,sr):   # o Chatterbox deixa respiração e estalos depois da última palavra: corta onde a voz acaba (e antes de começar)
    w=np.asarray(w,dtype=np.float64).squeeze();h=int(.01*sr);e=np.sqrt((w[:len(w)//h*h].reshape(-1,h)**2).mean(1));e=np.convolve(e,np.ones(3)/3,'same')
    ref=np.sqrt(np.mean(np.sort(e**2)[-max(5,len(e)//4):]));v=e>ref*.12;ini=[];z=0   # voz = trecho de 60 ms ou mais acima de -18 dB da fala
    while z<len(v):
        if v[z]:
            y=z
            while y<len(v) and v[y]:y+=1
            if y-z>=6:ini.append((z,y))
            z=y
        else:z+=1
    if not ini:return w
    a,b=ini[0][0],ini[-1][1];lim=min(len(e),b+14)
    while b<lim and e[b]>ref*.02:b+=1
    w=w[max(0,a*h-int(.05*sr)):b*h];n=min(len(w),int(.05*sr));w[-n:]*=np.linspace(1,0,n)**1.5;return np.concatenate([w,np.zeros(int(.08*sr))])
def mp3(w,sr):
    w=np.asarray(w,dtype=np.float64).squeeze();q=np.abs(w);lim=q.max()*.012;ix=np.flatnonzero(q>lim)
    w=w[max(0,ix[0]-int(.06*sr)):ix[-1]+int(.18*sr)];n=int(.015*sr);w[:n]*=np.linspace(0,1,n);w[-n:]*=np.linspace(1,0,n)
    fr=w[:len(w)//400*400].reshape(-1,400);e=(fr**2).mean(1);rms=np.sqrt(e[e>e.max()*.02].mean());w=w*min(.11/rms,.95/np.abs(w).max())  # mesmo volume em todos
    e=lameenc.Encoder();e.set_bit_rate(40);e.set_in_sample_rate(sr);e.set_out_sample_rate(24000);e.set_channels(1);e.set_quality(2);e.silence()
    return bytes(e.encode((w*32767).astype(np.int16).tobytes())+e.flush())
if __name__=='__main__':
    o=json.load(open(sys.argv[1],encoding='utf8'));l=sys.argv[2];i,n=int(sys.argv[3]),int(sys.argv[4]);fim=time.time()+float(sys.argv[5])
    redo=set(open(sys.argv[6]).read().split()) if len(sys.argv)>6 else None
    os.makedirs(os.path.join(dest,l),exist_ok=True);t=TTS(auto_download=True,intra_op_num_threads=1,inter_op_num_threads=1);st={k:t.get_voice_style(v) for k,v in VOZ[l].items()};c=0
    for txt,v,k,key in [x for x in o[l] if l!='it' or x[2]!='frase' or curta(x[0])][i::n]:
        if l=='it':v='p'
        f=os.path.join(dest,l,key+'.mp3')
        if (redo is not None and key not in redo) or (redo is None and os.path.exists(f)): continue
        if time.time()>fim: break
        w,_=t.synthesize(txt.replace('„','«').replace('“','»'),voice_style=st[v],lang=l,total_steps=12,speed=.95);d=mp3(w,t.sample_rate)
        open(f+'.tmp','wb').write(d);os.replace(f+'.tmp',f);c+=1
    print(l,i,'feitos agora',c,flush=True)
