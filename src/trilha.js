/* ===== Trilha da Cena (v1.109) =====
   A Cena é a espinha dorsal do estudo. Cinco passos, sempre na mesma ordem:
     1 palavra e tradução, som e escrita → 2 frase na situação → 3 da tradução à escrita → 4 leitura do tema (ou uma série que usa as mesmas palavras) → 5 regar no Jardim.
   Os passos 1 e 2 são a própria Cena; o 3 repete a Cena só com escrita (palavras ouvidas e frases traduzidas); o 4 é a Lição do Jardim do tema (licao7.js) ou a série; o 5 é o Ciclo da palavra com as palavras dela.
   S.trl["idioma:cena-…"]=[bits, quando mexeu]: 1, 2, 4, 8 e 16 = passos 1 a 5; 32 = a pessoa pediu para seguir para a próxima.
   Cena já concluída sem registro (feita antes desta versão) não vira pendência: fica só como sugestão quando não há Cena nova.
   O passo 5 depende do dia (as palavras voltam em 1 ou 2 dias), por isso não segura a próxima Cena. A ordem dos passos é julgamento de Claude, sem fonte. */
const TRL_STEPS=[[1,"Palavra e tradução","Ligue as palavras, ouça e escreva"],[2,"Frase na situação","Frases úteis e diálogo"],[4,"Da tradução à escrita","Leia em português e escreva no idioma"],[8,"Leitura do tema","Frases curtas para ler, com tradução"],[16,"Regar no Jardim","As palavras voltam para você lembrar"]];
const trlScenes=()=>VOLUME3.pages.filter(p=>p.type==="cena"&&pageInLang(p));
const trlKey=p=>S.lang+":"+p.id;
const trlData=p=>__cenaData[S.lang][p.cn];
const trlRec=p=>(S.trl||{})[trlKey(p)]||null;
function trlBits(p){const r=trlRec(p);return (r?r[0]:0)|(isDone(p)?3:0);}
/* passo 4: a primeira leitura ainda não feita dos temas da Cena */
function trlReads(p){return VOLUME3.pages.filter(x=>x.type==="jardim"&&x.tema&&pageInLang(x)&&(p.themes||[]).indexOf(x.tema)>=0).sort((a,b)=>p.themes.indexOf(a.tema)-p.themes.indexOf(b.tema));}
function trlRead(p){const l=trlReads(p);return l.find(x=>!isDone(x))||l[0]||null;}
/* série que usa pelo menos uma palavra desta Cena: é a única ligação que o app afirma */
function trlSerie(p){
  const ws=trlData(p).words.map(w=>w.w);let best=null;
  VOLUME3.pages.forEach(x=>{if(x.type!=="serie"||!pageInLang(x))return;
    const c=trlData(x).words.map(w=>w.w).filter(w=>ws.indexOf(w)>=0);
    if(c.length&&(!best||c.length>best.words.length))best={page:x,words:c};});
  return best;
}
const trlOpen=p=>{const b=trlBits(p);return !(b&32)&&((b&7)!==7||(!(b&8)&&!!trlRead(p)));};
/* Cena começada e ainda com passo de 1 a 4 por fazer: a mais recente */
function trlPending(){return trlScenes().filter(p=>trlRec(p)&&trlOpen(p)).sort((a,b)=>trlRec(b)[1]-trlRec(a)[1])[0]||null;}
/* Cena da vez: a começada; senão a próxima nova; senão uma já feita que ainda não passou pelos passos 3 e 4 */
function trlActive(){const l=trlScenes();return trlPending()||l.find(p=>!isDone(p)&&!trlRec(p))||l.find(trlOpen)||null;}
function trlStep(p){const b=trlBits(p);return !(b&1)?0:!(b&2)?1:!(b&4)?2:!(b&8)&&trlRead(p)?3:4;}
function trlRef(p,i){
  if(i===0)return {vol:3,page:p,cena:true};
  if(i===1)return {vol:3,page:p,cena:true,part:trlBits(p)&1?"frases":null};
  if(i===2)return {vol:3,page:p,cena:true,part:"ouvir"};
  if(i===3){const r=trlRead(p);return r?{vol:3,page:r}:null;}
  return null;
}
function trlPendRef(){const p=trlPending();return p?trlRef(p,trlStep(p)):null;}
/* «Próximo» no fim de uma página da trilha: o passo seguinte da mesma Cena */
function trlAfter(p){
  const a=trlPending();if(!a)return null;
  return p.id===a.id||(p.tema&&a.themes.indexOf(p.tema)>=0)||p.type==="serie"?trlRef(a,trlStep(a)):null;
}
function trlMark(p,bit){
  const k=trlKey(p),r=trlRec(p);
  if(!r&&isDone(p)&&bit<4)return; /* refazer uma Cena antiga não abre pendência */
  if(!S.trl)S.trl={};
  S.trl[k]=[trlBits(p)|bit,Date.now()];
  const ks=Object.keys(S.trl);if(ks.length>200)ks.sort((a,b)=>S.trl[a][1]-S.trl[b][1]).slice(0,ks.length-200).forEach(x=>delete S.trl[x]);
  save();
}
{const _md=markDone;markDone=function(){
  const p=P;
  if(p&&(p.tema||p.type==="serie")){
    const a=trlActive();
    if(a&&(trlBits(a)&3)===3&&!(trlBits(a)&8)&&(p.tema?a.themes.indexOf(p.tema)>=0:(trlSerie(a)||{}).page===p))trlMark(a,8);
  }
  return _md.apply(this,arguments);
};}
/* ----- passo 5: as palavras da Cena na fila de revisão ----- */
function trlWater(p){
  const now=Date.now();let due=0,next=0;
  trlData(p).words.forEach(w=>{const v=S.rvv[S.lang+":v|"+w.w.toLowerCase()];if(!v)return;if(v[0]<=now)due++;else if(!next||v[0]<next)next=v[0];});
  return {due:due,days:next?Math.max(1,Math.round((next-rvDue(0))/864e5)):0};
}
{const _sk=skRec;skRec=function(w,label,ok){
  const r=_sk.apply(this,arguments);
  if(window.__cicRec&&w)trlScenes().forEach(p=>{if((trlBits(p)&19)===3&&trlRec(p)&&trlData(p).words.some(x=>x.w.toLowerCase()===String(w).toLowerCase())&&!trlWater(p).due)trlMark(p,16);});
  return r;
};}
/* ----- o que estudar agora: a Cena vem primeiro; a revisão fica numa linha menor (renderToday, p10.js) ----- */
function studyPlan(){
  const a=trlPending();if(a)return {kind:"trail",ref:trlRef(a,trlStep(a)),scene:a,step:trlStep(a)};
  const d=dueScene();if(d)return {kind:"revisit",ref:{vol:3,page:d,cena:true},scene:d};
  const n=etNow();if(n)return n.k==="cena"?{kind:"scene",ref:etRef(n),scene:n.p,step:0}:{kind:"etapa",ref:etRef(n),item:n};
  return todayPlan();
}
function startStudy(){
  const p=studyPlan();
  if(p.kind==="trail"||p.kind==="scene"||p.kind==="etapa")return startLesson(p.ref);
  if(p.kind==="revisit"){window.__cnRevisit=true;return startLesson(p.ref);}
  return startToday();
}
/* ----- objetivo curto do Treino: até 3 palavras críticas ----- */
function focusWords(){
  const w=weakWords().slice(0,3);if(w.length)return {l:w,weak:true};
  return {l:dueKeys().filter(k=>k[2]===1).slice(0,3).map(k=>rvVocab(k[1]).e),weak:false};
}
const listPt=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1];
function focusGoal(){const f=focusWords();return {words:f,text:f.l.length?"Rever "+listPt(f.l.map(e=>"«"+e.w+"»"))+".":""};}
function trlGo(p,i){const r=trlRef(p,i);if(r)startLesson(r);}
/* ----- os 5 passos de uma Cena: folha aberta em Lições (etapas.js) ----- */
function trailHtml(a){
  const b=trlBits(a),cur=trlStep(a),w=trlWater(a),se=trlSerie(a),read=trlRead(a);
  const rows=TRL_STEPS.map((s,i)=>{
    if(i===3&&!read)return "";
    const ok=!!(b&s[0]),on=i===cur&&(i<4||w.due>0);
    let d=s[2],lab=i===0?"Começar":"Continuar",can=i<4;
    if(i===3)d=catName(read.tema)+": frases curtas para ler, com tradução";
    if(i===4){
      can=w.due>0;lab="Regar";
      d=w.due?w.due+(w.due>1?" palavras precisam":" palavra precisa")+" de água hoje":w.days&&(b&3)===3?"As palavras voltam "+(w.days===1?"amanhã":"em "+w.days+" dias"):"As palavras voltam 1 ou 2 dias depois da Cena";
    }
    const body='<span class="trl-n" aria-hidden="true">'+(ok?"✓":i+1)+'</span><span class="trl-t"><b>'+s[1]+"</b><small>"+esc(d)+"</small></span>";
    return '<li class="'+(ok?"ok":"")+(on?" on":"")+'">'+(can?'<button type="button" class="trl-s" data-trl="'+i+'"'+(on?' aria-current="step"':"")+">"+body+(on?'<span class="trl-go">'+lab+"</span>":ok?'<span class="vh">feito</span>':"")+"</button>":'<div class="trl-s">'+body+"</div>")+"</li>";
  }).join("");
  return '<div id="trl" data-id="'+a.id+'"><ol class="trl-l">'+rows+"</ol>"+
    (se&&(b&3)===3?'<button type="button" class="trl-x" data-trl="serie">Ou veja a série «'+esc(trlData(se.page).t)+"»: ela também usa "+esc(listPt(se.words.map(v=>"«"+v+"»")))+"</button>":"")+
    (trlRec(a)&&(b&3)===3&&trlOpen(a)?'<button type="button" class="trl-x" data-trl="skip">Pular para a próxima Cena</button>':"")+"</div>";
}
document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-trl]");
  if(b){
    const a=VOLUME3.pages.find(p=>p.id===$("#trl").dataset.id),v=b.dataset.trl;if(!a)return;
    closeSheet();
    if(v==="skip"){trlMark(a,32);go("vol");return;}
    if(v==="serie"){const s=trlSerie(a);if(s)startLesson({vol:3,page:s.page});return;}
    if(v==="4"){startCiclo(new Set(trlData(a).words.map(w=>S.lang+":v|"+w.w.toLowerCase())));return;}
    trlGo(a,+v);return;
  }
  const g=e.target.closest&&e.target.closest("[data-goal-go]");
  if(g){const k=g.dataset.goalGo;closeSheet();if(k==="words")startDrill("f");else startStudy();}
});
/* ----- volumes: para que serve cada um e a próxima lição recomendada ----- */
const VOLROLE={2:["Ouvir e reconhecer os sons do idioma.","ouvir e escrever"],5:["Fixar mais palavras de cada tema.","palavras e gênero"],1:["Lembrar, em jogos, as palavras que você já viu.","regar no Jardim"],4:["Entender a regra que apareceu na Cena.","frase na situação"],3:["Usar as palavras em conversas e leituras.","leitura do tema"]};
function volNext(vid){
  const a=trlActive(),V=VOLUMES.find(v=>v.id===vid),ok=p=>pageInLang(p)&&!isDone(p)&&p.type!=="cena"&&p.type!=="serie"&&!isBookPage(p);
  if(a){
    if(vid===4){const n=etNow(),x=n&&etItems(n.i).find(y=>y.k==="regra"),p=x&&x.l.find(ok);if(p)return {page:p,etapa:n.i};}
    else for(const t of a.themes||[]){const r=lessonPath().find(x=>x.vol===vid&&ok(x.page)&&(x.page.themes||[]).indexOf(t)>=0);if(r)return {page:r.page,scene:a};}
  }
  const r=lessonPath().find(x=>x.vol===vid&&ok(x.page));if(r)return {page:r.page};
  const p=V.pages.find(ok);return p?{page:p}:null;
}
function renderVolHead(show){
  const el=$("#vol-head");el.hidden=!show;if(!show)return;
  const r=VOLROLE[S.vol],n=volNext(S.vol);
  el.innerHTML="<p><b>Para que serve:</b> "+r[0]+" Dentro de cada Cena, ajuda no passo «"+r[1]+"».</p>"+
    (n?'<p class="vh-n"><small>Próximo passo recomendado'+(n.etapa!==undefined?", da etapa «"+esc(ETAPAS[n.etapa].t)+"»":n.scene?", ligado à Cena «"+esc(n.scene.sub)+"»":"")+"</small><b>"+pageTitle(n.page)+"</b><span>"+esc(pageMeta(n.page))+'</span></p><button type="button" class="btn primary wide" data-id="'+n.page.id+'">Começar</button>':"<p>Você já fez todas as lições deste volume. Escolha uma para refazer.</p>");
}
$("#vol-head").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)startPage(b.dataset.id);});
/* ----- Estatísticas: próximo passo e foco ----- */
{const _rs=renderStats;renderStats=function(){
  _rs.apply(this,arguments);
  const g=focusGoal(),n=etNow(),x=n&&etText(n),f=g.words;
  $("#st-body").insertAdjacentHTML("afterbegin",'<div class="st-next" id="st-next">'+
    (n?"<h3>Próximo passo recomendado</h3><p><b>"+esc(x.t)+"</b><br>Etapa "+(n.i+1)+" de 5, "+esc(ETAPAS[n.i].t)+(x.d==="Cena"?"":". "+esc(x.d))+'</p><button type="button" class="btn primary wide" data-goal-go="scene">'+(x.on?"Continuar":"Começar")+"</button>":"")+
    "<h3>Foco sugerido</h3>"+(f.l.length?"<p>"+(f.weak?"Palavras que você mais erra: ":"Palavras para rever hoje: ")+listPt(f.l.map(e=>"<b>"+esc(full(e))+"</b> ("+esc(e.pt)+")"))+'.</p><button type="button" class="btn wide" data-goal-go="words">Rever agora</button>':'<p class="help">Nenhuma palavra crítica agora. Siga a etapa.</p>')+"</div>");
};}

/* ----- v1.111: ler a frase em português e escrevê-la no idioma (Cena, revisão da etapa e Treino) -----
   Compara palavra por palavra com a frase da Cena, sem ligar para pontuação, maiúscula e acento. Uma letra trocada no meio de uma palavra longa passa, com aviso. */
const phTok=s=>window.__dictPlain(s).replace(/'/g,"' ").replace(/\s+/g," ").trim().split(" ");
function phraseCheck(inp,s){
  const a=phTok(inp),b=phTok(s),same=a.join(" ")===b.join(" ");
  const near=(x,y)=>{if(y.length<5||Math.abs(x.length-y.length)>1||x.slice(-1)!==y.slice(-1))return false;
    let i=0;while(i<x.length&&x[i]===y[i])i++;return x.slice(i+1)===y.slice(i+1)||x.slice(i)===y.slice(i+1)||x.slice(i+1)===y.slice(i);};
  if(same)return {ok:true,note:window.__dictNorm(inp)===window.__dictNorm(s)?"":"Repare nos acentos."};
  if(a.join("").replace(/'/g,"")===b.join("").replace(/'/g,""))return {ok:true,note:"Repare em onde as palavras se separam."};
  const dif=b.map((_,i)=>i).filter(i=>a[i]!==b[i]);
  if(a.length===b.length&&dif.length===1&&near(a[dif[0]],b[dif[0]]))return {ok:true,note:"Repare numa letra: «"+b[dif[0]]+"»."};
  /* palavras da frase certa que não apareceram, na ordem (maior sequência em comum) */
  const L=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=a[i]===b[j]?1+L[i+1][j+1]:Math.max(L[i+1][j],L[i][j+1]);
  const got=[];for(let i=0,j=0;i<a.length&&j<b.length;){if(a[i]===b[j]){got.push(j);i++;j++;}else if(L[i+1][j]>=L[i][j+1])i++;else j++;}
  return {ok:false,got:got,n:b.length};
}
const phraseHint=s=>s.split(" ").map(w=>w.replace(/\p{L}+/gu,m=>m[0]+"·".repeat(m.length-1))).join(" ");
function phraseBack(k,s,hint){
  let h="<b>"+esc(s)+"</b>";
  if(!k.ok){let j=0;h="<b>"+s.split(" ").map(w=>{const n=/[\p{L}\p{N}]/u.test(w)?phTok(w).length:0,miss=n&&Array.from({length:n},(_,x)=>j+x).some(x=>k.got.indexOf(x)<0);j+=n;return miss?'<span class="ph-m">'+esc(w)+"</span>":esc(w);}).join(" ")+"</b>";}
  return '<p class="note"><b>'+(k.ok?"Certo!":"Compare.")+"</b> "+(k.note?esc(k.note)+" ":"")+"<br>"+h+" "+speakBtn(s)+(k.ok?(hint?"<br><small>Com dica.</small>":""):"<br><small>Sublinhado: o que faltou ou mudou. Pode haver outro jeito certo de dizer; o app compara com a frase da Cena.</small>")+"</p>";
}
/* frases das Cenas dadas, para a revisão da etapa e o Treino */
function phrasePick(scenes,n){
  const by=scenes.map(p=>sh0(trlData(p).phrases.filter(x=>{const l=x[0].split(" ").length;return l>1&&l<9;}))),out=[];
  for(let k=0;out.length<n&&by.some(l=>k<l.length);k++)sh0(by).forEach(l=>{if(l[k]&&out.length<n)out.push({t:"p",s:l[k][0],pt:l[k][1]});});
  return out.sort((a,b)=>a.s.length-b.s.length);
}
const phraseScenes=()=>trlScenes().filter(p=>trlBits(p)&2);
function trainPhrases(){
  startCiclo({title:"Frases para escrever",keys:[],phrases:phrasePick(phraseScenes(),5),end:(ok,bad)=>openSheet("Frases: "+ok+" de "+(ok+bad),'<p class="help">Frases das Cenas que você já fez. Repetir a mesma frase outro dia ajuda a guardar.</p><button type="button" class="btn wide primary" id="train-trad">Mais 5 frases</button>',false)});
}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#train-trad")){closeSheet();trainPhrases();}});
