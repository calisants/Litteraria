/* ===== Trilha de aprendizado: o que "Hoje" sugere vem do progresso e dos erros da pessoa, não do último jogo aberto =====
   Prioridade: 1) revisão espaçada vencida; 2) muitas palavras em que errou mais do que acertou; 3) próxima lição da trilha.
   A trilha vai do mais fácil ao mais difícil: pronúncia → por grupo de temas (vocabulário do tema → jogos do tema) → gramática → conversação.
   Lições de vocabulário cujas palavras a pessoa já domina (80%+ com 2 acertos ou mais) são puladas. */
function wordsOf(p){
  const arr=(VOCAB[S.lang]&&VOCAB[S.lang][p.cat])||[],K=p.K||2,n=arr.length;
  return arr.slice(Math.round((p.part-1)*n/K),Math.round(p.part*n/K));
}
/* Gramática e frases só entram em «Hoje»/«Próximo» quando a pessoa já acertou palavras suficientes (decisão dela, 23/10/2026:
   aprender aos poucos, como criança; a gramática não pode presumir que ela conhece as palavras). Os números são julgamento de Claude, não vêm de fonte.
   Regra (v1.60): as páginas de um grupo de temas pedem uma fração das palavras JÁ APRESENTADAS até aquele grupo (soma dos temas dos grupos até ele),
   subindo de GRAM_LO a GRAM_HI dentro do grupo (frases/respostas: CONV_LO a CONV_HI), com mínimo de 20. Assim a exigência acompanha o que o app já ensinou e nunca pede quase todas as palavras. As páginas continuam abertas em Lições. */
function introUpTo(gi){const g=GROUPS.map(x=>x[0]).filter(x=>CATS.some(c=>c[2]===x)).slice(0,gi+1);let n=0;
  CATS.forEach(c=>{if(g.indexOf(c[2])>=0)n+=((VOCAB[S.lang]&&VOCAB[S.lang][c[0]])||[]).length;});return n;}
function needOf(r){if(r.nf){const[gi,lo,hi,k,m]=r.nf;return Math.max(20,Math.round(introUpTo(gi)*(lo+(hi-lo)*(k+1)/m)));}return r.need||0;}
const GRAM_LO=0.30,GRAM_HI=0.55,CONV_LO=0.20,CONV_HI=0.45;
function knownWords(){const sk=S.sk[S.lang]||{};let n=0;for(const k in sk)if(sk[k][0]>=1)n++;return n;}
const VOCLESSON=["conheca","contexto","reco","completar","embaralhar","escreva"];
let _path=null;
function lessonPath(){
  if(_path)return _path;
  const M={};VOLUMES.forEach(v=>{M[v.id]=new Map(v.pages.map(p=>[p.id,p]));});
  const out=[],add=(vid,id,extra)=>{const p=M[vid].get(id);if(p)out.push(Object.assign({vol:vid,page:p},extra||{}));};
  /* Pedido dela (23/10/2026): «Hoje» alterna entre os volumes 1, 2 e 3 (Pronúncia, Vocabulário e Jogos) e só leva à Gramática e à Conversação (volumes 4 e 5) bem depois.
     Pronúncia: 3 páginas no começo e o resto espalhado, uma por tema; Gramática e Conversação entram depois de TODOS os grupos de temas (variável late). */
  const pron=VOLUME2.pages.filter(p=>p.type!=="hanzi"),late=[];
  /* v1.82 (decisão dela, 06/12/2026): as Cenas do dia a dia são o caminho principal. Elas abrem a trilha, cada uma seguida de uma página de pronúncia;
     depois das cenas, a trilha antiga continua (as lições antigas também ficam em «Praticar mais este tema», no fim de cada cena). */
  const cenas=VOLUME3.pages.filter(p=>p.type==="cena");
  if(cenas.length){
    const byL={};cenas.forEach(p=>{const l=(p.langs||[""])[0];(byL[l]=byL[l]||[]).push(p);});
    const mx=Math.max(...Object.values(byL).map(a=>a.length));
    for(let i=0;i<mx;i++){Object.values(byL).forEach(a=>{if(a[i])out.push({vol:3,page:a[i],cena:true});});if(i<8&&pron.length)out.push({vol:2,page:pron.shift(),audio:true});}
  }
  pron.splice(0,cenas.length?0:3).forEach(p=>out.push({vol:2,page:p,audio:true}));
  const gids=GROUPS.map(g=>g[0]).filter(g=>CATS.some(c=>c[2]===g));
  const chunk=(arr,i,n)=>arr.slice(Math.round(i*arr.length/n),Math.round((i+1)*arr.length/n));
  const gram=VOLUME4.pages,conv=[];
  VOLUME3.pages.filter(p=>p.type==="frases"&&!p.book).forEach(p=>conv.push(p));
  const pairs=VOLUME3.pages.filter(p=>p.type==="sentence").map(s=>[s,M[3].get("resposta-"+s.n)]);
  pairs.forEach(pr=>pr.forEach(p=>{if(p)conv.push(p);}));
  gids.forEach((g,gi)=>{
    CATS.filter(c=>c[2]===g).forEach(c=>{
      if(pron.length)out.push({vol:2,page:pron.shift(),audio:true});
      VOLUME5.pages.filter(p=>p.cat===c[0]&&p.type==="conheca").forEach(p=>out.push({vol:5,page:p,voc:true}));
      /* Ordem dentro de cada tema (pedido dela, 25/10/2026): Conheça > Complete > Caça-palavras > Cruzadas > Escreva > Frase, e só então o tema seguinte.
         Reconheça e Embaralhe (que ela não citou) entram como degraus fáceis: Reconheça logo depois do Conheça, Embaralhe depois do Complete; O Intruso fecha o tema. Ordem = julgamento de Claude, sem fonte. */
      const lv=(t)=>[1,2].forEach(k=>add(5,t+"-"+c[0]+"-"+k,{voc:true}));
      lv("reco");lv("completar");lv("embaralhar");
      add(1,"search-"+c[0]+"-easy");add(1,"cross-"+c[0]+"-easy");
      lv("escreva");lv("contexto");
      add(1,"odd-"+c[0]);
    });
    add(1,"connect-"+g+"-easy-1");
    const gc=chunk(gram,gi,gids.length),cc=chunk(conv,gi,gids.length);
    gc.forEach((p,k)=>late.push({vol:4,page:p,nf:[gi,GRAM_LO,GRAM_HI,k,gc.length]}));
    cc.forEach((p,k)=>late.push({vol:3,page:p,nf:[gi,CONV_LO,CONV_HI,k,cc.length]}));
    if(gi===Math.min(1,gids.length-1))earlyBook(out,add);
  });
  pron.forEach(p=>out.push({vol:2,page:p,audio:true}));
  late.forEach(r=>out.push(r));
  /* temas de livros: novas lições no fim da trilha (só no idioma do livro) */
  BOOKS.forEach(b=>b.chunks.forEach(c=>{
    VOLUME5.pages.filter(p=>p.cat===c.cat&&p.type==="conheca").forEach(p=>out.push({vol:5,page:p,voc:true}));
    ["reco","completar","embaralhar","escreva"].forEach(t=>[1,2].forEach(k=>add(5,t+"-"+c.cat+"-"+k,{voc:true})));
  }));
  BOOKS.forEach(b=>VOLUME3.pages.filter(p=>p.type!=="jardim"&&(p.book===b.id||p.rd===b.id)).forEach(p=>out.push({vol:3,page:p})));
  /* jogos de livros e de memória: entram no fim da trilha e, antes disso, como intervalo entre lições (ver pickGame) */
  BOOKS.forEach(b=>b.chunks.forEach(c=>{add(1,"search-"+c.cat+"-easy");add(1,"cross-"+c.cat+"-easy");}));
  const byT=["memoria","genero","ditado","parece","citacao","regra","ouvir","trecho"].map(t=>VOLUME.pages.filter(p=>p.type===t));
  for(let i=0;byT.some(a=>i<a.length);i++)byT.forEach(a=>{if(a[i])out.push({vol:1,page:a[i]});});
  const seen=new Set();
  return(_path=out.filter(r=>{const k=r.page.id;if(seen.has(k))return false;seen.add(k);return true;}));
}
/* «Primeiro livrinho» (v1.57, pedido dela: livros curtos mais cedo): depois do 2º grupo de temas entra um pedacinho de um livro curto
   de cada idioma: as primeiras palavras do livro e uma página de frases (e, no inglês, a primeira Leitura). As páginas continuam também no fim da trilha. */
const EARLY={en:["peter",["frases-livro-peter-1","leitura-peter-1"]],fr:["perrault",["frases-livro-verne-1"]],it:["racconti",["frases-livro-pinocchio-1"]]};
function earlyBook(out,add){
  Object.keys(EARLY).forEach(l=>{
    const b=BOOKS.find(x=>x.id===EARLY[l][0]);if(!b||!b.chunks.length)return;
    const cat=b.chunks[0].cat;
    VOLUME5.pages.filter(p=>p.cat===cat&&p.type==="conheca").slice(0,3).forEach(p=>out.push({vol:5,page:p,voc:true,early:true}));
    add(5,"reco-"+cat+"-1",{voc:true,early:true});
    EARLY[l][1].forEach((id,i)=>add(3,id,{need:25+10*i,early:true}));
  });
}
/* Jogos entre lições: depois de 2 lições seguidas, o «Hoje» e o «Próximo» oferecem um jogo (de tipo diferente do último).
   Prioridade: jogo do mesmo tema da próxima lição; jogo de tema anterior ainda não feito; jogo solto (memória, livros). */
const GAME_T=["odd","connect","search","cross","memoria","citacao","trecho","regra","ouvir","genero","ditado","parece"];
const isGameRef=r=>GAME_T.indexOf(r.page.type)>=0;
const refCat=r=>r.page.cat||r.page.main||null;
function pickGame(up){
  const L=lessonPath(),upI=up?L.findIndex(r=>r.page.id===up.page.id):L.length,cat=up?refCat(up):null;
  const el=[];L.forEach((r,i)=>{if(isGameRef(r)&&eligible(r))el.push([r,i]);});
  if(!el.length)return null;
  const alt=a=>{const x=a.filter(y=>y[0].page.type!==S.lgt);return x.length?x:a;};
  const lv=[
    cat?el.filter(x=>refCat(x[0])===cat&&x[1]<upI):[], /* só jogos do tema que já estariam na vez; os de adiante seguem a ordem do tema */
    el.filter(x=>x[1]<upI&&!SOLTOS.has(x[0].page.type)),
    el.filter(x=>SOLTOS.has(x[0].page.type))
  ];
  for(const a of lv)if(a.length)return alt(a)[0][0];
  return null;
}
/* Esquecer faz parte (pedido dela, 23/10/2026): palavras acertadas numa lição de vocabulário também voltam, bem espaçadas, para o Ciclo da palavra.
   Até 6 por lição, só as acertadas ao menos uma vez e ainda fora da fila; primeira volta em 2 dias, no degrau 1 (depois 7, 14 e 30 dias). Os números são julgamento de Claude, não vêm de fonte. */
function scheduleLearned(p){
  if(!p||!p.cat||!p.part)return;
  const sk=S.sk[S.lang]||{};let n=0;
  wordsOf(p).forEach(e=>{
    const k=e.w.toLowerCase(),key=S.lang+":v|"+k,a=sk[k];
    if(n>=6||!a||a[0]<1||S.rvv[key]||Object.keys(S.rvv).length>=400)return;
    S.rvv[key]=[rvDue(2),1,0];n++;
  });
}
const SOLTOS=new Set(["memoria","citacao","trecho","regra","ouvir","genero","ditado","parece"]);
const _mdone=markDone;
markDone=function(){
  const t=P&&P.type;
  if(t&&t!=="revisao"&&t!=="treino"){
    if(GAME_T.indexOf(t)>=0){S.sq=0;S.lgt=t;}else S.sq=Math.min(99,S.sq+1);
    if(["reco","completar","embaralhar","escreva","contexto"].indexOf(t)>=0)scheduleLearned(P);
  }
  _mdone();
};
function pageMastered(p){
  const sk=S.sk[S.lang]||{},ws=wordsOf(p);
  if(!ws.length)return false;
  const ok=ws.filter(e=>{const a=sk[e.w.toLowerCase()];return a&&a[0]>=2&&a[0]>a[1];}).length;
  return ok/ws.length>=.8;
}
const canHear=()=>"speechSynthesis" in window;
/* Pedido dela (25/10/2026): lições de livros (frases, leitura, temas de vocabulário e jogos de livros, «primeiro livrinho», citação/trecho/sentido/ouvir) NÃO entram em «Hoje» nem no «Próximo» automático:
   a pessoa só as faz se for a Lições ou Livros. Exceção: quem já está numa lição de livro segue o livro no «Próximo». */
const BOOKGAMES=new Set(["citacao","trecho","regra","ouvir"]);
const isBookPage=p=>!!(p.book||p.rd||(p.cat&&BOOKCAT[p.cat])||(p.main&&BOOKCAT[p.main])||BOOKGAMES.has(p.type));
const isBookRef=r=>!!r.early||isBookPage(r.page);
let _bookOK=false;
/* v1.89 (auditoria aprovada por ela em 06/12/2026): depois de uma Cena, as lições antigas dos temas que ela cobre (TEMAS em cenas.js)
   não entram mais em «Hoje»/«Próximo» automáticos: ficam em «Praticar mais este tema» (fim da Cena), em Lições e na revisão.
   Quem entra numa delas por conta própria segue o mesmo tema no «Próximo» (_themeOK). Os temas sem Cena continuam na trilha. */
let _themeOK=null,_scL=null,_scS=null;
function sceneCats(){
  if(_scL===S.lang&&_scS)return _scS;
  _scS=new Set();_scL=S.lang;
  VOLUME3.pages.forEach(p=>{if(p.type==="cena"&&pageInLang(p))(p.themes||[]).forEach(t=>_scS.add(t));});
  return _scS;
}
const coveredByScene=r=>!r.cena&&(r.voc||isGameRef(r))&&!!refCat(r)&&refCat(r)!==_themeOK&&sceneCats().has(refCat(r));
const eligible=r=>(_bookOK||!isBookRef(r))&&!coveredByScene(r)&&pageInLang(r.page)&&!S.done[S.lang+":"+r.page.id]&&!(r.audio&&r.page.type!=="som"&&r.page.type!=="dif"&&!canHear())&&!(r.voc&&pageMastered(r.page))&&!(needOf(r)&&knownWords()<needOf(r));
const gatedLeft=()=>{const k=knownWords();return lessonPath().filter(r=>needOf(r)&&pageInLang(r.page)&&!S.done[S.lang+":"+r.page.id]&&k<needOf(r)).length;};
function nextNewPage(){
  const tr=trlPendRef();if(tr)return tr; /* v1.109: primeiro fecha a Cena começada (trilha.js) */
  const et=etNow();if(et)return etRef(et); /* v1.111: depois, a ordem das 6 etapas (etapas.js) */
  const up=lessonPath().find(eligible)||null;
  if(S.sq>=2&&!(up&&up.cena)){const g=pickGame(up);if(g)return g;}
  return up;
}
/* «Próximo» (folha de página concluída): segue a trilha a partir da página que acabou de terminar, sem voltar ao início.
   Se não há mais nada à frente, cai na primeira lição ainda não feita; sem nenhuma, o botão nem aparece. */
function nextAfter(p){
  const rv=rvAfter(p);if(rv)return rv; /* v1.112: revisão da etapa */
  const tr=trlAfter(p);if(tr)return tr;
  if(inEtapas(p)||ETAPAS.some((_,i)=>rvPages(i).some(r=>r.page===p)&&(etBits(i)&3)===3)){const n=etNow();if(n)return etRef(n);}
  const L=lessonPath(),i=L.findIndex(r=>r.page.id===p.id);
  _bookOK=isBookPage(p);_themeOK=p.cat||p.main||null;
  try{
    const up=(i>=0&&L.slice(i+1).find(eligible))||L.find(eligible)||null;
    if(S.sq>=2&&!_bookOK&&!(up&&up.cena)){const g=pickGame(up);if(g)return g;}
    return up;
  }finally{_bookOK=false;_themeOK=null;}
}
const canGoNext=()=>!!P&&P.type!=="revisao"&&P.type!=="treino"&&isDone(P)&&!!nextAfter(P);
$("#sheet-next").addEventListener("click",()=>{
  const np=P&&nextAfter(P);closeSheet();
  if(np)startLesson(np);else go("home");
});
function weakWords(){
  const sk=S.sk[S.lang]||{},ix=vIdx()[S.lang],out=[];
  for(const k in sk){const a=sk[k];if(a[1]>a[0]&&ix[k])out.push([a[1]-a[0],ix[k]]);}
  return out.sort((x,y)=>y[0]-x[0]).map(x=>x[1]);
}
const WEAK_MIN=8;
/* Retorno aos sons e às palavras (pedido dela, 23/10/2026): mesmo com o Volume de Pronúncia e os temas de vocabulário concluídos,
   uma vez por dia o «Hoje» sugere rever uma página já feita. Dias alternados: pronúncia (sons das letras e combinações) e vocabulário. */
function refresher(){
  if(S.rfd===ymd())return null;
  const done=lessonPath().filter(r=>(r.audio||r.voc)&&!r.page.book&&pageInLang(r.page)&&S.done[S.lang+":"+r.page.id]&&!(S.dtd&&S.dtd.d===ymd()&&S.dtd.ids.indexOf(S.lang+":"+r.page.id)>=0));
  if(!done.length)return null;
  const day=Math.floor(Date.now()/864e5),pron=done.filter(r=>r.audio),voc=done.filter(r=>r.voc);
  const pool=(day%2===0&&pron.length)?pron:(voc.length?voc:pron);
  let h=0;const k=ymd()+S.lang;for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;
  return pool[h%pool.length];
}
/* v1.91 (auditoria): «Revisitar a Cena» — depois de 4, 10 e 30 dias (julgamento de Claude, sem fonte) a cena volta só com os exercícios, sorteados de novo. */
const CRV_DAYS=[4,10,30];
function dueScene(){
  const now=Date.now();let best=null;
  for(const k in (S.crv||{})){if(k.indexOf(S.lang+":")!==0)continue;const v=S.crv[k];if(!(v[0]<=now))continue;
    const p=VOLUME3.pages.find(x=>x.type==="cena"&&S.lang+":"+x.id===k);if(p&&(!best||v[0]<best[1]))best=[p,v[0]];}
  return best&&best[0];
}
function todayPlan(){
  const d=dueCount();if(d)return{kind:"review",n:d};
  const w=weakWords().length;if(w>=WEAK_MIN)return{kind:"weak",n:w};
  const sc=dueScene();if(sc)return{kind:"revisit",ref:{vol:3,page:sc,cena:true}};
  const rf=refresher();if(rf)return{kind:"refresh",ref:rf};
  const r=nextNewPage();return r?{kind:"lesson",ref:r}:{kind:"done",gated:gatedLeft()};
}
function lessonName(r){
  if(r.etapa!==undefined)return "revisão da etapa «"+ETAPAS[r.etapa].t+"»";
  if(r.page.type==="cena")return "cena «"+(r.page.sub||"")+"»";
  const V=VOLUMES.find(v=>v.id===r.vol),t=V.types.find(x=>x[0]===r.page.type);
  return V.title.replace(/^Volume \d · /,"")+" · "+(t?t[2]:"")+" #"+r.page.n+(r.page.sub?" · "+r.page.sub:"");
}
function planText(){
  const p=todayPlan();
  return p.kind==="review"?p.n+" para revisar"+(typeof gdWiltCount==="function"&&gdWiltCount()?" ("+gdWiltCount()+" precisa"+(gdWiltCount()>1?"m":"")+" de água)":""):p.kind==="weak"?"reforçar "+p.n+" palavras que errou":p.kind==="revisit"?"revisitar a cena «"+(p.ref.page.sub||"")+"»":p.kind==="refresh"?"rever: "+lessonName(p.ref):p.kind==="lesson"?"próxima: "+lessonName(p.ref):p.gated?"aprenda mais palavras para liberar a gramática":"tudo em dia";
}
function startLesson(r){window.__cnNext=r.part||null;S.vol=r.vol;S.fGame="all";S.fTheme="all";save();startPage(r.page.id);}
