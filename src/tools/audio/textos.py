"""Lista os textos que o app fala (v1.113). Uso:  python3 -I tools/audio/textos.py <saida.json>   (na pasta src/, com ../index.html montado)
Saída: {idioma:[[texto, voz, tipo, chave do arquivo]]}; voz "p" = palavras e suas falas, "f" = frases e falas da outra pessoa.
Ficam de fora, com a voz do aparelho: nomes das letras (ALFA), livros inteiros e o que ela mesma digita."""
import json,os,sys
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));html=open(os.path.join(here,'..','..','..','index.html'),encoding='utf8').read()
for a,b in (('const CENAS={fr:','const CENAS=window.__CENAS={fr:'),('const FA={','const FA=window.__FA={'),('const DL={','const DL=window.__DL={'),('const TESTE={','const TESTE=window.__TESTE={')):
    assert html.count(a)==1,a;html=html.replace(a,b)
JS="""()=>{const out={};for(const l of ['fr','it','en','de']){const m=new Map(),W=(t,v,k)=>{if(typeof t!=='string')return;t=spoken(t);if(!t||m.has(t)||/^«Che io mangi»/.test(t))return;m.set(t,[v,k]);};
 const all=Object.values(VOCAB[l]||{}).flat();all.forEach(e=>W(full(e),'p','palavra'));
 (SONS[l]||[]).flat().forEach(r=>r.split('||').forEach(x=>W(x.split('|')[0],'p','som')));
 (FALA[l]||[]).flat().forEach(r=>W(r.split('|')[0],'p','som'));
 (SOM[l]||[]).forEach(g=>g.w.forEach(w=>W(w[0].replace(/[\\[\\]]/g,''),'p','som')));
 (DIF[l]||[]).forEach(g=>g.w.forEach(w=>W(w[0].replace(/[\\[\\]]/g,''),'p','som')));
 (PARES[l]||[]).forEach(r=>{W(r[0],'p','palavra');W(r[2],'p','palavra');});
 (__FA[l]||[]).forEach(r=>W(r[0],'p','palavra'));
 (window.__CENAS[l]||[]).forEach(c=>{if(c.off)return;(c.legend||[]).forEach(x=>W(x[1],'p','palavra'));(c.words||[]).forEach(w=>W(full(w),'p','palavra'));
  (c.dlg||[]).forEach(d=>W(d[1],d[0]==='c'?'p':'f','frase'));(c.phrases||[]).forEach(p=>W(Array.isArray(p)?p[0]:p.fr||p.s,'f','frase'));(c.txt||[]).forEach(p=>W(p[0],'f','frase'));
  (c.ex||[]).forEach(e=>{W(e.fr,'f','frase');W(e.s&&e.s.indexOf('___')<0&&e.t!=='situacao'?e.s:null,'f','frase');});});
 (FRASES[l]||[]).flat().forEach(x=>W(x.s,'f','frase'));(DIALOGS[l]||[]).forEach(d=>d.forEach((x,i)=>W(x.s,i%2?'f':'p','frase')));
 [typeof EX!=='undefined'?EX[l]:0,CTXC[l]].forEach(o=>Object.values(o||{}).forEach(x=>W(x[0],'f','frase')));
 Object.keys(BOOKFRASES).forEach(b=>{const k=BOOKS.find(x=>x.id===b);if(k&&k.lang===l)BOOKFRASES[b].flat().forEach(x=>W(x.s,'f','frase'));});
 Object.keys(BOOKREAD).forEach(b=>{const k=BOOKS.find(x=>x.id===b);if(k&&k.lang===l)BOOKREAD[b].forEach(r=>r.segs.forEach(x=>W(x.s,'f','frase')));});
 if(typeof BOOKEXP!=='undefined')Object.keys(BOOKEXP).forEach(b=>{const k=BOOKS.find(x=>x.id===b);if(k&&k.lang===l)BOOKEXP[b].forEach(r=>r.forEach(x=>W(x[0],'f','frase')));});
 W(window.__TESTE[l],'f','frase');
 Object.values(GRAM.items[l]||{}).flat(2).forEach(x=>W(x.s,'f','frase'));
 const walk=o=>{if(!o||typeof o!=='object')return;if(typeof o.n==='string')W(o.n,'f','frase');Object.values(o).forEach(walk);};walk(window.__DL[l]);
 out[l]=[...m].map(([t,v])=>[t,v[0],v[1],audioKey(t)]);}
 return out;}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('http://app.local/**',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.url.endswith('/') else r.abort())
    pg.goto('http://app.local/');pg.wait_for_timeout(1500);o=pg.evaluate(JS);assert not errs,errs;b.close()
for l,v in o.items(): assert len({x[3] for x in v})==len(v),'chave repetida em '+l
json.dump(o,open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,indent=0)
for l,v in o.items():
    print(l,len(v),{k:sum(1 for x in v if x[2]==k) for k in ('palavra','som','frase')},sum(len(x[0]) for x in v),'letras; mais longos:',[x[0][:60] for x in sorted(v,key=lambda x:-len(x[0]))[:2]])
