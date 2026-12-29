"""Testa (v1.78; v1.90): Cenas do dia a dia (todas as cenas dos 4 idiomas; exercícios intercalados, escrever, ouvir, diálogo com escolha, estrutura).
Uso (na pasta src/):  python3 -I tests/t49.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8789','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
import sys
def solve(pg,wrong=False):
    """responde o exercício da tela (certo, ou errado de propósito)"""
    e=pg.evaluate("()=>{const c=__cnState(),r=c.ex[c.st[c.i].i];return {t:r.e.t,ans:r.ans,s:r.e.s||'',pt:r.e.pt||'',n:r.e.t==='par'?r.e.l.length:0,w:r.e.w?(r.e.w.a?(r.e.w.a==\"l'\"?\"l'\"+r.e.w.w:r.e.w.a+' '+r.e.w.w):r.e.w.w):''}}")
    if e['t']=='ordenar':
        ws=e['s'].split(' ')
        if wrong: ws=ws[::-1]
        for w in ws:
            idx=pg.evaluate("([w])=>{const c=__cnState(),r=c.ex[c.st[c.i].i];for(let k=0;k<r.tk.length;k++){if(r.tk[k]===w&&r.pick.indexOf(k)<0)return k}return -1}",[w])
            assert idx>=0;pg.click('[data-ct="%d"]'%idx)
        pg.click('#cn-check')
    elif e['t']=='par':
        if wrong:
            pg.click('[data-cp="l0"]');pg.click('[data-cp="r1"]')
        for i in range(e['n']): pg.click('[data-cp="l%d"]'%i);pg.click('[data-cp="r%d"]'%i)
    elif e['t']=='traduz':
        pg.fill('#cn-win','xyz' if wrong else e['s']);pg.click('#cn-wok')
    elif e['t'] in ('escrever','som'):
        pg.fill('#cn-win','xyz' if wrong else e['w']);pg.click('#cn-wok')
    else:
        pg.click('[data-cn="%d"]'%(((e['ans']+1)%len(pg.locator('[data-cn]').all())) if wrong else e['ans']))
    return e
def run(pg,K,CID,LG='fr'):
    d0=pg.evaluate('([l,k])=>__cenaData[l][k]',[LG,K])
    pg.evaluate("()=>{S.vol=3;S.lang='%s';S.done={};S.rvv={};S.sk=S.sk||{};save();closeSheet();startPage('cena-%s-%s')}"%(LG,LG,CID));pg.wait_for_timeout(300)
    txt=pg.inner_text('#gstage');assert d0['t'] in txt
    st=pg.evaluate("()=>__cnState().st.map(s=>s.k)")
    assert st[0]=='cena' and st[1]=='palavras' and st[-1]=='fim' and st.count('ex')==7+d0['ex'].__len__()-sum(x['t']=='ver' for x in d0['ex']),(CID,st)
    # exercícios intercalados: há exercício entre «palavras» e «frases» e entre «frases» e «dlg»
    assert st.index('ex')<st.index('frases')<max(i for i,k in enumerate(st) if k=='ex'),st
    types=pg.evaluate("()=>__cnState().ex.map(r=>r.e.t)")
    assert types[:6]==['par']*3+['som']*3 and 'ouvir' in types and 'ver' not in types,types
    seen='';n_ex=0;pts=0;wrong_done=False
    while True:
        k=pg.evaluate("()=>{const c=__cnState();return c.st[c.i].k}")
        seen+=pg.inner_text('#gstage')+'\n'
        if k=='fim': break
        if k=='dlg':
            # diálogo com escolha: responde até acabar (1ª opção errada se houver, para testar o aviso)
            first=True
            while pg.locator('[data-cnd]').count():
                opts=pg.locator('[data-cnd]').all_inner_texts()
                i=pg.evaluate("()=>{const c=__cnState();for(let i=0;i<c.c.dlg.length;i++)if(c.c.dlg[i][0]==='c'&&c.dl[i]===undefined)return i;return -1}")
                right=pg.evaluate("(i)=>__cnState().c.dlg[i][1]",i)
                j=opts.index(right)
                if first and len(opts)>1: j=(j+1)%len(opts)
                pg.click('[data-cnd="%d|%d"]'%(i,j));pg.wait_for_timeout(60)
                if first: assert 'Aqui cabe melhor' in pg.inner_text('#gstage');first=False
            assert pg.locator('[data-cnr]').count()>=4
            pg.click('[data-cnr]')
        if k=='ex':
            e=pg.evaluate("()=>{const c=__cnState(),r=c.ex[c.st[c.i].i];return {t:r.e.t,pt:r.e.pt||''}}")
            if e['pt'] and e['t'] not in ('ordenar','ouvir'): assert e['pt'] not in pg.inner_text('#gstage'),('tradução antes',e)
            w=(n_ex==2)
            solve(pg,w);n_ex+=1;pts+=0 if w else 1
        pg.click('#cn-next');pg.wait_for_timeout(80)
    assert 'Conferido' in seen and 'sem fonte conferida' in seen,'rótulos de fonte'
    assert pg.evaluate("()=>__cnState().pts")==pts,(pg.evaluate("()=>__cnState().pts"),pts)
    if pg.evaluate("([l,id])=>!!__cnEstr[l+':'+id]",[LG,CID]): assert 'Estrutura desta cena' in seen
    pg.click('#cn-next');pg.wait_for_timeout(300)
    assert 'Cena concluída' in pg.inner_text('#sheet-title')
    assert pg.evaluate("()=>S.done['%s:cena-%s-%s']"%(LG,LG,CID))==1
    # v1.90: todas as palavras da cena estão no vocabulário, e as praticadas entram na revisão
    miss=pg.evaluate("([l,k])=>{const ix=vIdx()[l];return __cenaData[l][k].words.filter(w=>!ix[w.w.toLowerCase()]).map(w=>w.w)}",[LG,K])
    assert not miss,('fora do vocabulário',miss)
    voc=pg.evaluate("([l,k])=>__cenaData[l][k].words.map(w=>w.w.toLowerCase())",[LG,K])
    assert pg.evaluate("([l,v])=>v.every(w=>S.rvv[l+':v|'+w])",[LG,voc]),'palavras da cena na revisão'
    assert pg.evaluate("(id)=>lessonPath().some(x=>x.page.id===id)","cena-%s-%s"%(LG,CID))
    pg.evaluate("()=>document.querySelectorAll('#sheet details').forEach(d=>d.open=true)")
    if pg.locator('[data-cngram]').count():
        pg.click('[data-cngram]');pg.wait_for_timeout(300)
        assert pg.evaluate("()=>P&&P.type!=='cena'&&GRAMTYPES.indexOf(P.type)>=0"),'Estrutura abre a gramática'
    elif pg.locator('[data-cnmore]').count():
        pg.click('[data-cnmore]');pg.wait_for_timeout(300)
        assert pg.evaluate("()=>P&&P.type!=='cena'"),'Praticar mais abre uma lição do tema'
    pg.evaluate("()=>{closeSheet();go('home')}")
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844}).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8789/index.html');pg.wait_for_timeout(1200)
    info=pg.evaluate("()=>({fr:VOLUME3.pages.filter(p=>p.type==='cena'&&p.langs[0]==='fr').length,it:VOLUME3.pages.filter(p=>p.type==='cena'&&p.langs[0]==='it').length,en:VOLUME3.pages.filter(p=>p.type==='cena'&&p.langs[0]==='en').length})")
    assert info['fr']>=2 and info['it']>=2 and info['en']>=2,info
    for LG in ['fr','it','en','de']:
     ids=pg.evaluate("(l)=>__cenaData[l].map(c=>c.id)",LG)
     for k,cid in enumerate(ids):
      d=pg.evaluate("([l,k])=>__cenaData[l][k]",[LG,k])
      if d.get('off') or d.get('serie'): continue  # séries: t55
      assert len(d['words'])==14 and len(d['ex'])==8 and len(d['legend'])==6,cid
      assert pg.evaluate("([l,id])=>!!__cnEstr[l+':'+id]",[LG,cid]),('falta a estrutura da cena',LG,cid)
      assert d.get('img') and len(d.get('pins',[]))==6,('falta imagem',LG,cid)
      assert os.path.exists(os.path.join(root,'img','cenas',d['img']+'.webp')),d['img']
      for w in d['words']:
        if w['d'].startswith('img:'): assert os.path.exists(os.path.join(root,'img','d',w['d'][4:]+'.webp')),w
      run(pg,k,cid,LG)
    # a trilha começa pela cena de cumprimentos de cada idioma
    for LG in ['fr','it','en','de']:
      f=pg.evaluate("(l)=>{S.lang=l;S.done={};S.sk={};S.rvv={};save();return lessonPath().find(eligible).page.id}",LG)
      assert f.startswith('cena-'+LG+'-'),(LG,f)
    print('ok t49 errs',errs);assert not errs,errs
    b.close()
finally:
    srv.terminate()
