"""Vozes das frases em mandarim: pinyin numerado, com a mudança de tom já aplicada → Kokoro-82M-v1.1-zh em ONNX (Apache 2.0). Uso: gerar_zh.py <voz>. Espera em /tmp/kk: m.onnx, <voz>.bin, tokenizer.json (huggingface.co/onnx-community/Kokoro-82M-v1.1-zh-ONNX) e zf.py (misaki, zh_frontend.py, de onde sai o ZH_MAP)."""
import re,json,sys,subprocess,numpy as np,onnxruntime as o,soundfile as sf
src=open('/tmp/kk/zf.py',encoding='utf8').read();M=eval(re.search(r'ZH_MAP = (\{.*\})',src).group(1))
V=json.load(open('/tmp/kk/tokenizer.json'))['model']['vocab']
INI=['zh','ch','sh','b','p','m','f','d','t','n','l','g','k','h','j','q','x','r','z','c','s']
def syl(s):
    t=s[-1];b=s[:-1]
    b={'yi':'i','ya':'ia','ye':'ie','yao':'iao','you':'iou','yan':'ian','yin':'in','yang':'iang','ying':'ing','wu':'u','wo':'uo','wei':'uei','wen':'uen','wang':'uang','yu':'v'}.get(b,b)
    i=next((x for x in INI if b.startswith(x)),'');f=b[len(i):]
    if i in('zh','ch','sh','r') and f=='i':f='iii'
    elif i in('z','c','s') and f=='i':f='ii'
    f={'ui':'uei','iu':'iou','un':'uen'}.get(f,f)
    if i in('j','q','x') and f.startswith('u'):f='v'+f[1:]
    if f=='ie' or f=='ve':pass
    return (M[i] if i else '')+M[f]+t
def ph(s):
    out=[]
    for w in s.split():
        m=re.match(r'([a-z0-9]+)([,.!?]?)$',w);out.append((''.join(syl(x) for x in re.findall(r'[a-z]+\d',m[1])),m[2]))
    r=''
    for k,(a,p) in enumerate(out):r+=a+(p or ('/' if k<len(out)-1 else ''))
    return r
S=None
def say(s,voice,out,speed=1.0):
    global S
    S=S or o.InferenceSession('/tmp/kk/m.onnx')
    p=ph(s);ids=[V[c] for c in p];v=np.fromfile(f'/tmp/kk/{voice}.bin',dtype=np.float32).reshape(-1,1,256)
    a=S.run(None,{'input_ids':np.array([[0]+ids+[0]],dtype=np.int64),'style':v[len(ids)],'speed':np.array([speed],dtype=np.float32)})[0].squeeze()
    sf.write(out,a,24000);return p,len(a)/24000
L={'nihao':'ni2hao3!','ninhao':'nin2hao3!','jiao?':'ni3 jiao4 shen2me5 ming2zi5?','anna':'wo3 jiao4 an1na4.','guo?':'ni3 shi4 na3guo2ren2?','baxi':'wo3 shi4 ba1xi1ren2.','li':'wo3 shi4 li2 lao3shi1.','hen':'hen3 gao1xing4 ren4shi5 ni3!','ye':'wo2 ye2 hen3 gao1xing4!','xiexie':'xie4xie5 lao3shi1!','buke':'bu2ke4qi5!','zaijian':'zai4jian4!'}
import os
v=sys.argv[1];os.makedirs('/tmp/kk/o',exist_ok=True)
for k,s in L.items():
    k=k.replace('?','');w=f'/tmp/kk/o/{v}_{k}.wav';p,d=say(s,v,w)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,loudnorm=I=-18:TP=-2','-ar','24000','-ac','1','-b:a','48k',w[:-3]+'mp3'],check=True)
    print(v,k,round(d,2))
