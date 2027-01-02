/* ===== Ciclo da palavra (v1.57): a mesma palavra volta em formas diferentes =====
   Ver (desenho + escolher o significado) → Ouvir (escolher o significado; «Mostrar a palavra» funciona sem áudio)
   → Escrever (digitar) → Usar na frase (completar). A forma vem do degrau da revisão: (degrau + erros) % 4.
   Acertar sobe um degrau (e muda a forma); errar volta 2 degraus, amanhã, e a forma também muda. Sem tempo e sem pontos. */
(function(){
  const FORMS=["Ver","Ouvir","Escrever","Usar na frase","Ouvir e escrever","Frase traduzida"]; /* 4 e 5: só na revisão da etapa e no Treino de frases (v1.111) */
  let deck=[],ci=0,cur=null,ok=0,bad=0,heard=false,seen=[],et=null;
  /* expressão guardada na leitura (v1.113): ver, escrever a frase, ouvir */
  const formOf=cd=>cd.t==="c"?(/\s/.test(cd.o.w)?[0,5,1][cd.o.s%3]:cd.o.s%4):((S.rvv[cd.k]||[0,0,0])[1]+((S.rvv[cd.k]||[0,0,0])[2]||0))%4;
  function entry(cd){
    if(cd.t==="p")return {w:cd.s,pt:cd.pt,_c:1};
    if(cd.t==="c")return {w:cd.o.w,pt:cd.o.pt,_c:1};
    const r=rvVocab(cd.k);return r?r.e:null;
  }
  function opts(e){
    if(e._c&&/\s/.test(e.w)){
      const p=[...new Set(S.cad.filter(c=>c.l===S.lang&&/\s/.test(c.w)).map(c=>c.pt).concat(BOOKS.filter(b=>b.lang===S.lang).flatMap(b=>(BOOKEXP[b.id]||[]).flat().map(x=>x[1]))))].filter(x=>x&&x!==e.pt);
      const d=sh0(p).slice(0,3),q=R0(4);d.splice(q,0,e.pt);return {o:d,a:q};
    }
    const all=[...new Set(Object.values(VOCAB[S.lang]).flat().map(x=>x.pt).filter(p=>p&&p!==e.pt))];
    const ds=sh0(all).slice(0,3),k=R0(4);ds.splice(k,0,e.pt);return {o:ds,a:k};
  }
  function grade(cd,good){
    if(cd.t==="p")return;
    if(cd.t==="c"){
      srsCad(cd.o,good);save();return;
    }
    if(!S.rvv[cd.k]||(good&&cd.nd))return; /* nd: palavra ainda não vencida na revisão da etapa; acertar não adianta a fila */
    srsApply(S.rvv,cd.k,good);
    save();
  }
  function build(cd){
    const e=entry(cd);if(!e)return null;
    let f=cd.t==="p"?5:cd.f!==undefined?cd.f:formOf(cd),c=null;
    if(cd.f===undefined&&f<4){const m=cd.k&&/^(fr|it|en|de|zh):v\|(.+)$/.exec(cd.k);if(m&&typeof gdLastForm==="function"&&gdLastForm(m[1],m[2])===f)f=(f+1)%4;}
    if(e.py&&f===3)f=2; /* mandarim: escrever é em pinyin */
    if(f===3){c=ctxFor(e);if(!c)f=2;}
    const o={cd:cd,e:e,f:f,c:c,res:null};
    if(f<2)Object.assign(o,opts(e));
    return o;
  }
  function head(){return '<p class="help">'+(ci+1)+" de "+deck.length+" · forma: <b>"+FORMS[cur.f]+"</b></p>";}
  function optsHtml(){
    return '<div class="stack">'+cur.o.map((t,i)=>'<button type="button" class="btn wide" data-cic-opt="'+i+'">'+esc(t)+"</button>").join("")+"</div>";
  }
  function typeHtml(){
    return '<input id="cic-in" class="field" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Sua resposta" style="width:100%;margin:8px 0">'+
      (cur.e.py?zhTones("cic-in")+'<p class="help" id="cic-zh" role="status"></p>':"")+'<button type="button" class="btn wide primary" id="cic-check">Verificar</button>';
  }
  function render(){
    if(ci>=deck.length&&et){const e2=et;et=null;e2.end(ok,bad);return;}
    if(ci>=deck.length){
      const mw=typeof memRevWords==="function"?memRevWords(seen):[];
      openSheet("Ciclo concluído",'<p class="help">Você passou por '+deck.length+" palavra(s): "+ok+" certa(s) e "+bad+' para rever. As que você errou voltam amanhã, em outra forma; as certas voltam daqui a mais dias.</p>'+
        (mw.length?'<p class="help">Quer fixar com imagens? O jogo da memória usa as palavras que você está revisando.</p><button type="button" class="btn wide primary" id="cic-mem" style="margin-bottom:8px">Jogo da memória com essas palavras</button>':"")+
        '<button type="button" class="btn wide" id="cic-again">Ver se há mais palavras</button>',false);
      return;
    }
    cur=build(deck[ci]);
    if(!cur){ci++;render();return;}
    heard=false;if(cur.f!==5&&seen.indexOf(cur.e.w)<0)seen.push(cur.e.w);
    const e=cur.e,dr=cur.f===5?"":drawSvg(S.lang,e.w,e.pt),w=e._c?e.w:full(e);let b="";
    if(cur.f===0)b=(dr?'<div class="wdraw">'+dr+"</div>":"")+'<p class="card-w">'+esc(w)+"</p><p class=\"help\">O que significa?</p>"+optsHtml();
    else if(cur.f===1)b='<p class="help">Ouça a palavra e escolha o significado.</p><p>'+speakBtn(w)+' <button type="button" class="btn" id="cic-show">Mostrar a palavra (sem áudio)</button></p><p class="card-w" id="cic-word"></p>'+optsHtml();
    else if(cur.f===4)b='<p class="help">Ouça, repita em voz alta e escreva'+(e.py?" em pinyin, com o tom":"")+'.</p>'+(dr?'<div class="wdraw">'+dr+"</div>":"")+'<p class="card-w">'+esc(e.pt)+" "+speakBtn(w).replace(/aria-label="[^"]*"/,'aria-label="Ouvir a palavra"')+"</p>"+typeHtml();
    else if(cur.f===5)b='<p class="help">Escreva esta frase em '+esc(LNAME[S.lang].toLowerCase())+':</p><p class="card-w">'+esc(e.pt)+"</p>"+typeHtml().replace('<input id="cic-in" class="field" type="text"','<textarea id="cic-in" class="field" rows="2"').replace('margin:8px 0">','margin:8px 0"></textarea><p id="cic-tip"><button type="button" class="btn small" id="cic-hint">Dica: primeira letra de cada palavra</button></p>');
    else if(cur.f===2)b=(dr?'<div class="wdraw">'+dr+"</div>":"")+'<p class="help">Escreva em '+(e.py?"pinyin, com o tom":esc(LNAME[S.lang]))+':</p><p class="card-w">'+esc(e.pt)+"</p>"+typeHtml();
    else{
      const re=new RegExp("(^|[^\\p{L}\\p{N}])"+e.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}\\p{N}])","giu");
      b='<p class="help">Complete a frase:</p><p class="card-w">'+esc(cur.c.s.replace(re,(m,p)=>p+"_____"))+'</p><p class="help">Significa: '+esc(cur.c.pt)+"<br>Palavra que falta: «"+esc(e.pt)+"»</p>"+typeHtml();
    }
    if((cur.f===2||cur.f===3)&&typeof gdWilted==="function"&&gdWilted(S.lang,e.w))b+='<p class="help">Precisa de água. Dica: começa com «'+esc((e.p||e.w).charAt(0))+'»</p>';
    openSheet(et?et.title:"Ciclo da palavra",head()+b,false);
    const i=$("#cic-in");if(i)i.focus();
  }
  function feedback(good,said){
    const e=cur.e,w=e._c?e.w:full(e),ph=cur.f===5;
    grade(cur.cd,good);if(!e._c){window.GDFORM=cur.f===4?2:cur.f;window.__cicRec=true;try{skRec(e.w,e.pt,good);}finally{window.GDFORM=undefined;window.__cicRec=false;}}
    good?ok++:bad++;
    if(ph){
      openSheet(et?et.title:"Ciclo da palavra",head()+'<p class="card-pt">'+esc(e.pt)+'</p><p class="help">Você escreveu: '+esc(said)+"</p>"+phraseBack(cur.chk,e.w,cur.tip)+'<button type="button" class="btn wide primary" id="cic-next">Continuar</button>',false);
      const n=$("#cic-next");if(n)n.focus();return;
    }
    const dr=drawSvg(S.lang,e.w,e.pt);
    openSheet(et?et.title:"Ciclo da palavra",head()+'<p><b>'+(good?"Certo!":"Ainda não.")+"</b></p>"+(dr?'<div class="wdraw">'+dr+"</div>":"")+
      '<p class="card-w">'+esc(w)+" "+speakBtn(w)+'</p><p class="card-pt">'+esc(e.pt)+"</p>"+
      (!good&&said?'<p class="help">Você respondeu: '+esc(said)+"</p>":"")+
      (cur.c?'<p class="help">'+esc(cur.c.s)+"<br>"+esc(cur.c.pt)+"<br><i>"+esc(cur.c.src)+"</i></p>":"")+
      '<p class="help">'+(good?(et?"":"Na próxima vez ela volta em outra forma, mais adiante."):"Ela volta amanhã, em outra forma.")+'</p><button type="button" class="btn wide primary" id="cic-next">Continuar</button>',false);
    const n=$("#cic-next");if(n)n.focus();
  }
  function check(){
    const i=$("#cic-in");if(!i)return;const v=i.value.trim();if(!v)return;
    const e=cur.e,n=norm(v);
    if(cur.f===5){cur.chk=phraseCheck(v,e.w);feedback(cur.chk.ok,v);return;}
    if(e.py){const r=zhCheck(v,e);if(r===1&&!cur.tt){cur.tt=1;$("#cic-zh").textContent="As letras estão certas. Confira o tom e tente de novo.";i.focus();return;}feedback(r===2,v);return;}
    feedback(n===norm(e.w)||((cur.f===2||cur.f===4)&&n===norm(full(e))),v);
  }
  function start(only){ /* only: Set de chaves, para regar só as palavras de uma Cena (trilha.js); {title,keys,end} = revisão da etapa (etapas.js) */
    et=only&&only.keys&&only.end?only:null;
    if(et){
      const due=new Set(dueKeys().map(x=>x[1]));ci=0;ok=0;bad=0;seen=[];
      deck=et.keys.map((k,i)=>({t:"v",k:k,f:(et.forms||[0,1,2,3])[i%(et.forms||[0,1,2,3]).length],nd:!due.has(k)})).concat(et.phrases||[]);render();return;
    }
    deck=only instanceof Set?dueKeys().filter(x=>x[2]===1&&only.has(x[1])).slice(0,10).map(x=>({t:"v",k:x[1]})):typeof dueWords==="function"?dueWords():[];ci=0;ok=0;bad=0;seen=[];
    if(typeof gdCap==="function"){const ok2=new Set(gdCap(deck.map(d=>d.k||d)));deck=deck.filter(d=>!d.k||ok2.has(d.k));}
    if(!deck.length){openSheet("Nenhuma palavra para hoje",'<p class="help">Não há palavras vencidas em '+esc(LNAME[S.lang])+' agora. As palavras em que você erra nas lições voltam aqui no dia seguinte, cada vez numa forma diferente: ver, ouvir, escrever e usar na frase.</p>',false);return;}
    render();
  }
  window.startCiclo=start;window.__ciclo=function(){return {cur:cur,ci:ci,n:deck.length,ok:ok,bad:bad};};
  const _sr=startReview;
  startReview=function(){if(typeof dueWords==="function"&&dueWords().length)return start();return _sr();};
  document.addEventListener("click",e=>{
    const t=e.target;if(!t.closest)return;
    const o=t.closest("[data-cic-opt]");
    if(o&&cur){const good=+o.dataset.cicOpt===cur.a;feedback(good,cur.o[+o.dataset.cicOpt]);return;}
    if(t.closest("#cic-check"))check();
    else if(t.closest("#cic-show")){const w=$("#cic-word");if(w){const e2=cur.e;w.textContent=e2._c?e2.w:full(e2);}}
    else if(t.closest("#cic-hint")){cur.tip=true;$("#cic-tip").innerHTML='<span class="cn-dica">'+esc(phraseHint(cur.e.w))+"</span>";}
    else if(t.closest("#cic-next")){ci++;render();}
    else if(t.closest("#cic-again"))start();
    else if(t.closest("#cic-mem")){const w=memRevWords(seen);closeSheet();startMemRev(w);}
    else if(t.closest("#train-mem")){const w=memRevWords();closeSheet();if(!startMemRev(w))openSheet("Poucas palavras com desenho",'<p class="help">Ainda não há 4 palavras com desenho para montar o jogo. Conforme você estuda e revisa, elas aparecem aqui.</p>',false);}
    else if(t.closest("#train-cycle")){closeSheet();start();}
  });
  document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="cic-in"){e.preventDefault();check();}});
})();
