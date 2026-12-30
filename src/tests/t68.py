"""Testa (v1.113) os áudios do app: toca o MP3 quando existe, cai na voz do aparelho quando não existe ou falha, não fala a explicação em português,
para uma fala ao começar outra, avisa o fim da fala e guarda o áudio no cache do service worker.  Uso (na pasta src/):  python3 -I tests/t68.py"""
import subprocess,time,os,re
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8868','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
MOCK="""window.__u=[];window.SpeechSynthesisUtterance=class extends EventTarget{constructor(t){super();this.text=t;}};
Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{name:'X',lang:'fr-FR',localService:true},{name:'I',lang:'it-IT',localService:true}],speak:u=>{window.__u.push([u.text,u.lang]);setTimeout(()=>u.onend&&u.onend(),50)},cancel(){},addEventListener(){}}});
window.__p=[];const _P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__p.push(this.src.slice(0,5));return _P.call(this)};"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);errs=[]
    def nova(sw='block'):
        c=b.new_context(viewport={'width':390,'height':844},service_workers=sw);c.add_init_script(MOCK);pg=c.new_page()
        pg.on('pageerror',lambda e:errs.append(str(e)));req=[];pg.on('request',lambda r:req.append(r.url) if r.url.endswith('.mp3') else None);pg.goto('http://localhost:8868/index.html');pg.wait_for_timeout(900);return pg,req
    pg,req=nova();pg.evaluate("()=>{S.lang='fr';S.vol=2;save()}")
    W=pg.evaluate("()=>full(Object.values(VOCAB.fr)[0][0])")
    # tem áudio: toca o arquivo, sem usar a voz do aparelho, e avisa o fim
    assert pg.evaluate("w=>new Promise(r=>{speak(w,()=>r('fim'));setTimeout(()=>r('nada'),6000)})",W)=='fim'
    assert len(req)==1 and '/audio/fr/' in req[0],req;assert pg.evaluate("()=>[__u.length,__p]")==[0,['blob:']]
    # sem áudio: voz do aparelho, no idioma certo, sem a explicação em português
    assert pg.evaluate("()=>new Promise(r=>{speak('Zut zut zut zut. (aller)',()=>r(__u));setTimeout(()=>r('nada'),4000)})")==[['Zut zut zut zut.','fr-FR']]
    # arquivo com erro: voz do aparelho
    pg.route('**/*.mp3',lambda r:r.fulfill(status=404,body=''));pg.evaluate("w=>{__u=[];speak(w)}",W);pg.wait_for_timeout(600);assert pg.evaluate("()=>__u")==[[W,'fr-FR']]
    pg.unroute('**/*.mp3')
    # duas falas seguidas: só a última toca
    pg.evaluate("()=>{__u=[];__p=[];const v=Object.values(VOCAB.fr)[0];speak(full(v[0]));speak(full(v[1]))}");pg.wait_for_timeout(900);assert pg.evaluate("()=>__p.length+__u.length")==1
    # botão de ouvir e o texto dos Ajustes
    assert 'geradas por computador' in pg.evaluate("()=>document.body.textContent")
    assert pg.evaluate("()=>[spoken('Il va. (aller)'),spoken('Subjuntivo formal: I insist (be)'),spoken('le\\u00a0pain')]")==['Il va.','I insist','le pain']
    # cada idioma: a lista de chaves bate com os arquivos da pasta
    for l in ('fr','it','en','de'):
        f=os.path.join(root,'audio',l+'.txt')
        if not os.path.exists(f):continue
        ks=re.findall('.{10}',open(f).read().strip());fs={x[:-4] for x in os.listdir(os.path.join(root,'audio',l))}
        assert len(ks)==len(set(ks)) and set(ks)==fs,(l,len(ks),len(fs));print(l,len(ks),'áudios')
    # guardado no aparelho: toca sem internet depois da 1ª vez
    pg,req=nova('allow');pg.wait_for_timeout(1500);pg.reload();pg.wait_for_timeout(1200);pg.evaluate("()=>{S.lang='fr';save()}")
    pg.evaluate("w=>new Promise(r=>{speak(w,()=>r(1));setTimeout(r,4000)})",W);assert pg.evaluate("async()=>(await (await caches.open('litt-audio-v1')).keys()).length")==1
    pg.context.set_offline(True);pg.evaluate("w=>{__u=[];__p=[];speak(w)}",W);pg.wait_for_timeout(900);assert pg.evaluate("()=>[__u.length,__p.length]")==[0,1]
    assert not errs,errs;print('t68 ok')
finally: srv.terminate()
