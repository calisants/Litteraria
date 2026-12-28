/* ===== Trilha da Cena (v1.109) =====
   A Cena é a espinha dorsal do estudo. Cinco passos, sempre na mesma ordem:
     1 palavras e gênero → 2 frase na situação → 3 ouvir e escrever → 4 leitura do tema (ou uma série que usa as mesmas palavras) → 5 regar no Jardim.
   Os passos 1 e 2 são a própria Cena; o 3 repete a Cena só com ouvir e escrever; o 4 é a Lição do Jardim do tema (licao7.js) ou a série; o 5 é o Ciclo da palavra com as palavras dela.
   S.trl["idioma:cena-…"]=[bits, quando mexeu]: 1, 2, 4, 8 e 16 = passos 1 a 5; 32 = a pessoa pediu para seguir para a próxima.
   Cena já concluída sem registro (feita antes desta versão) não vira pendência: fica só como sugestão quando não há Cena nova.
   O passo 5 depende do dia (as palavras voltam em 1 ou 2 dias), por isso não segura a próxima Cena. A ordem dos passos é julgamento de Claude, sem fonte. */
const TRL_STEPS=[[1,"Palavras e gênero","As palavras da Cena, com o artigo certo"],[2,"Frase na situação","Frases úteis e diálogo"],[4,"Ouvir e escrever","Ouça as frases e escreva as palavras"],[8,"Leitura do tema","Frases curtas para ler, com tradução"],[16,"Regar no Jardim","As palavras voltam para você lembrar"]];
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
  const n=trlScenes().find(p=>!isDone(p));if(n)return {kind:"scene",ref:trlRef(n,0),scene:n,step:0};
  return todayPlan();
}
function startStudy(){
  const p=studyPlan();
  if(p.kind==="trail"||p.kind==="scene")return startLesson(p.ref);
  if(p.kind==="revisit"){window.__cnRevisit=true;return startLesson(p.ref);}
  return startToday();
}
/* página de pronúncia que vem antes da próxima Cena na trilha */
function studySound(){const r=lessonPath().find(eligible);return r&&r.audio?r:null;}
/* ----- objetivo curto: até 3 palavras críticas + fechar a Cena ativa (Treino e Estatísticas) ----- */
function focusWords(){
  const w=weakWords().slice(0,3);if(w.length)return {l:w,weak:true};
  return {l:dueKeys().filter(k=>k[2]===1).slice(0,3).map(k=>rvVocab(k[1]).e),weak:false};
}
const listPt=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1];
function focusGoal(){
  const f=focusWords(),a=trlActive(),left=a?TRL_STEPS.slice(0,4).filter((s,i)=>!(trlBits(a)&s[0])&&(i<3||trlRead(a))).length:0;
  const t=[];
  if(f.l.length)t.push("rever "+listPt(f.l.map(e=>"«"+e.w+"»")));
  if(a&&left)t.push((trlRec(a)||isDone(a)?"fechar":"fazer")+" a Cena «"+a.sub+"»"+(trlRec(a)||isDone(a)?" (passo "+(trlStep(a)+1)+" de 5)":""));
  const s=t.join(" e ");
  return {words:f,scene:left?a:null,left:left,text:s?s.charAt(0).toUpperCase()+s.slice(1)+".":""};
}
function trlGo(p,i){const r=trlRef(p,i);if(r)startLesson(r);}
function trlContinue(){const a=trlActive();if(a)trlGo(a,trlStep(a));}
/* ----- cartão «Estudar agora» em Lições ----- */
function renderTrail(){
  const el=$("#trl");if(!el)return;
  const a=trlActive()||trlScenes()[0];
  $("#trl-w").hidden=!a;if(!a)return;
  const b=trlBits(a),cur=trlStep(a),w=trlWater(a),se=trlSerie(a),read=trlRead(a),x=cenaPic(a);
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
  el.innerHTML='<img class="cn-cov" id="vol-cov" src="img/cenas/'+x.img+'.webp" alt="" aria-hidden="true"><div class="trl-h"><small>Trilha da Cena</small><h3>'+esc(a.sub)+'</h3></div><ol class="trl-l">'+rows+"</ol>"+
    (se&&(b&3)===3?'<button type="button" class="trl-x" data-trl="serie">Ou veja a série «'+esc(trlData(se.page).t)+"»: ela também usa "+esc(listPt(se.words.map(v=>"«"+v+"»")))+"</button>":"")+
    (trlRec(a)&&(b&3)===3&&trlOpen(a)?'<button type="button" class="trl-x" data-trl="skip">Pular para a próxima Cena</button>':"");
  el.dataset.id=a.id;
}
document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-trl]");
  if(b){
    const a=VOLUME3.pages.find(p=>p.id===$("#trl").dataset.id),v=b.dataset.trl;if(!a)return;
    if(v==="skip"){trlMark(a,32);renderTrail();$("#trl").scrollIntoView({block:"start"});return;}
    if(v==="serie"){const s=trlSerie(a);if(s)startLesson({vol:3,page:s.page});return;}
    if(v==="4"){startCiclo(new Set(trlData(a).words.map(w=>S.lang+":v|"+w.w.toLowerCase())));return;}
    trlGo(a,+v);return;
  }
  const g=e.target.closest&&e.target.closest("[data-goal-go]");
  if(g){const k=g.dataset.goalGo;closeSheet();if(k==="words")startDrill("f");else trlContinue();}
});
/* ----- volumes: para que serve cada um e a próxima lição recomendada ----- */
const VOLROLE={2:["Ouvir e reconhecer os sons do idioma.","ouvir e escrever"],5:["Fixar mais palavras de cada tema.","palavras e gênero"],1:["Lembrar, em jogos, as palavras que você já viu.","regar no Jardim"],4:["Entender a regra que apareceu na Cena.","frase na situação"],3:["Usar as palavras em conversas e leituras.","leitura do tema"]};
function volNext(vid){
  const a=trlActive(),V=VOLUMES.find(v=>v.id===vid),ok=p=>pageInLang(p)&&!isDone(p)&&p.type!=="cena"&&p.type!=="serie"&&!isBookPage(p);
  if(a){
    if(vid===4){const e=__cnEstr[S.lang+":"+trlData(a).id],p=e&&V.pages.find(x=>x.id===e[0]);if(p&&ok(p))return {page:p,scene:a};}
    else for(const t of a.themes||[]){const r=lessonPath().find(x=>x.vol===vid&&ok(x.page)&&(x.page.themes||[]).indexOf(t)>=0);if(r)return {page:r.page,scene:a};}
  }
  const r=lessonPath().find(x=>x.vol===vid&&ok(x.page));if(r)return {page:r.page};
  const p=V.pages.find(ok);return p?{page:p}:null;
}
function renderVolHead(show){
  const el=$("#vol-head");el.hidden=!show;if(!show)return;
  const r=VOLROLE[S.vol],n=volNext(S.vol);
  el.innerHTML="<p><b>Para que serve:</b> "+r[0]+" Na Trilha da Cena, ajuda no passo «"+r[1]+"».</p>"+
    (n?'<p class="vh-n"><small>Próximo passo recomendado'+(n.scene?", ligado à Cena «"+esc(n.scene.sub)+"»":"")+"</small><b>"+pageTitle(n.page)+"</b><span>"+esc(pageMeta(n.page))+'</span></p><button type="button" class="btn primary wide" data-id="'+n.page.id+'">Começar</button>':"<p>Você já fez todas as lições deste volume. Escolha uma para refazer.</p>");
}
$("#vol-head").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)startPage(b.dataset.id);});
$("#vol-cat").addEventListener("toggle",()=>{const o=$("#vol-cat").open;if(!!S.cat!==o){S.cat=o;save();}});
/* ----- Estatísticas: próximo passo e foco ----- */
{const _rs=renderStats;renderStats=function(){
  _rs.apply(this,arguments);
  const g=focusGoal(),a=trlActive(),i=a?trlStep(a):0,f=g.words;
  $("#st-body").insertAdjacentHTML("afterbegin",'<div class="st-next" id="st-next">'+
    (g.scene?"<h3>Próximo passo recomendado</h3><p><b>"+esc(a.sub)+"</b><br>Passo "+(i+1)+" de 5: "+TRL_STEPS[i][1].toLowerCase()+'</p><button type="button" class="btn primary wide" data-goal-go="scene">'+(trlBits(a)?"Continuar a Cena":"Começar a Cena")+"</button>":"")+
    "<h3>Foco sugerido</h3>"+(f.l.length?"<p>"+(f.weak?"Palavras que você mais erra: ":"Palavras para rever hoje: ")+listPt(f.l.map(e=>"<b>"+esc(full(e))+"</b> ("+esc(e.pt)+")"))+'.</p><button type="button" class="btn wide" data-goal-go="words">Rever agora</button>':'<p class="help">Nenhuma palavra crítica agora. Siga a Cena.</p>')+"</div>");
};}
