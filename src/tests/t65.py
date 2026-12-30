"""Testa (v1.111): o caminho em 6 etapas (ordem, Início, Lições, Biblioteca, revisão da etapa) e os 3 exercícios de toda Cena.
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
    NC=(3,3,3,3,3,2)
    for l in ('fr','it','en','de'):
        ev("l=>{Object.assign(S,{lang:l,done:{},trl:{},rvv:{},rv:{},sk:{},crv:{}});save();go('home')}",l)
        # todas as Cenas entram uma vez, na ordem; cada uma tem som e gramática próprios, sem repetir
        assert ev("()=>{const a=ETAPAS.flatMap((_,i)=>etScenes(i).map(p=>p.id));return a.length===17&&a.join()===trlScenes().map(p=>p.id).join()}"),l
        for i,n in enumerate(NC): assert ev("i=>etItems(i).map(x=>x.k).join(' ')",i)=='cena '*n+'rev',(l,i)
        r=ev("()=>trlScenes().map(p=>[somOf(p).map(x=>x.id),gramOf(p).map(x=>x.id),etSom(p),etGram(p)])")
        so=[x for a in r for x in a[0]];gr=[x for a in r for x in a[1]]
        assert all(a[0] and len(a[1])==1 and a[2] and a[3] for a in r) and len(set(so))==len(so)==18 and len(set(gr))==17,(l,r)
        assert sum(x.startswith('som-') for x in so)==ev("()=>SOM[S.lang].length") and so[:3]==['alfabeto-1','alfabeto-2','som-1'],(l,so)
        # seguindo sempre o «agora», percorre tudo na ordem e termina
        seq=ev("""()=>{const o=[];let g=0;while(g++<60){const n=etNow();if(!n)break;o.push(n.i+n.k);if(n.k==='rev')etMark(n.i,1);else S.done[S.lang+':'+n.p.id]=1;}return o}""")
        exp=[];[exp.extend([str(i)+'cena']*n+[str(i)+'rev']) for i,n in enumerate(NC)]
        assert seq==exp,(l,seq);ev("()=>{renderToday()}");assert '6 etapas concluídas' in pg.inner_text('#et-line')
    # progresso antigo: Cenas feitas continuam feitas e nada volta atrás; página de som ou de gramática já feita vale como passo feito
    ev("()=>{Object.assign(S,{lang:'it',done:{},trl:{},rvv:{},sk:{}});trlScenes().slice(0,5).forEach(p=>S.done['it:'+p.id]=1);const u=trlScenes()[1];S.trl['it:'+u.id]=[15,5];save();go('home')}")
    assert ev("()=>{const n=etNow();return n.i===1&&n.p===trlScenes()[5]&&etDone(0)&&!trlPending()}") and 'Etapa 2' in pg.inner_text('#et-line') and 'Cena 3 de 3' in pg.inner_text('#today-sub')
    assert ev("()=>{const p=trlScenes()[5];S.trl['it:'+p.id]=[1,1];S.done['it:'+somOf(p)[0].id]=1;const s=TRL_STEPS[trlStep(p)][0];delete S.trl['it:'+p.id];return s}")==2
    # Lições: 6 linhas com nível, um só botão, sem lista de regras; tudo cabe sem rolar
    pg.click('#go-games');assert pg.locator('.et-r').count()==6 and pg.locator('#s-vol .btn.primary').count()==1 and pg.locator('.et-r.ok').count()==1
    assert [x.strip() for x in pg.locator('.et-lv').all_inner_texts()]==['A1','A1','A2','A2','B1','B2']
    assert ev("()=>{const e=document.querySelector('#s-vol .scroll');return e.scrollHeight<=e.clientHeight}")
    # nada trancado: abre a etapa 6 e entra na 2ª Cena; voltar da lição leva à etapa
    pg.locator('.et-r').nth(5).click();assert pg.inner_text('#et-title')=='Com outras pessoas' and pg.locator('#et-list>*').count()==3 and pg.locator('#et-list .btn.primary').count()==1
    pg.click('[data-et="5.1"]');assert ev("()=>P.id===etScenes(5)[1].id&&__cnPart==='palavras'")
    pg.click('#s-game [data-back]');assert pg.is_visible('#s-etapa') and pg.inner_text('#et-title')=='Com outras pessoas'
    # a revisão fecha a etapa; quem prefere pode abrir outra Cena
    ev("()=>{S.trl={};etScenes(1).forEach(p=>S.done['it:'+p.id]=1);save();go('home')}")
    assert pg.inner_text('#today-t')=='Revisão da etapa';ev("()=>{etMark(1,1);save()}")
    pg.reload();pg.wait_for_timeout(900);assert ev("()=>S.trl['it:etapa-2'][0]")==1,'validado no load'
    # Por assunto: 5 linhas; a gramática na ordem do caminho; voltar leva a Praticar
    ev("()=>go('vol')");pg.click('#go-train');pg.click('#go-lib');assert pg.locator('#s-lib [data-pick-vol]:visible').count()==5 and 'Volume' not in pg.inner_text('#s-lib')
    pg.click('#s-lib [data-pick-vol="4"]');assert ev("()=>VOLUME4.types.slice(0,17).map(t=>t[0]).join()===GRAMCENA.join()") and 'Volume' not in pg.inner_text('#s-index')
    pg.click('#s-index [data-back]');assert pg.is_visible('#s-lib');pg.click('#s-lib [data-back]');assert pg.is_visible('#s-praticar')
    # idioma
    pg.click('#go-games');pg.click('#go-lang');pg.click('[data-pick-lang=fr]');assert pg.is_visible('#s-vol') and 'Français' in pg.inner_text('#go-lang') or 'Francês' in pg.inner_text('#go-lang')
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
    ev("()=>{trlMark(P,3);startLesson(trlRef(P,4));__cnGo(4)}");s=ev("()=>__cnState().ex[__cnState().st[4].i].e");assert s['pt'] in pg.inner_text('#gstage') and s['s'] not in pg.inner_text('#gstage')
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
    assert '12 de 12' in pg.inner_text('#sheet') and ev("()=>JSON.stringify(S.rvv)===__a&&S.trl['it:etapa-1'][0]===2")
    # fechar no meio não marca; a revisão comum continua com as formas de sempre
    ev("()=>{closeSheet();etReview(1);closeSheet()}");assert ev("()=>!S.trl['it:etapa-2']")
    # Treino: só revisão, e frases das Cenas já feitas
    ev("()=>openTrainMenu()");pg.click('#train-trad');assert ev("()=>__ciclo().n===5&&__ciclo().cur.f===5");pg.click('#sheet-close')
    # nada passa da largura
    for w in (320,390,1280):
        pg.set_viewport_size({'width':w,'height':800})
        for x in ('home','vol','etapa','lib','books'):
            ev("s=>go(s)",x);pg.wait_for_timeout(60);r=ev("s=>{const e=document.querySelector('#s-'+s+' .scroll');return e.scrollWidth-e.clientWidth}",x);assert r<=1,(w,x,r)
        ev("()=>{S.vol=3;startPage('cena-it-buongiorno');__cnGo(2)}");r=ev("()=>document.documentElement.scrollWidth-innerWidth");assert r<=0,(w,r)
    assert not errs,errs;print('t65 ok');b.close()
finally: srv.terminate()
