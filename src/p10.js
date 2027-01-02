/* ===== Hoje, revisão, treino, meta diária e backup ===== */
const ymd=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const R0=n=>Math.floor(Math.random()*n);
const sh0=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R0(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
/* meta diária: conta respostas (primeira tentativa de cada item) em qualquer jogo */
function dayN(){return S.day.d===ymd()?S.day.n:0;}
function bump(){
  const t=ymd();if(S.day.d!==t)S.day={d:t,n:0};
  S.day.n++;save();
}
function goalText(){const n=dayN();return n>=S.goal?"Meta de hoje cumprida: "+n+" respostas.":"Hoje: "+n+" de "+S.goal+" respostas.";}
/* vocabulário: índice e fila de revisão */
let _vi=null;
function vIdx(){
  if(_vi)return _vi;_vi={};
  for(const l in VOCAB){_vi[l]={};Object.values(VOCAB[l]).flat().forEach(e=>{const k=e.w.toLowerCase();if(!_vi[l][k])_vi[l][k]=e;});}
  return _vi;
}
const _sk=skRec;
skRec=function(w,label,ok){
  _sk(w,label,ok);bump();
  if(!ok&&w){
    const e=vIdx()[S.lang][String(w).toLowerCase()];
    if(e){const key=S.lang+":v|"+e.w.toLowerCase();if(!S.rvv[key]&&Object.keys(S.rvv).length<400){S.rvv[key]=[rvDue(1),0,0];save();}}
  }
};
function vocabItem(e){
  const cat=VOCAB[S.lang][e.cat].filter(x=>x.w!==e.w&&x.pt!==e.pt&&full(x)!==full(e));
  const ds=sh0(cat).slice(0,3).map(full);
  const k=R0(4),o=ds.slice();o.splice(k,0,full(e));
  return {q:"Como se diz «"+e.pt+"»?",o:o,a:k,w:"«"+e.pt+"» = «"+full(e)+"».",s:full(e),k:e.w,lbl:e.pt,ok:[...new Set(Object.values(VOCAB[S.lang]).flat().filter(x=>x.pt===e.pt).flatMap(x=>[x.w,full(x)]))],_v:true};
}
function rvItem(key){
  const m=/^(fr|it|en|de|zh):([a-z]+)\|(\d+)\|(\d+)$/.exec(key);if(!m)return null;
  const pg=GRAM.items[m[1]]&&GRAM.items[m[1]][m[2]]&&GRAM.items[m[1]][m[2]][+m[3]-1];
  return pg&&pg[+m[4]]?{lang:m[1],type:m[2],id:m[2]+"|"+m[3]+"|"+m[4],it:pg[+m[4]]}:null;
}
function rvVocab(key){
  const m=/^(fr|it|en|de|zh):v\|(.+)$/.exec(key);if(!m)return null;
  const e=vIdx()[m[1]][m[2]];
  return e?{type:"vocab",id:"v|"+m[2],e:e}:null;
}
function dueKeys(){
  const out=[];
  const t=Date.now();
  Object.keys(S.rv).forEach(k=>{if(k.indexOf(S.lang+":")===0&&S.rv[k][0]<=t){if(rvItem(k))out.push([S.rv[k][0],k,0]);else delete S.rv[k];}});
  Object.keys(S.rvv).forEach(k=>{if(k.indexOf(S.lang+":")===0&&S.rvv[k][0]<=t){if(rvVocab(k))out.push([S.rvv[k][0],k,1]);else delete S.rvv[k];}});
  return out.sort((a,b)=>a[0]-b[0]);
}
const dueCount=()=>dueKeys().length;
function dueItems(max){
  return dueKeys().slice(0,max).map(([,k,v])=>{
    if(!v){const r=rvItem(k);return {type:r.type,id:r.id,it:shufItem(r.it)};}
    const r=rvVocab(k);return {type:"vocab",id:r.id,it:vocabItem(r.e)};
  });
}
function renderToday(){
  const el=$("#today-sub");if(!el)return;
  {
    /* v1.111: uma coisa por vez, a lição de agora. A revisão fica em Praticar (número na barra) e o resto em Lições. */
    const p=studyPlan(),cp=p.scene?cenaPic(p.scene):null,it=p.kind==="etapa"?etText(p.item):null,n1=p.n>1?"palavras":"palavra";
    const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
    const VI={1:"d/ball",2:"d/ear",3:"d/teacup",4:"d/ink",5:"d/paper"},lt=p.ref&&!cp&&!it?VOLUMES.find(v=>v.id===p.ref.vol).types.find(x=>x[0]===p.ref.page.type):null;
    $("#today-img").src="img/"+(cp?"cenas/"+cp.img:it?it.img:p.ref?VI[p.ref.vol]||"d/book":p.kind==="done"?"d/book":"jardim/p1")+".webp";
    $("#go-today").classList.toggle("pic",!!cp);
    $("#today-t").textContent=cp?p.scene.sub:it?it.t:p.kind==="review"?"Revisar "+p.n+" "+n1:p.kind==="weak"?"Reforçar "+p.n+" palavras":lt?lt[2]+(p.ref.page.sub?": "+p.ref.page.sub.charAt(0).toLowerCase()+p.ref.page.sub.slice(1):""):cap(planText());
    const nw=etNow(),sc=cp&&nw&&nw.p===p.scene?etScenes(nw.i):null;
    el.textContent=p.kind==="revisit"?"Cena para rever":sc?"Cena "+(sc.indexOf(p.scene)+1)+" de "+sc.length:it?"O que você viu nesta etapa":"Hoje em "+LNAME[S.lang]+(p.kind==="refresh"?", para relembrar":p.kind==="review"&&gdWiltCount()?", "+gdWiltCount()+" com sede no jardim":"");
    $("#today-go").textContent=p.kind==="review"||p.kind==="refresh"||p.kind==="revisit"?"Rever agora":p.kind==="trail"||(it&&it.on)?"Continuar":p.kind==="done"?"Ver mais":"Começar";
    const due=dueCount(),bd=$("#tr-n");bd.hidden=!due;bd.textContent=due>99?"99+":due;
    $("#go-train").setAttribute("aria-label",due?"Praticar, "+due+" para revisar":"Praticar");
    renderPath(p);
    if(!$("#s-vol").hidden)renderEtapas();
  }
  const n=dayN();
  $("#goal-fill").style.width=Math.min(100,Math.round(100*n/S.goal))+"%";
  $("#goal-txt").textContent=n>=S.goal?"cumprida ("+n+")":n+" de "+S.goal;
}
const _rm=renderMe;renderMe=function(){_rm();renderToday();};
function showGame(title,sub){
  go("game");
  $("#g-title").textContent=title;$("#g-sub").textContent=sub;
  ["#stage","#cstage","#sstage","#ostage","#lstage","#rstage","#gstage"].forEach(s=>{$(s).hidden=s!=="#gstage";});
  ["cross","search","connect","sentence","odd","listen","resp","gram"].forEach(d=>{$("#dock-"+d).hidden=d!=="gram";});
  $("#g-list").hidden=true;$("#kb-toggle").hidden=true;$("#zoom-toggle").hidden=true;
  $("#s-game [data-back]").dataset.back="praticar"; /* numa lição, renderSeg (etapas.js) troca logo depois */
  fitFn=null;seedOff();
}
function startReview(){
  const due=dueItems(8);
  if(!due.length)return startToday();
  P={id:"revisao",type:"revisao",n:0};
  showGame("Revisão de hoje",LNAME[S.lang]+" · erros de páginas e de palavras");
  gm.items=due.map(r=>r.it);gm.ids=due.map(r=>r.id);gm.types=due.map(r=>r.type);gm.review=true;gm.drill=false;gm.i=0;gm.miss=0;gm.open=true;
  loadGram();
}
STAGES.revisao="#gstage";DOCKS.revisao="gram";GAMEFN.revisao=startReview;
/* treino: itens novos a cada vez (verbos por tempo ou palavras PT -> idioma), sempre digitados */
let lastDrill=null; /* kind: v verbos · w palavras · r erradas · f foco sugerido (trilha.js) */
function drillConj(tid){
  const rows=DRILL.bank[S.lang][tid],r=rows[R0(rows.length)],p=R0(6);
  const pre=r[1][p],ans=r[2][p],lab=DRILL.labels[S.lang][tid];
  let wrong=[...new Set(r[2].filter(x=>x!==ans))];
  while(wrong.length<3){const x=rows[R0(rows.length)][2][p];if(x!==ans&&wrong.indexOf(x)<0)wrong.push(x);}
  const ds=sh0(wrong).slice(0,3),k=R0(4),o=ds.slice();o.splice(k,0,ans);
  const pr=pre.endsWith(" ")||pre.endsWith("'")?pre:pre+" ";
  return {q:pr+"___  ("+r[0]+", "+lab+")",o:o,a:k,w:lab.charAt(0).toUpperCase()+lab.slice(1)+" de «"+r[0]+"»: "+r[1].map((x,i)=>(x.endsWith(" ")||x.endsWith("'")?x:x+" ")+r[2][i]).join(" · ")+".",s:pr+ans,k:pr+ans,lbl:lab,_force:true};
}
function drillWord(){
  const all=Object.values(VOCAB[S.lang]).flat(),e=all[R0(all.length)],it=vocabItem(e);it._force=true;return it;
}
function startDrill(kind,tid){
  /* mandarim: as perguntas de escrever comparam letras; o Ciclo sabe comparar pinyin com tom */
  if(S.lang==="zh"){const l=kind==="f"?focusWords().l:kind==="r"?weakWords().slice(0,10):sh0(Object.values(vIdx().zh)).slice(0,6);startCiclo({title:"Praticar",keys:l.map(e=>"zh:v|"+e.w),forms:[0,1,2],end:(ok,bad)=>openSheet("Praticar: "+ok+" de "+(ok+bad),'<p class="help">As palavras que você errou voltam amanhã.</p>',false)});return;}
  lastDrill={kind:kind,tid:tid};
  P={id:"treino",type:"treino",n:0};
  showGame("Praticar",LNAME[S.lang]+" · "+(kind==="v"?"verbos: "+DRILL.labels[S.lang][tid]:kind==="f"?"foco sugerido":kind==="r"?"palavras que você errou":"palavras: português → "+LNAME[S.lang]));
  const items=[];
  if(kind==="f")focusWords().l.forEach(e=>{const it=vocabItem(e);it._force=true;items.push(it);});
  else if(kind==="r"){sh0(weakWords().slice(0,15)).slice(0,10).forEach(e=>{const it=vocabItem(e);it._force=true;items.push(it);});}
  else for(let i=0;i<10;i++)items.push(kind==="v"?drillConj(tid):drillWord());
  if(!items.length){openSheet("Nada para rever agora","<p class=\"help\">Não há palavras para reforçar em "+esc(LNAME[S.lang])+". Conforme você estuda, as que precisarem de mais prática aparecem aqui.</p>",false);return;}
  gm.items=items;gm.ids=items.map((_,i)=>"d|"+i);gm.types=items.map(()=>"drill");gm.review=false;gm.drill=true;gm.i=0;gm.miss=0;gm.open=false;
  loadGram();
}
STAGES.treino="#gstage";DOCKS.treino="gram";GAMEFN.treino=()=>lastDrill?startDrill(lastDrill.kind,lastDrill.tid):openTrainMenu();
/* v1.113: Praticar é uma tela. O botão grande escolhe sozinho: palavras vencidas → Ciclo da palavra; sem nada vencido, as que
   ela mais erra; senão, 5 minutos. As linhas abrem o resto: cada coisa aparece num lugar só. */
function openTrainMenu(){closeSheet();go("praticar");}
const prDue=()=>(typeof dueWords==="function"?dueWords().length:0)||dueCount();
function renderPraticar(){
  const due=prDue(),gl=focusGoal(),L=DRILL.labels[S.lang]||{};
  const row=(at,ic,t,d)=>'<button type="button" class="tile plain" '+at+'><img class="mic" src="img/d/'+ic+'.webp" alt="" aria-hidden="true" width="44" height="44"><span class="tt"><b>'+t+"</b><small>"+d+"</small></span></button>";
  $("#pr-body").innerHTML='<div class="pr-now"><button type="button" class="btn wide primary" id="train-now">'+(due?"Revisar agora":gl.text?"Reforçar agora":"Praticar 5 minutos")+"</button>"+
    '<p class="help">'+(due?due+(due>1?" palavras ou frases voltaram para você rever.":" palavra ou frase voltou para você rever."):gl.text?esc(gl.text):"Nada para rever hoje. São 6 passos rápidos.")+"</p>"+
    '<button type="button" class="nx-all" id="train-more">Revisar de outro jeito ›</button></div>'+
    '<div class="tiles one vols">'+
    (phraseScenes().length?row('id="train-trad"',"pen","Escrever frases","Leia em português e escreva em "+esc(LNAME[S.lang].toLowerCase())):"")+
    row('id="train-short"',"clock","Tenho pouco tempo",S.lang==="zh"?"2 ou 5 minutos":"2 minutos, 5 minutos ou cruzadas calmas")+
    (VOLUMES.find(v=>v.id===1).pages.some(pageInLang)?row('data-pick-vol="1"',"ball","Jogos","Cruzadas, memória e outros"):"")+
    row('id="go-lib"',"list","Por assunto",S.lang==="zh"?"A Cena e os caracteres":"Gramática, pronúncia, vocabulário e conversas")+
    (Object.keys(L).length?row('id="train-verbs"',"ink","Verbos","Escreva cada verbo na forma certa"):"")+"</div>";
}
/* v1.113: os 4 jogos feitos com frases dos livros abrem em Livros */
$("#books-games").addEventListener("click",()=>{const V=VOLUMES.find(v=>v.id===1);openSheet("Jogos com os livros",V.types.filter(t=>BKGAME[t[0]]&&V.pages.some(p=>p.type===t[0]&&pageInLang(p))).map(t=>trBtn('data-bkgame="'+t[0]+'"',esc(t[2]))).join(""),false);});
$("#sheet-in").addEventListener("click",e=>{const b=e.target.closest("[data-bkgame]");if(b){closeSheet();S.vol=1;S.fGame=b.dataset.bkgame;S.fTheme="all";save();go("index");}});
/* aviso de mudança de lugar: só para quem já usava o app */
{const K="mots-parole-libmv",el=$("#lib-moved");let seen=true;try{seen=!!localStorage.getItem(K);if(!seen&&!Object.keys(S.done).length){localStorage.setItem(K,"1");seen=true;}}catch(_){}
  el.hidden=seen;$("#lib-ok").addEventListener("click",()=>{el.hidden=true;try{localStorage.setItem(K,"1");}catch(_){}});}
const trBtn=(at,t,off)=>'<button type="button" class="btn wide" '+at+' style="margin-bottom:8px"'+(off?" disabled":"")+">"+t+"</button>";
$("#go-train").addEventListener("click",openTrainMenu);
$("#s-praticar").addEventListener("click",e=>{
  if(e.target.closest("#go-lib"))return go("lib");
  if(e.target.closest("#train-now")){if(prDue())startReview();else if(focusGoal().text)startDrill("f");else if(window.__f5Open)__f5Open();return;}
  if(e.target.closest("#train-short"))return openSheet("Tenho pouco tempo",trBtn('id="train-two"',"2 minutos: 3 passos")+trBtn('id="train-five"',"5 minutos: 6 passos")+(S.lang==="zh"?"":trBtn('id="train-night"',"Cruzadas da noite: sem tempo e sem som")),false);
  if(e.target.closest("#train-more")){
    const due=typeof dueWords==="function"?dueWords().length:0,nw=weakWords().length;
    return openSheet("Revisar de outro jeito",trBtn('id="train-cards"',"Cartões: Fácil ou Preciso rever ("+due+")",!due)+(S.lang==="zh"?"":trBtn('id="train-mem"',"Memória com as palavras em revisão"))+trBtn('data-train="r"',"Palavras que errei ("+nw+")",!nw)+trBtn('data-train="w"',"Palavras sorteadas: português → "+esc(LNAME[S.lang]))+(due?"":'<p class="help">Os Cartões voltam quando houver palavras para rever.</p>'),false);
  }
  if(e.target.closest("#train-verbs")){const L=DRILL.labels[S.lang]||{};openSheet("Verbos em "+LNAME[S.lang].toLowerCase(),Object.keys(L).map(t=>trBtn('data-train="v|'+esc(t)+'"',esc(L[t]))).join(""),false);}
});
$("#sheet-in").addEventListener("click",e=>{
  const t=e.target.closest("[data-train]");
  if(t){closeSheet();const v=t.dataset.train;if(v==="w")startDrill("w");else if(v==="r")startDrill("r");else startDrill("v",v.slice(2));return;}
  if(e.target.closest("#drill-more")){closeSheet();GAMEFN.treino();return;}
  if(e.target.closest("#rv-next")){closeSheet();const np=nextNewPage();if(np)startLesson(np);else go("home");}
});
function startToday(){
  const pl=todayPlan();
  if(pl.kind==="review")return startReview();
  if(pl.kind==="weak")return startDrill("r");
  if(pl.kind==="revisit"){window.__cnRevisit=true;return startLesson(pl.ref);}
  if(pl.kind==="refresh"){S.rfd=ymd();save();return startLesson(pl.ref);}
  if(pl.kind==="lesson")return startLesson(pl.ref);
  if(pl.gated)return openSheet("Mais palavras primeiro","<p class=\"help\">Por enquanto você fez todas as lições de palavras e jogos disponíveis em "+esc(LNAME[S.lang])+". Ainda restam "+pl.gated+" páginas de gramática e frases, que abrem aos poucos conforme você acerta mais palavras. Treine e revise as palavras (menu Treino) e elas vão aparecendo. Você pode abri-las quando quiser em Lições.</p>",false);
  openSheet("Tudo em dia","<p class=\"help\">Você concluiu todas as lições da trilha em "+esc(LNAME[S.lang])+" e não há nada para revisar. Experimente Praticar, que gera itens novos a cada rodada.</p>",false);
}
$("#go-today").addEventListener("click",startStudy);
/* meta diária nos ajustes */
function syncGoal(){$$("#goal-seg [data-goal]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.goal===S.goal)));}
$("#goal-seg").addEventListener("click",e=>{const b=e.target.closest("[data-goal]");if(!b)return;S.goal=+b.dataset.goal;save();syncGoal();renderToday();});
const _go=go;go=function(n){_go(n);if(n==="settings")syncGoal();};
/* backup */
let bkPending=null;
function bkReset(){bkPending=null;const g=$("#bk-go"),n=$("#bk-note"),f=$("#bk-file");if(g)g.hidden=true;if(n)n.textContent="";if(f)f.value="";}
$("#bk-save").addEventListener("click",()=>{
  try{
    const blob=new Blob([JSON.stringify(S)],{type:"application/json"}),a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download="litteraria-progresso-"+ymd()+".json";
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
    S.bk=Date.now();save();renderBkWarn();
    $("#bk-note").textContent="Backup baixado: procure o arquivo litteraria-progresso-"+ymd()+".json em Downloads.";
  }catch(_){$("#bk-note").textContent="Não consegui gerar o arquivo neste navegador.";}
});
$("#bk-file").addEventListener("change",e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const rd=new FileReader();
  rd.onload=()=>{
    try{
      const o=JSON.parse(String(rd.result));
      if(!o||typeof o!=="object"||(!o.done&&!o.plays&&!o.sk))throw 0;
      bkPending=JSON.stringify(o);
      $("#bk-note").textContent="Arquivo válido: "+Object.keys(o.done||{}).length+" páginas concluídas, "+(Object.keys(o.rv||{}).length+Object.keys(o.rvv||{}).length)+" itens em revisão. Toque em Restaurar para substituir o progresso atual.";
      $("#bk-go").hidden=false;
    }catch(_){bkPending=null;$("#bk-go").hidden=true;$("#bk-note").textContent="Esse arquivo não parece um backup do app Litteraria.";}
  };
  rd.onerror=()=>{$("#bk-note").textContent="Não consegui ler o arquivo.";};
  rd.readAsText(f);
});
$("#bk-go").addEventListener("click",()=>{
  if(!bkPending)return;
  try{localStorage.setItem(KEY,bkPending);location.reload();}catch(_){$("#bk-note").textContent="O navegador não deixou gravar. Nada foi alterado.";}
});

/* ===== zoom opcional, aviso de backup e erro ao salvar ===== */
const VP_LOCK="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover";
const VP_FREE="width=device-width, initial-scale=1, viewport-fit=cover";
function applyZoom(){const m=document.querySelector('meta[name="viewport"]');if(m)m.setAttribute("content",S.zoom?VP_FREE:VP_LOCK);}
function syncZoom(){$$("#zoom-seg [data-zoom]").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.zoom==="on")===S.zoom)));}
$("#zoom-seg").addEventListener("click",e=>{const b=e.target.closest("[data-zoom]");if(!b)return;S.zoom=b.dataset.zoom==="on";save();applyZoom();syncZoom();});
const _go2=go;go=function(n){_go2(n);if(n==="settings")syncZoom();};
applyZoom();
let toastT=0;
function say(msg){const t=$("#toast");if(!t)return;t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true;},6000);}
let failShown=false;
function saveFail(){if(failShown)return;failShown=true;say("Não consegui salvar o progresso neste navegador. Baixe um backup em Ajustes para não perder nada.");}
function renderBkWarn(){
  const el=$("#bk-warn");if(!el)return;
  const now=Date.now(),has=Object.keys(S.done).length>=3;
  const idle=S.bk?now-S.bk:now-(S.since||now);
  const show=has&&idle>(S.bk?14:7)*DAY&&now>S.bks;
  el.hidden=!show;
  if(show)$("#bk-warn-txt").textContent=S.bk?"Seu último backup foi há "+Math.floor((now-S.bk)/DAY)+" dias. Se trocar de celular ou limpar o navegador, o progresso some.":"Você ainda não fez backup do progresso, que fica só neste aparelho.";
}
$("#bk-warn-go").addEventListener("click",()=>{go("settings");const b=$("#bk-save");if(b)b.focus();});
$("#bk-warn-later").addEventListener("click",()=>{S.bks=Date.now()+7*DAY;save();renderBkWarn();});
const _rt=renderToday;renderToday=function(){_rt();renderBkWarn();};

/* ----- versão e envio de sugestões ----- */
function verText(){return "Versão "+APP_REL.v+" · atualizado em "+APP_REL.d.split("-").reverse().join("/");}
function showVer(){["#ver-line","#ver-set"].forEach(s=>{const e=$(s);if(e)e.textContent=verText();});}
showVer();
/* Formulário do Google: preencha action (URL terminada em /formResponse) e os três campos entry.NNN.
   Enquanto action estiver vazio, o envio fica desligado e o app só oferece "Copiar o texto". */
const FB_FORM={action:"https://docs.google.com/forms/d/e/1FAIpQLSccWT9AFf5q5ALhaijoAje_E96RPcUB4FiNrWkkfnLsV9cC9A/formResponse",kind:"entry.958003478",text:"entry.474885746",info:"entry.1734770126"};
let fbFrom="home";
function fbDiag(){return "Versão "+APP_REL.v+" ("+APP_REL.d+") · idioma "+S.lang+" · volume "+S.vol+" · tela "+innerWidth+"x"+innerHeight+" · "+navigator.userAgent;}
function openFeedback(){
  const cur=SCREENS.find(s=>!$("#s-"+s).hidden);fbFrom=cur&&cur!=="feedback"?cur:"home";if(fbFrom==="game")fbFrom="home";
  closeSheet();go("feedback");
  $("#fb-note").textContent=FB_FORM.action?"":"O envio direto ainda não foi ativado neste app. Use \"Copiar o texto\" e mande para a Camila.";
  $("#fb-send").disabled=!FB_FORM.action;
}
function fbBody(){const tx=$("#fb-text").value.trim();return tx+($("#fb-diag").checked?"\n\n---\n"+fbDiag():"");}
$("#fb-back").addEventListener("click",()=>go(fbFrom));
document.addEventListener("click",e=>{
  if(e.target.closest("[data-feedback]")){openFeedback();return;}
  const k=e.target.closest("[data-fbk]");
  if(k){$$("[data-fbk]").forEach(b=>b.setAttribute("aria-pressed",String(b===k)));return;}
  if(e.target.closest("#fb-send")){
    const tx=$("#fb-text").value.trim();if(!tx){$("#fb-note").textContent="Escreva algo antes de enviar.";$("#fb-text").focus();return;}
    const kind=$('[data-fbk][aria-pressed="true"]').dataset.fbk,fd=new URLSearchParams();
    fd.set(FB_FORM.kind,kind);fd.set(FB_FORM.text,tx);if($("#fb-diag").checked)fd.set(FB_FORM.info,fbDiag());
    $("#fb-send").disabled=true;$("#fb-note").textContent="Enviando...";
    fetch(FB_FORM.action,{method:"POST",mode:"no-cors",body:fd}).then(()=>{$("#fb-text").value="";$("#fb-note").textContent="Enviado. Obrigada!";say("Enviado. Obrigada!");$("#fb-send").disabled=false;})
    .catch(()=>{$("#fb-note").textContent="Não consegui enviar (sem internet?). Seu texto continua aqui; tente de novo ou use \"Copiar o texto\".";$("#fb-send").disabled=false;});
    return;
  }
  if(e.target.closest("#fb-copy")){
    const tx=$("#fb-text").value.trim();if(!tx){$("#fb-note").textContent="Escreva algo antes de copiar.";return;}
    const body=$('[data-fbk][aria-pressed="true"]').dataset.fbk+": "+fbBody();
    (navigator.clipboard?navigator.clipboard.writeText(body):Promise.reject()).then(()=>say("Texto copiado.")).catch(()=>{$("#fb-text").value=body;$("#fb-text").select();$("#fb-note").textContent="Não consegui copiar sozinho: o texto está selecionado, copie com o seu aparelho.";});
  }
});
