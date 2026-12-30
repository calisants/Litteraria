"""Testa a Trilha da Cena (v1.109; v1.111 com som e gramática no meio): os passos, cartão da Cena no Início com a revisão em linha menor, catálogo recolhido,
volumes com função e próximo passo, filtros («Atividade») e objetivo curto em Treino e Estatísticas.
Uso (na pasta src/):  python3 -I tests/t63.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8863','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def faz(pg):
    """responde tudo o que aparecer até o fim da página da Cena"""
    ev0=lambda pg:pg.evaluate("()=>P.id+(P.type==='cena'?__cnState().part:'')");k0=ev0(pg)
    for _ in range(80):
        if pg.is_visible('#sheet') or ev0(pg)!=k0:return
        pg.evaluate("""()=>{const c=__cnState(),s=c.st[c.i],q=x=>document.querySelector(x);
          if(s.k==='dlg'&&q('#cn-dskip')){q('#cn-dskip').click();return;}
          if(s.k==='ex'&&c.ex[s.i].ok===null){const r=c.ex[s.i];
            if(r.opts)q('[data-cn="'+r.ans+'"]').click();
            else if(r.tk){r.pick=[];const u=r.tk.slice();r.e.s.split(' ').forEach(t=>{const i=u.indexOf(t);u[i]=null;r.pick.push(i)});__cnGo(c.i);q('#cn-check').click();}
            else if(r.pr){r.e.l.forEach((_,i)=>{q('[data-cp=l'+i+']').click();q('[data-cp=r'+i+']').click()})}
            else{const i=q('#cn-win');i.value=r.e.t==='traduz'?r.e.s:r.e.w.w;i.dispatchEvent(new Event('input',{bubbles:true}));q('#cn-wok').click();}return;}
          q('#cn-next').click();}""")
    raise AssertionError('não chegou ao fim')
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    ctx=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8863/index.html');pg.wait_for_timeout(1000)
    ev=pg.evaluate
    for l in ('fr','it','en','de'):
        ev("l=>{Object.assign(S,{lang:l,done:{},trl:{},rvv:{},rv:{},sk:{},crv:{},dtd:null,sq:0});save();go('home')}",l)
        # 1 e 2: a própria Cena
        assert ev("()=>studyPlan().kind")=='scene'
        k=ev("()=>trlActive().id")
        # palavras → som → frases → gramática → escrita → leitura, um assunto por vez, com uma barra só
        seg=lambda:ev("()=>[...document.querySelectorAll('#cn-seg i')].map(x=>x.className||'-').join(' ')") if pg.is_visible('#cn-seg') else ''
        pg.click('#go-today');assert ev("()=>__cnState().part")=='palavras' and seg()=='on - - - - -',(l,seg())
        faz(pg);assert ev("()=>P.type")=='alfabeto' and ev("()=>S.trl[Object.keys(S.trl)[0]][0]")==1 and seg()=='ok on - - - -',(l,seg())
        ev("()=>go('home')");pg.click('#go-today');assert ev("()=>P.type")=='alfabeto' # saiu no meio: volta no mesmo assunto
        ev("()=>{markDone();startLesson(nextAfter(P))}");assert ev("()=>P.id")=='alfabeto-2'
        ev("()=>{markDone();openSheet('x','',true)}");assert pg.is_visible('#sheet-next');pg.click('#sheet-next')
        assert ev("()=>__cnState().part+__cnState().st[0].k")=='frasesfrases' and seg()=='ok ok on - - -',(l,seg())
        faz(pg);assert ev("k=>S.trl[S.lang+':'+k][0]===3&&!!S.done[S.lang+':'+k]",k),l
        # a regra vem sozinha; as perguntas, depois
        assert ev("()=>P.id")=='classes-1' and seg()=='ok ok ok on - -' and pg.is_visible('#gm-go') and not pg.is_visible('#dock-gram') and not pg.locator('#gstage .lopt').count()
        pg.click('#gm-go');assert pg.is_visible('#dock-gram') and pg.locator('#gstage .lopt').count()>1 and not pg.locator('.rule[open]').count()
        n0=ev("()=>{markDone();const n=Object.keys(S.done).length;startLesson(nextAfter(P));return n}")
        assert ev("()=>__cnState().part")=='ouvir' and seg()=='ok ok ok ok on -'
        ids=ev("()=>__cnState().ex.map(r=>r.id[0])");assert ids==sorted(ids) and set(ids)=={'s','t'},ids
        faz(pg);assert ev("k=>S.trl[S.lang+':'+k][0]",k)==7 and ev("()=>Object.keys(S.done).length")==n0
        assert ev("()=>P.type==='jardim'&&trlPending().themes.includes(P.tema)") and seg()=='ok ok ok ok ok on',l
        ev("()=>{markDone();closeSheet()}");assert ev("k=>S.trl[S.lang+':'+k][0]",k)==15 and ev("()=>!trlPending()")
        # 5: rega: não segura a próxima Cena e conta quando as palavras vencidas da Cena foram revistas
        ev("()=>go('home')");assert ev("()=>studyPlan().kind")=='scene' and ev("()=>trlActive().id")!=k
        ev("k=>{Object.keys(S.rvv).forEach(x=>S.rvv[x][0]=1);const p=VOLUME3.pages.find(x=>x.id===k);window.__p=p;}",k)
        assert ev("()=>trlWater(__p).due")>0
        ev("()=>{const m=trlData(__p).words.map(w=>S.lang+':v|'+w.w.toLowerCase()).find(x=>S.rvv[x]);Object.keys(S.rvv).forEach(x=>{if(x!==m)delete S.rvv[x]});startCiclo(new Set(trlData(__p).words.map(w=>S.lang+':v|'+w.w.toLowerCase())))}")
        ev("()=>{const c=__ciclo().cur,o=document.querySelector('[data-cic-opt=\"'+c.a+'\"]');if(o)o.click();else{document.querySelector('#cic-in').value=c.e.w;document.querySelector('#cic-check').click()}}")
        assert ev("k=>S.trl[S.lang+':'+k][0]",k)==31,l
        ev("()=>closeSheet()")
    # progresso antigo: Cena feita sem registro não vira pendência; refazê-la também não
    ev("()=>{Object.assign(S,{lang:'it',trl:{},rvv:{},crv:{}});trlScenes().slice(0,4).forEach(p=>S.done['it:'+p.id]=1);save();go('home')}")
    assert ev("()=>!trlPending()&&studyPlan().scene===trlScenes()[4]")
    ev("()=>trlMark(trlScenes()[0],3)");assert ev("()=>!trlPending()")
    # a revisão fica no Treino, com o número na barra
    ev("()=>{const w=Object.values(VOCAB.it).flat().slice(0,30);w.forEach(e=>S.rvv['it:v|'+e.w.toLowerCase()]=[1,0,1]);S.sk.it={stipendio:[1,4,'x']};save();go('home')}")
    assert pg.inner_text('#tr-n')=='30'
    pg.click('#go-train');pg.click('#train-now');assert pg.inner_text('#sheet-title')=='Ciclo da palavra';pg.click('#sheet-close')
    # Treino e Estatísticas: objetivo curto
    pg.click('#go-train');ev("()=>{S.rvv={};save();renderPraticar()}");assert 'stipendio' in pg.inner_text('.pr-now')
    pg.click('#train-now');assert ev("()=>P.type==='treino'&&gm.items.length===1")
    ev("()=>go('stats')");assert 'Foco sugerido'.lower() in pg.inner_text('#st-next').lower() and 'stipendio' in pg.inner_text('#st-next')
    pg.click('#st-next [data-goal-go=scene]');assert ev("()=>P===trlScenes()[4]")
    # pular: a Cena sai da vez
    ev("()=>{trlMark(P,3);S.done['it:'+P.id]=1;save();window.__p=P;go('vol');openScene(P)}");assert pg.locator('.trl-l li').count()==7
    pg.click('[data-trl=skip]');assert ev("()=>trlActive()!==__p")
    # catálogo recolhido e lembrado; volume com função e próximo passo; filtros
    ev("()=>{closeSheet();go('vol')}");assert not pg.is_visible('[data-pick-vol="5"]');pg.click('#go-train');pg.click('#go-lib');assert pg.locator('#s-lib .tile:visible').count()==5
    pg.reload();pg.wait_for_timeout(1000);assert ev("()=>Object.keys(S.trl).length")>0
    for v in (1,2,3,4,5):
        ev("v=>{S.fTheme=S.fGame=S.fLevel='all';S.vol=v;go('index')}",v)
        assert 'Para que serve' in pg.inner_text('#vol-head') and pg.is_visible('#vol-head [data-id]') and not ev("()=>document.querySelector('#fltw').open"),v
    ev("()=>{S.vol=5;go('index')}");pg.click('#flt-sum');assert 'Atividade' in pg.inner_text('#filters') and 'Jogo' not in pg.inner_text('#filters')
    pg.select_option('#f-theme','casa');assert pg.inner_text('#flt-sum')=='Filtro: Casa' and not pg.is_visible('#vol-head')
    ev("()=>go('index')");assert ev("()=>document.querySelector('#fltw').open")
    pg.click('#flt-clear');assert pg.is_visible('#vol-head')
    # nada passa da largura
    for w in (320,390,768,1280):
        pg.set_viewport_size({'width':w,'height':800})
        for s in ('home','vol','index','stats'):
            ev("s=>go(s)",s);pg.wait_for_timeout(60);r=ev("s=>{const e=document.querySelector('#s-'+s+' .scroll');return e.scrollWidth-e.clientWidth}",s);assert r<=1,(w,s,r)
    # Frase do dia continua fora
    assert ev("()=>!document.querySelector('#qod')")
    print('erros:',errs);assert not errs
    print('OK t63')
finally: srv.terminate()
