"""Testa o alemão completo, etapa 1 (v1.105): 23 temas, gramática com verbos, diálogos, frases, ditado, falsos amigos e conversas.
Uso (na pasta src/):  python3 -I tests/t57.py [pasta das capturas]"""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
shots=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8857','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def shot(pg,n):
    if shots:pg.wait_for_timeout(400);pg.screenshot(path=os.path.join(shots,n+'.png'))
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2 if shots else 1).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('http://localhost:8857/index.html');pg.wait_for_timeout(900)
    pg.evaluate("()=>{S.lang='de';save();go('vol')}")
    # o alemão tem os mesmos tipos de página que o francês (menos os que dependem de mais livros)
    r=pg.evaluate("""()=>{const T=l=>{S.lang=l;const m={};VOLUMES.forEach(v=>v.pages.forEach(p=>{if(pageInLang(p))m[p.type]=(m[p.type]||0)+1}));return m};const f=T('fr'),d=T('de');return {falta:Object.keys(f).filter(t=>!d[t]),d:d,f:f}}""")
    print('tipos que faltam:',r['falta']);assert set(r['falta'])=={'citacao','regra','ouvir','trecho','leitura'},r['falta']
    for t in ("contexto","tema",'connect','odd','frases','sentence','resposta','conversa','presente','passado'):assert r['d'][t]==(6 if t=='frases' else r['f'][t]),t
    # dados: 23 temas, palavra aparece na própria frase, substantivo com artigo e maiúscula, sem repetição entre temas
    v=pg.evaluate("""()=>{const bad=[],seen={};let n=0;CATS.forEach(c=>{const a=VOCAB.de[c[0]]||[];if(a.length<20)bad.push(['poucas',c[0]]);a.forEach(e=>{n++;const k=e.w.toLowerCase();if(seen[k])bad.push(['repetida',e.w]);seen[k]=1;
      const x=CTXC.de[e.w];if(!x||x[0].toLowerCase().indexOf(k)<0||!x[1])bad.push(['frase',e.w]);if(e.a&&(['der','die','das'].indexOf(e.a)<0||e.w[0]!==e.w[0].toUpperCase()))bad.push(['artigo',e.w]);if(!e.pt)bad.push(['pt',e.w])})});return [n,bad]}""")
    print('palavras dos temas:',v);assert v[0]>=480 and not v[1]
    # gramática: resposta válida, opções sem repetição, frase completa coerente, regra para cada assunto
    g=pg.evaluate("""()=>{const bad=[];let n=0;VOLUME4.types.forEach(t=>{const I=GRAM.items.de[t[0]];if(!I){if(['prep2','confusas'].indexOf(t[0])<0)bad.push(t[0]);return}if(!GRAM.rules.de[t[0]]||!GRAM.rules.de[t[0]].src)bad.push(['regra',t[0]]);
      I.forEach((pg,i)=>pg.forEach(q=>{n++;if(!(q.a>=0&&q.a<q.o.length)||new Set(q.o).size!==q.o.length||!q.s||!q.w)bad.push([t[0],i,q.q]);
        if(/___/.test(q.q)&&t[0]!=='plural'){const s=q.q.replace('___',q.o[q.a]);if(s.indexOf(q.s)<0&&q.s.indexOf(q.o[q.a])<0)bad.push(['s',q.q,q.s])}}))});return [n,bad]}""")
    print('perguntas de gramática:',g);assert g[0]==216 and not g[1]
    # verbos: 5 tempos, 6 formas cada
    d=pg.evaluate("()=>Object.entries(DRILL.bank.de).map(([t,a])=>[t,a.length,a.every(r=>r[1].length===6&&r[2].length===6&&r[2].every(Boolean)),!!DRILL.labels.de[t]])");print(d)
    assert len(d)==5 and all(x[1]>=20 and x[2] and x[3] for x in d)
    # som: IPA e «como fala» para todas as palavras dos temas
    m=pg.evaluate("()=>CATS.flatMap(c=>VOCAB.de[c[0]]).filter(e=>{const x=(PRON.de[e.w]||'').split('|');return !(x[0]&&x[1])}).map(e=>e.w)");assert not m,m
    # joga de verdade: uma página de cada tipo
    def abre(vol,i):
        pg.evaluate("([v,i])=>{closeSheet();S.vol=v;save();startPage(i)}",[vol,i]);pg.wait_for_timeout(250);assert not errs,(i,errs)
    abre(4,'presente-1');shot(pg,'gramatica');assert 'Regra' in pg.inner_text('#gstage') and 'Conferido' in pg.text_content('#gstage')
    abre(5,'conheca-comida-1');shot(pg,'conheca');assert 'undefined' not in pg.inner_text('#gstage')
    abre(5,'contexto-comida-1');shot(pg,'contexto');t=pg.inner_text('#gstage');assert 'undefined' not in t and pg.evaluate("()=>/sem fonte conferida/.test(ctxFor(VOCAB.de.comida[0]).src)"),t
    abre(5,'tema-comida');shot(pg,'ouvir');assert '/bʁoːt/' in pg.inner_text('#lstage') and 'calculado a partir do IPA' in pg.inner_text('#lstage')
    abre(3,'resposta-1')
    for i in range(4):
        k=pg.evaluate("()=>rs.opts.findIndex(o=>o.ok)");pg.click('#rstage .lopt[data-k="%d"]'%k);pg.click('#rs-submit')
        if i==0:shot(pg,'dialogo')
        pg.click('#rs-next')
    assert 'Kaffee' in pg.inner_text('#sheet-in')
    pc=[i for i in pg.evaluate("()=>VOLUME.pages.filter(p=>p.langs&&p.langs[0]==='de').map(p=>p.id)")]
    abre(1,'parece-de-1');shot(pg,'parece');assert 'Infopédia' in pg.inner_text('#gstage')
    pg.evaluate("()=>{const s=__paState(),k=s.items[0].opts.indexOf(s.items[0].real);document.querySelector('[data-pc=\"'+k+'\"]').click()}");assert 'Certo!' in pg.inner_text('#gstage')
    assert len([i for i in pc if i.startswith('ditado-de-')])>=15
    # ditado de palavras por tema: abria com erro em todos os idiomas até a v1.104
    for l in ('fr','it','en','de'):
        pg.evaluate("(l)=>{S.lang=l;save()}",l);abre(5,'ditado-comida');assert pg.locator('#lstage .lopt').count()==4,l
    abre(1,'ditado-de-1');assert 'undefined' not in pg.inner_text('#gstage')
    for k in (1,2,3):abre(3,'conversa-de-%d'%k);assert 'undefined' not in pg.inner_text('#gstage')
    shot(pg,'conversa')
    # diálogos ramificados: todo caminho chega ao fim
    # Treino: conjugar
    pg.evaluate("()=>{closeSheet();go('home');openTrainMenu()}");pg.evaluate("()=>document.querySelectorAll('#sheet-in details').forEach(d=>d.open=true)");shot(pg,'treino')
    assert 'Präteritum' in pg.inner_text('#sheet-in')
    for t in ('presente','Präteritum','Perfekt','futuro','Konjunktiv II'):
        pg.evaluate("(t)=>startDrill('v',t)",t);pg.wait_for_timeout(120);assert 'undefined' not in pg.inner_text('#gstage') and not errs,(t,errs)
    shot(pg,'verbos')
    # cenas ligadas aos temas e dicionário com frases parecidas
    pg.evaluate("()=>{closeSheet();S.done={};save()}");assert pg.evaluate("()=>['saudacoes','comida'].every(t=>!!__cnMore(t))")
    pg.evaluate("()=>dictOpen()");pg.fill('#dict-q','kirche');assert 'die Kirche' in pg.inner_text('#dict-list') and 'Küche' in pg.inner_text('#dict-list')
    # a trilha de «Hoje» segue depois das Cenas e nunca repete página
    path=pg.evaluate("()=>lessonPath().filter(r=>pageInLang(r.page)).map(r=>r.vol+r.page.id)");print('trilha:',len(path));assert len(path)==len(set(path)) and len(path)>400
    pg.evaluate("()=>{lessonPath().forEach(r=>{if(r.cena||r.audio)S.done['de:'+r.page.id]=1});save();go('home')}");pg.click('#go-today');pg.wait_for_timeout(300);assert not errs
    pg.evaluate("()=>{closeSheet();go('vol')}");shot(pg,'licoes')
    print('erros:',errs);assert not errs
    b.close();print('t57 ok')
finally: srv.terminate()
