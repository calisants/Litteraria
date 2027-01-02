"""Testa: «Mesma letra, outro som» (tipo dif, Pronúncia): dados, todas as páginas até o fim nos 4 idiomas, os dois exercícios de escolher, erro que volta, retomar, áudio de cada palavra e lugar na revisão da etapa.
Uso (na pasta src/):  python3 -I tests/t70.py [pasta para capturas de tela]"""
import subprocess,time,os,sys,re
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));OUT=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8870','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
N={'fr':12,'it':10,'en':12,'de':12}
def shot(pg,n):
    if OUT: pg.wait_for_timeout(250);pg.screenshot(path=os.path.join(OUT,n+'.png'))
CUR="()=>{const s=__som.st();if(!s||s.i<0)return null;const q=s.q[s.i],w=s.ws[q[1]];return {k:q[0],x:q[1],tr:q[2],w:w,i:s.i,n:s.n,len:s.q.length,score:s.score,res:s.res,gs:s.g.s.length,g3:(q[2]||[]).map(i=>s.ws[i].g)}}"
try:
  with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2 if OUT else 1);pg=cx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));ev=pg.evaluate
    pg.goto('http://localhost:8870/index.html');pg.wait_for_timeout(800)
    # dados: 8 palavras, 2 ou 3 sons com pelo menos 2 palavras cada, nenhuma repetida no idioma
    assert ev("""()=>{const bad=[];for(const l in DIF){const seen=new Set();DIF[l].forEach(g=>{if(!g.t||!g.r||g.w.length!==8||g.s.length<2||g.s.some((_,k)=>g.w.filter(w=>w[4]===k).length<2))bad.push(g.t);
      g.w.forEach(r=>{const w=__som.word(r);if(!w.l||!w.ipa||!w.how||!w.pt||/[\\[\\]]/.test(w.w)||seen.has(w.w)||!g.s[r[4]])bad.push([l,w.w]);seen.add(w.w);});});}return bad}""")==[]
    assert {l:ev("l=>DIF[l].length",l) for l in N}==N
    # toda palavra tem o áudio gravado
    for l in N:
        ks=set(re.findall('.{10}',open(os.path.join(root,'audio',l+'.txt')).read()));m=ev("l=>{S.lang=l;return DIF[l].flatMap(g=>g.w).map(r=>__som.word(r).w).map(w=>[w,audioKey(spoken(w))])}",l)
        assert not [w for w,k in m if k not in ks],(l,[w for w,k in m if k not in ks])
    # o caminho das Cenas não mudou; na revisão, 2 páginas por etapa, cada uma uma vez
    for l in N:
        r=ev("l=>{S.lang=l;return [trlScenes().flatMap(p=>somOf(p)).filter(p=>p.type==='dif').length,ETAPAS.map((_,i)=>rvPages(i).map(r=>r.page).filter(p=>p.type==='dif').map(p=>p.id))]}",l)
        assert r[0]==0 and sum(r[1],[])==['dif-%d'%i for i in range(1,N[l]+1)] and all(len(x)<=2 for x in r[1]),(l,r)
    # todas as páginas, com um erro de propósito no 1º exercício
    for l in N:
        for i in range(1,N[l]+1):
            ev("([l,i])=>{closeSheet();S.lang=l;S.vol=2;save();startPage('dif-'+i)}",[l,i]);assert pg.locator('.sm-cv').count()==1
            t=pg.inner_text('#gstage');assert 'undefined' not in t and '«' not in t
            if (l,i) in (('fr',1),('de',7)): shot(pg,'1-capa-%s-%d'%(l,i))
            pg.click('#sm-cv');t=pg.inner_text('#gstage');assert 'undefined' not in t and pg.locator('#gstage .prow').count()==8
            assert ev("()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#gstage .prow')].every(e=>e.scrollWidth<=e.clientWidth+1)"),(l,i)
            if i==1: shot(pg,'2-estudo-'+l)
            pg.click('#sm-go');k=0;kinds=[]
            while k<14:
                c=ev(CUR);body=pg.inner_text('#gstage');assert 'undefined' not in body
                if c['i']<c['n']: kinds.append(c['k'])
                if c['k'] in 'gx': assert pg.locator('#gstage .how').count()==0,'a resposta não aparece antes'
                if l=='fr' and i==1 and k in(0,4): shot(pg,'3-%s'%c['k'])
                if c['k']=='g':
                    assert pg.locator('[data-smg]').count()==c['gs'];pg.click('[data-smg="%d"]'%((c['w']['g']+(k==0))%c['gs']))
                elif c['k']=='x':
                    assert len(set(c['g3']))==2 and c['g3'].count(c['w']['g'])==1,c;pg.click('[data-smx="%d"]'%c['x'])
                else: pg.fill('#sm-in',c['w']['w']);pg.press('#sm-in','Enter')
                assert ev(CUR)['res']==('bad' if k==0 else 'ok'),(l,i,c)
                assert ev("()=>document.documentElement.scrollWidth<=innerWidth"),(l,i,c)
                if l=='fr' and i==1 and k in(0,4): shot(pg,'4-resposta-%s'%c['k'])
                last=ev(CUR);pg.click('#sm-next');k+=1
                if last['i']==last['len']-1: break
            assert k==11 and kinds==['g']*4+['x']*2+['w']*4,(l,i,k,kinds)
            assert last['score']==9 and ev("([l,i])=>!!S.done[l+':dif-'+i]",[l,i]) and '9 de 10' in pg.inner_text('#sheet')
    # só a palavra escrita, e que já existe no vocabulário, conta como aprendida
    assert ev("()=>Object.keys(S.sk.fr||{}).every(k=>vIdx().fr[k])")
    # retomar no exercício da palavra diferente
    ev("()=>{closeSheet();S.lang='it';S.vol=2;save();startPage('dif-2')}");pg.click('#sm-cv');pg.click('#sm-go')
    for _ in range(4): pg.click('[data-smg="%d"]'%ev(CUR)['w']['g']);pg.click('#sm-next')
    a=ev(CUR);assert a['k']=='x';pg.wait_for_timeout(1700);pg.reload();pg.wait_for_timeout(900);d=ev(CUR);assert d and d['i']==4 and d['tr']==a['tr'] and d['score']==4,(a,d)
    # «Por assunto» → Pronúncia e a folha da revisão da etapa
    ev("()=>{closeSheet();S.lang='fr';S.done={};S.vol=2;S.fGame='all';S.fTheme='all';save();go('index')}");t=pg.inner_text('#toc');assert 'Mesma letra, outro som' in t and 'undefined' not in t;ev("()=>document.querySelector('#toc [data-page^=dif]')?.scrollIntoView()");shot(pg,'5-lista')
    ev("()=>{etScenes(0).forEach(p=>S.done['fr:'+p.id]=1);etMark(0,2);openRev(0)}");pg.wait_for_timeout(200);t=pg.inner_text('#sheet');assert t.count('Som e escrita')==2 and 'undefined' not in t,t;shot(pg,'6-revisao')
    for w in (320,1280):
        pg.set_viewport_size({'width':w,'height':800})
        for l,i in (('fr',5),('de',9),('it',8),('en',11)):
            ev("([l,i])=>{closeSheet();S.lang=l;S.vol=2;startPage('dif-'+i)}",[l,i]);assert ev("()=>document.documentElement.scrollWidth<=innerWidth"),(w,l,i)
            pg.click('#sm-cv');assert ev("()=>document.documentElement.scrollWidth<=innerWidth"),(w,l,i)
    assert not errs,errs;b.close();print('t70 ok')
finally: srv.kill()
