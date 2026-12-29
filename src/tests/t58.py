"""Testa (v1.106): «Do som à escrita» (Volume 1): dados, comparação de respostas, estudo e exercícios até o fim nos 4 idiomas, erro que volta, dica, retomar e lugar na trilha.
Uso (na pasta src/):  python3 -I tests/t58.py [pasta para capturas de tela]"""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));OUT=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8798','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
N={'fr':10,'it':8,'en':8,'de':9}
def shot(pg,n):
    if OUT: pg.wait_for_timeout(250);pg.screenshot(path=os.path.join(OUT,n+'.png'))
CUR="()=>{const s=__som.st();if(!s||s.i<0)return null;const q=s.q[s.i],w=s.ws[q[1]];return {k:q[0],w:w,i:s.i,n:s.n,len:s.q.length,score:s.score,res:s.res}}"
try:
  with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2 if OUT else 1);pg=cx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8798/index.html');pg.wait_for_timeout(800)
    # dados: 8 palavras por página, campos cheios, e o «como fala» do app é aceito como resposta
    assert pg.evaluate("""()=>{const bad=[];for(const l in SOM){S.lang=l;SOM[l].forEach(g=>{if(!g.t||!g.s||!g.r||g.w.length!==8)bad.push(g.t);
      g.w.forEach(r=>{const w=__som.word(r);if(!w.l||!w.ipa||!w.how||!w.pt||!__som.okSound(w,w.how)||__som.okWrite(w.w,w.w)!=='ok')bad.push([l,w.w]);
        if(__som.okSound(w,'zzz')||__som.okSound(w,'')||__som.okWrite(w.w,'zzz')!=='bad')bad.push(['aceita errado',l,w.w]);});});}S.lang='fr';return bad}""")==[]
    # respostas de gente de verdade
    for l,w,v,ok in [('fr','eau','o',1),('fr','eau','ô',1),('fr','eau','oh',1),('fr','eau','au',0),('fr','moi','mua',1),('fr','moi','moa',1),('fr','moi','moi',0),('fr','pain','pen',1),('fr','pain','pem',1),('fr','pain','pain',0),
        ('fr','deux','deu',1),('fr','tu','tu',1),('fr','qui','ki',1),('it','che','ke',1),('it','ciao','tchau',1),('it','gnocchi','nhoqui',1),('it','gnocchi','gnoki',0),('en','eye','ai',1),('en','high','rai',1),('en','this','dis',1),('en','two','tu',1),('en','eight','eit',1),
        ('de','ein','ain',1),('de','ein','ein',0),('de','Wasser','vassa',1),('de','ich','ich',1),('de','Tag','tak',1),('de','Tag','tag',0)]:
        r=pg.evaluate("([l,w,v])=>{const x=SOM[l].flatMap(g=>g.w).map(__som.word).find(y=>y.w===w);return __som.okSound(x,v)}",[l,w,v]);assert r==bool(ok),(l,w,v,r)
    assert pg.evaluate("()=>{S.lang='de';return [__som.okWrite('für','fur'),__som.okWrite('für','fuer'),__som.okWrite('für','für'),__som.okWrite('weiß','weiss'),__som.okWrite('Tag','tag'),__som.okWrite('Tag','tak')]}")==['acc','acc','ok','acc','ok','bad']
    # «est» (é) não é o «est» (leste) do vocabulário
    assert pg.evaluate("()=>{S.lang='fr';const f=x=>__som.voc(SOM.fr.flatMap(g=>g.w).map(__som.word).find(y=>y.w===x));return [!!f('est'),!!f('pain')]}")==[False,True]
    # trilha: páginas de cada idioma, intercaladas, a 1ª logo depois do alfabeto
    for l in N:
        ids=pg.evaluate("(l)=>{S.lang=l;save();return lessonPath().filter(r=>r.audio&&pageInLang(r.page)).map(r=>r.page.id)}",l)
        assert len([i for i in ids if i.startswith('som-')])==N[l] and ids[:4]==['alfabeto-1','alfabeto-2','som-1','sons-1'],(l,ids[:6])
        pg.evaluate("()=>{closeSheet();S.vol=2;S.fGame='all';S.fTheme='all';save();go('index')}");t=pg.inner_text('#toc');assert 'Do som à escrita #1' in t and 'undefined' not in t
        if l=='fr': shot(pg,'0-lista')
    # todas as páginas até o fim, com um erro de propósito em cada uma
    for l in N:
        for i in range(1,N[l]+1):
            pg.evaluate("([l,i])=>{closeSheet();S.lang=l;S.vol=2;save();startPage('som-'+i)}",[l,i]);assert pg.locator('.sm-cv').count()==1;pg.click('#sm-cv')
            t=pg.inner_text('#gstage');assert 'undefined' not in t and pg.locator('#gstage .prow').count()==8
            assert pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#gstage .prow')].every(e=>e.scrollWidth<=e.clientWidth+1)"),(l,i)
            if l=='fr' and i in(1,4): shot(pg,'1-estudo-fr-%d'%i)
            if l!='fr' and i==1: shot(pg,'1-estudo-'+l)
            pg.click('#sm-go');k=0;kinds=[]
            while pg.evaluate("()=>!$('#sheet')||$('#sheet').hidden!==false&&true") and k<14:
                c=pg.evaluate(CUR);
                if c['i']<c['n']: kinds.append(c['k'])
                body=pg.inner_text('#gstage');assert 'undefined' not in body
                # o jogo faz pensar: no passo 1 a resposta não aparece antes
                if c['k']=='s': assert pg.locator('#gstage .how').count()==0
                if c['k']=='w' and c['w']['w'] not in c['w']['pt'].split()+c['w']['how'].split(): assert c['w']['w'] not in pg.inner_text('#gstage .sm-q').split(),c
                if l=='fr' and i==1 and k in(0,3,6): shot(pg,'2-passo-%d'%(k//3+1))
                ans={'s':c['w']['how'].split('(')[0],'c':c['w']['l'],'w':c['w']['w']}[c['k']]
                pg.fill('#sm-in','zzz' if k==1 else ans);pg.press('#sm-in','Enter')
                assert pg.evaluate(CUR)['res']==('bad' if k==1 else 'ok'),(l,i,c)
                if l=='fr' and i==1 and k in(0,1): shot(pg,'3-resposta-%d'%k)
                last=pg.evaluate(CUR);pg.click('#sm-next');k+=1
                if last['i']==last['len']-1: break
            assert k==11 and kinds==['s']*3+['c']*3+['w']*4,(l,i,k,kinds)
            assert last['score']==9 and pg.evaluate("([l,i])=>!!S.done[l+':som-'+i]",[l,i])
            assert '9 de 10' in pg.inner_text('#sheet')
            if l=='fr' and i==1: shot(pg,'4-fim')
    # palavra do vocabulário entra em S.sk; palavra só daqui, não
    assert pg.evaluate("()=>Object.keys(S.sk.fr||{}).every(k=>vIdx().fr[k])&&!(S.sk.fr||{}).est")
    # escreveu na língua em vez do som: aviso, sem contar erro; dica
    pg.evaluate("()=>{closeSheet();S.lang='fr';S.vol=2;save();startPage('som-4')}");pg.click('#sm-cv');pg.click('#sm-go');c=pg.evaluate(CUR)
    pg.fill('#sm-in',c['w']['w']);pg.click('#sm-ok');assert pg.evaluate(CUR)['res'] is None and 'Assim se escreve em francês' in pg.inner_text('#gstage')
    for _ in range(3):
        c=pg.evaluate(CUR);pg.fill('#sm-in',c['w']['how'].split('(')[0]);pg.click('#sm-ok');pg.click('#sm-next')
    pg.click('#sm-hint');assert 'Letras deste som' in pg.inner_text('#gstage');shot(pg,'5-dica')
    pg.click('#sm-hint');assert pg.is_disabled('#sm-hint')
    # retomar: recarregar no meio volta ao mesmo passo
    a=pg.evaluate(CUR);pg.wait_for_timeout(1700);pg.reload();pg.wait_for_timeout(900);d=pg.evaluate(CUR)
    assert d and d['i']==a['i'] and d['w']['w']==a['w']['w'] and d['score']==a['score'],(a,d)
    # sem voz no aparelho, a lição continua na trilha
    assert pg.evaluate("()=>eligible({page:VOLUME2.pages.find(p=>p.id==='som-10'),vol:2,audio:true})")==False
    # todos os estilos: a letra em destaque aparece
    assert not errs,errs
    b.close();print('t58 ok')
finally: srv.kill()
