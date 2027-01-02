/* ===== «Do som à escrita» (v1.106, ideia dela em 28/12/2026): aprender a pronúncia escrevendo =====
   Volume 1 · Pronúncia, tipo «som» (ids som-1, som-2…; dados em som_data.js, gerado por tools/som/mk_som.py).
   Cada página traz um grupo de letras e o som dele (ex.: «eau» = «ô») em 8 palavras curtas. Passos:
   0 Estudo → 1 escrever o SOM com letras do português (3) → 2 completar as letras que faltam (3) → 3 escrever a palavra inteira (4).
   Errou: a resposta aparece e a palavra volta uma vez no fim. Só a primeira tentativa conta. Tudo funciona sem áudio.
   Só palavras que já existem no vocabulário do app entram em S.sk (como nas Cenas), para não inflar knownWords(). */
(function(){
  const NM="Do som à escrita",NM2="Mesma letra, outro som";
  VOLUME2.types.splice(1,0,["som",NM+": escreva o que você ouve",NM],["dif",NM2+": compare e escreva","Letras e sons"]);
  GAMENAME.som=NM;GAMENAME.dif="Letras e sons";["som","dif"].forEach(t=>{STAGES[t]="#gstage";DOCKS[t]="none";GAMEFN[t]=startSom;});
  const ofLang=(l,n)=>(SOM[l]||[])[n-1],ofDif=(l,n)=>(DIF[l]||[])[n-1],isSom=p=>!!p&&(p.type==="som"||p.type==="dif");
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
    /* «Mesma letra, outro som» (v1.114, pedido dela em 02/01/2027): páginas dif-N, 2 por revisão de etapa (rvPages, etapas.js) */
    const dif=Array.from({length:Math.max(...Object.values(DIF).map(a=>a.length))},(_,k)=>{
      const p={id:"dif-"+(k+1),type:"dif",n:k+1,langs:Object.keys(DIF).filter(l=>ofDif(l,k+1)),themes:[]};
      Object.defineProperty(p,"meta",{enumerable:true,get(){const g=ofDif(S.lang,p.n);return g?g.t+": "+g.s.map(bare).join(" ou "):"";}});
      return p;
    });
    VOLUME2.pages=alf.concat(mix,dif);
  }

  function bare(s){return s.replace(/[«»]/g,"");}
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

  const parse=r=>{const m=r[0].match(/^(.*)\[(.+)\](.*)$/);return {r:r[0],w:r[0].replace(/[\[\]]/g,""),a:m[1],l:m[2],z:m[3],ipa:r[1],how:r[2],pt:r[3],alt:String(r[4]||"").split("/").filter(Boolean)};};
  /* a mesma palavra no vocabulário do app, só se o sentido for o mesmo (ex.: «est» = «é» aqui, mas «leste» no vocabulário) */
  const voc=w=>{const e=(vIdx()[S.lang]||{})[w.w.toLowerCase()];if(!e)return null;const t=x=>plain(x.replace(/\(.*?\)/g,"")).split(/[^a-z]+/).filter(y=>y.length>1),a=t(e.pt);return t(w.pt).some(y=>a.indexOf(y)>=0)?e:null;};
  let so=null;
  function startDif(g){
    const ws=g.w.map(r=>Object.assign(parse(r),{g:r[4],alt:[]})),ix=ws.map((_,i)=>i),by=g.s.map((_,k)=>shuffle(ix.filter(i=>ws[i].g===k)));
    /* 4 de escolher o som, pelo menos uma de cada grupo; 2 de achar a palavra diferente; 4 de escrever, primeiro as que ainda não saíram */
    const s1=by.map(a=>a[0]).concat(shuffle(by.flatMap(a=>a.slice(1)))).slice(0,4),odd=shuffle(by.map((_,k)=>k)).slice(0,2).map(k=>{
      const o=shuffle(by.map((_,j)=>j).filter(j=>j!==k&&by[j].length>1))[0],a=shuffle(by[o].slice()).slice(0,2),d=shuffle(by[k].slice())[0];return ["x",d,shuffle(a.concat(d))];});
    const s3=shuffle(ix.filter(i=>s1.indexOf(i)<0)).slice(0,4);
    so={g:g,ws:ws,dif:true,cover:true,i:-1,score:0,n:s1.length+odd.length+s3.length,res:null,typed:"",tip:"",hint:0,q:shuffle(s1).map(i=>["g",i]).concat(odd,s3.map(i=>["w",i]))};
    render();
  }
  function startSom(){
    seedNow();fitFn=null;
    if(P.type==="dif"){startDif(ofDif(S.lang,P.n));return;}
    const g=ofLang(S.lang,P.n),ws=g.w.map(parse),ix=ws.map((w,i)=>i);
    const a=shuffle(ix.slice()),part=shuffle(ix.filter(i=>ws[i].a||ws[i].z));
    const s1=a.slice(0,3),s2=part.filter(i=>s1.indexOf(i)<0).concat(part.filter(i=>s1.indexOf(i)>=0)).slice(0,3);
    const left=ix.filter(i=>s1.indexOf(i)<0&&s2.indexOf(i)<0),s3=shuffle(left).concat(shuffle(s1.concat(s2).filter((x,i,r)=>r.indexOf(x)===i))).slice(0,4);
    so={g:g,ws:ws,cover:true,i:-1,score:0,n:s1.length+s2.length+s3.length,res:null,typed:"",tip:"",hint:0,
      q:s1.map(i=>["s",i]).concat(s2.map(i=>["c",i]),s3.map(i=>["w",i]))};
    render();
  }
  const marked=w=>w.r.split(/(\[[^\]]+\])/).map(x=>x[0]==="["?'<span class="sm-l">'+esc(x.slice(1,-1))+"</span>":esc(x)).join("");
  const line=w=>'<span class="ipa">/'+esc(w.ipa)+'/</span> <span class="how">'+esc(w.how)+"</span>";
  function study(){
    const g=so.g,lg=LEGENDA[S.lang],row=w=>'<div class="prow"><span class="big sm-w">'+marked(w)+'</span><span class="pc">'+line(w)+"<br><small>"+esc(w.pt)+"</small></span>"+speakBtn(w.w)+"</div>",
      rows=so.dif?g.s.map((s,k)=>'<h3 class="sm-h">'+esc(g.t)+' <span class="sm-is" aria-label="soa">→</span> <span class="how">'+esc(bare(s))+"</span></h3>"+so.ws.filter(w=>w.g===k).map(row).join("")).join(""):so.ws.map(row).join("");
    return (so.dif?"":'<div class="sm-top"><span class="sm-eq">'+esc(g.t)+'</span><span class="sm-is" aria-label="soa">→</span><span class="how sm-eq">'+esc(g.s)+'</span></div>')
      +'<p class="note">'+hl(esc(g.r))+"</p>"+rows
      +'<details class="srcbox"><summary>Como ler o verde</summary><p>'+(Array.isArray(lg)?lg.map(esc).join("<br>"):esc(lg))+"</p></details>"
      +'<details class="srcbox"><summary>Fontes</summary><p>'+esc(SRC(S.lang))+"</p></details>"
      +'<p class="help">'+esc("Dicas e traduções: Claude. "+revNote("som"))+"</p>"
      +'<div class="row"><button type="button" class="btn primary" id="sm-go">'+(so.dif?"Começar":"Começar a escrever")+'</button></div>';
  }
  /* v1.111 (prévia aprovada por ela em 29/12/2026): primeiro só o som, com uma palavra; as outras vêm depois */
  function cover(){
    if(so.dif){const g=so.g,lg=g.t.length>5?" lg":"";
      return '<div class="sm-cv"><span class="eq'+lg+'">'+esc(g.t)+'</span><span class="is">'+(g.s.length===2?"a mesma escrita, dois sons":"a mesma escrita, três sons")+'</span><div class="sm-two">'+g.s.map((s,k)=>{const w=so.ws.find(x=>x.g===k);
        return '<div><span class="wd sm-w">'+marked(w)+'</span><span class="how">'+esc(bare(s))+"</span><small>"+esc(w.pt)+"</small>"+speakBtn(w.w)+"</div>";}).join("")+'</div></div><div class="row"><button type="button" class="btn primary" id="sm-cv">Continuar</button></div>';}
    const g=so.g,w=so.ws.find(x=>x.a&&x.z)||so.ws[0];
    return '<div class="sm-cv"><span class="eq'+(g.t.length>5?" lg":"")+'">'+esc(g.t)+'</span><span class="is">'+(g.s.length<9?"soa como «"+esc(g.s)+"»":esc(g.s))+'</span><span class="wd sm-w">'+marked(w)+"</span><small>"+esc(w.pt)+"</small>"+speakBtn(w.w)+'</div><div class="row"><button type="button" class="btn primary" id="sm-cv">Continuar</button></div>';
  }
  const SRC=l=>"Conferido: a pronúncia entre barras (IPA) vem do Wikcionário, pelos dados do "+(l==="it"?"WikiPron":"ipa-dict e do WikiPron")+". Os sons das letras foram comparados com a Wikipédia em inglês, «"+{fr:"French",it:"Italian",en:"English",de:"German"}[l]+" orthography», consultada em "+(so&&so.dif?"02/01/2027":"28/12/2026")+". "+(l==="it"&&so&&so.dif?"A sílaba forte do italiano não vem nesses dados: ela sai do acento escrito e das listas do app. ":"")+"O «como fala», em verde, é uma aproximação para quem fala português. Ele, as dicas de boca e as traduções foram escritos por Claude, sem fonte conferida.";
  const ASK={s:"Como soa? Escreva com letras do português",c:"Complete as letras que faltam",w:"Escreva a palavra inteira",g:"Como soa a parte marcada?",x:"Em qual palavra a parte marcada soa diferente?"};
  function render(){
    let h;
    if(so.i<0)h=so.cover?cover():study();
    else{
      const [k,x,tr]=so.q[so.i],w=so.ws[x],r=so.res,rep=so.i>=so.n,pick=k==="g"||k==="x",L=LNAME[S.lang].toLowerCase();
      h='<p class="ocount">'+(rep?"De novo, para fixar":(so.i+1)+" de "+so.n)+" · acertos: "+so.score+"</p>";
      h+='<p class="prompt">'+ASK[k]+(pick?"<small>Toque no alto-falante para ouvir.</small>":k==="s"?"<small>Como você explicaria o som a um amigo.</small>":k==="w"?"<small>Em "+L+". O verde mostra o som.</small>":"<small>O verde mostra o som da palavra.</small>")+"</p>";
      if(k==="x")h+='<div class="sm-odd">'+tr.map(i=>'<div><button type="button" class="lopt'+(r&&i===x?" right":"")+'" data-smx="'+i+'"'+(r?" disabled":"")+"><span>"+marked(so.ws[i])+(r?'<br><small class="how">'+esc(so.ws[i].how)+"</small>":"")+"</span></button>"+speakBtn(so.ws[i].w)+"</div>").join("")+"</div>";
      else h+='<div class="sm-q">'+(k==="s"||k==="g"?'<span class="sm-b">'+marked(w)+"</span>":k==="c"&&!r?'<span class="sm-b">'+esc(w.a)+'<span class="sm-gap" aria-label="faltam '+w.l.length+' letras">'+"<i></i>".repeat(w.l.length)+"</span>"+esc(w.z)+"</span>":r?'<span class="sm-b">'+marked(w)+"</span>":"")
        +(k==="g"&&!r?"<small>"+esc(w.pt)+"</small>":k!=="s"||r?"<span>"+(r?line(w):'<span class="how">'+esc(w.how)+"</span>")+"</span><small>"+esc(w.pt)+"</small>":"")+speakBtn(w.w)+"</div>";
      if(!r&&k==="g")h+='<div class="lopts sm-g">'+so.g.s.map((s,i)=>'<button type="button" class="lopt" data-smg="'+i+'">'+esc(bare(s))+"</button>").join("")+"</div>";
      else if(!r&&k==="x"){}
      else if(!r){
        h+='<input id="sm-in" aria-label="'+ASK[k]+'" class="sm-in" type="text" maxlength="30" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="'+(k==="s"?"o som":k==="c"?"as letras":"a palavra")+'">';
        if(so.tip)h+='<p class="note">'+hl(esc(so.tip))+"</p>";
        h+='<div class="row">'+(k==="s"?"":'<button type="button" class="btn" id="sm-hint"'+(so.hint>=2?" disabled":"")+">Dica</button>")+'<button type="button" class="btn primary" id="sm-ok">Conferir</button></div>';
      }else{
        const msg=r==="ok"?(so.hint?"Certo, com dica.":"Certo!"):r==="acc"?"Certo, mas faltou o acento ou o sinal da letra.":pick?(k==="g"?"Ainda não. Aqui soa: "+esc(bare(so.g.s[w.g]))+".":"Ainda não. A diferente é «"+esc(w.w)+"»."):"Ainda não. Veja a resposta acima.";
        h+='<p class="note" role="status"><b>'+msg+"</b>"+(pick?"<br>"+(k==="x"?"Você marcou: "+esc(so.typed):hl(esc(so.g.r))):"<br>Você escreveu: "+esc(so.typed))+(r==="bad"&&!rep?"<br>Esta "+(k==="x"?"pergunta":"palavra")+" volta no fim.":"")+"</p>";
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
  /* escolha de som (g) ou da palavra diferente (x): não entram no vocabulário aprendido, porque um chute pode acertar */
  function choose(v){
    const [k,x]=so.q[so.i],w=so.ws[x],rep=so.i>=so.n;if(so.res)return;
    const r=(k==="g"?v===w.g:v===x)?"ok":"bad";so.typed=k==="g"?bare(so.g.s[v]):so.ws[v].w;so.res=r;
    if(!rep){if(r==="ok")so.score++;else so.q.push(so.q[so.i]);bump();if(typeof gamAns==="function")gamAns(r==="ok");}
    sfx(r);render();speak(w.w);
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
    if(!isSom(P)||!so)return;
    {const g=ev.target.closest("[data-smg]"),x=ev.target.closest("[data-smx]");if(g||x){choose(+(g?g.dataset.smg:x.dataset.smx));return;}}
    if(ev.target.closest("#sm-cv")){so.cover=false;render();$("#gstage").scrollTop=0;return;}
    if(ev.target.closest("#sm-go")||ev.target.closest("#sm-next")){step();return;}
    if(ev.target.closest("#sm-ok")){check();return;}
    if(ev.target.closest("#sm-hint")){
      const [k,x]=so.q[so.i],w=so.ws[x],v=$("#sm-in").value;so.hint++;
      const a=k==="c"?w.l:w.w;
      so.tip=so.hint===1&&so.dif?"Aqui a parte marcada na lição soa: "+bare(so.g.s[w.g])+". As letras são: "+w.r.match(/\[[^\]]+\]/g)[0].slice(1,-1)+".":so.hint===1?"Letras deste som na página: "+so.g.t+".":a.length>1?"Começa com «"+a[0]+"» e tem "+a.length+" letras.":"É uma letra só.";
      render();$("#sm-in").value=v;$("#sm-in").focus();
    }
  });
  $("#gstage").addEventListener("keydown",ev=>{if(ev.key==="Enter"&&ev.target&&ev.target.id==="sm-in"){ev.preventDefault();check();}});
  RESUME.reg(["som","dif"],{
    get(){return so&&so.i>=0?{i:so.i,score:so.score,q:so.q,n:so.n,done:!!so.res,sig:S.lang+so.g.t}:null;},
    set(st){
      if(!so||st.sig!==S.lang+so.g.t||!Array.isArray(st.q)||!st.q.every(q=>ASK[q[0]]&&so.ws[q[1]]&&(q[0]!=="x"||(Array.isArray(q[2])&&q[2].every(i=>so.ws[i])))))return;
      so.q=st.q;so.n=Math.min(+st.n||so.n,st.q.length);so.score=Math.max(0,+st.score||0);
      so.i=Math.max(0,Math.min((+st.i||0)+(st.done?1:0),so.q.length-1));so.res=null;render();
    }
  });
})();
