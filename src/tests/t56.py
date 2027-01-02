"""Testa (v1.104): Volume 1 · Pronúncia em alemão: 10 páginas, alfabeto de 30 letras, estudo e teste de ouvido até o fim, e fr/it/en como antes.
Uso (na pasta src/):  python3 -I tests/t56.py [pasta para capturas de tela]"""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));OUT=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8796','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def shot(pg,n):
    if OUT: pg.wait_for_timeout(250);pg.screenshot(path=os.path.join(OUT,n+'.png'))
IDS=['alfabeto-1','alfabeto-2']+['sons-%d'%i for i in range(1,7)]+['fala-1','fala-2']  # as páginas «som» têm teste próprio (t58)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2 if OUT else 1).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8796/index.html');pg.wait_for_timeout(800)
    # nos 4 idiomas: as mesmas 10 páginas; metade do alfabeto em cada página
    for L,h in (('fr',[13,13]),('it',[13,13]),('en',[13,13]),('de',[15,15])):
        pg.evaluate("(l)=>{S.lang=l;save();go('vol')}",L)
        assert pg.evaluate("()=>VOLUME2.pages.filter(p=>pageInLang(p)&&p.type!=='som'&&p.type!=='dif').map(p=>p.id)")==IDS,L
        for k in (1,2):
            pg.evaluate("(k)=>{closeSheet();S.vol=2;save();startPage('alfabeto-'+k)}",k);pg.wait_for_timeout(80)
            assert pg.evaluate("()=>ls.items.length")==h[k-1],(L,k)
    assert pg.evaluate("()=>ls.items.slice(-4).map(x=>x.w)")==['Ä','Ö','Ü','ß']
    # dados do alemão: 4 campos ou mais, sem repetição, som diferente nos dois lados do par
    assert pg.evaluate("""()=>{const bad=[];
      ALFA.de.forEach(r=>{const p=r.split('|');if(p.length<4||p.some(x=>!x))bad.push(r);});
      if(new Set(ALFA.de.map(r=>r.split('|')[0])).size!==30)bad.push('letras');
      if(SONS.de.length!==6||SONS.de.some(g=>g.length!==4))bad.push('sons');
      SONS.de.flat().forEach(r=>{const h=r.split('||').map(x=>x.split('|'));if(h.length!==2||h.some(x=>x.length!==4||x.some(y=>!y))||h[0][1]===h[1][1]||h[0][2]===h[1][2])bad.push(r);});
      FALA.de.forEach(g=>{if(g.length!==12||new Set(g.map(r=>r.split('|')[2])).size!==12)bad.push('fala');g.forEach(r=>{if(r.split('|').length!==4)bad.push(r);});});
      return bad}""")==[]
    pg.evaluate("()=>{closeSheet();go('lib')}");assert pg.is_visible('#s-lib [data-pick-vol="2"]:not([data-game])')
    # cada página: estudo, teste de ouvido, concluir
    for i in IDS:
        pg.evaluate("(i)=>{closeSheet();S.vol=2;save();startPage(i)}",i);pg.wait_for_timeout(120)
        t=pg.inner_text('#lstage');assert 'undefined' not in t and 'ich' in t and 'Conferido' in pg.text_content('#lstage .srcbox'),i
        if i=='alfabeto-1': assert 'se diz «Ce»' in t and 'Zeh' not in t
        shot(pg,i);pg.click('#ls-go');n=pg.evaluate("()=>ls.rounds.length");assert n>=6
        for k in range(n):
            assert 'undefined' not in pg.inner_text('#lstage')
            j=pg.evaluate("()=>ls.rounds[ls.i].opts.findIndex(o=>o.ok)");pg.click('#lstage .lopt >> nth=%d'%j);pg.click('#ls-submit')
            if k==0 and i in('sons-1','fala-2'): shot(pg,i+'-ouvir')
            pg.click('#ls-next')
        assert pg.evaluate("(i)=>!!S.done['de:'+i]",i),i
    assert not errs,errs
    b.close();print('t56 ok')
finally: srv.kill()
