/* ===== O caminho em 5 etapas (v1.111) =====
   Pedido dela (28/12/2026): «tô sentindo falta de uma lógica de progressão». Escolha dela no cartão: «5 etapas, todas abertas».
   Cada etapa: 3 ou 4 Cenas → um som → uma regra → revisão que fecha a etapa. O app mostra a ordem, mas nada fica trancado.
   Os nomes, a divisão das Cenas e a ordem das regras (do mais simples ao mais difícil) são julgamento de Claude, sem fonte.
   Só a revisão grava algo novo: S.trl["idioma:etapa-N"]=[bits, quando]: 1 = revisão feita; 2 = a pessoa pediu para seguir para a próxima etapa.
   Quem já tinha Cenas feitas não volta atrás: sons, regras e revisões que faltam em etapas antigas ficam à mostra, mas o Início segue a Cena da vez. */
const ETAPAS=[
  {t:"Primeiros encontros",n:3,som:["alfabeto-1","alfabeto-2"],sl:"o alfabeto",regra:[["artigos","artigos"],["plural","plural"]]},
  {t:"Comer e comprar",n:3,som:["som-1","sons-1"],regra:[["presente","presente"],["negacao","negação"]]},
  {t:"Pela cidade",n:4,som:["som-2","sons-2"],regra:[["prep","preposições"],["possessivos","possessivos"]]},
  {t:"Dia a dia",n:3,som:["som-3","sons-3"],regra:[["reflexivos","reflexivos"],["passado","passado"]]},
  {t:"Com outras pessoas",n:4,som:["som-4","sons-4"],regra:[["futuro","futuro"],["condicional","condicional"],["subjuntivo","subjuntivo"]]}];
const etBits=i=>((S.trl||{})[S.lang+":etapa-"+(i+1)]||[0])[0];
function etMark(i,bit){if(!S.trl)S.trl={};S.trl[S.lang+":etapa-"+(i+1)]=[etBits(i)|bit,Date.now()];save();}
function etScenes(i){let a=0;for(let k=0;k<i;k++)a+=ETAPAS[k].n;const l=trlScenes();return i===ETAPAS.length-1?l.slice(a):l.slice(a,a+ETAPAS[i].n);}
const etPages=(V,ids)=>ids.map(id=>V.pages.find(p=>p.id===id)).filter(p=>p&&pageInLang(p)&&(V!==VOLUME2||p.type==="som"||canHear()));
function etItems(i){
  const E=ETAPAS[i],out=etScenes(i).map(p=>({i:i,k:"cena",p:p,done:isDone(p)&&!(trlRec(p)&&trlOpen(p))}));
  const s=etPages(VOLUME2,E.som),r=etPages(VOLUME4,E.regra.map(x=>x[0]+"-1"));
  if(s.length)out.push({i:i,k:"som",l:s,vol:2,done:s.every(isDone)});
  if(r.length)out.push({i:i,k:"regra",l:r,vol:4,done:r.every(isDone)});
  out.push({i:i,k:"rev",done:!!(etBits(i)&1)});
  return out;
}
const etOpen=i=>!(etBits(i)&2)&&etItems(i).some(x=>!x.done);
/* o que vem agora: a Cena começada; senão a próxima Cena nova, mas antes dela o que falta para fechar a etapa anterior */
function etNow(){
  const L=ETAPAS.map((_,i)=>etItems(i)),a=trlPending();
  if(a)for(const l of L){const x=l.find(y=>y.p===a);if(x)return x;}
  let f=L.findIndex(l=>l.some(x=>x.k==="cena"&&!x.done));
  if(f<0)f=L.findIndex((l,i)=>etOpen(i));
  else if(f>0&&!L[f].some(x=>x.k==="cena"&&x.done)&&etOpen(f-1))f--;
  return f<0?null:L[f].find(x=>!x.done);
}
/* a lição seguinte à de agora, na mesma ordem */
function etAfter(x){
  const l=[];for(let i=x.i;i<ETAPAS.length;i++)l.push(...etItems(i));
  const k=l.findIndex(y=>y.k===x.k&&y.i===x.i&&y.p===x.p);
  return l.slice(k+1).find(y=>!y.done)||null;
}
function etRef(x){
  if(x.k==="cena")return trlRef(x.p,Math.min(3,trlStep(x.p)))||{vol:3,page:x.p,cena:true};
  if(x.k==="rev")return {etapa:x.i,page:{id:"etapa-"+(x.i+1),type:"etapa",n:x.i+1,sub:""}};
  return {vol:x.vol,page:x.l.find(p=>!isDone(p))||x.l[0]};
}
function etText(x){
  const E=ETAPAS[x.i],cont=x.l&&x.l.length>1&&!x.done&&x.l.some(isDone)?" · "+(x.l.filter(isDone).length+1)+" de "+x.l.length:"";
  if(x.k==="cena"){const s=trlStep(x.p),on=!!trlRec(x.p)&&!x.done;return {img:"cenas/"+cenaPic(x.p).img,t:x.p.sub,d:on?"Passo "+(s+1)+" de 5: "+TRL_STEPS[s][1].toLowerCase():"Cena",on:on};}
  if(x.k==="som")return {img:"d/ear",t:"Um som",d:"Pronúncia: "+(E.sl||"escrever e ouvir")+cont};
  if(x.k==="regra")return {img:"d/ink",t:"Uma regra",d:"Gramática: "+listPt(E.regra.map(r=>r[1]))+cont};
  return {img:"d/garden",t:"Revisão da etapa",d:"Palavras, escrita e frases das "+etScenes(x.i).length+" Cenas"};
}
/* lições que fazem parte de alguma etapa: o «Próximo» delas segue a etapa */
const ET_IDS=new Set(ETAPAS.reduce((a,E)=>a.concat(E.som,E.regra.map(r=>r[0]+"-1")),[]));
const inEtapas=p=>p.type==="cena"||p.type==="serie"||!!p.tema||ET_IDS.has(p.id);
/* fim da Cena: avisa quando a regra citada só será estudada numa etapa adiante */
function etLater(pg){const i=ETAPAS.findIndex(E=>E.regra.some(r=>r[0]===pg.type)),n=etNow();return i>=0&&n&&i>n.i?"<small>Não precisa estudar agora: essa regra vem na etapa "+(i+1)+".</small>":"";}
/* ----- revisão da etapa: 9 palavras das Cenas dela (as mais difíceis primeiro) e 3 frases, na ordem que ela pediu:
   ligar a palavra à tradução (5) → ouvir e escrever a palavra (4) → ler a frase em português e escrevê-la no idioma (3) ----- */
function etWords(i){
  const sk=S.sk[S.lang]||{},hard=k=>{const a=sk[k]||[0,0];return a[1]-a[0];};
  const by=etScenes(i).map(p=>trlData(p).words.map(w=>w.w.toLowerCase()).filter(k=>rvVocab(S.lang+":v|"+k)).sort((a,b)=>hard(b)-hard(a)));
  const out=[];for(let k=0;out.length<9&&by.some(l=>k<l.length);k++)by.forEach(l=>{if(l[k]&&out.length<9&&out.indexOf(l[k])<0)out.push(l[k]);});
  return out.map(k=>S.lang+":v|"+k);
}
function etReview(i){
  startCiclo({title:"Revisão da etapa "+(i+1),keys:etWords(i),forms:[0,0,0,0,0,4,4,4,4],phrases:phrasePick(etScenes(i),3),end:(ok,bad)=>{
    etMark(i,1);const n=etNow(),left=etItems(i).filter(x=>!x.done).length;
    openSheet(left?"Revisão concluída":"Etapa "+(i+1)+" concluída",'<p class="help">'+esc(ETAPAS[i].t)+": "+ok+" de "+(ok+bad)+" certas, entre palavras e frases."+(bad?" As palavras que você errou voltam no Treino.":"")+"</p>"+
      (n?'<p><b>Agora:</b> '+esc("etapa "+(n.i+1)+", "+ETAPAS[n.i].t+". "+etText(n).t)+'</p><button type="button" class="btn wide primary" data-et-now style="margin-bottom:8px">Continuar</button>':"<p>Você concluiu as 5 etapas. As palavras continuam voltando no Treino, e há mais lições na Biblioteca.</p>")+
      '<button type="button" class="btn wide" data-et-map>Ver as etapas</button>',false);
  }});
}
{const _sl=startLesson;startLesson=function(r){return r&&r.etapa!==undefined?etReview(r.etapa):_sl(r);};}
/* ----- Lições: as 5 etapas; só a de agora começa aberta ----- */
function renderEtapas(){
  const el=$("#etapas");if(!el)return;
  const now=etNow();
  el.innerHTML=ETAPAS.map((E,i)=>{
    const l=etItems(i),nd=l.filter(x=>x.done).length,ok=nd===l.length,on=!!now&&now.i===i,cs=etScenes(i);
    const sub=ok?cs.length+" Cenas · feita":on?"Você está aqui · "+nd+" de "+l.length+" feitas":nd?nd+" de "+l.length+" feitas":cs.map(p=>p.sub.replace(/^(No|Na|O|A) /,"").replace(/ \(.*\)$/,"").toLowerCase()).join(", ").replace(/^./,c=>c.toUpperCase());
    const rows=l.map((x,j)=>{const t=etText(x),cur=on&&x.k===now.k&&x.p===now.p;
      return '<div class="et-i'+(cur?" now":"")+'"><button type="button" class="et-b" data-et="'+i+"."+j+'"'+(cur?' aria-current="step"':"")+'><img class="'+(x.k==="cena"?"":"mic")+'" src="img/'+t.img+'.webp" alt="" loading="lazy" decoding="async"><span class="trl-t"><b>'+esc(t.t)+"</b><small>"+esc(t.d)+"</small></span>"+(x.done?'<span class="et-ok" aria-hidden="true">✓</span><span class="vh">feita</span>':"")+"</button>"+
        (cur?'<button type="button" class="trl-go" data-et-now>'+(t.on||(x.l&&x.l.some(isDone))?"Continuar":"Começar")+"</button>":"")+"</div>";}).join("");
    const skip=on&&!ok&&i<ETAPAS.length-1&&l.every(x=>x.k!=="cena"||x.done)?'<button type="button" class="trl-x" data-et-skip="'+i+'">Seguir para a próxima etapa</button>':"";
    return '<details class="et'+(ok?" ok":on?" on":"")+'"'+(on?" open":"")+'><summary><span class="trl-n" aria-hidden="true">'+(ok?"✓":i+1)+'</span><span class="trl-t"><b>'+E.t+"</b><small>"+esc(sub)+"</small></span></summary>"+rows+skip+"</details>";
  }).join("");
}
/* os 5 passos de uma Cena já começada, numa folha */
function openScene(p){openSheet(p.sub,trailHtml(p),false);}
document.addEventListener("click",e=>{
  const q=s=>e.target.closest&&e.target.closest(s);
  let b=q("[data-et-skip]");if(b){etMark(+b.dataset.etSkip,2);renderEtapas();return;}
  if(q("[data-et-map]")){closeSheet();go("vol");return;}
  if(q("[data-et-now]")){closeSheet();const n=etNow();if(n)startLesson(etRef(n));else go("home");return;}
  b=q("[data-et]");if(!b)return;
  const a=b.dataset.et.split("."),x=etItems(+a[0])[+a[1]];if(!x)return;
  if(x.k==="cena"&&(x.done||trlRec(x.p)))openScene(x.p);else startLesson(etRef(x));
});
/* ----- Início: em que etapa a pessoa está e a lição seguinte ----- */
function renderPath(plan){
  const n=etNow(),i=n?n.i:-1;
  $("#et-line").innerHTML="<span>"+esc(LNAME[S.lang])+" · </span>"+(n?"<b>Etapa "+(i+1)+" de "+ETAPAS.length+"</b> · "+esc(ETAPAS[i].t):"<b>5 etapas concluídas</b>");
  $("#et-bar").innerHTML=ETAPAS.map((_,k)=>{const l=etItems(k);return '<i><u style="width:'+Math.round(100*l.filter(x=>x.done).length/l.length)+'%"></u></i>';}).join("");
  const nx=plan.kind==="revisit"?n:n&&etAfter(n),el=$("#go-next");el.hidden=!nx;
  if(nx){const t=etText(nx);el.innerHTML='<img class="'+(nx.k==="cena"?"":"mic")+'" src="img/'+t.img+'.webp" alt=""><span class="trl-t"><small>Depois desta</small><b>'+esc(t.t)+"</b></span>";el.__x=nx;}
}
$("#go-next").addEventListener("click",()=>{const x=$("#go-next").__x;if(x)startLesson(etRef(x));});
