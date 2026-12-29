/* ===== «Do som à escrita» (v1.106, ideia dela em 28/12/2026): aprender a pronúncia escrevendo =====
   Volume 1 · Pronúncia, tipo «som» (ids som-1, som-2…; dados em som_data.js, gerado por tools/som/mk_som.py).
   Cada página traz um grupo de letras e o som dele (ex.: «eau» = «ô») em 8 palavras curtas. Passos:
   0 Estudo → 1 escrever o SOM com letras do português (3) → 2 completar as letras que faltam (3) → 3 escrever a palavra inteira (4).
   Errou: a resposta aparece e a palavra volta uma vez no fim. Só a primeira tentativa conta. Tudo funciona sem áudio.
   Só palavras que já existem no vocabulário do app entram em S.sk (como nas Cenas), para não inflar knownWords(). */
(function(){
  const NM="Do som à escrita",PER=8;
  VOLUME2.types.splice(1,0,["som",NM+": escreva o que você ouve",NM]);
  GAMENAME.som=NM;STAGES.som="#gstage";DOCKS.som="none";GAMEFN.som=startSom;
  const ofLang=(l,n)=>(SOM[l]||[])[n-1];
  /* páginas: as mesmas (som-N) para todos os idiomas; o assunto muda com o idioma. Entram intercaladas com os Pares de sons. */
  {
    const max=Math.max(...Object.values(SOM).map(a=>a.length)),mine=[];
    for(let i=1;i<=max;i++){
      const p={id:"som-"+i,type:"som",n:i,langs:Object.keys(SOM).filter(l=>ofLang(l,i)),themes:[]};
      Object.defineProperty(p,"meta",{enumerable:true,get(){const g=ofLang(S.lang,i);return g?g.t+" = "+g.s:"";}});
      mine.push(p);
    }
    const alf=VOLUME2.pages.filter(p=>p.type==="alfabeto"),rest=VOLUME2.pages.filter(p=>p.type!=="alfabeto"),mix=[];
    while(mine.length||rest.length){if(mine.length)mix.push(mine.shift());if(rest.length)mix.push(rest.shift());}
    VOLUME2.pages=alf.concat(mix);
  }

  /* ---- comparação de respostas ---- */
  /* canon: reduz uma escrita «como fala» ao essencial, para aceitar quem escreve «bo», «bô» ou «boh» */
  const canon=s=>{
    let t=String(s).trim().toLowerCase().replace(/\(.*?\)/g,"").normalize("NFC").replace(/([aeiouáéíóúâêô])h$/,"$1")
      .replace(/ã/g,"an").replace(/õ/g,"on").replace(/ẽ/g,"en").replace(/ñ/g,"nh")
      .normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]/g,"");
    t=t.replace(/tch/g,"tX").replace(/ch|sh|hj/g,"X").replace(/lh/g,"li").replace(/nh/g,"ni").replace(/th/g,"T").replace(/dh/g,"D")
      .replace(/ss/g,"S").replace(/x/g,"X").replace(/([aeiou])s(?=[aeiou])/g,"$1z").replace(/S/g,"s")
      .replace(/c(?=[ei])/g,"s").replace(/qu|c/g,"k").replace(/g(?=[ei])/g,"j").replace(/gu(?=[ei])/g,"g")
      .replace(/y/g,"i").replace(/w/g,"u").replace(/h/g,"r").replace(/m(?![aeiou])/g,"n").replace(/(.)\1+/g,"$1").replace(/z$/,"s");
    return t;
  };
  const hears=how=>{const b=how.replace(/\(.*?\)/g,"").toLowerCase(),o=[b];
    if(b.includes("ö"))["e","eu","oe"].forEach(x=>o.push(b.replace(/ö+/g,x)));
    if(b.includes("ü"))o.push(b.replace(/ü+/g,"ue"));
    if(b.includes("uá"))o.push(b.replace("uá","oa"));
    return o;};
  const okSound=(w,v)=>{const c=canon(v);return !!c&&hears(w.how).concat(w.alt).some(x=>canon(x)===c);};
  const same=(a,b)=>a.trim().toLowerCase().normalize("NFC")===b.toLowerCase().normalize("NFC");
  const plain=s=>s.trim().toLowerCase().replace(/ß/g,"ss").replace(/œ/g,"oe").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const ue=s=>s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue");
  /* "ok" | "acc" (só faltou acento ou trema) | "bad" */
  const okWrite=(a,v)=>same(v,a)?"ok":(plain(v)===plain(a)||(S.lang==="de"&&plain(v)===plain(ue(a))))?"acc":"bad";
  window.__som={canon:canon,okSound:okSound,okWrite:okWrite,word:r=>parse(r),voc:w=>voc(w),st:()=>so};

  const parse=r=>{const m=r[0].match(/^(.*)\[(.+)\](.*)$/);return {w:m[1]+m[2]+m[3],a:m[1],l:m[2],z:m[3],ipa:r[1],how:r[2],pt:r[3],alt:(r[4]||"").split("/").filter(Boolean)};};
  /* a mesma palavra no vocabulário do app, só se o sentido for o mesmo (ex.: «est» = «é» aqui, mas «leste» no vocabulário) */
  const voc=w=>{const e=(vIdx()[S.lang]||{})[w.w.toLowerCase()];if(!e)return null;const t=x=>plain(x.replace(/\(.*?\)/g,"")).split(/[^a-z]+/).filter(y=>y.length>1),a=t(e.pt);return t(w.pt).some(y=>a.indexOf(y)>=0)?e:null;};
  let so=null;
  function startSom(){
    seedNow();fitFn=null;
    const g=ofLang(S.lang,P.n),ws=g.w.map(parse),ix=ws.map((w,i)=>i);
    const a=shuffle(ix.slice()),part=shuffle(ix.filter(i=>ws[i].a||ws[i].z));
    const s1=a.slice(0,3),s2=part.filter(i=>s1.indexOf(i)<0).concat(part.filter(i=>s1.indexOf(i)>=0)).slice(0,3);
    const left=ix.filter(i=>s1.indexOf(i)<0&&s2.indexOf(i)<0),s3=shuffle(left).concat(shuffle(s1.concat(s2).filter((x,i,r)=>r.indexOf(x)===i))).slice(0,4);
    so={g:g,ws:ws,cover:true,i:-1,score:0,n:s1.length+s2.length+s3.length,res:null,typed:"",tip:"",hint:0,
      q:s1.map(i=>["s",i]).concat(s2.map(i=>["c",i]),s3.map(i=>["w",i]))};
    render();
  }
  const marked=w=>esc(w.a)+'<span class="sm-l">'+esc(w.l)+"</span>"+esc(w.z);
  const line=w=>'<span class="ipa">/'+esc(w.ipa)+'/</span> <span class="how">'+esc(w.how)+"</span>";
  function study(){
    const g=so.g,lg=LEGENDA[S.lang],
      rows=so.ws.map(w=>'<div class="prow"><span class="big sm-w">'+marked(w)+'</span><span class="pc">'+line(w)+"<br><small>"+esc(w.pt)+"</small></span>"+speakBtn(w.w)+"</div>").join("");
    return '<div class="sm-top"><span class="sm-eq">'+esc(g.t)+'</span><span class="sm-is" aria-label="soa">→</span><span class="how sm-eq">'+esc(g.s)+'</span></div>'
      +'<p class="note">'+hl(esc(g.r))+"</p>"+rows
      +'<details class="srcbox"><summary>Como ler o verde</summary><p>'+(Array.isArray(lg)?lg.map(esc).join("<br>"):esc(lg))+"</p></details>"
      +'<details class="srcbox"><summary>Fontes</summary><p>'+esc(SRC(S.lang))+"</p></details>"
      +'<p class="help">'+esc("Dicas e traduções: Claude. "+revNote("som"))+"</p>"
      +'<div class="row"><button type="button" class="btn primary" id="sm-go">Começar a escrever</button></div>';
  }
  /* v1.111 (prévia aprovada por ela em 29/12/2026): primeiro só o som, com uma palavra; as outras vêm depois */
  function cover(){
    const g=so.g,w=so.ws.find(x=>x.a&&x.z)||so.ws[0];
    return '<div class="sm-cv"><span class="eq'+(g.t.length>5?" lg":"")+'">'+esc(g.t)+'</span><span class="is">'+(g.s.length<9?"soa como «"+esc(g.s)+"»":esc(g.s))+'</span><span class="wd sm-w">'+marked(w)+"</span><small>"+esc(w.pt)+"</small>"+speakBtn(w.w)+'</div><div class="row"><button type="button" class="btn primary" id="sm-cv">Continuar</button></div>';
  }
  const SRC=l=>"Conferido: a pronúncia entre barras (IPA) vem do Wikcionário, pelos dados do "+(l==="it"?"WikiPron":"ipa-dict e do WikiPron")+". Os sons das letras foram comparados com a Wikipédia em inglês, «"+{fr:"French",it:"Italian",en:"English",de:"German"}[l]+" orthography», consultada em 28/12/2026. O «como fala», em verde, é uma aproximação para quem fala português. Ele, as dicas de boca e as traduções foram escritos por Claude, sem fonte conferida.";
  const ASK={s:"Como soa? Escreva com letras do português",c:"Complete as letras que faltam",w:"Escreva a palavra inteira"};
  function render(){
    let h;
    if(so.i<0)h=so.cover?cover():study();
    else{
      const [k,x]=so.q[so.i],w=so.ws[x],r=so.res,rep=so.i>=so.n,L=LNAME[S.lang].toLowerCase();
      h='<p class="ocount">'+(rep?"De novo, para fixar":(so.i+1)+" de "+so.n)+" · acertos: "+so.score+"</p>";
      h+='<p class="prompt">'+ASK[k]+(k==="s"?"<small>Como você explicaria o som a um amigo.</small>":k==="w"?"<small>Em "+L+". O verde mostra o som.</small>":"<small>O verde mostra o som da palavra.</small>")+"</p>";
      h+='<div class="sm-q">'+(k==="s"?'<span class="sm-b">'+marked(w)+"</span>":k==="c"&&!r?'<span class="sm-b">'+esc(w.a)+'<span class="sm-gap" aria-label="faltam '+w.l.length+' letras">'+"<i></i>".repeat(w.l.length)+"</span>"+esc(w.z)+"</span>":r?'<span class="sm-b">'+marked(w)+"</span>":"")
        +(k!=="s"||r?"<span>"+(r?line(w):'<span class="how">'+esc(w.how)+"</span>")+"</span><small>"+esc(w.pt)+"</small>":"")+speakBtn(w.w)+"</div>";
      if(!r){
        h+='<input id="sm-in" aria-label="'+ASK[k]+'" class="sm-in" type="text" maxlength="30" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="'+(k==="s"?"o som":k==="c"?"as letras":"a palavra")+'">';
        if(so.tip)h+='<p class="note">'+hl(esc(so.tip))+"</p>";
        h+='<div class="row">'+(k==="s"?"":'<button type="button" class="btn" id="sm-hint"'+(so.hint>=2?" disabled":"")+">Dica</button>")+'<button type="button" class="btn primary" id="sm-ok">Conferir</button></div>';
      }else{
        const msg=r==="ok"?(so.hint?"Certo, com dica.":"Certo!"):r==="acc"?"Certo, mas faltou o acento ou o sinal da letra.":"Ainda não. Veja a resposta acima.";
        h+='<p class="note" role="status"><b>'+msg+"</b><br>Você escreveu: "+esc(so.typed)+(r==="bad"&&!rep?"<br>Esta palavra volta no fim.":"")+"</p>";
        h+='<div class="row"><button type="button" class="btn primary" id="sm-next">'+(so.i===so.q.length-1?"Terminar":"Próxima")+"</button></div>";
      }
    }
    $("#gstage").innerHTML=h;
    const n=$("#sm-next"),inp=$("#sm-in");
    if(n)n.focus({preventScroll:true});else if(inp&&so.i>0)inp.focus({preventScroll:true});
  }
  function check(){
    const inp=$("#sm-in");if(!inp||so.res)return;
    const v=inp.value;if(!v.trim()){inp.focus();return;}
    const [k,x]=so.q[so.i],w=so.ws[x],rep=so.i>=so.n;
    let r;
    if(k==="s"){
      r=okSound(w,v)?"ok":"bad";
      /* repetiu a escrita do idioma: explica e deixa tentar de novo, sem contar erro */
      if(r==="bad"&&okWrite(w.w,v)!=="bad"&&!so.tip){so.tip="Assim se escreve em "+LNAME[S.lang].toLowerCase()+". Agora escreva só o som, do jeito que você fala.";render();return;}
    }else r=k==="c"?(okWrite(w.w,v)!=="bad"?okWrite(w.w,v):okWrite(w.l,v)):okWrite(w.w,v);
    so.typed=v.trim();so.res=r;
    const good=r!=="bad"&&!so.hint;
    if(!rep){
      if(good)so.score++;
      if(k!=="s"){const e=voc(w);if(e){window.GDFORM=2;try{skRec(e.w,e.pt,good);}finally{window.GDFORM=undefined;}}}
      bump();if(typeof gamAns==="function")gamAns(good);
      if(r==="bad")so.q.push([k,x]);
    }
    sfx(r==="bad"?"bad":"ok");render();speak(w.w);
  }
  function step(){
    if(so.i<so.q.length-1){
      so.i++;so.res=null;so.typed="";so.tip="";so.hint=0;render();$("#gstage").scrollTop=0;
      return;
    }
    markDone();sfx("done");
    openSheet("Página concluída: "+so.score+" de "+so.n+" certas",so.ws.map(w=>'<div class="srow"><span class="w">'+esc(w.w)+'</span><span class="pt"><span class="how">'+esc(w.how)+"</span> "+esc(w.pt)+"</span>"+speakBtn(w.w)+"</div>").join(""),true);
  }
  $("#gstage").addEventListener("click",ev=>{
    if(!P||P.type!=="som"||!so)return;
    if(ev.target.closest("#sm-cv")){so.cover=false;render();$("#gstage").scrollTop=0;return;}
    if(ev.target.closest("#sm-go")||ev.target.closest("#sm-next")){step();return;}
    if(ev.target.closest("#sm-ok")){check();return;}
    if(ev.target.closest("#sm-hint")){
      const [k,x]=so.q[so.i],w=so.ws[x],v=$("#sm-in").value;so.hint++;
      const a=k==="c"?w.l:w.w;
      so.tip=so.hint===1?"Letras deste som na página: "+so.g.t+".":a.length>1?"Começa com «"+a[0]+"» e tem "+a.length+" letras.":"É uma letra só.";
      render();$("#sm-in").value=v;$("#sm-in").focus();
    }
  });
  $("#gstage").addEventListener("keydown",ev=>{if(ev.key==="Enter"&&ev.target&&ev.target.id==="sm-in"){ev.preventDefault();check();}});
  RESUME.reg("som",{
    get(){return so&&so.i>=0?{i:so.i,score:so.score,q:so.q,n:so.n,done:!!so.res,sig:S.lang+so.g.t}:null;},
    set(st){
      if(!so||st.sig!==S.lang+so.g.t||!Array.isArray(st.q)||!st.q.every(q=>ASK[q[0]]&&so.ws[q[1]]))return;
      so.q=st.q;so.n=Math.min(+st.n||so.n,st.q.length);so.score=Math.max(0,+st.score||0);
      so.i=Math.max(0,Math.min((+st.i||0)+(st.done?1:0),so.q.length-1));so.res=null;render();
    }
  });
})();
