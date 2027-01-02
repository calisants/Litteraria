/* ===== Amigos (opcional, v1.43) =====
   Só com conta. Tudo desligado até a pessoa ativar. Mostra só apelido + o que cada um escolher compartilhar (sequência, palavras, dias na semana, ícone, frase, idiomas, nível estimado por idioma). Sem chat, sem foto enviada, sem busca: entra-se só por código. Bloquear, denunciar e sair.
   Servidor: nuvem/amigos.sql (funções friends_*). O cliente só chama essas funções. */
(function(){
  const FK="mots-parole-friends";
  let me=null,lst=null,msg="",busy=false;
  const on=()=>{try{return localStorage.getItem(FK)==="1";}catch(_){return false;}};
  const setOn=v=>{try{if(v)localStorage.setItem(FK,"1");else localStorage.removeItem(FK);}catch(_){}};
  const ses=()=>window.CLOUD&&CLOUD.session();
  async function rpc(name,body){
    const r=await CLOUD.authed("/rest/v1/rpc/"+name,{method:"POST",body:body||{}});
    let j=null;try{j=await r.json();}catch(_){}
    if(!r.ok){const m=String((j&&(j.message||j.msg))||"");
      if(/friends_share3|friends_garden|garden_water/i.test(m))throw new Error("O servidor ainda não tem o jardim dos amigos instalado (jardim.sql).");
      if(/Could not find the function|schema cache/i.test(m))throw new Error("O servidor ainda não tem a parte de Amigos instalada.");
      if(/friends_share2|friends_profile/i.test(m))throw new Error("O servidor ainda não tem a parte nova de Amigos (amigos2.sql).");
      if(/challenge_/i.test(m))throw new Error("O servidor ainda não tem o desafio semanal instalado (desafio.sql).");
      if(/apelido/i.test(m))throw new Error("O apelido precisa ter de 2 a 20 letras.");
      throw new Error("Não consegui agora (erro "+r.status+"). Tente de novo.");}
    return j;
  }
  /* números que a pessoa escolheu compartilhar */
  function myStats(){
    let words=0;for(const l in (S.sk||{}))words+=Object.keys(S.sk[l]||{}).length;
    const days=new Set((S.gam&&S.gam.days)||[]);let wk=0;const d=new Date();d.setHours(12,0,0,0);
    for(let i=0;i<7;i++){const t=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(days.has(t))wk++;d.setDate(d.getDate()-1);}
    let st=0;try{st=window.gamStreak?gamStreak().n:0;}catch(_){}
    return {p_streak:st,p_words:words,p_week:wk};
  }
  /* desafio semanal: lições concluídas de segunda a domingo (só o total; o dia a dia fica no aparelho) */
  function weekInfo(){
    const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));
    const mon=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
    let n=0;const w=S.wkd||{};Object.keys(w).forEach(k=>{if(k>=mon)n+=w[k]||0;});
    return {p_week:mon,p_pages:n};
  }
  const hasCh=()=>!!(lst&&lst.friends&&lst.friends.some(f=>f.ch&&f.ch.st==="on"));
  async function pushCh(){if(hasCh())await rpc("challenge_stats",weekInfo());}
  /* endereço de envio deste aparelho (para receber cutucadas); só enquanto Amigos estiver ativo e os lembretes com app fechado ligados */
  let lastEp="";
  async function getSub(){
    try{if(!("serviceWorker" in navigator)||!("PushManager" in window))return null;
      const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,r)=>setTimeout(r,3000))]);
      return reg?await reg.pushManager.getSubscription():null;}catch(_){return null;}
  }
  async function syncSub(){
    if(!ses()||!on())return;
    try{
      const sub=await getSub();
      if(sub&&S.rm&&S.rm.on&&window.Notification&&Notification.permission==="granted"){
        const j=sub.toJSON();
        if(j.endpoint&&j.keys&&j.endpoint!==lastEp){await rpc("push_save",{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});lastEp=j.endpoint;}
      }else if(lastEp){await rpc("push_drop",{p_endpoint:lastEp});lastEp="";}
    }catch(_){}
  }
  window.cloudBeforeOut=async function(){if(!on())return;try{const sub=await getSub();if(sub)await rpc("push_drop",{p_endpoint:sub.endpoint});}catch(_){}lastEp="";};
  /* ícone, frase e páginas concluídas por idioma (o servidor só guarda o que a pessoa deixou marcado) */
  function myProfile(){
    const langs={};Object.keys(S.done||{}).forEach(k=>{const l=k.split(":")[0];if(LNAME[l])langs[l]=(langs[l]||0)+1;});
    return {p_avatar:(S.avatar&&AVATARS[S.avatar])?S.avatar:null,p_motto:S.motto||"",p_level:null,p_langs:langs};
  }
  /* nível estimado (A1 a B2) por idioma: opção própria, desligada por padrão; precisa de nuvem/nivel.sql (sem ele, me.share_cefr não existe e a opção não aparece) */
  function cefrLine(f){
    if(!f.cefr||typeof f.cefr!=="object")return "";
    const a=LORD.map(l=>[l,window.cefrCodeText?cefrCodeText(f.cefr[l]):""]).filter(x=>x[1]).map(x=>"<b>"+h(LNAME[x[0]])+"</b> "+h(x[1]));
    return a.length?'<div class="frl">Nível estimado: '+a.join(" · ")+"</div>":"";
  }
  const LORD=["fr","it","en","de"];
  function myGarden(){const g={};try{LORD.forEach(l=>{const c=window.gdCounts?gdCounts(l):null;if(c&&c[0]+c[1]+c[2]+c[3]>0)g[l]=c;});}catch(_){}return g;}
  async function pushStats(){if(!ses()||!on())return;try{await rpc("friends_stats",myStats());if(me&&(me.share_profile||me.share_langs))await rpc("friends_profile",myProfile());if(me&&me.share_garden)await rpc("friends_garden",{p_garden:myGarden()});if(me&&me.share_cefr)await rpc("friends_cefr",{p_cefr:cefrCodes()});await pushCh();}catch(_){}syncSub();}
  async function load(){
    try{me=await rpc("friends_me");if(me){setOn(true);await pushStats();lst=await rpc("friends_list");if(hasCh()){try{await pushCh();lst=await rpc("friends_list");}catch(_){}}}else{setOn(false);lst=null;}msg="";}
    catch(e){msg=e.message;}
  }
  const h=s=>esc(String(s==null?"":s));
  function avt(f,size){
    const k=f.avatar;
    if(k&&typeof AVATARS!=="undefined"&&AVATARS[k]&&/^[a-z]+$/.test(k))return avatarHtml(k,size);
    return '<span class="avatar" style="--av:'+size+'px" aria-hidden="true">'+h(String(f.nick||"?").trim().charAt(0).toUpperCase()||"?")+"</span>";
  }
  function ago(at){
    if(!at)return "";const d=Math.floor((Date.now()-new Date(at).getTime())/864e5);
    return d<=0?"ativo hoje":d===1?"ativo ontem":d<30?"ativo há "+d+" dias":"";
  }
  /* v1.114: cada número com a sua aquarela (img/d) */
  const pic=(id,c)=>'<img class="'+(c||"frpic")+'" src="img/d/'+id+'.webp" alt="" loading="lazy" decoding="async">';
  function stats(f){
    const c=[],one=(id,n,t)=>c.push('<div class="frst">'+pic(id)+"<span><b>"+h(n)+"</b> "+t+"</span></div>");
    if(f.streak!=null)one("flame",f.streak,f.streak===1?"dia seguido":"dias seguidos");
    if(f.words!=null)one("book",f.words,f.words===1?"palavra":"palavras");
    if(f.week!=null)one("sun",f.week,"de 7 dias na semana");
    return c.length?'<div class="frsts">'+c.join("")+"</div>":"";
  }
  /* idioma com mais plantas no jardim do amigo (capa do cartão) */
  function topGarden(f){
    const g=f.garden;if(!g||typeof g!=="object")return null;let b=null,n=0;
    LORD.forEach(l=>{if(!Array.isArray(g[l])||g[l].length!==4)return;const c=g[l].map(x=>Math.max(0,Math.min(99999,x|0))),s=c[0]+c[1]+c[2]+c[3];if(s>n){n=s;b={l:l,c:c};}});
    return b;
  }
  function langsLine(f){
    if(!f.langs||typeof f.langs!=="object")return "";
    const a=LORD.filter(l=>f.langs[l]>0).map(l=>"<b>"+h(LNAME[l])+"</b> "+h(f.langs[l])+" "+(f.langs[l]===1?"página":"páginas"));
    return a.length?'<div class="frl">Estuda: '+a.join(" · ")+"</div>":"";
  }
  function chBlock(f){
    const c=f.ch;if(!c)return "";const u=h(f.uid),nn=h(f.nick);
    if(c.st==="sent")return '<div class="frch">Desafio enviado a <b>'+nn+'</b>. Aguardando a resposta. <button type="button" class="btn" data-fr="che" data-u="'+u+'">Cancelar</button></div>';
    if(c.st==="recv")return '<div class="frch"><b>'+nn+'</b> te desafiou: quem conclui mais lições nesta semana (de segunda a domingo)? Só o total de lições aparece para os dois.<div class="row"><button type="button" class="btn primary" data-fr="cha" data-u="'+u+'">Aceitar</button><button type="button" class="btn" data-fr="che" data-u="'+u+'">Recusar</button></div></div>';
    const m=c.mine|0,t=c.theirs|0,lead=m>t?"Você está na frente":m<t?nn+" está na frente":"Empatados";
    let prev="";
    if(c.mine_prev!=null||c.theirs_prev!=null){const a=c.mine_prev|0,b=c.theirs_prev|0;prev='<div class="frl">Semana passada: você <b>'+a+"</b> × <b>"+b+"</b> "+nn+" · "+(a>b?"você venceu":a<b?nn+" venceu":"empate")+"</div>";}
    return '<div class="frch"><b class="frh">'+pic("crown")+'Desafio da semana</b><div class="frvs"><span><b>'+m+'</b><small>você</small></span><span class="frx" aria-hidden="true">×</span><span><b>'+t+'</b><small>'+nn+'</small></span></div><div class="frl">'+lead+'. Conta as lições concluídas de segunda a domingo.</div>'+prev+"</div>";
  }
  /* jardim de um amigo (só números por estágio, vindos do servidor); regar é brincadeira: não muda o progresso de ninguém */
  let gv=null;
  const GN=[["sombra","sombras"],["semente","sementes"],["flor","flores"],["fruto","frutos"]];
  function gardenView(f,lang){
    const g=f.garden||{},ls=LORD.filter(l=>Array.isArray(g[l])&&g[l].length===4),u=h(f.uid),nn=h(f.nick);
    const note=msg?'<p class="help" role="status"><b>'+h(msg)+"</b></p>":"";
    if(!ls.length)return '<p class="help"><b>'+nn+"</b> ainda não tem plantas para mostrar.</p>"+note;
    const lg=ls.includes(lang)?lang:ls[0],c=g[lg].map(n=>Math.max(0,Math.min(99999,n|0)));
    const tile=lv=>'<div class="gd-tile gd'+lv+'">'+window.gdPlantSvg(lv,330,false)+"<b>"+c[lv]+"</b><span>"+GN[lv][c[lv]===1?0:1]+"</span></div>";
    return (ls.length>1?'<div class="row" style="flex-wrap:wrap">'+ls.map(l=>'<button type="button" class="btn'+(l===lg?" primary":"")+'" style="flex:1 0 auto" data-fr="gl" data-l="'+l+'">'+h(LNAME[l])+"</button>").join("")+"</div>":'<p class="help">Idioma: <b>'+h(LNAME[lg])+"</b></p>")+
      '<div class="gd-sky fr-sky">'+window.gdSceneSvg(c)+"</div>"+
      '<div class="gd-sum">'+tile(3)+tile(2)+tile(1)+tile(0)+"</div>"+
      '<button type="button" class="btn primary wide" data-fr="water" data-u="'+u+'"'+(f.wby?" disabled":"")+">"+(f.wby?"💧 Você já regou hoje":"💧 Regar o jardim de "+nn)+"</button>"+
      '<p class="help">Regar é só uma brincadeira: você pode regar o jardim de cada amigo 1 vez por dia e isso não muda o progresso de ninguém. Se '+nn+" aceita avisos, chega uma notificação.</p>"+note;
  }
  function friendCard(f){
    const u=h(f.uid),nn=h(f.nick),ag=(f.streak!=null||f.words!=null)?ago(f.at):"",st=stats(f),G=window.gdSceneSvg?topGarden(f):null,more=langsLine(f)+cefrLine(f);
    const none=!st&&!f.motto&&!more&&!f.garden;
    const ac=(a,id,label,aria)=>'<button type="button" class="frbt" data-fr="'+a+'" data-u="'+u+'" aria-label="'+aria+'">'+pic(id,"mic")+"<span>"+label+"</span></button>";
    return '<article class="frcard'+(G?" cv":"")+'">'+
      (G?'<button type="button" class="frcv" data-fr="gard" data-u="'+u+'" aria-label="Ver o jardim de '+nn+'">'+window.gdSceneSvg(G.c)+"</button>":"")+
      '<div class="frtop">'+avt(f,64)+'<div class="frw"><b class="frn">'+nn+"</b>"+(ag?'<small class="frs">'+h(ag)+"</small>":"")+"</div></div>"+
      (f.motto?'<p class="frm">“'+h(f.motto)+"”</p>":"")+st+
      (f.wme?'<p class="frwet">'+pic("drop")+"<span>"+nn+" regou o seu jardim hoje</span></p>":"")+
      (none?'<p class="help">'+nn+" não compartilha detalhes.</p>":"")+chBlock(f)+
      '<div class="fract">'+ac("poke","bell","Cutucar","Cutucar "+nn)+(f.garden&&!G?ac("gard","garden","Jardim","Ver o jardim de "+nn):"")+(G?ac("gard","garden",f.wby?"Jardim":"Regar",(f.wby?"Ver":"Regar")+" o jardim de "+nn):"")+(f.ch?"":ac("chp","crown","Desafiar","Desafiar "+nn+" na semana"))+"</div>"+
      '<details class="frmore"><summary>Mais sobre '+nn+"</summary>"+more+'<div class="row">'+(f.ch&&f.ch.st==="on"?'<button type="button" class="btn" data-fr="chx" data-u="'+u+'">Encerrar desafio</button>':"")+'<button type="button" class="btn" data-fr="del" data-u="'+u+'">Remover</button><button type="button" class="btn" data-fr="blk" data-u="'+u+'">Bloquear</button><button type="button" class="btn" data-fr="rep" data-u="'+u+'">Denunciar</button></div></details></article>';
  }
  /* convite por link: ?amigo=CODIGO (guardado até a pessoa entrar/ativar; nunca envia sozinho) */
  const IK="mots-parole-invite";
  let inv="";
  try{
    const q=new URLSearchParams(location.search).get("amigo");
    if(q&&/^[A-Za-z0-9]{4,12}$/.test(q)){inv=q.toUpperCase();localStorage.setItem(IK,JSON.stringify({c:inv,t:Date.now()}));
      const u=new URL(location.href);u.searchParams.delete("amigo");history.replaceState(null,"",u.pathname+u.search+u.hash);}
    else{const o=JSON.parse(localStorage.getItem(IK)||"null");if(o&&/^[A-Z0-9]{4,12}$/.test(o.c||"")&&Date.now()-o.t<7*864e5)inv=o.c;else localStorage.removeItem(IK);}
  }catch(_){}
  window.__hasInvite=()=>!!inv;
  function inviteLink(){return location.origin+location.pathname.replace(/index\.html$/,"")+"?amigo="+encodeURIComponent(me.code);}
  function invNote(){return inv?'<p class="help" role="status"><b>Você recebeu um convite de amizade (código '+h(inv)+').</b> '+(me?"O código já está preenchido abaixo: confira e toque em «Enviar convite».":ses()?"Ative Amigos abaixo; depois o código já aparece preenchido para você enviar o convite.":"Entre na conta (e-mail e código) e ative Amigos; depois o código aparece preenchido.")+"</p>":"";}
  let tab="amigos",devSt=null;
  async function dev(){
    try{const sub=await getSub();devSt={sub:!!sub,perm:window.Notification?Notification.permission:"indisponivel",rm:!!(S.rm&&S.rm.on)};}catch(_){devSt=null;}
  }
  function devLine(){
    if(!devSt)return '<p class="help">Não consegui verificar este aparelho agora.</p>';
    const falta=[];
    if(!devSt.rm)falta.push("ligar os <b>lembretes com o app fechado</b> (Ajustes → Lembretes)");
    else if(devSt.perm!=="granted")falta.push("permitir <b>notificações</b> para o Litteraria nas configurações do navegador ou do celular");
    else if(!devSt.sub)falta.push("ativar de novo os lembretes com o app fechado: este aparelho ainda não tem endereço de envio");
    if(me&&me.poke_ok===false)falta.push("marcar «Aceitar avisos dos amigos» acima");
    return falta.length?'<div class="frdev bad"><b>Este aparelho ainda não recebe avisos.</b> Falta: '+falta.join("; ")+".</div>":'<div class="frdev ok"><b>Este aparelho está pronto para receber avisos dos amigos.</b></div>';
  }
  /* v1.114: Amigos é uma tela (#s-friends), uma coisa por vez: lista → Adicionar, Ajustes ou Jardim; a seta do topo volta para a lista */
  const cover=src=>'<img class="frhero" src="img/cenas/'+src+'.webp" alt="" decoding="async">';
  const sw=(id,on,txt,sub)=>'<label class="frsw"><span><b>'+txt+"</b>"+(sub?"<small>"+sub+"</small>":"")+'</span><input type="checkbox" role="switch" id="'+id+'"'+(on?" checked":"")+"></label>";
  function view(){
    const note0=msg?'<p class="help frnote" role="status"><b>'+h(msg)+"</b></p>":"",note=invNote()+note0;
    if(!ses())return cover("bonjour")+'<div class="frbox"><h3>Estude junto com alguém</h3>'+invNote()+'<p class="help">Para usar Amigos, primeiro entre na conta: Perfil → Conta e backup na nuvem.</p><button type="button" class="btn primary wide" id="fr-login">Ir para Conta e nuvem</button></div>';
    if(!me){
      return cover("bonjour")+'<div class="frbox"><h3>Estude junto com alguém</h3><p class="help">Amigos é opcional e começa desligado. Quando você ativar:</p><ul class="help"><li>Seus amigos veem o seu <b>apelido</b> e só o que você ligar abaixo.</li><li>Ninguém te encontra por busca: só entra quem tiver o seu <b>código</b>.</li><li>Não há chat, foto nem mensagens.</li><li>Você pode bloquear, denunciar e desativar quando quiser; desativar apaga seus convites e amizades.</li></ul></div>'+note+
        '<div class="frbox"><h3>Seu apelido</h3><input class="tin" id="fr-nick" maxlength="20" autocomplete="off" aria-label="Apelido (2 a 20 letras)" placeholder="Não use seu nome completo">'+
        '</div><div class="frbox frset"><h3>O que seus amigos podem ver</h3>'+
        sw("fr-s1",0,"Sequência de dias")+sw("fr-s2",0,"Palavras e dias da semana","Palavras acertadas e dias estudados na semana.")+sw("fr-s3",0,"Ícone e frase","Os que estão no seu Perfil.")+sw("fr-s4",0,"Idiomas que estudo")+sw("fr-s5",0,"Meu jardim","Só quantas plantas há em cada estágio, para os amigos poderem regá-lo.")+
        '</div><button type="button" class="btn primary wide" id="fr-on">Ativar Amigos</button>';
    }
    const L=lst||{friends:[],incoming:[],outgoing:[],blocked:[]};
    if(gv){const f=L.friends.find(x=>x.uid===gv.u);if(f&&window.gdSceneSvg)return gardenView(f,gv.l);gv=null;}
    if(tab==="amigos"){
      const nv=(t,id,label)=>'<button type="button" class="frbt" data-fr="tab" data-t="'+t+'">'+pic(id,"mic")+"<span>"+label+"</span></button>";
      let o='<div class="frme">'+avt({nick:me.nick,avatar:S.avatar&&AVATARS[S.avatar]?S.avatar:null},56)+'<div class="frw"><b class="frn">'+h(me.nick)+"</b>"+(S.motto?'<div class="frm">'+h(S.motto)+"</div>":"")+"</div>"+nv("add","envelope","Adicionar")+nv("set","key","Ajustes")+"</div>"+note;
      o+=L.incoming.map(f=>{const u=h(f.uid),nn=h(f.nick);return '<div class="frbox frin"><div class="frtop">'+avt(f,48)+'<div class="frw"><b class="frn">'+nn+'</b><small class="frs">quer se conectar com você</small></div></div><div class="row"><button type="button" class="btn primary" data-fr="acc" data-u="'+u+'">Aceitar</button><button type="button" class="btn" data-fr="rej" data-u="'+u+'">Recusar</button></div><button type="button" class="frlk" data-fr="blk" data-u="'+u+'">Bloquear '+nn+"</button></div>";}).join("");
      if(L.friends.length)o+='<h3 class="lab">Seus amigos ('+L.friends.length+")</h3>"+'<div class="frlist">'+L.friends.map(friendCard).join("")+"</div>";
      else o+='<div class="frbox fremp">'+cover("en-hello")+'<h3>Seus amigos aparecem aqui</h3><p class="help">Envie o seu link ou o seu código para alguém que também estuda idiomas.</p><button type="button" class="btn primary wide" data-fr="tab" data-t="add">Convidar um amigo</button></div>';
      if(L.outgoing.length)o+='<h3 class="lab">Convites enviados</h3><div class="frbox frout">'+L.outgoing.map(f=>'<div class="cad-row"><span><b>'+h(f.nick)+'</b> <small class="frs">aguardando resposta</small></span><button type="button" class="btn" data-fr="del" data-u="'+h(f.uid)+'">Cancelar</button></div>').join("")+"</div>";
      return o+'<button type="button" class="frlk" id="fr-refresh">Atualizar lista</button>';
    }
    if(tab==="add"){
      const a='<div class="frbox"><h3>Convidar alguém</h3><p class="help">O link abre o Litteraria com o seu código já preenchido. A pessoa envia o convite e você aceita.</p><button type="button" class="btn primary wide" id="fr-share">Convidar por link</button><p class="help frcl">Ou passe o seu código, só para quem você quer como amigo:</p><p class="frcode" id="fr-code">'+h(me.code)+'</p><div class="row"><button type="button" class="btn" id="fr-copy">Copiar código</button><button type="button" class="btn" id="fr-copylink">Copiar link</button></div></div>';
      const b='<div class="frbox"><h3>Recebi um código</h3><input class="tin" id="fr-add" maxlength="12" autocapitalize="characters" autocomplete="off" aria-label="Código do amigo" placeholder="Código do amigo" value="'+h(inv)+'"><button type="button" class="btn wide'+(inv?" primary":"")+'" id="fr-req">Enviar convite</button></div>';
      return note+(inv?b+a:a+b);
    }
    let o=note+'<div class="frbox frset"><h3>O que meus amigos veem</h3><p class="help">Sempre aparece o seu apelido: <b>'+h(me.nick)+"</b>.</p>"+
      sw("fr-s1",me.share_streak,"Sequência de dias")+
      sw("fr-s2",me.share_words,"Palavras e dias da semana","Palavras acertadas e dias estudados na semana.")+
      sw("fr-s3",me.share_profile,"Ícone e frase","Os que estão no seu Perfil.")+
      sw("fr-s4",me.share_langs,"Idiomas que estudo","E quantas páginas concluí em cada um.")+
      (typeof me.share_cefr==="boolean"?sw("fr-s6",me.share_cefr,"Nível estimado","Em cada idioma. Exemplo: Italiano ~A1."):"")+
      sw("fr-s5",me.share_garden,"Meu jardim","A cena e quantas plantas tenho em cada estágio, nunca as palavras. Cada amigo pode regá-lo 1 vez por dia, de brincadeira.")+
      '</div><div class="frbox frset"><h3>Avisos</h3>'+
      sw("fr-poke",me.poke_ok!==false,"Aceitar avisos dos amigos","Cutucadas, convites, desafios e regas.")+
      sw("fr-tone",me.cheeky!==false,"Rega em tom brincalhão","Desligado, o aviso é neutro.")+devLine()+"</div>";
    if(L.blocked.length)o+='<div class="frbox frout"><h3>Bloqueados</h3>'+L.blocked.map(f=>'<div class="cad-row"><span>'+h(f.nick)+'</span><button type="button" class="btn" data-fr="unb" data-u="'+h(f.uid)+'">Desbloquear</button></div>').join("")+"</div>";
    return o+'<p class="help">Denunciar bloqueia a pessoa e registra a denúncia para a criadora do app. Veja a <a href="#" data-open-priv>Política de Privacidade</a>.</p><button type="button" class="btn wide" id="fr-off">Desativar Amigos</button>';
  }
  window.__frTab=t=>{tab=t;gv=null;paint();};
  const sub=()=>gv||tab!=="amigos";
  function paint(){
    const el=$("#fr-box");if(!el)return;el.innerHTML=view();
    const f=gv&&lst&&(lst.friends||[]).find(x=>x.uid===gv.u),on2=me&&ses();
    $("#fr-title").textContent=!on2?"Amigos":f?"Jardim de "+f.nick:tab==="add"?"Adicionar amigo":tab==="set"?"Ajustes de Amigos":"Amigos";
    $("#fr-back").setAttribute("aria-label",on2&&sub()?"Voltar para Amigos":"Voltar ao início");
  }
  const toTop=()=>{const s=$("#s-friends .scroll");if(s)s.scrollTop=0;};
  $("#fr-back").addEventListener("click",()=>{if(me&&ses()&&sub()){gv=null;tab="amigos";msg="";paint();toTop();}else go("home");});
  /* chamada por go("friends") */
  window.renderFriends=async function(){
    gv=null;msg="";tab=inv?"add":"amigos";
    $("#fr-title").textContent="Amigos";$("#fr-box").innerHTML='<p class="help">Carregando…</p>';
    if(ses()){await load();dev().then(()=>{if(tab==="set")paint();});}paint();
  };
  function openFriends(){closeSheet();go("friends");}
  window.openFriends=openFriends;
  /* aviso por notificação (convite, aceite, desafio): melhor esforço, em segundo plano; falhar nunca atrapalha a ação */
  async function notify(kind,uid,code){
    try{const r=await CLOUD.authed("/functions/v1/poke",{method:"POST",body:{kind:kind,uid:uid||undefined,code:code||undefined}});
      let j=null;try{j=await r.json();}catch(_){}
      return Object.assign({http:r.status},j||{});}catch(_){return {status:"rede"};}
  }
  /* o que dizer depois de regar, conforme a resposta da função de avisos */
  function waterMsg(nn,n){
    const ok="Jardim regado! 💧 ";
    if(!n||n.status==="rede")return ok+"Não consegui falar com o servidor de avisos agora; a rega valeu, mas "+nn+" não foi avisado(a).";
    if(n.http===404)return ok+"A rega valeu, mas a função de avisos «poke» ainda não está publicada no Supabase.";
    if(n.http===401||n.http===403)return ok+"A rega valeu, mas o servidor recusou o login para enviar o aviso (erro "+n.http+").";
    if(n.http>=500)return ok+"A rega valeu, mas a função de avisos deu erro"+(n.detail?" ("+String(n.detail).slice(0,60)+")":"")+".";
    if(n.status==="ok"&&n.sent>0)return ok+"O aviso foi enviado para "+nn+".";
    if(n.status==="ok")return ok+"A rega valeu, mas o servidor não enviou o aviso (a função de avisos pode estar desatualizada: publique de novo o poke.ts).";
    if(n.status==="sem_aviso"){
      const w=n.why;
      if(w==="sem_aceite")return ok+nn+" desligou os avisos dos amigos, então a rega valeu sem notificação.";
      if(w==="sem_aparelho")return ok+nn+" ainda não tem um aparelho recebendo avisos (precisa ligar os lembretes com o app fechado em Ajustes), então a rega valeu sem notificação.";
      return ok+"A rega valeu, sem notificação.";
    }
    if(n.status==="falhou")return ok+"A rega valeu, mas o aparelho de "+nn+" não aceitou o aviso"+(n.why?" ("+String(n.why).slice(0,40)+")":"")+".";
    return ok+"A rega valeu, mas o aviso não saiu.";
  }
  /* apelidos de quem regou o meu jardim hoje (usado pela cena do jardim; só com Amigos ativo; no máximo 1 consulta por minuto) */
  let wc={t:0,v:[]};
  window.frWaterers=async function(){
    if(!ses()||!on()){wc={t:0,v:[]};return [];}
    if(Date.now()-wc.t<60000)return wc.v;
    try{const l=await rpc("friends_list");lst=l;wc={t:Date.now(),v:(l.friends||[]).filter(f=>f.wme).map(f=>String(f.nick||"")).filter(Boolean)};}catch(_){wc={t:Date.now(),v:wc.v};}
    return wc.v;
  };
  async function act(fn){
    if(busy)return;busy=true;
    try{await fn();msg=msg||"";}catch(e){msg=e.message;}
    busy=false;
    try{if(me)lst=await rpc("friends_list");}catch(_){}
    paint();
  }
  document.addEventListener("click",e=>{
    const t=e.target.closest&&e.target.closest("#fr-login,#fr-on,#fr-copy,#fr-share,#fr-copylink,#fr-req,#fr-off,#fr-refresh,[data-fr]");if(!t||!$("#fr-box")||!$("#fr-box").contains(t))return;
    if(t.id==="fr-login"){go("profile");const d=$("#sec-cloud");if(d){setTimeout(()=>d.scrollIntoView({block:"start"}),50);}return;}
    if(t.id==="fr-on")return act(async()=>{
      const nick=($("#fr-nick").value||"").trim(),s1=$("#fr-s1").checked,s2=$("#fr-s2").checked;
      await rpc("friends_enable",{p_nick:nick});await rpc("friends_share",{p_streak:s1,p_words:s2});
      if($("#fr-s3").checked||$("#fr-s4").checked)await rpc("friends_share2",{p_profile:$("#fr-s3").checked,p_langs:$("#fr-s4").checked});
      if($("#fr-s5").checked)await rpc("friends_share3",{p_garden:true,p_cheeky:true});
      me=await rpc("friends_me");setOn(true);tab="add";await pushStats();dev();msg="Amigos ativado. Passe o seu código a quem você quiser como amigo.";
    });
    if(t.id==="fr-copy"){try{navigator.clipboard.writeText(me.code);msg="Código copiado.";}catch(_){msg="Não consegui copiar; selecione o código e copie.";}paint();return;}
    if(t.id==="fr-copylink"){try{navigator.clipboard.writeText(inviteLink());msg="Link copiado.";}catch(_){msg="Não consegui copiar o link.";}paint();return;}
    if(t.id==="fr-share"){
      const txt="Vem estudar idiomas comigo no Litteraria! Toque no link para me adicionar como amigo: "+inviteLink();
      if(navigator.share){navigator.share({text:txt}).catch(()=>{});}
      else window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank","noopener");
      return;
    }
    if(t.id==="fr-req")return act(async()=>{
      const c=($("#fr-add").value||"").trim();if(c.length<4){msg="Digite o código do amigo.";return;}
      const r=await rpc("friends_request",{p_code:c});
      if(r==="enviado")notify("invite",null,c);
      if(r!=="limite"&&r!=="nao_encontrado"){inv="";try{localStorage.removeItem(IK);}catch(_){}}
      msg={enviado:"Convite enviado. Quando a pessoa aceitar, ela aparece em «Amigos».",ja:"Vocês já estão conectados ou há um convite pendente.",nao_encontrado:"Não achei esse código. Confira com o seu amigo.",limite:"Você já tem muitos convites pendentes. Espere alguém responder."}[r]||"Pronto.";
    });
    if(t.id==="fr-refresh")return act(async()=>{await pushStats();msg="Lista atualizada.";});
    if(t.id==="fr-off")return act(async()=>{
      if(!confirm("Desativar Amigos? Seus convites e amizades serão apagados. O apelido e o código deixam de existir."))return;
      await rpc("friends_disable");me=null;lst=null;setOn(false);msg="Amigos desativado e dados apagados do servidor.";
    });
    const a=t.dataset.fr,u=t.dataset.u;
    if(a==="acc")return act(async()=>{await rpc("friends_respond",{p_uid:u,p_accept:true});notify("accepted",u);});
    if(a==="rej")return act(()=>rpc("friends_respond",{p_uid:u,p_accept:false}));
    if(a==="del")return act(()=>rpc("friends_remove",{p_uid:u}));
    if(a==="blk")return act(async()=>{await rpc("friends_block",{p_uid:u});msg="Pessoa bloqueada.";});
    if(a==="poke")return act(async()=>{
      const r=await CLOUD.authed("/functions/v1/poke",{method:"POST",body:{uid:u}});
      let j=null;try{j=await r.json();}catch(_){}
      if(r.status===404){msg="A parte de cutucadas ainda não foi instalada no servidor.";return;}
      if(!r.ok||!j){msg="Não consegui cutucar agora. Tente de novo mais tarde.";return;}
      msg={ok:"Cutucada enviada! 👋",ja_hoje:"Você já cutucou essa pessoa hoje. Amanhã pode de novo.",recusa:"Esta pessoa não está recebendo cutucadas.",sem_aparelho:"Esta pessoa ainda não tem as notificações ligadas neste aparelho, então a cutucada não chegaria.",limite:"Essa pessoa já recebeu muitas cutucadas hoje. Tente amanhã.",nao_amigo:"Vocês não estão mais conectados.",falhou:"A notificação não saiu. Tente de novo mais tarde."}[j.status]||"Não consegui cutucar agora.";
    });
    if(a==="chp")return act(async()=>{const r=await rpc("challenge_propose",{p_uid:u});msg={enviado:"Desafio enviado. Ele só começa quando a pessoa aceitar.",ja:"Já existe um desafio com essa pessoa.",nao_amigo:"Vocês não estão mais conectados."}[r]||"Pronto.";
      if(r==="enviado")notify("challenge",u);
    });
    if(a==="cha")return act(async()=>{await rpc("challenge_respond",{p_uid:u,p_accept:true});notify("ch_ok",u);lst=await rpc("friends_list");await pushCh();msg="Desafio aceito! Vale a semana de segunda a domingo.";});
    if(a==="che")return act(async()=>{await rpc("challenge_end",{p_uid:u});msg="Pronto. Nada ficou guardado no servidor.";});
    if(a==="chx")return act(async()=>{if(!confirm("Encerrar o desafio? O total da semana de vocês dois é apagado do servidor."))return;await rpc("challenge_end",{p_uid:u});msg="Desafio encerrado e totais apagados do servidor.";});
    if(a==="gard"){gv={u:u,l:null};msg="";paint();toTop();return;}
    if(a==="gl"){if(gv){gv.l=t.dataset.l;msg="";paint();}return;}
    if(a==="water")return act(async()=>{
      const f=(lst&&lst.friends||[]).find(x=>x.uid===u),nn=f?f.nick:"seu amigo";
      const r=await rpc("garden_water",{p_uid:u});
      if(r&&r.status==="ok"){msg="Regando… 💧";paint();msg=waterMsg(nn,await notify("water",u));return;}
      msg={ja_hoje:"Você já regou o jardim de "+nn+" hoje. Amanhã pode de novo.",sem_jardim:nn+" não está mostrando o jardim.",nao_amigo:"Vocês não estão mais conectados.",limite:"O jardim de "+nn+" já foi regado muitas vezes hoje. Tente amanhã."}[r&&r.status]||"Pronto.";
    });
    if(a==="tab"){tab=t.dataset.t;msg="";if(tab==="set")dev().then(paint);paint();toTop();return;}
    if(a==="unb")return act(()=>rpc("friends_unblock",{p_uid:u}));
    if(a==="rep")return act(async()=>{const m=prompt("Conte em poucas palavras o que aconteceu (opcional):","");if(m===null)return;await rpc("friends_report",{p_uid:u,p_reason:m});msg="Denúncia enviada e pessoa bloqueada.";});
  });
  document.addEventListener("change",e=>{
    const t=e.target;if(t&&t.id==="fr-poke"&&me){act(async()=>{await rpc("friends_pokes_set",{p_on:t.checked});me=await rpc("friends_me");msg="Preferência salva.";});return;}
    if(t&&me&&(t.id==="fr-s5"||t.id==="fr-tone")){act(async()=>{await rpc("friends_share3",{p_garden:$("#fr-s5").checked,p_cheeky:$("#fr-tone").checked});me=await rpc("friends_me");await pushStats();msg="Preferência salva.";});return;}
    if(t&&me&&t.id==="fr-s6"){act(async()=>{await rpc("friends_share4",{p_cefr:t.checked});me=await rpc("friends_me");await pushStats();msg="Preferência salva.";});return;}
    if(!t||!/^fr-s[1-4]$/.test(t.id)||!me)return;
    act(async()=>{
      if(t.id==="fr-s1"||t.id==="fr-s2")await rpc("friends_share",{p_streak:$("#fr-s1").checked,p_words:$("#fr-s2").checked});
      else await rpc("friends_share2",{p_profile:$("#fr-s3").checked,p_langs:$("#fr-s4").checked});
      me=await rpc("friends_me");await pushStats();msg="Preferência salva.";});
  });
  /* mantém os números atualizados enquanto o app é usado (no máximo uma vez por minuto) */
  let tm=null;
  const _sv=save;save=function(){const r=_sv.apply(this,arguments);if(on()&&ses()){clearTimeout(tm);tm=setTimeout(pushStats,60000);}return r;};
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")pushStats();});
})();

/* atalho na tela inicial: só aparece quando a conta na nuvem está configurada */
(function(){
  const b=$("#go-friends");if(!b)return;
  if(window.CLOUDCFG&&CLOUDCFG.url&&CLOUDCFG.key)b.hidden=false;
  {const s=$("[data-side=friends]");if(s)s.hidden=b.hidden;} // menu lateral do computador
  b.addEventListener("click",()=>openFriends());
  if(window.__hasInvite&&window.__hasInvite()&&!b.hidden)setTimeout(()=>{if($("#s-friends").hidden)openFriends();},1500);
})();
