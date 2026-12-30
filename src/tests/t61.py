"""Testa (v1.106.2) as correções da auditoria: voz sem internet, aviso quando a fala falha, teste de ouvido sem fala no navegador e textos.
Uso (na pasta src/):  python3 -I tests/t61.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8861','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
MOCK="""window.__u=[];window.__on=true;Object.defineProperty(navigator,'onLine',{get:()=>window.__on});
const V=(name,lang,l)=>({name:name,lang:lang,localService:l});
window.__v=[V('Anna','de-DE',true),V('Google Deutsch','de-DE',false),V('Amélie','fr-CA',true),V('Google français','fr-FR',false),V('Google italiano','it-IT',false)];
window.SpeechSynthesisUtterance=class extends EventTarget{constructor(t){super();this.text=t;}};
Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>window.__v,speak:u=>window.__u.push(u),cancel(){},addEventListener(){}}});
window.__fail=(e)=>{const x=new Event('error');x.error=e;window.__u[window.__u.length-1].dispatchEvent(x);return [...document.querySelectorAll('.toast.vt')].map(d=>d.textContent);};"""
SEM="delete window.speechSynthesis;delete Window.prototype.speechSynthesis;"
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    def nova(pre):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block');c.add_init_script(pre);pg=c.new_page()
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto('http://localhost:8861/index.html');pg.wait_for_timeout(900);return pg
    pg=nova(MOCK)
    voz="on=>{window.__on=on;return ['de-DE','fr-FR','it-IT','en-GB'].map(l=>{const v=pickVoice(l);return v&&v.name})}"
    r=pg.evaluate(voz,True);assert r==['Google Deutsch','Google français','Google italiano',None],r
    r=pg.evaluate(voz,False);assert r==['Anna','Amélie','Google italiano',None],r
    # trema e ß chegam intactos; parar uma fala não é falha; falha avisa 1 vez por minuto
    pg.evaluate("()=>{window.__on=true;S.lang='de';deviceSpeak('Ä ö ü ß Straße')}")
    assert pg.evaluate("()=>[__u[0].text,__u[0].lang]")==['Ä ö ü ß Straße','de-DE']
    for e in ('interrupted','canceled','not-allowed'): assert pg.evaluate("e=>__fail(e)",e)==[],e
    t=pg.evaluate("()=>__fail('network')");assert len(t)==1 and t[0].startswith('O som não saiu agora.'),t
    pg.evaluate("()=>document.querySelectorAll('.toast').forEach(x=>x.remove())");assert pg.evaluate("()=>__fail('network')")==[]
    # sem voz do idioma: continua o aviso de sotaque, um só
    pg.evaluate("()=>{S.lang='en';deviceSpeak('hello')}");t=pg.evaluate("()=>__fail('language-unavailable')");assert len(t)==1 and 'sotaque' in t[0],t
    # a Lição do Jardim troca o onerror: o aviso usa addEventListener e continua valendo
    assert pg.evaluate("()=>{document.querySelectorAll('.toast').forEach(x=>x.remove());_failAt=-6e4;const u=mkUtt('x','de-DE');let d=0;u.onerror=()=>{d=1};__u.push(u);return __fail('network').length}")==1
    # com fala, o teste de ouvido abre como antes
    pg.evaluate("()=>{S.lang='de';S.vol=2;save();startPage('sons-1')}");pg.click('#ls-go');assert 'Rodada 1' in pg.inner_text('#lstage')
    # textos
    pg.evaluate("()=>{S.fav=[];go('vol')}");assert 'sem fonte conferida' in pg.inner_text('#vol-pilot')
    # sem fala no navegador
    pg=nova(SEM);assert not pg.evaluate("()=>'speechSynthesis' in window")
    pg.evaluate("()=>{S.lang='de';S.vol=2;save();startPage('sons-1')}");pg.click('#ls-go')
    assert 'não tem som' in pg.inner_text('#sheet') and 'Rodada' not in pg.inner_text('#lstage')
    pg.click('#ls-nosom');assert pg.is_visible('#s-index') and not pg.is_visible('#sheet')
    html=open(os.path.join(root,'index.html'),encoding='utf8').read()+open(os.path.join(root,'sw.js'),encoding='utf8').read()+open(os.path.join(root,'push','send.py'),encoding='utf8').read()
    for x in ('brincar com as palavras','salvam o dia','na Frase do dia ou'): assert x not in html,x
    assert not errs,errs
    print('t61 ok')
finally: srv.terminate()
