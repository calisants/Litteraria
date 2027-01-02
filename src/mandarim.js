/* ===== Mandarim: telas da Cena (em teste) =====
   Mesma trilha das outras Cenas (trilha.js), com partes próprias: palavras (tons e palavras) → caracteres (página «hanzi», no lugar de «Do som à escrita»)
   → frases (frases, conversa e cultura) → escrever em pinyin. Não há passo de gramática nem de leitura.
   Escrita com o dedo: Hanzi Writer; a biblioteca, os traços e as escritas antigas ficam em ../zh/ e só são baixados quando a Cena abre. */
(function(){
  const NM="Do desenho ao caractere";
  VOLUME2.types=VOLUME2.types.concat([["hanzi",NM,"Caracteres"]]);
  GAMENAME.hanzi=NM;STAGES.hanzi="#gstage";DOCKS.hanzi="none";GAMEFN.hanzi=()=>start();
  VOLUME2.pages.push({id:"hanzi-nihao",type:"hanzi",n:1,langs:["zh"],themes:[],cena:"nihao",meta:"人, 你, 好 e 叫: a ideia, as partes e os traços"});
  const TONS=[["mā","妈","alto e reto","M6 14H58"],["má","麻","sobe, como numa pergunta","M8 42L56 12"],["mǎ","马","desce fundo e volta a subir","M6 28Q28 72 36 46T58 22"],["mà","骂","cai de uma vez, como uma ordem","M8 10L56 48"]];
  const PC=["#9c3f5c","#1f5f7a"];
  const CH={人:{pt:"pessoa",p:"rén",m:[0,0],des:["pessoa","人","Uma pessoa em pé, vista de lado.","Na escrita antiga, a linha comprida é o corpo e a curta é o braço. Hoje ficaram dois traços que se apoiam."]},
    你:{pt:"você",p:"nǐ",m:[0,0,1,1,1,1,1],parts:[["亻","pessoa","É o 人 (pessoa) espremido, para caber do lado esquerdo."],["尔","você","É uma palavra antiga para «você»."]],why:"pessoa + «você» antigo = você",q:["亻","pessoa",["他","ele"],["好","bom"],["叫","chamar-se"],"他 (tā) quer dizer «ele». O 亻 avisa que se trata de uma pessoa."]},
    好:{pt:"bom, bem",p:"hǎo",m:[0,0,0,1,1,1],parts:[["女","mulher","Ocupa o lado esquerdo."],["子","criança, filho","Ocupa o lado direito."]],why:"uma mulher de frente para o filho: o sentido antigo era «amar»; hoje é «bom»",q:["女","mulher",["妈","mãe"],["你","você"],["叫","chamar-se"],"妈 (mā) quer dizer «mãe». O 女 dá o sentido, e a outra parte, 马 (mǎ), lembra o som."]},
    叫:{pt:"chamar-se",p:"jiào",m:[0,0,0,1,1],des:["boca","口","Uma boca aberta. Sozinho, 口 (kǒu) quer dizer «boca».","Na escrita antiga ela parece um sorriso. Hoje virou um quadrado. O 口 é uma parte do próximo caractere."],parts:[["口","boca","Dá o sentido: a gente chama com a boca."],["丩","parte do som","Lê-se jiū. Está aqui pelo som parecido com jiào, e não pelo sentido."]],why:"boca + som parecido com jiào = chamar",q:["口","boca",["吃","comer"],["你","você"],["好","bom"],"吃 (chī) quer dizer «comer». O 口 avisa que se usa a boca."]}};
  const IMG={人:["img/zh/ren.webp","img/zh/ren-antigo.svg"],口:["img/d/mouth.webp","img/zh/kou-antigo.svg"]};
  const lk=(u,t)=>'<a href="'+u+'" target="_blank" rel="noopener">'+t+"</a>";
  const FONTES='<details class="srcbox"><summary>Fontes e créditos</summary><ul class="help"><li>Vozes das palavras e dos tons: pessoas, '+lk("https://github.com/hugolpz/audio-cmn","Audio-CMN")+' (Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez, 2015; '+lk("https://creativecommons.org/licenses/by-sa/4.0/","CC BY-SA 4.0")+').</li><li>Vozes das frases: computador, '+lk("https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh","Kokoro-82M-v1.1-zh")+' (Apache 2.0).</li><li>Pinyin e sentido das palavras: '+lk("https://www.mdbg.net/chinese/dictionary?page=cc-cedict","CC-CEDICT")+' (CC BY-SA 4.0).</li><li>Mudança de tom em nǐ hǎo e bú kèqi: '+lk("https://en.wikipedia.org/wiki/Tone_sandhi","Wikipédia, Tone sandhi")+'.</li><li>Origem de '+["人","你","好","叫"].map(c=>lk("https://www.dong-chinese.com/wiki/"+c,c)).join(", ")+': Dong Chinese. Partes de 他, 妈, 吃 e 口: '+lk("https://github.com/skishore/makemeahanzi","Make Me a Hanzi")+'. O que cada risco antigo representa: Claude, como ajuda para lembrar.</li><li>Escritas antigas: Wikimedia Commons, domínio público.</li><li>Traços: '+lk("https://github.com/chanind/hanzi-writer","Hanzi Writer")+' (MIT) e seus dados ('+lk("https://github.com/chanind/hanzi-writer-data/blob/master/ARPHICPL.TXT","Arphic Public License")+').</li><li>Frases, traduções e explicações: escritas por Claude, sem fonte conferida. Nenhuma pessoa que fala chinês revisou ainda.</li></ul></details>';
  const rub=(z,p)=>'<ruby lang="zh-CN">'+esc(z)+(p?"<rt>"+esc(p)+"</rt>":"")+"</ruby>";
  const snd=(t,lab)=>speakBtn(t).replace(/aria-label="[^"]*"/,'aria-label="Ouvir '+esc(lab||"")+'"');
  const PARTES=["Ouvir os tons","Palavras","Caracteres","Frases","Conversa","Escrever em pinyin","Cultura"];
  const OF={palavras:[0,1],hanzi:[2],frases:[3,4,6],ouvir:[5]};
  let z=null;
  const on=()=>!!z&&!!P&&P===z.page;
  const f=k=>z.c.f[k],toks=k=>f(k)[0].split(" ").map(x=>x.split(":"));
  const fr=k=>"<span>"+toks(k).map(a=>rub(a[0],a[1])).join("")+"</span>";
  const ft=k=>toks(k).map(a=>a[0]).join("");
  const wd=w=>z.c.words.find(x=>x.w===w);
  function build(part){
    const W=z.c.words,L=[],add=(p,o)=>L.push(Object.assign({p:p},o));
    if(part!=="hanzi"&&part!=="ouvir"&&part!=="frases")add(0,{k:"ini"});
    add(0,{k:"tons"});sh0([0,1,2,3]).forEach(i=>add(0,{k:"qtom",a:i}));
    add(1,{k:"pal",l:W.slice(0,4)});add(1,{k:"pal",l:W.slice(4,8)});add(1,{k:"pal",l:W.slice(8)});
    {const m=sh0(W);add(1,{k:"par",l:m.slice(0,4)});add(1,{k:"par",l:m.slice(4,8)});add(1,{k:"par",l:m.slice(8)});}
    sh0(W.slice(2)).slice(0,4).forEach(w=>add(1,{k:"qpal",w:w}));
    Object.keys(CH).forEach(c=>{const x=CH[c];if(x.des)add(2,{k:"des",c:c});if(x.parts)add(2,{k:"partes",c:c});add(2,{k:"mao",c:c});if(x.q)add(2,{k:"qparte",c:c});});
    add(3,{k:"fra",l:["nihao","ninhao","jiao","anna"]});add(3,{k:"fra",l:["guo","baxi","hen"]});["anna","jiao","hen"].forEach(k=>add(3,{k:"ord",f:k}));
    add(4,{k:"dlg"});
    add(5,{k:"expl"});[{w:"你好",p:"nǐhǎo",py:["nǐ","hǎo"],pt:"olá",au:"你好！"},"我","谢谢","老师","再见"].forEach(a=>add(5,{k:"dig",w:typeof a==="string"?wd(a):a}));
    add(6,{k:"cult"});
    return part?L.filter(s=>OF[part].indexOf(s.p)>=0):L;
  }
  /* biblioteca da escrita e traços: um arquivo só, na 1ª vez */
  let lib=null;
  const load=()=>window.ZHLIB?Promise.resolve():lib||(lib=new Promise((ok,no)=>{const s=document.createElement("script");s.src="zh/hanzi.js";s.onload=()=>ok();s.onerror=()=>{lib=null;s.remove();no();};document.head.appendChild(s);}));
  function start(){
    const part=P.type==="hanzi"?"hanzi":window.__cnPart||null;
    z={page:P,c:CENAS_ZH.find(c=>P.type==="hanzi"?c.id===P.cena:P.id==="cena-zh-"+c.id),part:part,i:0,hits:0,tot:0,rec:{},X:{},wr:null};
    z.S=build(part);
    const me=z;
    if(part&&part!=="hanzi"){draw();return;}
    $("#gstage").innerHTML='<p class="help">Abrindo…</p>';
    load().then(()=>{if(z===me&&on())draw();},()=>{if(z===me&&on())$("#gstage").innerHTML='<p class="note">Não deu para abrir os traços dos caracteres. Na primeira vez é preciso ter internet.</p><div class="row cn-nav"><button type="button" class="btn primary" id="zh-again">Tentar de novo</button></div>';});
  }
  window.startZh=start;
  window.__zh=()=>z;window.__zhGo=i=>go1(i);
  function stop(){if(z&&z.wr){try{z.wr.cancelQuiz();}catch(_){}z.wr=null;}}
  function go1(i){stop();z.i=i;z.X={};draw();window.scrollTo(0,0);const sc=$("#gstage").closest(".scroll");if(sc)sc.scrollTop=0;const e=$("#zh-in");if(e)e.focus();}
  /* cada palavra conta até 2 vezes por sessão, como nas outras Cenas */
  function rec(w,form,ok){
    if(!w||(z.rec[w.w]||0)>=2||!vIdx().zh[w.w])return;z.rec[w.w]=(z.rec[w.w]||0)+1;
    window.GDFORM=form;try{skRec(w.w,w.pt,ok);}finally{window.GDFORM=undefined;}
  }
  function score(ok){const X=z.X;if(X.sc)return;X.sc=1;z.tot++;if(ok)z.hits++;bump();if(typeof gamAns==="function")gamAns(ok);sfx(ok?"ok":"bad");}
  const note=(ok,t)=>'<p class="note" role="status"><b>'+(ok?"Certo!":"Quase.")+"</b> "+t+"</p>";
  const opts=(l,lab,cls)=>{const X=z.X;return '<div class="lopts'+(cls||"")+'">'+l.map((o,k)=>'<button type="button" class="lopt'+(X.sel!==undefined?(o===X.a?" right":k===X.sel?" wrong":""):"")+'" data-zo="'+k+'"'+(X.sel!==undefined?" disabled":"")+">"+lab(o)+"</button>").join("")+"</div>";};
  const curve=(d,c)=>'<svg class="'+c+'" viewBox="0 0 64 56" aria-hidden="true"><path d="'+d+'"/></svg>';
  function glyph(c,m,only){const d=ZHLIB.hz[c];return '<svg class="zh-gl" viewBox="0 0 1024 1024" role="img" aria-label="'+c+'"><g transform="translate(0,900) scale(1,-1)">'+d.strokes.map((s,i)=>'<path d="'+s+'" fill="'+(only!==undefined&&m[i]!==only?"#eadfce":m?PC[m[i]]:"#2c2433")+'"/>').join("")+"</g></svg>";}
  const row=(z1,b,s,t)=>'<div class="zh-row">'+(z1?'<span class="zh-hz" lang="zh-CN">'+z1+"</span>":"")+'<span class="zh-tx"><b class="zh-p">'+b+"</b><small>"+s+"</small></span>"+(t||"")+"</div>";
  function draw(){
    const s=z.S[z.i],X=z.X,N=z.S.length,c=s.c&&CH[s.c],w=s.w;let h="",next="Continuar",can=true,main="";
    h='<div class="cn-prog" role="progressbar" aria-valuemin="0" aria-valuemax="'+(N-1)+'" aria-valuenow="'+z.i+'"><i style="width:'+Math.round(z.i/Math.max(1,N-1)*100)+'%"></i></div><p class="help cn-step">'+(z.i+1)+" de "+N+" · "+PARTES[s.p]+"</p>";
    $("#g-new").hidden=true;
    if(s.k==="ini"){
      h+='<div class="cn-scene"><div class="cn-pic"><img src="img/cenas/'+z.c.img+'.webp" alt="Os caracteres 你好, «olá»" decoding="async"></div></div><h3 class="cn-t">'+esc(z.c.pt)+'</h3><p class="cn-in">'+esc(z.c.intro)+"</p>"+FONTES;next="Começar";
    }else if(s.k==="tons"){
      h+='<h3 class="cn-t">A mesma sílaba, quatro tons</h3><p>Em chinês, a melodia muda a palavra. Toque e compare.</p>'+TONS.map((t,k)=>'<div class="zh-row">'+curve(t[3],"zh-cv")+'<span class="zh-tx"><b class="zh-p">'+t[0]+"</b><small>"+(k+1)+"º tom: "+t[2]+"</small></span>"+snd(t[1],t[0])+"</div>").join("")+'<p class="help">Há também o tom neutro, curto e leve, sem marca: o «zi» de <span class="zh-p">míngzi</span>.</p>';
    }else if(s.k==="qtom"){
      X.a=s.a;h+='<h3 class="cn-t">Qual tom você ouviu?</h3><div class="zh-mid">'+snd(TONS[s.a][1],"a sílaba")+"</div>"+opts([0,1,2,3],k=>curve(TONS[k][3],"zh-mn")+'<span class="zh-p">'+TONS[k][0]+"</span>");
      if(X.sel!==undefined)h+=note(X.ok,'É <b class="zh-p">'+TONS[s.a][0]+"</b>, o "+(s.a+1)+"º tom: "+TONS[s.a][2]+".");can=X.sel!==undefined;
    }else if(s.k==="pal"){
      h+='<h3 class="cn-t">Ouça e repita</h3>'+s.l.map(w=>row(w.w,w.p,esc(w.pt),snd(w.w,w.p))).join("")+(s.l.includes(wd("人"))?'<p class="note">O <b>r</b> de <span class="zh-p">rén</span> parece o <b>j</b> de «já», com a ponta da língua mais para trás. Não é o «r» de «rato» nem o «gue» de «guerra».</p>':"");
    }else if(s.k==="par"){
      X.r=X.r||sh0(s.l);X.hit=X.hit||[];X.miss=X.miss||[];
      const col=(l,d)=>'<div class="cn-pc">'+l.map(w=>'<button type="button" class="lopt'+(X.hit.includes(w)?" right":X.cur&&X.cur[0]===d&&X.cur[1]===w?" sel":"")+'" data-zm="'+d+z.c.words.indexOf(w)+'"'+(X.hit.includes(w)?" disabled":"")+">"+(d==="l"?rub(w.w,w.p):esc(w.pt))+"</button>").join("")+"</div>";
      h+='<h3 class="cn-t">Ligue a palavra à tradução</h3><div class="cn-par">'+col(s.l,"l")+col(X.r,"r")+'</div><p class="help zh-msg" role="status">'+(X.bad?"Esse par não combina. Tente outra tradução.":"")+"</p>";can=X.hit.length===s.l.length;
    }else if(s.k==="qpal"){
      X.l=X.l||sh0([w].concat(sh0(z.c.words.filter(x=>x!==w)).slice(0,2)));X.a=w;
      h+='<h3 class="cn-t">O que você ouviu?</h3><div class="zh-mid">'+snd(w.w,"a palavra")+"</div>"+opts(X.l,o=>esc(o.pt));if(X.sel!==undefined)h+=note(X.ok,rub(w.w,w.p)+" = "+esc(w.pt)+".");can=X.sel!==undefined;
    }else if(s.k==="des"){
      const d=c.des;h+='<h3 class="cn-t">O desenho: '+d[0]+"</h3><p>"+d[2]+'</p><div class="zh-g3'+(s.c==="人"?" alto":"")+'"><figure><div class="zh-q"><img alt="'+d[0]+', em aquarela" src="'+IMG[d[1]][0]+'"></div><figcaption>A ideia</figcaption></figure><figure><div class="zh-q"><img class="ant" alt="Escrita antiga" src="'+IMG[d[1]][1]+'"></div><figcaption>Escrita antiga</figcaption></figure><figure><div class="zh-q">'+glyph(d[1])+"</div><figcaption>Hoje</figcaption></figure></div><p>"+d[3]+"</p>";
    }else if(s.k==="partes"){
      h+='<h3 class="cn-t">As partes de '+rub(s.c,c.p)+'</h3><div class="zh-q one">'+glyph(s.c,c.m,X.f)+'</div><p class="help">Toque numa parte para vê-la sozinha.</p>'+c.parts.map((p,k)=>'<button type="button" class="zh-row zh-pt" aria-pressed="'+(X.f===k)+'" data-zf="'+k+'"><span class="zh-hz" lang="zh-CN" style="color:'+PC[k]+'">'+p[0]+'</span><span class="zh-tx"><b>'+p[1]+"</b><small>"+p[2]+"</small></span></button>").join("")+"<p><b>"+s.c+"</b>: "+c.why+".</p>";
    }else if(s.k==="mao"){
      h+='<h3 class="cn-t">Escreva '+rub(s.c,c.p)+" <small>"+c.pt+'</small></h3><div id="zh-w"></div><div id="zh-n" aria-hidden="true"></div><p class="zh-msg" id="zh-msg" role="status"></p><div class="row zh-ac"><button type="button" class="btn" id="zh-ver">Ver traços</button>'+snd(s.c,c.p)+'<button type="button" class="btn" id="zh-mais">Recomeçar</button></div>';next="Pular";
    }else if(s.k==="qparte"){
      const q=c.q;X.l=X.l||sh0([q[2],q[3],q[4]]);X.a=q[2];
      h+='<h3 class="cn-t">Onde está <span lang="zh-CN">'+q[0]+"</span> ("+q[1]+")?</h3><p>Ache o caractere que tem essa parte.</p>"+opts(X.l,o=>'<span><span class="zh-hz" lang="zh-CN">'+o[0]+"</span>"+(X.sel!==undefined?"<br>"+o[1]:"")+"</span>"," zh-3");if(X.sel!==undefined)h+=note(X.ok,q[5]);can=X.sel!==undefined;
    }else if(s.k==="fra"){
      h+='<h3 class="cn-t">Frases úteis</h3>'+s.l.map(k=>'<div class="zh-row"><span class="zh-tx">'+fr(k)+"<small>"+f(k)[1]+"</small></span>"+snd(ft(k),"a frase")+"</div>").join("")+(s.l[0]==="nihao"?'<p class="note">Escreve-se <b class="zh-p">nǐ hǎo</b>, mas fala-se <b class="zh-p">ní hǎo</b>: dois terceiros tons seguidos, e o primeiro sobe.</p>':'<p class="note"><b>是</b> (shì) não muda: 我是, «eu sou»; 你是, «você é».</p>');
    }else if(s.k==="ord"){
      const t=toks(s.f).filter(x=>x.length>1);if(!X.b){do X.b=sh0(t.map((_,k)=>k));while(X.b.every((x,k)=>x===k));X.pk=[];}
      const b=(k,d)=>'<button type="button" class="cn-tk" data-z'+d+'="'+k+'"'+(X.done?" disabled":"")+">"+rub(t[k][0],t[k][1])+"</button>";
      h+='<h3 class="cn-t">Monte a frase</h3><p class="cn-pt">'+f(s.f)[1]+'</p><div class="cn-ans" aria-live="polite">'+(X.pk.map(k=>b(k,"u")).join("")||'<span class="help">As palavras que você tocar aparecem aqui.</span>')+'</div><div class="cn-bank">'+X.b.filter(k=>!X.pk.includes(k)).map(k=>b(k,"k")).join("")+"</div>";
      if(X.done)h+=note(X.ok,fr(s.f)+" "+snd(ft(s.f),"a frase"));else{can=false;main='<button type="button" class="btn primary" id="zh-chk"'+(X.pk.length===t.length?"":" disabled")+">Verificar</button>";}
    }else if(s.k==="dlg"){
      const D=z.c.conversa;X.n=X.n||0;X.rv=X.rv||{};X.o=X.o||{};
      h+='<h3 class="cn-t">Na porta da sala</h3><p>Você é a Ana. Escolha o que ela responde.</p><div class="cn-dlg">';
      for(let k=0;k<=X.n&&k<D.length;k++){const d=D[k];
        if(d[0]==="a"&&k===X.n){X.o[k]=X.o[k]||sh0([d[1]].concat(d[2]));h+='<div class="cn-b me cn-ask"><small>Sua vez: o que você diz?</small><div class="lopts">'+X.o[k].map((q,j)=>'<button type="button" class="lopt long'+(X.bad===q?" wrong":"")+'" data-zd="'+j+'">'+fr(q)+"</button>").join("")+'</div><p class="help" role="status">'+(X.bad?"«"+f(X.bad)[1]+"» não combina aqui. Tente outra.":"")+"</p></div>";}
        else h+='<div class="cn-b '+(d[0]==="a"?"me":"sv")+'"><small>'+(d[0]==="a"?"Ana":"Professor Li")+"</small><p>"+fr(d[1])+" "+snd(ft(d[1]),"a fala")+"</p>"+(X.rv[k]?'<p class="help">'+f(d[1])[1]+"</p>":'<button type="button" class="btn small" data-zr="'+k+'">Ver tradução</button>')+"</div>";}
      h+="</div>";
      if(X.n<D.length){can=false;if(D[X.n][0]!=="a")main='<button type="button" class="btn primary" id="zh-mor">Próxima fala</button>';}
    }else if(s.k==="expl"){
      h+='<h3 class="cn-t">Escrever com o teclado comum</h3><p>Você digita as letras e marca o tom de um destes jeitos:</p>'+row("","Com os botões","Digite «ni» e toque em ǎ: vira nǐ.")+row("","Com números","Digite ni3 hao3.")+"<p>O tom errado não passa como certo: nì hǎo não é nǐ hǎo.</p>";
    }else if(s.k==="dig"){
      h+='<h3 class="cn-t">Escreva em pinyin</h3><div class="zh-mid">'+snd(w.au||w.w,"a palavra")+'</div><p class="zh-ctr"><span class="zh-hz" lang="zh-CN">'+w.w+"</span><br>"+esc(w.pt)+'</p><input id="zh-in" class="field zh-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Sua resposta em pinyin" value="'+esc(X.v||"")+'"'+(X.done?" disabled":"")+">";
      if(!X.done){h+=zhTones("zh-in")+'<p class="help zh-msg" role="status">'+(X.m||"")+"</p>";can=false;main='<button type="button" class="btn primary" id="zh-pok">Verificar</button>';}
      else h+=note(X.ok,'<b class="zh-p">'+w.p+"</b> = "+esc(w.pt)+"."+(w.w==="你好"?" Você ouve ní hǎo, mas a escrita continua nǐ hǎo.":""));
    }else if(s.k==="cult"){
      h+='<h3 class="cn-t">Para não errar em Pequim</h3>'+row("","Sobrenome e título","Chame a pessoa pelo sobrenome e pelo título: 李老师 (Lǐ lǎoshī), «professor Li». O sobrenome vem antes.")+row("","Aperto de mão leve","Costuma ser mais leve e mais demorado que o nosso. Em situação formal, as pessoas também acenam com a cabeça.")+row("","Mais velhos primeiro","Cumprimente antes a pessoa mais velha.")+row("","你 ou 您","您 (nín) é o «você» de respeito: para um professor, diga 您好.")+'<p class="help">Cumprimentos e títulos: '+lk("https://theculturalatlas.org/chinese-culture/chinese-culture-greetings","The Cultural Atlas")+". 您: CC-CEDICT.</p>"+FONTES;
    }
    const last=z.i===N-1;if(last&&s.k!=="mao")next=z.part&&z.part!=="hanzi"?"Continuar":"Concluir";
    $("#gstage").innerHTML=h+'<div class="row cn-nav">'+(z.i>0?'<button type="button" class="btn" id="zh-back">Voltar</button>':"")+(main||'<button type="button" class="btn primary" id="zh-next"'+(can?"":" disabled")+">"+next+"</button>")+"</div>";
    if(s.k==="mao")mao(s.c);
  }
  /* escrita com o dedo: 2 vezes sobre o contorno e 1 de memória; depois, quantas ela quiser */
  function mao(c){
    const N=3,X=z.X,me=z;let n=0,g=0;const ok=k=>k===g&&z===me&&z.X===X&&on(),say1=t=>{const e=$("#zh-msg");if(e)e.textContent=t;};
    const dots=()=>{const e=$("#zh-n");if(e)e.innerHTML=Array.from({length:N},(_,k)=>'<i class="'+(k<n?"f":"")+'"></i>').join("");};
    const w=z.wr=ZHLIB.HanziWriter.create("zh-w",c,{width:272,height:272,padding:16,strokeAnimationSpeed:1.3,delayBetweenStrokes:250,showCharacter:false,strokeColor:"#2c2433",outlineColor:"#e9dcc6",drawingColor:"#9c3f5c",drawingWidth:26,highlightColor:"#d98aa2",charDataLoader:()=>ZHLIB.hz[c]});
    const quiz=()=>{const k=g;dots();if(n>=N){say1("Pronto: você escreveu "+c+" "+N+" vezes.");w.showCharacter();$("#zh-next").textContent=z.i===z.S.length-1?"Concluir":"Continuar";$("#zh-mais").textContent="Mais "+N+" vezes";return;}
      const mem=n===N-1;mem?w.hideOutline():w.showOutline();w.hideCharacter();say1("Vez "+(n+1)+" de "+N+": "+(mem?"agora de memória.":"siga o contorno, um traço por vez."));
      w.quiz({showHintAfterMisses:2,leniency:1.2,onMistake:d=>{if(ok(k))say1(d.mistakesOnStroke>1?"Siga o traço que apareceu.":"Ainda não. Tente o mesmo traço de novo.");},onCorrectStroke:d=>{if(ok(k))say1(d.strokesRemaining?"Certo. Falta"+(d.strokesRemaining>1?"m ":" ")+d.strokesRemaining+" traço"+(d.strokesRemaining>1?"s.":"."):"Certo.");},onComplete:()=>{if(!ok(k))return;n++;dots();speak(c);setTimeout(()=>{if(ok(k))quiz();},1100);}});};
    X.ver=()=>{const k=++g;w.cancelQuiz();say1("Veja a ordem dos traços.");w.animateCharacter({onComplete:()=>setTimeout(()=>{if(ok(k))quiz();},600)});};
    X.mais=()=>{g++;w.cancelQuiz();n=0;$("#zh-mais").textContent="Recomeçar";quiz();};X.nn=()=>n;quiz();
  }
  /* palavras da Cena na fila: amanhã as não praticadas, em 2 dias as acertadas (mesma regra das outras Cenas) */
  function schedule(){
    const sk=S.sk.zh||{};
    z.c.words.forEach(w=>{const key="zh:v|"+w.w;if(S.rvv[key]||Object.keys(S.rvv).length>=400)return;const a=sk[w.w];S.rvv[key]=a&&a[0]>=1?[rvDue(2),1,0]:[rvDue(1),0,0];});
    save();
  }
  function finish(){
    const part=z.part,res=": "+z.hits+" de "+z.tot;stop();sfx("done");
    if(part==="palavras"){schedule();trlMark(P,1);startLesson(trlRef(P,trlStep(P)));return;}
    if(part==="hanzi")markDone();
    else if(part==="ouvir")trlMark(P,4);
    else{schedule();trlMark(P,part?3:7);if(!part)S.done["zh:hanzi-"+z.c.id]=1;markDone();}
    if(part){const r=trlAfter(P);if(r){startLesson(r);return;}}
    openSheet((part==="hanzi"?"Caracteres":part==="ouvir"?"Escrever em pinyin":"Cena concluída")+(z.tot?res:""),'<p class="help">'+(part==="hanzi"?"Você viu a ideia, as partes e os traços de 人, 你, 好 e 叫.":"As palavras desta Cena voltam em Praticar nos próximos dias.")+"</p>",true);
  }
  function typed(){
    const s=z.S[z.i],X=z.X,e=$("#zh-in"),v=e.value.trim();if(!v){e.focus();return;}X.v=v;const r=zhCheck(v,s.w),w=wd(s.w.w);
    if(r<2&&!X.tries){X.tries=1;score(false);rec(w,2,false);X.m=r?"As letras estão certas. Confira o tom e tente de novo.":"Confira as letras e tente de novo.";draw();$("#zh-in").focus();return;}
    X.done=1;X.ok=r===2;if(!X.tries)rec(w,2,X.ok);score(X.ok);draw();
  }
  $("#gstage").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="zh-in"&&on()){e.preventDefault();typed();}});
  $("#gstage").addEventListener("click",ev=>{
    if(!on())return;const q=s=>ev.target.closest(s),X=z.X,s=z.S[z.i];let b;
    if(q("#zh-again"))return start();
    if(q("#zh-back"))return go1(z.i-1);
    if(q("#zh-next"))return z.i===z.S.length-1?finish():go1(z.i+1);
    if((b=q("[data-zo]"))&&X.sel===undefined){X.sel=+b.dataset.zo;const o=(X.l||[0,1,2,3])[X.sel];X.ok=o===X.a;score(X.ok);if(s.k==="qpal")rec(s.w,1,X.ok);draw();if(s.k==="qpal")speak(s.w.w);if(s.k==="qtom")speak(TONS[s.a][1]);return;}
    if(b=q("[data-zm]")){const d=b.dataset.zm[0],w=z.c.words[+b.dataset.zm.slice(1)];X.bad=0;if(d==="l")speak(w.w);
      if(!X.cur||X.cur[0]===d)X.cur=[d,w];
      else{const l=d==="l"?w:X.cur[1];if(X.cur[1]===w){X.hit.push(w);rec(w,0,X.miss.indexOf(w)<0);sfx("ok");}else{X.bad=1;X.miss.push(l);sfx("bad");}X.cur=null;if(X.hit.length===s.l.length)score(!X.miss.length);}
      return draw();}
    if(b=q("[data-zf]")){X.f=X.f===+b.dataset.zf?undefined:+b.dataset.zf;return draw();}
    if(q("#zh-ver"))return X.ver();if(q("#zh-mais"))return X.mais();
    if(b=q("[data-zk]")){X.pk.push(+b.dataset.zk);return draw();}
    if(b=q("[data-zu]")){X.pk=X.pk.filter(k=>k!==+b.dataset.zu);return draw();}
    if(q("#zh-chk")){X.done=1;X.ok=X.pk.every((x,k)=>x===k);score(X.ok);toks(s.f).forEach(t=>rec(wd(t[0]),3,X.ok));draw();speak(ft(s.f));return;}
    if(q("#zh-mor")){speak(ft(z.c.conversa[X.n][1]));X.n++;draw();end();return;}
    if(b=q("[data-zr]")){X.rv[b.dataset.zr]=1;return draw();}
    if(b=q("[data-zd]")){const k=X.o[X.n][+b.dataset.zd];if(k===z.c.conversa[X.n][1]){speak(ft(k));X.bad=0;X.n++;}else X.bad=k;draw();end();return;}
    if(q("#zh-pok"))return typed();
  });
  function end(){const n=$("#gstage .cn-nav");if(n)n.scrollIntoView({block:"end"});}
  /* retomar no mesmo passo, se o aparelho descartar a página */
  window.zhResume={get:()=>on()?{zh:1,part:z.part,i:z.i,hits:z.hits,tot:z.tot,rec:z.rec}:null,
    set:st=>{if(!on()||!st||!st.zh)return;z.part=st.part||null;z.S=build(z.part);z.i=Math.min(z.S.length-1,Math.max(0,st.i|0));z.hits=st.hits|0;z.tot=st.tot|0;z.rec=st.rec||{};z.X={};load().then(()=>{if(on())draw();},()=>{});}};
  RESUME.reg("hanzi",window.zhResume);
})();
