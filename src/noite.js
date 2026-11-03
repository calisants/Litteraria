/* ===== Cruzadas da noite (v1.77) =====
   Sessão calma, em Treino: cruzada fácil (ou clássica) com palavras do idioma atual, tema escuro fixo e suave, sem sons, sem vibração,
   sem pontos, sem tempo e sem contar como lição concluída. Ao terminar, uma tela clara de «pronto, pode parar» (não puxa mais uma).
   As cores, a duração e o texto são escolhas de Claude, sem fonte. */
(function(){
  window.__night=false;
  const NV={"--bg0":"#0f1624","--surface0":"#151e30","--surface20":"#1c2740","--line0":"#2a3858","--grid0":"#2e3d60","--ink":"#e4e9f4","--muted":"#a7b2c9","--accent":"#8fb4e8","--ok":"#7fd3a8","--bad":"#f0a79f"};
  const _at=applyTheme;
  applyTheme=function(){
    _at.apply(this,arguments);
    if(!window.__night)return;
    const root=document.documentElement;
    root.setAttribute("data-appmode","dark");
    Object.keys(NV).forEach(k=>root.style.setProperty(k,NV[k]));
    root.style.setProperty("--on-accent","#0d1117");
  };
  function setNight(on){window.__night=!!on;applyTheme();}
  /* sem som nem vibração */
  const _sfx=sfx;sfx=function(){if(window.__night)return;return _sfx.apply(this,arguments);};
  const _wf=wrongFx;wrongFx=function(){if(window.__night)return;return _wf.apply(this,arguments);};
  /* sem lição concluída, sem pontos: só o dia fica anotado */
  const _md=markDone;markDone=function(){if(P&&P.night){bump();save();return;}return _md.apply(this,arguments);};
  /* ao sair da tela de jogo, volta ao tema de sempre */
  const _go=go;go=function(n){_go.apply(this,arguments);if(n!=="game"&&window.__night)setNight(false);};
  /* fim calmo */
  const _ds=doneSheet;
  doneSheet=function(title,items){
    if(P&&P.night){
      openSheet("Pronto por hoje",'<p class="note" style="font-size:1.05rem">Você completou a cruzada. Se estiver com sono, este é um bom lugar para parar.</p>'+
        '<div class="row"><button type="button" class="btn primary" id="nt-stop">Parar por aqui</button> <button type="button" class="btn" id="nt-more">Mais uma, sem pressa</button></div>'+
        '<details class="srcbox"><summary>Ver as palavras e as traduções</summary>'+items.map(wordRow).join("")+"</details>",false);
      return;
    }
    return _ds.apply(this,arguments);
  };
  function start(level){
    setNight(true);
    P={id:"cross-noite",type:"cross",level:level,cat:"all",night:true,n:0};
    go("game");
    $("#g-title").textContent="Cruzadas da noite";
    $("#g-sub").textContent=LNAME[S.lang]+" · sem tempo, sem pontos e sem som";
    ["#stage","#cstage","#sstage","#ostage","#lstage","#rstage","#gstage"].forEach(s=>{$(s).hidden=s!=="#stage";});
    ["cross","search","connect","sentence","odd","listen","resp","gram"].forEach(d=>{$("#dock-"+d).hidden=d!=="cross";});
    $("#g-list").hidden=false;$("#kb-toggle").hidden=false;$("#zoom-toggle").hidden=false;
    applyKb();newGame();applyGridZoom();
  }
  window.startNight=start;
  function menu(){
    openSheet("Cruzadas da noite",'<p class="help">Uma cruzada calma, em tema escuro, sem tempo, sem pontos e sem som. Termina quando você completar, e então o app sugere parar.</p>'+
      '<div class="lopts"><button type="button" class="lopt long" data-nt="easy"><b>Fácil</b> · 6 palavras, com algumas letras já postas</button>'+
      '<button type="button" class="lopt long" data-nt="classic"><b>Clássica</b> · 9 palavras, sem letras postas</button></div>',true);
  }
  const _otm=openTrainMenu;
  openTrainMenu=function(){
    _otm.apply(this,arguments);
    const box=document.getElementById("sheet-in");
    if(box&&!document.getElementById("train-night")){
      const b=document.createElement("button");b.type="button";b.className="btn wide";b.id="train-night";b.style.marginBottom="8px";b.textContent="Cruzadas da noite (calma, sem tempo nem pontos)";
      const ref=document.getElementById("train-two")||document.getElementById("train-five");
      if(ref)box.insertBefore(b,ref.nextSibling);else box.insertBefore(b,box.firstChild);
    }
  };
  document.addEventListener("click",ev=>{
    const t=ev.target;if(!t.closest)return;
    if(t.closest("#train-night")){closeSheet();menu();return;}
    let b;
    if((b=t.closest("[data-nt]"))){closeSheet();start(b.dataset.nt);return;}
    if(t.closest("#nt-stop")){closeSheet();go("index");return;}
    if(t.closest("#nt-more")){closeSheet();newGame();return;}
  });
  window.__ntMenu=menu;
})();
