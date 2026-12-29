"""Testa (v1.111): o caminho em 5 etapas (ordem, Início, Lições, Biblioteca, revisão da etapa) e os 3 exercícios de toda Cena.
Uso (na pasta src/):  python3 -I tests/t65.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8865','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    ctx=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8865/index.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    for l in ('fr','it','en','de'):
        ev("l=>{Object.assign(S,{lang:l,done:{},trl:{},rvv:{},rv:{},sk:{},crv:{}});save();go('home')}",l)
        # todas as Cenas entram uma vez, na ordem; cada etapa tem Cenas, som, regra e revisão
        assert ev("()=>{const a=ETAPAS.flatMap((_,i)=>etScenes(i).map(p=>p.id));return a.length===17&&a.join()===trlScenes().map(p=>p.id).join()}"),l
        for i,n in enumerate((3,3,4,3,4)): assert ev("i=>etItems(i).map(x=>x.k).join(' ')",i)=='cena '*n+'som regra rev',(l,i)
        # seguindo sempre o «agora», percorre tudo na ordem e termina
        seq=ev("""()=>{const o=[];let g=0;while(g++<60){const n=etNow();if(!n)break;const a=etAfter(n);o.push(n.i+n.k);
            if(n.k==='rev')etMark(n.i,1);else (n.l||[n.p]).forEach(p=>S.done[S.lang+':'+p.id]=1);
            const m=etNow();if(a&&(!m||a.k!==m.k||a.i!==m.i||a.p!==m.p))o.push('ERRO');}return o}""")
        exp=[];[exp.extend([str(i)+'cena']*n+[str(i)+x for x in ('som','regra','rev')]) for i,n in enumerate((3,3,4,3,4))]
        assert seq==exp,(l,seq);ev("()=>{renderToday()}");assert '5 etapas concluídas' in pg.inner_text('#et-line')
    # progresso antigo: 5 Cenas feitas sem som nem regra → segue na etapa 2, sem voltar
    ev("()=>{Object.assign(S,{lang:'it',done:{},trl:{},rvv:{},sk:{}});trlScenes().slice(0,5).forEach(p=>S.done['it:'+p.id]=1);save();go('home')}")
    assert ev("()=>{const n=etNow();return n.i===1&&n.k==='cena'}") and 'Etapa 2 de 5' in pg.inner_text('#et-line') and 'Cena 3 de 3' in pg.inner_text('#today-sub')
    pg.click('#go-games');assert pg.locator('.et').count()==5 and pg.locator('.et[open]').count()==1 and '3 de 6 feitas' in pg.locator('.et').nth(0).inner_text()
    # nada trancado: abre a etapa 5 e entra numa Cena
    pg.locator('.et summary').nth(4).click();pg.click('[data-et="4.1"]');assert ev("()=>P.id===etScenes(4)[1].id")
    # som, regra e seguir para a próxima etapa
    ev("()=>{closeSheet();S.trl={};etScenes(1).forEach(p=>S.done['it:'+p.id]=1);save();go('home')}")
    assert pg.inner_text('#today-t')=='Um som';pg.click('#go-today');assert ev("()=>P.id")=='som-1'
    assert ev("()=>{S.done['it:som-1']=1;return nextAfter(P).page.id}")=='sons-1'
    ev("()=>go('vol')");pg.click('[data-et-skip]');assert ev("()=>etNow().i")==2 and ev("()=>S.trl['it:etapa-2'][0]")==2
    pg.reload();pg.wait_for_timeout(900);assert ev("()=>S.trl['it:etapa-2'][0]")==2,'validado no load'
    # Biblioteca: Cenas e 5 volumes; voltar leva às etapas
    ev("()=>go('vol')");pg.click('#go-lib');assert pg.locator('#s-lib [data-pick-vol]:visible').count()==6
    pg.click('#s-lib [data-pick-vol="4"]');pg.click('#s-index [data-back]');assert pg.is_visible('#s-lib');pg.click('#s-lib [data-back]');assert pg.is_visible('#s-vol')
    # os 3 exercícios, sempre nesta ordem, em toda Cena
    assert ev("""()=>['fr','it','en','de'].every(l=>{S.lang=l;return trlScenes().every(p=>{S.vol=3;startPage(p.id);const t=__cnState().ex.map(r=>r.e.t).join(' ');if(!t.startsWith('par par par som som som '))return false;
        startLesson({vol:3,page:p,cena:true,part:'ouvir'});return __cnState().ex.map(r=>r.e.t).join(' ')==='som som som traduz traduz traduz traduz'})})""")
    # 1. par errado marca só a palavra; o progresso no meio do exercício volta depois de recarregar
    ev("()=>{Object.assign(S,{lang:'it',done:{},trl:{},rvv:{},sk:{}});S.vol=3;startPage('cena-it-buongiorno');__cnGo(2)}")
    pg.click('[data-cp=l0]');pg.click('[data-cp=r1]');assert 'não combina' in pg.inner_text('#gstage')
    for i in range(5): pg.click('[data-cp=r%d]'%i);pg.click('[data-cp=l%d]'%i)
    r=ev("()=>{const x=__cnState().ex[__cnState().st[2].i];return {ok:x.ok,m:x.miss,w:x.e.l.map(w=>S.sk.it[w.w.toLowerCase()].slice(0,2).join())}}")
    assert r=={'ok':False,'m':[0],'w':['0,1','1,0','1,0','1,0','1,0']},r
    # 2. som e escrita: a tradução ajuda quem está sem áudio; mostra as sílabas depois
    ev("()=>__cnGo(5)");w=ev("()=>__cnState().ex[__cnState().st[5].i].e.w");assert w['pt'] in pg.inner_text('#gstage') and w['w'] not in pg.inner_text('#gstage').split('\n')
    pg.fill('#cn-win',w['w']);pg.press('#cn-win','Enter');assert 'Certo!' in pg.inner_text('#gstage')
    # 3. frase traduzida: compara com a da Cena, com tolerância pequena e dica
    ck=lambda a,s:ev("([a,s])=>phraseCheck(a,s)",[a,s])
    assert ck('un caffe per favore','Un caffè, per favore.')['ok'] and ck('buon giorno','Buongiorno!')['ok'] and ck('il camerere arriva','Il cameriere arriva')['ok']
    assert not ck('la caffè','Il caffè')['ok'] and not ck('sono stanca','Sono stanco')['ok'] and not ck('gate 12','Gate 14')['ok'] and not ck('','Ciao a te')['ok']
    ev("()=>{trlMark(P,3);startLesson(trlRef(P,2));__cnGo(4)}");s=ev("()=>__cnState().ex[__cnState().st[4].i].e");assert s['pt'] in pg.inner_text('#gstage') and s['s'] not in pg.inner_text('#gstage')
    pg.click('#cn-oshow');assert '·' in pg.inner_text('.cn-dica');pg.fill('#cn-win',s['s']);pg.click('#cn-wok');assert 'Certo!' in pg.inner_text('#gstage') and ev("()=>__cnState().pts")==0
    # revisão da etapa: os 3 exercícios; acertar palavra não vencida não adianta a fila; no fim marca a etapa
    ev("()=>{closeSheet();go('home');S.rvv={};const k=etWords(0);k.forEach(x=>S.rvv[x]=[Date.now()+9e8,2,0]);window.__a=JSON.stringify(S.rvv);etReview(0)}");fs=[]
    for i in range(12):
        c=ev("()=>{const c=__ciclo().cur;return {f:c.f,a:c.a,w:c.e.w}}");fs.append(c['f'])
        if c['f']==0: pg.click('[data-cic-opt="%d"]'%c['a'])
        else: pg.fill('#cic-in',c['w']);pg.press('#cic-in','Enter')
        assert 'Certo!' in pg.inner_text('#sheet'),c
        pg.click('#cic-next')
    assert fs==[0]*5+[4]*4+[5]*3,fs
    assert '12 de 12' in pg.inner_text('#sheet') and ev("()=>JSON.stringify(S.rvv)===__a&&S.trl['it:etapa-1'][0]===1")
    # fechar no meio não marca; a revisão comum continua com as formas de sempre
    ev("()=>{closeSheet();etReview(1);closeSheet()}");assert ev("()=>!S.trl['it:etapa-2']")
    # Treino: só revisão, e frases das Cenas já feitas
    ev("()=>openTrainMenu()");pg.click('#train-trad');assert ev("()=>__ciclo().n===5&&__ciclo().cur.f===5");pg.click('#sheet-close')
    # nada passa da largura
    for w in (320,390,1280):
        pg.set_viewport_size({'width':w,'height':800})
        for x in ('home','vol','lib','books'):
            ev("s=>go(s)",x);pg.wait_for_timeout(60);r=ev("s=>{const e=document.querySelector('#s-'+s+' .scroll');return e.scrollWidth-e.clientWidth}",x);assert r<=1,(w,x,r)
        ev("()=>{S.vol=3;startPage('cena-it-buongiorno');__cnGo(2)}");r=ev("()=>document.documentElement.scrollWidth-innerWidth");assert r<=0,(w,r)
    assert not errs,errs;print('t65 ok');b.close()
finally: srv.terminate()
