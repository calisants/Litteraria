"""Testa (v1.112): palavras básicas dentro da Cena; revisão da etapa com a 2ª parte da gramática, os sons que sobraram e a conversa.
Uso (na pasta src/):  python3 -I tests/t66.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8866','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    ctx=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8866/index.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    for l in ('fr','it','en','de'):
        ev("l=>{Object.assign(S,{lang:l,done:{},trl:{},rvv:{},rv:{},sk:{},crv:{}});save();go('home')}",l)
        # grupos: sem repetir palavra, no vocabulário, 5 a 10 por Cena, traduções diferentes dentro de cada par
        g=ev("()=>BASE.map((x,g)=>x?baseWords(g).map(w=>[w.w.toLowerCase(),w.pt,!!vIdx()[S.lang][w.w.toLowerCase()],x[0],x[2]]):null)")
        w=[y[0] for x in g if x for y in x];assert len(w)==len(set(w)) and len(w)>=122 and all(y[2] for x in g if x for y in x),(l,len(w))
        for x in g:
            if x:
                assert 5<=len(x)<=10,(l,x);q=x[0][4]
                for i in range(0,len(x),q): c=[y[1] for y in x[i:i+q]];assert len(c)>1 and len(set(c))==len(c),(l,c)
        nums=[y[1] for y in g[3]];assert nums==['um','dois','três','quatro','cinco','seis','sete','oito','nove','dez'],nums
        # cada Cena nova traz o próprio grupo; a Cena inteira da Biblioteca não muda
        assert ev("()=>trlScenes().every((p,i)=>{Object.assign(S,{sk:{}});for(let k=0;k<i;k++)baseWords(k).forEach(w=>{S.sk[S.lang]=S.sk[S.lang]||{};S.sk[S.lang][w.w.toLowerCase()]=[1,0,w.pt]});return baseGroup(p)===(BASE[i]?i:-1)})"),l
        assert ev("()=>{S.sk={};S.vol=3;startPage(trlScenes()[0].id);return !__cnState().ex.some(r=>r.e.base)}")
        # quem já fez Cenas antes recebe primeiro o que ficou para trás
        assert ev("()=>baseGroup(trlScenes()[7])")==0
        # revisão: cada página solta entra uma vez; nenhuma repete a das Cenas
        r=ev("()=>ETAPAS.map((_,i)=>rvPages(i).map(r=>r.page.id))");al=[x for a in r for x in a]
        gr=ev("()=>VOLUME4.pages.filter(pageInLang).map(p=>p.id).filter(id=>!GRAMCENA.some(t=>t+'-1'===id))")
        so=ev("()=>{const u=new Set(somList().flat());return VOLUME2.pages.filter(p=>p.type==='sons'&&pageInLang(p)&&!u.has(p)).map(p=>p.id)}")
        cv=[f'conversa-{l}-{n}' for n in (1,2,3)]
        df=ev("()=>VOLUME2.pages.filter(p=>p.type==='dif'&&pageInLang(p)).map(p=>p.id)")   # v1.114: 2 de «Mesma letra, outro som» por etapa
        assert sorted(al)==sorted(gr+so+cv+df),(l,set(gr+so+cv+df)^set(al));assert max(map(len,r))<=7,r
        assert [i for i,a in enumerate(r) if any(x.startswith('conversa') for x in a)]==[0,2,3]
        print(l,len(w),r)
        assert ev("""()=>ETAPAS.every((_,i)=>{S.trl[S.lang+':etapa-'+(i+1)]=[2,1];return rvPages(i).every(r=>{startLesson(r);
          return !document.querySelector('#cn-seg').hidden&&document.querySelectorAll('#cn-seg i').length===rvPages(i).length+1&&!!document.querySelector('#cn-seg i.on')&&document.querySelector('#g-sub').textContent.length>10})})"""),l
    # fluxo na tela: parte «Palavra e tradução» da Cena 5 (números)
    ev("()=>{Object.assign(S,{lang:'it',done:{},trl:{},rvv:{},sk:{},crv:{}});for(let k=0;k<4;k++)baseWords(k).forEach(w=>{S.sk.it=S.sk.it||{};S.sk.it[w.w.toLowerCase()]=[1,0,w.pt]});save();go('home');startLesson(trlRef(trlScenes()[4],0))}")
    k=ev("()=>__cnState().st.map(s=>s.k).join(' ')");assert k=='cena palavras ex ex ex ex ex ex base ex ex fim',k
    ev("()=>__cnGo(8)");t=pg.inner_text('#gstage');assert 'Números' in t and 'cinquanta' in t and 'zero' in t
    pg.click('#cn-next');pg.click('[data-cp=l0]');pg.click('[data-cp=r0]')
    pg.reload();pg.wait_for_timeout(900);assert ev("()=>{const c=__cnState();return c.i===9&&c.st[8].k==='base'&&c.ex[c.st[9].i].hit.length===1}"),'retomar'
    for i in range(1,5): pg.click('[data-cp=r%d]'%i);pg.click('[data-cp=l%d]'%i)
    pg.click('#cn-next')
    for i in range(5): pg.click('[data-cp=r%d]'%i);pg.click('[data-cp=l%d]'%i)
    pg.click('#cn-next');assert ev("()=>P.type")in('som','sons') and ev("()=>baseSeen(4)&&baseWords(4).every(w=>S.rvv['it:v|'+w.w])")
    # fluxo da revisão da etapa 1: palavras → gramática → conversa → feita, com barra, pausa e retomada
    ev("()=>{closeSheet();Object.assign(S,{done:{},trl:{},rvv:{},crv:{}});etScenes(0).forEach(p=>S.done['it:'+p.id]=1);etMark(0,2);save();go('home')}")
    assert pg.inner_text('#today-t')=='Revisão da etapa' and 'Continuar' in pg.inner_text('#today-go')
    pg.click('#go-today');assert ev("()=>P.id")=='classes-2' and pg.inner_text('#g-title')=='Gramática' and pg.locator('#cn-seg i').count()==8
    for i in range(6):
        a=ev("()=>gm.items[gm.i].a")
        if pg.locator('#gm-go').count(): pg.click('#gm-go')
        pg.click(f'#gstage .lopt[data-k="{a}"]');pg.click('#gm-submit');pg.click('#gm-next')
    pg.wait_for_timeout(200);pg.click('#sheet-next');assert ev("()=>P.id")=='dif-1' and pg.inner_text('#g-title')=='Som e escrita'
    pg.click('#s-game [data-back]');assert pg.is_visible('#s-etapa') and pg.inner_text('#et-title')=='Primeiros encontros'
    pg.click('[data-et="0.3.go"]');assert pg.locator('#sheet .trl-l li').count()==8 and pg.locator('#sheet .trl-l li.ok').count()==2 and 'Conversa' in pg.inner_text('#sheet')
    pg.click('[data-rv="0.5"]');assert ev("()=>P.id")=='artigos-2'
    ev("()=>{['classes-3','artigos-2','plural-2','dif-1','dif-2'].forEach(x=>S.done['it:'+x]=1);startLesson(etRef(etNow()))}");assert ev("()=>P.id")=='conversa-it-1' and pg.inner_text('#g-title')=='Conversa'
    ev("()=>markDone()");assert ev("()=>(S.trl['it:etapa-1'][0]&1)===1&&etNow().i===1&&nextAfter(P).page.id===etScenes(1)[0].id")
    # revisão feita antes da v1.112 continua feita; pular fecha
    assert ev("()=>{S.trl={'it:etapa-1':[1,1]};S.done={};etScenes(0).forEach(p=>S.done['it:'+p.id]=1);return etNow().i===1&&rvStage(VOLUME4.pages.find(p=>p.id==='classes-2'))===-1}")
    ev("()=>{S.trl={'it:etapa-1':[2,1]};openRev(0)}");pg.click('[data-rv="0.x"]');assert ev("()=>etNow().i")==1
    assert not errs,errs;print('ok')
finally: srv.terminate()
