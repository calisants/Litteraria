"""Testa (v1.78): Cenas do dia a dia (francês, Au café).
Uso (na pasta src/):  python3 -I tests/t49.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8789','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
import sys
def run(pg,K,CID,LG='fr'):
    d0=pg.evaluate('([l,k])=>__cenaData[l][k]',[LG,K])
    # toda palavra do cartão tem fonte e há rótulo honesto na tela
    pg.evaluate("()=>{S.vol=3;S.lang='%s';S.done={};S.sk=S.sk||{};save();closeSheet();startPage('cena-%s-%s')}"%(LG,LG,CID));pg.wait_for_timeout(300)
    sk0=pg.evaluate("()=>JSON.stringify(S.sk)")
    txt=pg.inner_text('#gstage');assert d0['t'] in txt
    seen=''
    # passos antes dos exercícios (cena, palavras, frases, diálogo, cuidado)
    for i in range(5):
        seen+=pg.inner_text('#gstage')+'\n';pg.click('#cn-next');pg.wait_for_timeout(120)
    assert 'Conferido' in seen and 'sem fonte conferida' in seen,'rótulos de fonte'
    # diálogo: tradução escondida até tocar
    pg.evaluate("()=>{S.vol=3;closeSheet();startPage('cena-%s-%s')}"%(LG,CID));pg.wait_for_timeout(200)
    for i in range(3): pg.click('#cn-next');pg.wait_for_timeout(100)
    assert pg.locator('[data-cnr]').count()>=4
    first=pg.evaluate("()=>__cenaData.%s[%d].dlg[0][2]"%(LG,K))
    assert first not in pg.inner_text('#gstage')
    pg.click('[data-cnr]');assert first in pg.inner_text('#gstage')
    for i in range(2): pg.click('#cn-next');pg.wait_for_timeout(100)
    # exercícios: sem tradução à vista antes da resposta; erra o 3º de propósito
    for i in range(8):
        e=pg.evaluate("()=>{const c=__cnState(),r=c.ex[c.st[c.i].i];return {t:r.e.t,ans:r.ans,s:r.e.s,pt:r.e.pt}}")
        if e["pt"] and e["t"]!="ordenar": assert e['pt'] not in pg.inner_text('#gstage'),('tradução antes',i)
        if e['t']=='ordenar':
            for w in e['s'].split(' '):
                idx=pg.evaluate("([w])=>{const c=__cnState(),r=c.ex[c.st[c.i].i];for(let k=0;k<r.tk.length;k++){if(r.tk[k]===w&&r.pick.indexOf(k)<0)return k}return -1}",[w])
                assert idx>=0;pg.click('[data-ct="%d"]'%idx)
            pg.click('#cn-check')
        else:
            pg.click('[data-cn="%d"]'%(e['ans'] if i!=2 else (e['ans']+1)%4))
        pg.click('#cn-next');pg.wait_for_timeout(100)
    assert pg.evaluate("()=>__cnState().pts")==7
    pg.click('#cn-next');pg.wait_for_timeout(300)
    assert 'Cena concluída' in pg.inner_text('#sheet-title')
    assert pg.evaluate("()=>S.done['%s:cena-%s-%s']"%(LG,LG,CID))==1
    # v1.82: só palavras do vocabulário do app entram em S.sk e na fila de revisão
    bad=pg.evaluate("([s0])=>{const a=JSON.parse(s0)[S.lang]||{},b=S.sk[S.lang]||{},ix=vIdx()[S.lang];return Object.keys(b).filter(k=>!(k in a)&&!ix[k])}",[sk0])
    assert not bad,('S.sk com palavra fora do vocabulário',bad)
    voc=pg.evaluate("([l,k])=>{const ix=vIdx()[l];return __cenaData[l][k].words.filter(w=>ix[w.w.toLowerCase()]).map(w=>w.w.toLowerCase())}",[LG,K])
    if voc: assert pg.evaluate("([l,v])=>v.every(w=>S.rvv[l+':v|'+w])",[LG,voc]),'palavras da cena na revisão'
    # na trilha Hoje/Próximo
    assert pg.evaluate("(id)=>lessonPath().some(x=>x.page.id===id)","cena-%s-%s"%(LG,CID))
    # «Praticar mais este tema»
    if pg.locator('[data-cnmore]').count():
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
    for LG in ['fr','it','en']:
     ids=pg.evaluate("(l)=>__cenaData[l].map(c=>c.id)",LG)
     for k,cid in enumerate(ids):
      d=pg.evaluate("([l,k])=>__cenaData[l][k]",[LG,k])
      if d.get('off'): continue
      assert len(d['words'])==14 and len(d['ex'])==8 and len(d['legend'])==6,cid
      assert d.get('img') and len(d.get('pins',[]))==6,('falta imagem',LG,cid)
      assert os.path.exists(os.path.join(root,'img','cenas',d['img']+'.webp')),d['img']
      for w in d['words']:
        if w['d'].startswith('img:'): assert os.path.exists(os.path.join(root,'img','d',w['d'][4:]+'.webp')),w
      run(pg,k,cid,LG)
    # a trilha começa pela cena de cumprimentos de cada idioma
    for LG in ['fr','it','en']:
      f=pg.evaluate("(l)=>{S.lang=l;S.done={};S.sk={};S.rvv={};save();return lessonPath().find(eligible).page.id}",LG)
      assert f.startswith('cena-'+LG+'-'),(LG,f)
    print('ok t49 errs',errs);assert not errs,errs
    b.close()
finally:
    srv.terminate()
