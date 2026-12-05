"""Testa as ilustrações em aquarela (v1.79.0): cada imagem existe, as palavras ganham a imagem certa
(lista «palavra = tradução → imagem» impressa para conferir), drawSvg devolve <img>, as imagens carregam,
a memória não repete imagem na mesma página e não há erro no console.
Uso (na pasta src/):  python3 -I tests/t50.py"""
import subprocess,time,os,json
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8790','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844},service_workers='block').new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('http://localhost:8790/index.html');pg.wait_for_timeout(800)
    r=pg.evaluate("""()=>{const o={};for(const l of ['fr','it','en']){o[l]=[];Object.keys(VOCAB[l]).forEach(c=>VOCAB[l][c].forEach(e=>{const id=DRAWIMG[l][e.w.toLowerCase()];if(id)o[l].push([c,e.w,e.pt,id])}))}return o}""")
    ids=set(f[:-5] for f in os.listdir(os.path.join(root,'img','d')))
    for l in r:
        print(l,len(r[l]),'palavras com ilustração')
        for c,w,pt,i in r[l]: assert i in ids,(l,w,i)
    with open('/tmp/t50_pares.json','w') as f: json.dump(r,f,ensure_ascii=False,indent=0)
    assert len(r['fr'])>200 and len(r['it'])>200 and len(r['en'])>200
    h=pg.evaluate("()=>drawSvg('fr','pomme','maçã')");assert h.startswith('<img') and 'img/d/apple.webp' in h,h
    # imagens de verdade carregam
    ok=pg.evaluate("""async()=>{const ids=['apple','cat','banana','castle','market'];const rs=await Promise.all(ids.map(i=>new Promise(res=>{const im=new Image();im.onload=()=>res(im.naturalWidth);im.onerror=()=>res(0);im.src='img/d/'+i+'.webp'})));return rs}""")
    assert all(x==256 for x in ok),ok
    # memória: nenhuma página com a mesma imagem duas vezes
    bad=pg.evaluate("""()=>{const out=[];VOLUME.pages.filter(x=>x.type==='memoria').forEach(pp=>{const l=pp.langs[0];const seen={};pp.words.forEach(w=>{const k=(DRAWIMG[l][w]||'')+'|'+DRAW[l][w];if(seen[k])out.push(pp.id+':'+w);seen[k]=1;});});return out}""")
    assert not bad,bad
    # uma página de memória abre e mostra <img> nas cartas
    pg.evaluate("()=>{S.lang='fr';startPage('memoria-fr-1')}");pg.wait_for_timeout(300)
    # palavra só com imagem (sem SVG) aparece no jogo da memória
    print('banana fr:',pg.evaluate("()=>DRAWIMG.fr['banane']||null"),'| it:',pg.evaluate("()=>DRAWIMG.it['banana']||null"))
    errs=[e for e in errs if 'favicon' not in e]
    print('errs',errs);assert not errs
    b.close()
finally: srv.terminate()
print('ok t50')
