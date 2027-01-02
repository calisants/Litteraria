/* ===== Meu jardim (v1.68, pedido dela em 25/10/2026): aba própria onde cada palavra vira uma planta.
   Sombra (errou/ainda não acertou) → Semente → Flor → Fruto, em canteiros por tema. Só aparecem as palavras que ela já encontrou
   (têm registro em S.sk ou S.gd); o jardim vai enchendo conforme ela aprende. Estágios e regras: jardim.js (limiares: julgamento de Claude, sem fonte).
   Desenhos das plantas e da cena: aquarelas geradas no Canva (v1.83; antes SVG de Claude). Nada é gravado aqui: o jardim é calculado de S.gd, S.sk e S.rvv. */
(function(){
  const ST=["Sombra","Semente","Flor","Fruto"];
  const bits=n=>{let c=0;while(n){c+=n&1;n>>=1;}return c;};
  const dn=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);};
  /* estágio sem mexer no estado (igual a ensure() de jardim.js, só leitura) */
  function info(e,lg){
    const lang=lg||S.lang,w=e.w.toLowerCase(),key=lang+":"+w.slice(0,40),g=S.gd&&S.gd[key];
    const sk=(S.sk[lang]||{})[w];
    if(g)return {lv:g[0],wilt:!!g[4],days:g[3]||0,forms:bits(g[2]||0),last:g[1]||0,met:true};
    if(!sk)return null;
    const a=sk[0]||0,r=S.rvv[lang+":v|"+w],deg=r?r[1]:-1;
    return {lv:deg>=4?3:deg>=2?2:a>=1?1:0,wilt:false,days:a>=1?1:0,forms:0,last:0,met:true};
  }
  /* desenho da planta (v1.83, pedido dela em 06/12/2026: jardim em aquarela): imagens img/jardim/p0..p3.webp (Sombra, Semente, Flor, Fruto),
     geradas no Canva no mesmo estilo das Cenas e recortadas com fundo transparente. Murcha = inclinada, apagada e com uma gota. */
  const GI="img/jardim/";
  function plant(lv,hue,wilt){
    return '<span class="gd-svg gd-im gd'+lv+(wilt?" wilted":"")+'" aria-hidden="true"><img src="'+GI+"p"+lv+'.webp" alt="" decoding="async">'+(wilt?'<i class="gd-drop">💧</i>':"")+"</span>";
  }
  window.gdPlantSvg=plant;
  /* Cena do jardim (v1.73): céu com sol, nuvens, colinas, cerca e flores que aparecem conforme o jardim cresce; visitantes animados */
  const vimg=(f,w,extra)=>'<g class="gd-flt"><image href="'+GI+f+'.webp" x="'+(-w/2)+'" y="'+(-w/2)+'" width="'+w+'" height="'+w+'"'+(extra||"")+"/></g>";
  const VIS=[
    {n:3,nome:"uma borboleta",x:70,y:50,svg:'<g class="gd-path gd-p1">'+vimg("v1",26)+"</g>"},
    {n:10,nome:"uma abelha",x:150,y:70,svg:'<g class="gd-path gd-p2">'+vimg("v2",22)+"</g>"},
    {n:20,nome:"outra borboleta",x:215,y:40,svg:'<g class="gd-path gd-p3">'+vimg("v1",22,' style="filter:hue-rotate(150deg)"')+"</g>"},
    {n:40,nome:"um passarinho",x:120,y:28,svg:'<g class="gd-path gd-p4">'+vimg("v3",30)+"</g>"},
    {n:80,nome:"uma joaninha",x:148,y:112,svg:'<g class="gd-lady">'+vimg("v4",16)+"</g>"}
  ];
  /* bichinhos dos amigos que regaram o seu jardim hoje (até 3; só o apelido, vindo de Amigos). Original, sem personagens. */
  const FPOS=[[100,52],[176,64],[246,74]];
  function friendCritters(fr){
    if(!fr||!fr.length)return "";
    return fr.slice(0,3).map((nick,k)=>{
      let hs=0;for(const c of String(nick))hs=(hs*31+c.charCodeAt(0))%360;
      const body="hsl("+hs+" 70% 66%)",line="hsl("+hs+" 40% 32%)",p=FPOS[k],nm=esc(String(nick).slice(0,10));
      return '<g transform="translate('+p[0]+' '+p[1]+') scale(1.35)"><g class="gd-path gd-p'+(k+2)+'"><g class="gd-wing"><path d="M-2-2C-6-12-16-12-14-4-12 0-6 0-2-2z" fill="#fff" opacity=".85" stroke="'+line+'" stroke-width=".6"/></g>'+
        '<ellipse cx="0" cy="0" rx="7" ry="4.6" fill="'+body+'" stroke="'+line+'" stroke-width=".7"/><circle cx="6.5" cy="-2.6" r="3.2" fill="'+body+'" stroke="'+line+'" stroke-width=".7"/><circle cx="7.4" cy="-3.2" r=".7" fill="#222"/><path d="M9.4-2.6l4 .9-4 1z" fill="hsl(35 90% 55%)"/>'+
        '<path d="M-6 1.5l-5 3 5 .6z" fill="'+line+'" opacity=".7"/><path d="M1 5.5c-2 3-3 4.2-3 5.4a3 3 0 006 0c0-1.2-1-2.4-3-5.4z" fill="hsl(200 85% 62%)" stroke="hsl(205 60% 38%)" stroke-width=".5"/>'+
        '<text x="0" y="-9" text-anchor="middle" font-size="7" font-weight="700" fill="#fff" stroke="'+line+'" stroke-width="2.2" paint-order="stroke" stroke-linejoin="round">'+nm+'</text></g></g>';
    }).join("");
  }
  /* cena em aquarela: fundo img/jardim/bg.webp; flores (p2) e plantas com fruto (p3) aparecem conforme o jardim cresce; visitantes por cima */
  function sceneSvg(cnt,vis,fr){
    const gf=cnt[2]+cnt[3],fruits=Math.min(4,cnt[3]),flowers=Math.min(14,Math.round(gf*0.9))-fruits;
    let fl="";
    for(let i=0;i<Math.max(0,flowers)+fruits;i++){
      const fr3=i<fruits,x=10+((i*53+17)%292),y=94+((i*29)%20),w=fr3?30:20+((i*7)%3)*3;
      fl+='<image href="'+GI+(fr3?"p3":"p2")+'.webp" x="'+(x-w/2)+'" y="'+(y-w*0.82)+'" width="'+w+'" height="'+w+'"/>';
    }
    return '<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cena do jardim em aquarela: céu, colinas, cerca e canteiro'+(gf?", com flores":"")+'">'+
      '<image href="'+GI+'bg.webp" x="0" y="0" width="320" height="130" preserveAspectRatio="xMidYMid slice"/>'+fl+
      vis.map(v=>'<g transform="translate('+v.x+' '+v.y+')">'+v.svg+'</g>').join("")+friendCritters(fr)+"</svg>";
  }
  /* para desenhar a cena num canvas (cartão em imagem), as imagens precisam ir dentro do SVG */
  const DU={};
  window.gdInlineImgs=async function(svg){
    const fs=[...new Set((svg.match(/img\/jardim\/[a-z0-9]+\.webp/g)||[]))];
    for(const f of fs){
      if(!DU[f]){try{const b=await (await fetch(f)).blob();DU[f]=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b);});}catch(e){DU[f]="";}}
      svg=svg.split('href="'+f+'"').join('href="'+DU[f]+'"');
    }
    return svg;
  };
  function groups(){
    const lang=S.lang,out=[],seen={};
    Object.keys(VOCAB[lang]||{}).forEach(cat=>{
      const bc=BOOKCAT[cat],key=bc?"livro-"+bc.book:cat;
      let g=seen[key];
      if(!g){g=seen[key]={key:key,name:bc?bc.name:catName(cat),book:!!bc,items:[],total:0};out.push(g);}
      VOCAB[lang][cat].forEach(e=>{g.total++;const i=info(e);if(i)g.items.push({e:e,i:i});});
    });
    out.forEach((g,k)=>{g.hue=(k*47+330)%360;g.items.sort((a,b)=>b.i.lv-a.i.lv);});
    return out;
  }
  /* quantidades por estágio de um idioma (só leitura); usadas por «Compartilhar» e por Amigos */
  window.gdCounts=function(lang){const c=[0,0,0,0];Object.keys(VOCAB[lang]||{}).forEach(cat=>VOCAB[lang][cat].forEach(e=>{const i=info(e,lang);if(i)c[i.lv]++;}));return c;};
  let FR=[],FRT=0,G=[],LAST={cnt:[0,0,0,0],met:0,total:0};
  window.gdLast=()=>LAST;window.gdSceneSvg=(cnt,gf)=>sceneSvg(cnt,VIS.filter(v=>(gf!=null?gf:cnt[2]+cnt[3])>=v.n));
  function render(){
    const box=document.getElementById("gd-body");if(!box)return;
    document.getElementById("gd-lang").textContent=LNAME[S.lang];
    G=groups();
    const cnt=[0,0,0,0];let total=0,met=0,wilted=0;
    G.forEach(g=>{total+=g.total;g.items.forEach(x=>{cnt[x.i.lv]++;met++;if(x.i.wilt)wilted++;});});
    const due=typeof dueWords==="function"?dueWords().length:0;
    const gf=cnt[2]+cnt[3],vis=VIS.filter(v=>gf>=v.n),nv=VIS.find(v=>gf<v.n);
    LAST={cnt:cnt.slice(),met:met,total:total};
    let h='<div class="gd-sky">'+sceneSvg(cnt,vis,FR)+'</div>';
    if(FR.length)h+='<p class="help gd-fr" role="status">💧 '+esc(FR.slice(0,3).join(", "))+(FR.length>3?" e mais "+(FR.length-3):"")+(FR.length===1?" regou":" regaram")+" o seu jardim hoje.</p>";
    if(!met)h+='<div class="gd-empty"><p><b>Seu jardim ainda é só terra.</b></p><p>Acerte a primeira palavra de uma lição de Vocabulário e a primeira semente nasce aqui.</p><button type="button" class="btn primary" id="gd-start">Ir para «Hoje»</button></div>';
    h+='<button type="button" class="btn wide" id="gd-share" style="margin-bottom:8px">Compartilhar meu jardim</button>';
    if(met){
    const tile=(lv,n,lab)=>'<div class="gd-tile gd'+lv+'">'+plant(lv,330,false)+'<b>'+n+'</b><span>'+lab+'</span></div>';
    h+='<div class="gd-sum">'+tile(3,cnt[3],cnt[3]===1?"fruto":"frutos")+tile(2,cnt[2],cnt[2]===1?"flor":"flores")+tile(1,cnt[1],cnt[1]===1?"semente":"sementes")+tile(0,cnt[0],cnt[0]===1?"sombra":"sombras")+"</div>";
    h+='<p class="help gd-prog">'+met+" de "+total+" palavras de "+LNAME[S.lang]+' já chegaram ao jardim.</p><div class="gd-bar" aria-hidden="true"><span style="width:'+Math.round(100*met/Math.max(1,total))+'%"></span></div>';
    h+='<div class="gd-vis"><b>'+(vis.length?"Visitas: ":"Ainda sem visitas. ")+"</b>"+(vis.length?esc(vis.map(v=>v.nome).join(", "))+". ":"")+(nv?"Próxima: "+nv.nome+" com "+nv.n+" flores ou frutos (hoje: "+gf+").":"O jardim já recebeu todas as visitas!")+(nv?'<div class="gd-bar gd-bar2" aria-hidden="true"><span style="width:'+Math.min(100,Math.round(100*gf/nv.n))+'%"></span></div>':"")+"</div>";
    }
    if(wilted||due)h+='<div class="gd-water"><p><b>'+(wilted?wilted+(wilted===1?" planta precisa":" plantas precisam")+" de água.":"Há "+due+" palavra"+(due===1?"":"s")+" para rever hoje.")+'</b> Regar é rever a palavra: ela volta a crescer.</p><button type="button" class="btn primary" id="gd-water">Regar agora</button></div>';
    const live=G.filter(g=>g.items.length).sort((x,y)=>(y.items.filter(i=>i.i.lv>=2).length-x.items.filter(i=>i.i.lv>=2).length)||(y.items.length-x.items.length));
    live.forEach(g=>{
      const n=g.items.length,c=[0,0,0,0];g.items.forEach(x=>c[x.i.lv]++);
      const seg=lv=>c[lv]?'<span class="gd-seg gd-s'+lv+'" style="flex:'+c[lv]+'"></span>':"";
      h+='<details class="gd-bed" style="--bh:'+g.hue+'" open><summary><span class="gd-bn">'+esc(g.name)+(g.book?" (livro)":"")+'</span><small>'+n+" de "+g.total+'</small><span class="gd-stack" aria-hidden="true">'+seg(3)+seg(2)+seg(1)+seg(0)+"</span></summary>";
      h+='<div class="gd-grid">'+g.items.map((x,k)=>'<button type="button" class="gd-pl'+(x.i.wilt?" wilt":"")+'" data-gd="'+g.key+"|"+k+'" aria-label="'+esc(full(x.e))+", "+ST[x.i.lv]+(x.i.wilt?", precisa de água":"")+'">'+plant(x.i.lv,g.hue,x.i.wilt)+'<span class="gd-w">'+esc(x.e.w)+"</span></button>").join("")+"</div></details>";
    });
    const empty=G.filter(g=>!g.items.length);
    if(empty.length)h+='<details class="gd-bed gd-emptybeds"><summary><span class="gd-bn">Canteiros ainda vazios</span><small>'+empty.length+'</small></summary><p class="help gd-none">Terra pronta para plantar. Acerte uma palavra de cada tema e ele ganha as primeiras sementes:</p><div class="gd-chips">'+empty.map(g=>'<span class="gd-chip">'+esc(g.name)+"</span>").join("")+"</div></details>";
    h+='<p class="help">Estágios e prazos: escritos por Claude, sem fonte conferida. O histórico de acertos e erros nunca é apagado.</p>';
    box.innerHTML=h;
    if(window.frWaterers&&Date.now()-FRT>20000){FRT=Date.now();window.frWaterers().then(a=>{if(Array.isArray(a)&&a.join("|")!==FR.join("|")){FR=a;render();}}).catch(()=>{});}
  }
  function openPlant(key,k){
    const g=G.find(x=>x.key===key),x=g&&g.items[k];if(!x)return;
    const e=x.e,i=x.i,t=dn();
    let h='<div class="gd-card">'+plant(i.lv,g.hue,i.wilt)+'<div><p class="gd-word"><b>'+esc(full(e))+"</b> "+speakBtn(full(e))+"</p><p>"+esc(e.pt)+"</p><p>"+'<span class="gdchip gd'+i.lv+'">'+ST[i.lv]+(i.wilt?" · precisa de água":"")+"</span></p></div></div>";
    const dr=typeof drawSvg==="function"?drawSvg(S.lang,e.w,e.pt):"";
    if(dr)h+='<div class="gd-draw">'+dr+"</div>";
    const c=i.lv>=2&&typeof ctxFor==="function"?ctxFor(e):null;
    if(c)h+='<div class="gd-ctx"><p class="gd-s">«'+esc(c.s)+"» "+speakBtn(c.s)+"</p><p>"+esc(c.pt)+'</p><p class="help">'+esc(c.src)+"</p></div>";
    else if(i.lv<2)h+='<p class="help">Quando esta palavra virar flor, a frase de exemplo aparece aqui.</p>';
    const nxt=["Acerte esta palavra uma vez para plantar a semente.","Acerte de novo, em outro dia (3 dias ou mais depois do último acerto), para ela virar flor.","Para virar fruto: acertar 7 dias ou mais depois do último acerto, de pelo menos 3 formas (ver, ouvir, escrever, usar na frase) e em 4 dias diferentes.","Fruto! Para não murchar, reveja a palavra de vez em quando (cerca de uma vez por mês)."][i.lv];
    h+='<p><b>Como cresce:</b> '+nxt+"</p>";
    if(i.met&&i.lv>0)h+='<p class="help">Até agora: '+i.days+" dia"+(i.days===1?"":"s")+" com acerto, "+i.forms+" forma"+(i.forms===1?"":"s")+" diferente"+(i.forms===1?"":"s")+(i.last?"; último acerto há "+Math.max(0,t-i.last)+" dia"+(t-i.last===1?"":"s"):"")+".</p>";
    h+='<div id="gd-q" data-g="'+esc(key)+"|"+k+'"><button type="button" class="btn primary" data-gdw="start">'+(i.lv===0?"Plantar: tentar agora":"Regar só esta palavra")+"</button></div>";
    openSheet(e.w,h,false);
  }
  /* Regar uma palavra só: escrever a palavra a partir da tradução (conta como forma «Escrever») */
  const n2=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’]/g,"'").replace(/\s+/g," ").trim();
  document.getElementById("sheet-in").addEventListener("click",ev=>{
    const b=ev.target.closest("[data-gdw]");if(!b)return;
    const q=document.getElementById("gd-q");if(!q)return;
    const pr=q.dataset.g.split("|"),g=G.find(x=>x.key===pr[0]),x=g&&g.items[+pr[1]];if(!x)return;
    const e=x.e;
    if(b.dataset.gdw==="start"){
      q.innerHTML='<p><b>Como se escreve em '+(e.py?"pinyin, com o tom":LNAME[S.lang])+'?</b> «'+esc(e.pt)+'»</p>'+(e.a?'<p class="help">Pode escrever só a palavra, sem o artigo.</p>':"")+'<input type="text" id="gd-in" class="gd-in" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Sua resposta">'+(e.py?zhTones("gd-in"):"")+'<div class="row" style="margin-top:8px"><button type="button" class="btn primary" data-gdw="ok">Conferir</button></div><p class="help" id="gd-res" aria-live="polite"></p>';
      const inp=document.getElementById("gd-in");inp.focus();
      inp.addEventListener("keydown",kv=>{if(kv.key==="Enter"){kv.preventDefault();q.querySelector("[data-gdw=ok]").click();}});
      return;
    }
    if(b.dataset.gdw==="ok"){
      const v=n2(document.getElementById("gd-in").value);if(!v)return;
      const ok=e.py?zhCheck(document.getElementById("gd-in").value,e)===2:v===n2(e.w)||v===n2(full(e));
      const key=S.lang+":v|"+e.w.toLowerCase(),cur=S.rvv[key];
      window.GDFORM=2;try{skRec(e.w,e.pt,ok);}finally{window.GDFORM=undefined;}
      if(ok&&cur){srsApply(S.rvv,key,true);save();}
      const res=document.getElementById("gd-res");
      res.textContent=ok?"Certo! A planta recebeu água.":"Quase. Era «"+full(e)+"». Ela volta para a fila de revisão.";
      q.querySelector("[data-gdw=ok]").hidden=true;
      render();
      return;
    }
  });
  window.renderGarden=render;
  const root=document.getElementById("s-garden");
  root.addEventListener("click",ev=>{
    const b=ev.target.closest("[data-gd]");
    if(b){const p=b.dataset.gd.split("|");openPlant(p[0],+p[1]);return;}
    if(ev.target.closest("#gd-water")){
      if(typeof startCiclo==="function"&&typeof dueWords==="function"&&dueWords().length)startCiclo();
      else if(typeof say==="function")say("Nada vencido agora. Volte mais tarde para regar.");
      return;
    }
    if(ev.target.closest("#gd-start")){go("home");const t=document.getElementById("go-today");if(t)t.click();}
  });
  document.getElementById("go-garden").addEventListener("click",()=>go("garden"));
})();
