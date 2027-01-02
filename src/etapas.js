/* ===== O caminho em 6 etapas (v1.111) =====
   Pedido dela (28 e 29/12/2026): «tô sentindo falta de uma lógica de progressão», gramática e «Do som à escrita» no meio do caminho, nível à mostra e tela limpa («tão poluída a tela»).
   Lições mostra só as 6 etapas; tocar numa etapa abre a tela dela, com as Cenas e a revisão. Som e gramática são passos dentro de cada Cena (trilha.js). Nada fica trancado.
   Os nomes, a divisão das Cenas, a ligação de cada som e de cada regra com uma Cena e a ordem são julgamento de Claude.
   Nível = o da gramática da etapa, estimado com listas abertas em 29/12/2026: sílabos dos Enti certificatori e do CILS (italiano), Core Inventory British Council/EAQUALS (inglês), inventário EAQUALS/CIEP lido em parte (francês); alemão sem lista lida.
   Só a revisão grava algo novo: S.trl["idioma:etapa-N"]=[1, quando]. O resto se calcula do que já estava salvo: Cena feita continua feita, e página de som ou de gramática já concluída vale como passo feito. */
const ETAPAS=[
  {t:"Primeiros encontros",n:3,lv:"A1"},
  {t:"Comer e comprar",n:3,lv:"A1"},
  {t:"Pela cidade",n:3,lv:"A2"},
  {t:"Dia a dia",n:3,lv:"A2"},
  {t:"Planos e estudo",n:3,lv:"B1"},
  {t:"Com outras pessoas",n:2,lv:{it:"B2",fr:"B1",en:"B1",de:"B1"}}];
const etLv=i=>{const v=ETAPAS[i].lv;return typeof v==="string"?v:v[S.lang];};
/* a gramática de cada uma das 17 Cenas (a 1ª página do assunto; as outras ficam na revisão da etapa), da mais simples à mais difícil */
const GRAMCENA=["classes","artigos","plural","presente","negacao","possessivos","prep","ordem","conjuncoes","reflexivos","passado","adverbios","futuro","falsos","sinonimos","condicional","subjuntivo"];
/* o som de cada Cena: o alfabeto na 1ª; depois «Do som à escrita», com Pares de sons intercalados; os Sons difíceis nas duas últimas */
const _som={};
function somList(){
  if(_som[S.lang])return _som[S.lang];
  if(S.lang==="zh")return _som.zh=[VOLUME2.pages.filter(p=>p.type==="hanzi")];
  const by=t=>VOLUME2.pages.filter(p=>p.type===t&&pageInLang(p)),so=by("som"),pa=by("sons"),fa=by("fala");
  const at={6:[5,8,10,12,14,15],5:[5,8,10,12,14],4:[5,8,11,14]}[Math.max(4,14-so.length)]||[];
  const out=[by("alfabeto")];
  for(let c=2;c<=15;c++){const p=at.indexOf(c)>=0?pa.shift():so.shift()||pa.shift();out.push(p?[p]:[]);}
  out.push(fa.slice(0,1),fa.slice(1,2));
  return _som[S.lang]=out;
}
const somOf=p=>(somList()[p.n-1]||[]).filter(x=>x.type==="som"||x.type==="hanzi"||canHear());
const gramOf=p=>VOLUME4.pages.filter(x=>x.id===GRAMCENA[p.n-1]+"-1"&&pageInLang(x));
/* v1.112 (pedido dela, 29/12/2026): o que estava solto entra no caminho, sem linha nova na tela.
   1. Palavras básicas (perguntas, números, cores, clima, verbos, descrições) quase não apareciam nas Cenas: cada Cena traz um grupo, no fim de «Palavra e tradução» (cenas.js).
      BASE[Cena-1] = [tema, posições no tema, de quantas em quantas formar pares]. Animais, natureza e o resto das cores ficam na Biblioteca. A divisão é julgamento de Claude. */
const _r=(a,b)=>Array.from({length:b-a},(_,i)=>a+i),_n10=()=>S.lang==="de"?_r(1,11):[11].concat(_r(0,9));
const BASE=[["perguntas",()=>_r(0,8),4],["perguntas",()=>_r(8,16),4],["perguntas",()=>[16,17,20,21,18,19,22,23],4],
  ["numeros",_n10,5],["numeros",()=>{const a=_n10();return _r(0,20).filter(i=>a.indexOf(i)<0);},5],["cores",()=>_r(0,10),5],
  ["clima",()=>_r(0,7),4],["clima",()=>_r(7,14),4],["clima",()=>_r(14,20),3],
  ["verbos",()=>_r(0,8),4],["verbos",()=>_r(8,16),4],["verbos",()=>_r(16,24),4],["verbos",()=>_r(24,30),3],null,null,
  ["descricoes",()=>_r(0,10),5],["descricoes",()=>_r(10,20),5]];
const baseWords=g=>{const x=BASE[g];if(!x)return [];const v=VOCAB[S.lang][x[0]]||[];return x[1]().map(i=>v[i]).filter(Boolean);};
/* grupo visto = mais da metade das palavras já praticadas (as que ela errou voltam no Treino) */
const baseSeen=g=>{const sk=S.sk[S.lang]||{},l=baseWords(g);return l.filter(w=>sk[w.w.toLowerCase()]).length*2>l.length;};
/* o grupo da Cena; quem fez Cenas antes da v1.112 recebe primeiro o grupo mais antigo que ficou para trás */
function baseGroup(p){for(let g=0;g<p.n&&g<BASE.length;g++)if(BASE[g]&&!baseSeen(g))return g;return BASE[p.n-1]?p.n-1:-1;}
/* 2. e 3. Revisão da etapa: palavras e frases → a 2ª parte da gramática das Cenas dela (e as páginas de sons que sobraram) → uma conversa com escolhas.
   Um assunto por tela, com a mesma barra da Cena. S.trl["idioma:etapa-N"]: 2 = palavras e frases feitas; 1 = revisão feita. As páginas valem se já estão concluídas. */
const RVGRAM=[["classes-2","classes-3","artigos-2","plural-2"],["presente-2","presente-3","negacao-2","possessivos-2"],["prep-2","ordem-2","conjuncoes-2"],["reflexivos-2","passado-2","adverbios-2"],["futuro-2","falsos-2","sinonimos-2","confusas-1","confusas-2"],["condicional-2","subjuntivo-2","prep2-1","prep2-2"]];
const RVCONV={0:1,2:2,3:3}; /* etapa → conversa: café, pedir o caminho, hotel */
function rvPages(i){
  const used=new Set(trlScenes().flatMap(p=>somList()[p.n-1]||[])),left=canHear()?VOLUME2.pages.filter(p=>p.type==="sons"&&pageInLang(p)&&!used.has(p)):[];
  const gr=RVGRAM[i].map(id=>VOLUME4.pages.find(p=>p.id===id)).filter(p=>p&&pageInLang(p)).map(p=>({vol:4,page:p}));
  /* v1.114: duas páginas de «Mesma letra, outro som» por etapa, entre as de gramática */
  VOLUME2.pages.filter(p=>p.type==="dif"&&pageInLang(p)&&Math.floor((p.n-1)/2)===i).forEach((p,k)=>gr.splice(Math.min(gr.length,1+2*k),0,{vol:2,page:p}));
  return gr
    .concat(left[i-4]?[{vol:2,page:left[i-4]}]:[])
    .concat(VOLUME3.pages.filter(p=>RVCONV[i]&&p.id==="conversa-"+S.lang+"-"+RVCONV[i]).map(p=>({vol:3,page:p})));
}
const rvOn=i=>(etBits(i)&3)===2;
const rvStage=p=>ETAPAS.findIndex((_,i)=>rvOn(i)&&rvPages(i).some(r=>r.page===p));
const rvNext=i=>rvPages(i).find(r=>!isDone(r.page))||null;
const rvType=p=>p.type==="conversa"?"Conversa":p.type==="sons"?"Sons parecidos":p.type==="dif"?"Som e escrita":"Gramática";
const rvSub=p=>{if(p.type==="conversa")return p.sub;if(p.type==="sons")return "Ouvir a diferença";if(p.type==="dif")return p.meta;const t=VOLUME4.types.find(y=>y[0]===p.type);return (t?t[2]:"")+" · parte "+p.id.split("-").pop();};
/* «Próximo» no fim de uma página da revisão */
function rvAfter(p){const i=rvStage(p);return i<0?null:rvNext(i);}
{const _md=markDone;markDone=function(){
  const p=P,i=p?rvStage(p):-1,r=_md.apply(this,arguments);
  if(i>=0&&!rvNext(i))etMark(i,1);
  return r;
};}
const etSom=p=>{const x=somOf(p)[0];return !x?"":x.type==="alfabeto"?"O alfabeto":x.type==="hanzi"?x.meta:x.type==="som"?x.meta:x.type==="sons"?"Sons parecidos":"Sons difíceis";};
const etGram=p=>{const x=gramOf(p)[0],t=x&&VOLUME4.types.find(y=>y[0]===x.type);return t?t[2]:"";};
const etBits=i=>((S.trl||{})[S.lang+":etapa-"+(i+1)]||[0])[0];
function etMark(i,bit){if(!S.trl)S.trl={};S.trl[S.lang+":etapa-"+(i+1)]=[etBits(i)|bit,Date.now()];save();}
function etScenes(i){let a=0;for(let k=0;k<i;k++)a+=ETAPAS[k].n;const l=trlScenes();return i===ETAPAS.length-1?l.slice(a):l.slice(a,a+ETAPAS[i].n);}
function etItems(i){if(!etScenes(i).length)return []; /* mandarim: só há Cenas na 1ª etapa */
  return etScenes(i).map(p=>({i:i,k:"cena",p:p,done:isDone(p)&&!(trlRec(p)&&trlOpen(p))})).concat([{i:i,k:"rev",done:!!(etBits(i)&1)}]);}
/* etapa feita = todas as Cenas dela feitas; a revisão tem a própria marca, para quem já tinha Cenas antes desta versão não perder o ✓ */
const etDone=i=>etItems(i).every(x=>x.k!=="cena"||x.done);
/* o que vem agora: a Cena começada; senão a próxima Cena nova, mas antes dela a revisão da etapa que acabou de fechar */
function etNow(){
  const L=ETAPAS.map((_,i)=>etItems(i)),a=trlPending();
  if(a)for(const l of L){const x=l.find(y=>y.p===a);if(x)return x;}
  let f=L.findIndex(l=>l.some(x=>x.k==="cena"&&!x.done));
  if(f<0)f=L.findIndex(l=>l.some(x=>!x.done));
  else if(f>0&&!L[f].some(x=>x.k==="cena"&&x.done)&&L[f-1].some(x=>!x.done))f--;
  return f<0?null:L[f].find(x=>!x.done);
}
function etRef(x){
  if(x.k==="cena")return trlRef(x.p,Math.min(TRL_STEPS.length-2,trlStep(x.p)))||{vol:3,page:x.p,cena:true};
  return {etapa:x.i,page:{id:"etapa-"+(x.i+1),type:"etapa",n:x.i+1,sub:""}};
}
const etOn=x=>x.k==="cena"?!x.done&&!!trlRec(x.p):!x.done&&rvOn(x.i);
function etText(x){return x.k==="cena"?{img:"cenas/"+cenaPic(x.p).img,t:x.p.sub,on:etOn(x)}:{img:"d/garden",t:"Revisão da etapa",on:etOn(x)};}
/* lições que fazem parte do caminho: o «Próximo» delas segue a etapa */
const inEtapas=p=>p.type==="cena"||p.type==="serie"||!!p.tema||trlScenes().some(c=>somOf(c).indexOf(p)>=0||gramOf(c).indexOf(p)>=0);
/* ----- revisão da etapa: 9 palavras das Cenas dela (as mais difíceis primeiro) e 3 frases, na ordem que ela pediu:
   ligar a palavra à tradução (5) → ouvir e escrever a palavra (4) → ler a frase em português e escrevê-la no idioma (3) ----- */
function etWords(i){
  const sk=S.sk[S.lang]||{},hard=k=>{const a=sk[k]||[0,0];return a[1]-a[0];};
  const by=etScenes(i).map(p=>trlData(p).words.concat(baseWords(p.n-1)).map(w=>w.w.toLowerCase()).filter(k=>rvVocab(S.lang+":v|"+k)).sort((a,b)=>hard(b)-hard(a)));
  const out=[];for(let k=0;out.length<9&&by.some(l=>k<l.length);k++)by.forEach(l=>{if(l[k]&&out.length<9&&out.indexOf(l[k])<0)out.push(l[k]);});
  return out.map(k=>S.lang+":v|"+k);
}
function etReview(i){
  startCiclo({title:"Revisão da etapa "+(i+1),keys:etWords(i),forms:[0,0,0,0,0,4,4,4,4],phrases:phrasePick(etScenes(i),3),end:(ok,bad)=>{
    etMark(i,2);const nx=rvNext(i);
    if(nx){closeSheet();startLesson(nx);return;}
    etMark(i,1);const n=etNow(),left=!etDone(i);
    openSheet(left?"Revisão concluída":S.lang==="zh"?"Revisão concluída":"Etapa "+(i+1)+" concluída",'<p class="help">'+esc(ETAPAS[i].t)+": "+ok+" de "+(ok+bad)+" certas, entre palavras e frases."+(bad?" As palavras que você errou voltam em Praticar.":"")+"</p>"+
      (n?'<p><b>Agora:</b> '+esc(etText(n).t)+'</p><button type="button" class="btn wide primary" data-et-now style="margin-bottom:8px">Continuar</button>':S.lang==="zh"?"<p>Por enquanto, o mandarim só tem esta Cena. As palavras continuam voltando em Praticar.</p>":"<p>Você concluiu as 6 etapas. As palavras continuam voltando em Praticar, e há mais lições na Biblioteca.</p>")+
      '<button type="button" class="btn wide" data-et-map>Ver as etapas</button>',false);
  }});
}
{const _sl=startLesson;startLesson=function(r){if(!r||r.etapa===undefined)return _sl(r);
  const nx=rvOn(r.etapa)&&rvNext(r.etapa);return nx?_sl(nx):etReview(r.etapa);};}
/* ----- Lições: só as 6 etapas, com o nível, e um botão ----- */
let ETV=null; /* etapa aberta na tela dela */
function renderEtapas(){
  const el=$("#etapas");if(!el)return;
  const now=etNow();
  el.innerHTML=ETAPAS.map((E,i)=>{
    if(!etItems(i).length)return "";
    const ok=etDone(i),on=!!now&&now.i===i;
    const row='<button type="button" class="et-r'+(ok?" ok":"")+'" data-etapa="'+i+'"'+(on?' aria-current="step"':"")+'><span class="et-n">'+(ok?'✓<span class="vh">feita</span>':i+1)+"</span><b>"+E.t+'</b><span class="et-lv">'+etLv(i)+"</span></button>";
    return (i===0?'<h3 class="et-h">Básico</h3>':i===4?'<h3 class="et-h">Intermediário</h3>':"")+(on?'<div class="et-now">'+row+'<button type="button" class="btn primary wide" data-et-now>'+(now.k==="rev"?(etOn(now)?"Continuar a revisão":"Fazer a revisão"):etItems(i).some(x=>x.done||etOn(x))?"Continuar":"Começar")+"</button></div>":row);
  }).join("");
}
/* ----- tela da etapa: a Cena da vez em destaque, as outras e a revisão ----- */
function renderEtapa(){
  const now=etNow();if(ETV===null||!ETAPAS[ETV])ETV=now?now.i:0;
  const i=ETV,l=etItems(i),cur=now&&now.i===i?now:l.find(x=>!x.done)||null;
  $("#et-title").textContent=ETAPAS[i].t;
  $("#et-list").innerHTML=l.map((x,j)=>{const t=etText(x),im='<img class="'+(x.k==="cena"?"":"mic")+'" src="img/'+t.img+'.webp" alt="" decoding="async">';
    return x===cur||(cur&&x.k===cur.k&&x.p===cur.p)?'<div class="et-now'+(x.k==="cena"?"":" rev")+'">'+im+'<b class="et-t">'+esc(t.t)+'</b><button type="button" class="btn primary wide" data-et="'+i+"."+j+'.go">'+(t.on?"Continuar":"Começar")+"</button></div>":
      '<button type="button" class="et-c" data-et="'+i+"."+j+'">'+im+"<b>"+esc(t.t)+"</b>"+(x.done?'<span class="et-ok" aria-hidden="true">✓</span><span class="vh">feita</span>':"")+"</button>";}).join("");
}
/* os passos de uma Cena já começada, numa folha */
function openScene(p){openSheet(p.sub,trailHtml(p),false);}
/* os passos da revisão já começada (ou feita) */
function openRev(i){
  const st=[{t:"Palavras e frases",d:"O que você viu nas Cenas",ok:(etBits(i)&3)>0}].concat(rvPages(i).map(r=>({t:rvType(r.page),d:rvSub(r.page),ok:isDone(r.page)}))),cur=st.findIndex(x=>!x.ok);
  openSheet("Revisão da etapa",'<ol class="trl-l">'+st.map((x,j)=>'<li class="'+(x.ok?"ok":"")+(j===cur?" on":"")+'"><button type="button" class="trl-s" data-rv="'+i+"."+j+'"><span class="trl-n" aria-hidden="true">'+(x.ok?"✓":j+1)+'</span><span class="trl-t"><b>'+x.t+"</b><small>"+esc(x.d)+"</small></span>"+(j===cur?'<span class="trl-go">Continuar</span>':x.ok?'<span class="vh">feito</span>':"")+"</button></li>").join("")+"</ol>"+
    (rvOn(i)?'<button type="button" class="trl-x" data-rv="'+i+'.x">Pular o resto da revisão</button>':""),false);
}
document.addEventListener("click",e=>{
  const q=s=>e.target.closest&&e.target.closest(s);
  if(q("[data-et-map]")){closeSheet();go("vol");return;}
  if(q("[data-et-now]")){closeSheet();const n=etNow();if(n)startLesson(etRef(n));else go("home");return;}
  let b=q("[data-rv]");
  if(b){const a=b.dataset.rv.split("."),i=+a[0];closeSheet();if(a[1]==="x"){etMark(i,1);go("vol");}else if(a[1]==="0")etReview(i);else startLesson(rvPages(i)[+a[1]-1]);return;}
  b=q("[data-etapa]");if(b){ETV=+b.dataset.etapa;go("etapa");return;}
  b=q("[data-et]");if(!b)return;
  const a=b.dataset.et.split("."),x=etItems(+a[0])[+a[1]];if(!x)return;
  if(!a[2]&&x.k==="cena"&&(x.done||trlRec(x.p)))openScene(x.p);else if(x.k==="rev"&&(etBits(x.i)&3))openRev(x.i);else startLesson(etRef(x));
});
/* ----- Início: só em que etapa a pessoa está ----- */
function renderPath(){
  const n=etNow();
  $("#et-line").innerHTML=LNAME[S.lang]+" · "+(n?"Etapa "+(n.i+1)+" · "+esc(ETAPAS[n.i].t):S.lang==="zh"?"primeira Cena concluída":"6 etapas concluídas");
}
/* ----- dentro da Cena: uma barra só, com um pedaço por assunto ----- */
function segScene(){
  if(!P)return null;
  if(P.type==="cena")return window.__cnPart?P:null;
  const a=trlPending();return a&&inTrail(a,P)?a:null;
}
const segStep=a=>P===a?TRL_STEPS.findIndex(s=>s[0]==={palavras:1,frases:2,ouvir:4}[window.__cnPart]):TRL_STEPS.findIndex(s=>typeof s[0]==="string"?trlLes(a,s[0]).indexOf(P)>=0:s[0]===8&&P.type==="jardim");
function renderSeg(){
  const el=$("#cn-seg"),a=segScene(),ri=!a&&P?rvStage(P):-1;
  if(ri>=0){
    const l=rvPages(ri),c=l.findIndex(r=>r.page===P);el.hidden=false;$("#s-game").classList.add("seg-on");
    el.innerHTML='<i class="ok"></i>'+l.map((r,j)=>'<i class="'+(j===c?"on":isDone(r.page)?"ok":"")+'"></i>').join("");
    el.setAttribute("aria-label","Assunto "+(c+2)+" de "+(l.length+1)+" da revisão");
    $("#g-title").textContent=rvType(P);$("#g-sub").textContent="Revisão · "+rvSub(P);$("#g-new").hidden=true;
    $("#s-game [data-back]").dataset.back="etapa";ETV=ri;return;
  }
  el.hidden=!a;$("#s-game").classList.toggle("seg-on",!!a);
  if(!a){$("#s-game [data-back]").dataset.back="index";return;}
  const c=segStep(a),st=TRL_STEPS.map((_,i)=>i).filter(i=>TRL_STEPS[i][0]!==16&&trlHas(a,i));
  el.innerHTML=st.map(i=>'<i class="'+(i===c?"on":trlOk(a,i)?"ok":"")+'"></i>').join("");
  el.setAttribute("aria-label","Assunto "+(st.indexOf(c)+1)+" de "+st.length+" desta Cena");
  $("#g-title").textContent=trlNm(c);$("#g-sub").textContent=a.sub;$("#g-new").hidden=true;
  $("#s-game [data-back]").dataset.back="etapa";ETV=ETAPAS.findIndex((_,i)=>etScenes(i).indexOf(a)>=0);
}
{const _sp=startPage;startPage=function(){const r=_sp.apply(this,arguments);renderSeg();return r;};}
{const _go=go;go=function(n){const r=_go.apply(this,arguments);$("#cn-seg").hidden=true;$("#s-game").classList.remove("seg-on");if(n==="etapa")renderEtapa();return r;};}
/* v1.111: a Biblioteca é por assunto, sem número de volume; na Gramática, os assuntos seguem a ordem do caminho */
VOLUMES.forEach(v=>{v.title=v.title.replace(/^Volume \d · /,"");});
{const o=t=>{const i=GRAMCENA.indexOf(t[0]);return i<0?99:i;};VOLUME4.types.sort((a,b)=>o(a)-o(b));}
