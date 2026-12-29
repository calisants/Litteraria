"""Confere os áudios sem ouvido humano: o Whisper (small) transcreve cada MP3 e o som da transcrição (espeak) é comparado com o do texto.
Uso:  python3 -I tools/audio/conferir.py textos.json <idioma> <parte> <partes> <segundos> <saida.json> [chaves a reconferir]
Saída: {chave:[nota 0 a 1, texto, o que o programa ouviu]}. Nota baixa = refazer com gerar.py; não prova que a pronúncia é boa, só que se entende."""
import json,sys,os,time,re,difflib
import librosa,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer.backend import EspeakBackend
from faster_whisper import WhisperModel
EspeakWrapper.set_library(espeakng_loader.get_library_path());EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
here=os.path.dirname(os.path.abspath(__file__));dest=os.path.join(here,'..','..','..','audio')
o=json.load(open(sys.argv[1],encoding='utf8'));l=sys.argv[2];i,n=int(sys.argv[3]),int(sys.argv[4]);fim=time.time()+float(sys.argv[5]);out=sys.argv[6]
redo=set(open(sys.argv[7]).read().split()) if len(sys.argv)>7 else None
E=EspeakBackend({'fr':'fr-fr','en':'en-gb','it':'it','de':'de'}[l],with_stress=False);ph=lambda t:re.sub(r'\([a-z-]+\)|[\sː.,!?-]','',E.phonemize([t])[0])
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=1);r=json.load(open(out)) if os.path.exists(out) else {}
for txt,v,k,key in o[l][i::n]:
    if (redo is not None and key not in redo) or (redo is None and key in r) or not os.path.exists(os.path.join(dest,l,key+'.mp3')):continue
    if time.time()>fim:break
    y,_=librosa.load(os.path.join(dest,l,key+'.mp3'),sr=16000);s,_=m.transcribe(y,language=l,beam_size=1,condition_on_previous_text=False,without_timestamps=True,max_new_tokens=100)
    h=''.join(x.text for x in s).strip();r[key]=[round(difflib.SequenceMatcher(None,ph(txt),ph(h) if h else '',autojunk=False).ratio(),2),txt,h]
    if len(r)%200==0:json.dump(r,open(out,'w',encoding='utf8'),ensure_ascii=False)
json.dump(r,open(out,'w',encoding='utf8'),ensure_ascii=False);print(l,i,len(r))
