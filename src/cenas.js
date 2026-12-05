/* ===== Cenas do dia a dia (v1.78) =====
   Pedido dela (05/12/2026), a partir de um post sobre estudar idiomas com IA: uma situação real com ilustração, palavras,
   frases úteis, diálogo, cuidados e exercícios sem tradução à vista. Fica em Volume 5 · Conversação, FORA da trilha «Hoje»/«Próximo».
   Primeira cena: francês, «Au café». Para acrescentar outra cena ou idioma, crie uma entrada em CENAS[idioma] com os mesmos campos
   (words, phrases, dlg, care, cult, ex) e, se quiser, desenhos novos em ND.
   Rótulos honestos: fatos conferidos trazem a fonte e a data em que a página foi aberta; o resto é «escrito por Claude, sem fonte conferida». */
(function(){
  const K=window.__K,D=window.__D||{};
  const H=K.H,L=H.L,dot=H.dot,spark=H.spark,PP=K.P,E=K.E,R=K.R,WH=K.col.WH,SK=K.col.SK,PK=K.col.PK,BR=K.col.BR,WD=K.col.WD,GR=K.col.GR,LI=K.col.LI,PE=K.col.PE;

  /* ---------- desenhos novos dos cartões (64x64, linha fina; objetos genéricos) ---------- */
  const ND={
    croissant:PP("#f2c27e","M6 44Q10 16 32 14Q54 16 58 44Q46 32 32 34Q18 32 6 44Z")+L("M18 24L21 37M32 17V33M46 24L43 37")+spark(54,10)+dot(8,20),
    tasse:E(WH,30,50,25,6)+PP(WH,"M14 24H46V36Q46 50 30 50Q14 50 14 36Z")+E("#c79a6b",30,24,16,3.4)+L("M46 28H50Q58 28 56 36Q54 42 47 40")+L("M23 15Q19 10 23 5M33 15Q29 10 33 5")+spark(54,12)+dot(8,52),
    carafe:PP(SK,"M26 8H38V18Q50 24 50 38V52Q50 56 46 56H18Q14 56 14 52V38Q14 24 26 18Z")+L("M14 38Q23 35 32 38T50 38")+L("M25 8H39")+spark(54,10)+dot(8,22),
    addition:PP(WH,"M14 6H50V58L44 54L38 58L32 54L26 58L20 54L14 58Z")+L("M21 16H43M21 24H43M21 32H33M21 42H43")+'<text x="40" y="36" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)" stroke="none">€</text>'+spark(56,10)+dot(8,40),
    comptoir:R(BR,4,24,56,7,3)+R(WD,8,31,48,22)+L("M20 31V53M32 31V53M44 31V53")+PP(WH,"M24 12H36V18Q36 24 30 24Q24 24 24 18Z")+L("M36 14H39Q42 14 41 18Q40 21 36 20")+L("M28 9Q26 6 28 3")+L("M4 57H60")+spark(54,12)+dot(10,12),
    terrasse:PP(PK,"M6 28Q32 0 58 28Q51 24 45 28Q38.5 24 32 28Q25.5 24 19 28Q13 24 6 28Z")+L("M32 6V54")+E(WH,32,46,22,5)+L("M32 51V60M25 60H39")+spark(54,10)+dot(8,40)
  };
  const CD=()=>({cafe:D.coffee,the:(typeof DRAW!=="undefined"&&DRAW.en&&DRAW.en.tea)||"",lait:D.milk,sucre:D.sugar,croissant:ND.croissant,gateau:D.cake,tasse:ND.tasse,verre:D.glass,carafe:ND.carafe,carte:D.menu,addition:ND.addition,monnaie:D.coin,comptoir:ND.comptoir,terrasse:ND.terrasse});
  /* palavras do café que já têm aquarela (img/d) */
  const IMGK={cafe:"coffee",lait:"milk",sucre:"sugar",gateau:"cake",verre:"glass",carafe:"pitcher",carte:"menu",addition:"receipt",monnaie:"coin"};
  const dsvg=k=>{if(IMGK[k])k="img:"+IMGK[k];if(k&&k.indexOf("img:")===0)return '<img class="wdraw-img" src="img/d/'+k.slice(4)+'.webp" alt="" loading="lazy" decoding="async">';const d=CD()[k];return d?'<svg viewBox="0 0 64 64" role="img" aria-label="Desenho">'+d+"</svg>":"";};

  /* ---------- ilustração da cena: fachada de um café (SVG original; traço fixo para valer em claro e escuro) ---------- */
  function sceneSvg(){
    const ST='stroke="#6b5a4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"';
    const at=a=>Object.keys(a).map(k=>k+'="'+a[k]+'"').join(" ");
    const sh=(tag,col,a)=>"<"+tag+" "+at(a)+' fill="'+col+'" transform="translate(1.6 1.6)"/><'+tag+" "+at(a)+' fill="none" '+ST+"/>";
    const ol=(tag,col,a)=>"<"+tag+" "+at(a)+' fill="'+col+'" '+ST+"/>";
    const ln=d=>'<path d="'+d+'" fill="none" '+ST+"/>";
    const cup=(x,y)=>'<path d="M'+(x-6)+" "+(y-7)+"H"+(x+6)+"V"+(y-3)+"Q"+(x+6)+" "+y+" "+x+" "+y+"Q"+(x-6)+" "+y+" "+(x-6)+" "+(y-3)+'Z" fill="#fbf8f1" '+ST+"/>"+ln("M"+(x+6)+" "+(y-6)+"Q"+(x+10)+" "+(y-6)+" "+(x+9)+" "+(y-3)+"Q"+(x+8)+" "+(y-1)+" "+(x+5.5)+" "+(y-2));
    const bd=(n,x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#fff" '+ST+'/><text x="'+x+'" y="'+(y+3.6)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#5b4a3a">'+n+"</text>";
    let s='<svg viewBox="0 0 320 240" role="img" aria-label="Ilustração: fachada de um café com toldo listrado, balcão na vitrine, mesas na calçada e lousa com o cardápio">';
    s+='<rect width="320" height="240" rx="14" fill="#dcecf8"/>';
    s+='<g fill="#fbf8f1"><ellipse cx="52" cy="16" rx="22" ry="7"/><ellipse cx="68" cy="12" rx="14" ry="6"/><ellipse cx="262" cy="14" rx="20" ry="6"/><ellipse cx="276" cy="10" rx="12" ry="5"/></g>';
    s+='<path d="M0 162H320V226Q320 240 306 240H14Q0 240 0 226Z" fill="#eadfca"/><path d="M0 190H320M0 216H320" stroke="#dcccb0" stroke-width="1" fill="none"/>'+ln("M0 162H320");
    s+=sh("rect",PE,{x:16,y:34,width:288,height:128,rx:3});
    s+=sh("rect",LI,{x:118,y:26,width:84,height:22,rx:7})+'<text x="160" y="41.5" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#5b4a3a">café</text>';
    for(let i=0;i<8;i++){const x=16+i*36;s+=ol("path",i%2?"#fbf8f1":"#fbc3d0",{d:"M"+x+" 56H"+(x+36)+"V76A18 9 0 0 1 "+x+" 76Z"});}
    s+=ol("rect","#f4a3a3",{x:12,y:52,width:296,height:6,rx:3});
    s+=sh("rect","#e6f2fb",{x:28,y:94,width:128,height:52,rx:4})+ln("M92 94V146")+'<path d="M38 100H48M36 106H42" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>';
    s+=ol("rect",WD,{x:32,y:124,width:120,height:18})+ln("M32 124H152");
    s+=cup(48,120)+cup(108,120);
    s+=ol("rect",GR,{x:126,y:104,width:22,height:20,rx:3})+ln("M130 112H144")+'<circle cx="137" cy="118" r="2" fill="#6b5a4a"/>';
    s+='<path d="M62 124Q62 108 76 108Q90 108 90 124Z" fill="#e6f2fb" '+ST+'/><path d="M68 123Q70 115 76 115Q82 115 84 123Q80 119 76 119Q72 119 68 123Z" fill="#f2c27e" '+ST+"/>";
    s+=sh("rect",SK,{x:232,y:92,width:44,height:70})+ol("rect","#e6f2fb",{x:238,y:98,width:32,height:34,rx:2})+'<circle cx="270" cy="142" r="2.2" fill="#6b5a4a"/>';
    s+=sh("path","#8fb0a4",{d:"M184 162L190 120H210L216 162Z"})+'<path d="M193 130H207M192 138H208M191 146H209" stroke="#fbf8f1" stroke-width="1.2" stroke-linecap="round" fill="none"/>';
    /* mesa 1 com xícara e croissant */
    s+=ol("ellipse","#e8b9c0",{cx:36,cy:208,rx:11,ry:4})+ln("M26 208Q22 196 28 188M29 211V226M43 211V226");
    s+=ol("ellipse","#e8b9c0",{cx:148,cy:208,rx:11,ry:4})+ln("M158 208Q162 196 156 188M141 211V226M155 211V226");
    s+=ln("M92 201V226")+ol("ellipse",GR,{cx:92,cy:228,rx:15,ry:4})+sh("ellipse","#fbf8f1",{cx:92,cy:192,rx:38,ry:9});
    s+=ol("ellipse","#fbf8f1",{cx:76,cy:191,rx:10,ry:3})+'<path d="M70 183H82V187Q82 191 76 191Q70 191 70 187Z" fill="#fbf8f1" '+ST+'/><ellipse cx="76" cy="183" rx="6" ry="1.4" fill="#a9754a"/>'+ln("M82 184Q87 184 86 188Q85 190 82 189")+ln("M74 179Q72 176 74 173M78 179Q76 176 78 173");
    s+=ol("ellipse","#fbf8f1",{cx:108,cy:192,rx:12,ry:3.2})+'<path d="M99 190Q102 179 108 179Q114 179 117 190Q112 186 108 186Q104 186 99 190Z" fill="#f2c27e" '+ST+"/>"+ln("M104 182L105 187M108 180V186M112 182L111 187");
    /* mesa 2 com jarra e copo */
    s+=ol("ellipse","#e8b9c0",{cx:290,cy:212,rx:11,ry:4})+ln("M300 212Q304 200 298 192M283 215V230M297 215V230");
    s+=ln("M240 212V230")+ol("ellipse",GR,{cx:240,cy:231,rx:12,ry:3.5})+sh("ellipse","#fbf8f1",{cx:240,cy:204,rx:34,ry:8});
    s+=sh("path",SK,{d:"M227 174H231V181Q237 185 237 192V201Q237 204 234 204H224Q221 204 221 201V192Q221 185 227 181Z"})+ln("M221 192Q226 190 229 192T237 192");
    s+=sh("path","#e6f2fb",{d:"M246 192H259L257 204H248Z"});
    s+=bd(1,38,106)+bd(2,22,176)+bd(3,62,178)+bd(4,124,176)+bd(5,200,110)+bd(6,214,176);
    s+=spark(296,30,4)+spark(12,70,3,"#9ec5e8")+spark(176,70,3);
    return s+"</svg>";
  }

  /* ---------- conteúdo ---------- */
  const SRC_CM="Conferido: Connexion France, «Grand crème, café crème, au lait: how to order coffee in France?» (connexionfrance.com), página aberta em 05/12/2026.";
  const SRC_AD="Conferido: Wikcionário, «addition» (fr.wiktionary.org), página aberta em 05/12/2026.";
  const SRC_CA="Conferido: Wikcionário, «carte» (fr.wiktionary.org), página aberta em 05/12/2026.";
  const SRC_AG="Conferido: Service-Public (service-public.gouv.fr, ficha F22387), página aberta em 05/12/2026.";
  const SRC_NT="Conferido: Service-Public (service-public.gouv.fr, ficha F34287), página aberta em 05/12/2026.";
  const SRC_ET="Conferido: Connexion France, «French etiquette guide: greetings, gifts and when to use 'vous'» (connexionfrance.com), página aberta em 05/12/2026.";
  const SRC_BS="Conferido: Connexion France, «Learning French: When do we say bonjour, bonsoir and adieu?» (connexionfrance.com), página aberta em 05/12/2026.";
  const SRC_LT="Conferido: LibreTexts, «Passo dopo passo: Italiano 1», seção «Una pausa al bar» (human.libretexts.org), página aberta em 05/12/2026.";
  const SRC_TL="Conferido: The Local Italy, guia de bares e cafés na Itália (thelocal.it, 03/07/2023), página aberta em 05/12/2026.";
  const SRC_LS="Conferido: LibreTexts, «Passo dopo passo: Italiano 1», seção «Saluti iniziali» (human.libretexts.org), página aberta em 05/12/2026.";
  const SRC_CAI="Conferido: The Cultural Atlas, «Italian Culture: Greetings» (theculturalatlas.org), página aberta em 05/12/2026.";
  const SRC_CAB="Conferido: The Cultural Atlas, «British Culture: Greetings» (theculturalatlas.org), página aberta em 05/12/2026.";
  const SRC_UCL="Conferido: UCL (University College London), «British life» (ucl.ac.uk), página aberta em 05/12/2026.";
  const SRC_TA="Conferido: Wiktionary em inglês, «takeaway» (en.wiktionary.org), página aberta em 05/12/2026.";
  const CENAS={fr:[{
    id:"cafe",t:"Au café",pt:"No café",
    img:"cafe",alt:"Ilustração em aquarela: um café em Paris, com o balcão e a máquina de café, uma mesa redonda no terraço com xícara, croissant e jarra de água, e uma lousa na parede",pins:[[12,60],[42,33],[36,57],[56,62],[86,28],[51,43]],
    intro:"Você entra num café francês, pede algo para beber e para comer, escolhe onde ficar e pede a conta.",
    legend:[[1,"le comptoir","o balcão"],[2,"la terrasse","a área ao ar livre"],[3,"la tasse","a xícara"],[4,"le croissant","o croissant"],[5,"la carte","o cardápio"],[6,"la carafe d'eau","a jarra de água"]],
    words:[
      {a:"le",w:"café",pt:"café (na França, um expresso curto)",d:"cafe"},{a:"le",w:"thé",pt:"chá",d:"the"},{a:"le",w:"lait",pt:"leite",d:"lait"},{a:"le",w:"sucre",pt:"açúcar",d:"sucre"},
      {a:"le",w:"croissant",pt:"croissant",d:"croissant"},{a:"le",w:"gâteau",pt:"bolo",d:"gateau"},{a:"la",w:"tasse",pt:"xícara",d:"tasse"},{a:"le",w:"verre",pt:"copo",d:"verre"},
      {a:"la",w:"carafe",pt:"jarra (a «carafe d'eau» é a jarra de água)",d:"carafe"},{a:"la",w:"carte",pt:"cardápio (a lista do que há para pedir)",d:"carte"},{a:"l'",w:"addition",pt:"a conta (do que você consumiu)",d:"addition"},{a:"la",w:"monnaie",pt:"troco",d:"monnaie"},
      {a:"le",w:"comptoir",pt:"balcão",d:"comptoir"},{a:"la",w:"terrasse",pt:"terraço do café, a parte ao ar livre",d:"terrasse"}
    ],
    srcW:"Gênero conferido no Wikcionário (páginas abertas em 05/12/2026): tasse, croissant, thé, terrasse, carafe, carte e addition. Café, lait, sucre, gâteau, verre e monnaie já estão no vocabulário do app, com gênero conferido antes. «Comptoir»: a página não abriu, então o gênero é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour, je voudrais un café, s'il vous plaît.","Bom dia, eu gostaria de um café, por favor.","Para pedir uma bebida."],
      ["Un café crème et un croissant, s'il vous plaît.","Um café com leite (café crème) e um croissant, por favor.","Para pedir duas coisas de uma vez."],
      ["Qu'est-ce que vous avez comme gâteaux ?","Que bolos vocês têm?","Para saber o que há para comer."],
      ["Sur place, s'il vous plaît.","Para ficar aqui, por favor.","Quando você vai consumir ali mesmo."],
      ["À emporter, s'il vous plaît.","Para levar, por favor.","Quando você quer levar embora."],
      ["Une carafe d'eau, s'il vous plaît.","Uma jarra de água, por favor.","Para pedir água."],
      ["La carte, s'il vous plaît.","O cardápio, por favor.","Para ver o que pedir."],
      ["L'addition, s'il vous plaît.","A conta, por favor.","Quando quer pagar."],
      ["Est-ce que je peux payer par carte ?","Posso pagar com cartão?","Na hora de pagar."]
    ],
    dlg:[
      ["s","Bonjour ! Vous désirez ?","Bom dia! O que deseja?"],
      ["c","Bonjour. Je voudrais un café crème, s'il vous plaît.","Bom dia. Eu gostaria de um café crème, por favor."],
      ["s","Très bien. Autre chose ?","Muito bem. Mais alguma coisa?"],
      ["c","Oui, un croissant, s'il vous plaît.","Sim, um croissant, por favor."],
      ["s","Sur place ou à emporter ?","Para ficar ou para levar?"],
      ["c","Sur place, merci.","Para ficar, obrigado(a)."],
      ["s","Voilà. Bon appétit !","Aqui está. Bom apetite!"],
      ["c","Merci. L'addition, s'il vous plaît.","Obrigado(a). A conta, por favor."],
      ["s","Voilà. Ça fait cinq euros vingt.","Aqui está. Dá cinco euros e vinte."],
      ["c","Voilà. Merci, bonne journée !","Aqui. Obrigado(a), tenha um bom dia!"],
      ["s","Merci, à vous aussi !","Obrigado, igualmente!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Pedir «un café» não traz café com leite.",x:"Na França, «un café» costuma ser um café preto numa xícara pequena, tipo expresso. Para ter leite, peça «un café crème».",s:SRC_CM},
      {t:"«L'addition» é a conta.",x:"No café e no restaurante você pede «l'addition, s'il vous plaît». Em matemática, a mesma palavra é a «adição».",s:SRC_AD},
      {t:"«La carte» é o cardápio, não o cartão.",x:"O cartão do banco é «la carte bancaire». A mesma palavra «carte» serve para os dois.",s:SRC_CA}
    ],
    cult:[
      {t:"Água de graça",x:"Em bares e restaurantes, o estabelecimento deve avisar que é possível pedir água potável gratuita e deve servi-la fresca ou à temperatura ambiente. Quem quer água sem pagar costuma pedir «une carafe d'eau».",s:SRC_AG+" A expressão «une carafe d'eau» é de Claude, sem fonte conferida."},
      {t:"A conta já inclui o serviço",x:"Segundo a página, a conta (l'addition) deve ser entregue ao cliente e traz o preço de cada item com impostos e serviço incluídos, no mesmo valor afixado no local. Quando o serviço está incluído no preço, a casa deve escrever «prix service compris».",s:SRC_NT}
    ],
    ex:[
      {t:"ver",d:"croissant",o:["le croissant","la tasse","le sucre","la carte"],why:"É um croissant, a massa folhada em meia-lua.",fr:"le croissant",pt:"o croissant"},
      {t:"ver",d:"carafe",o:["la carafe","le verre","le thé","le comptoir"],why:"É a jarra em que vem a água: «une carafe d'eau».",fr:"la carafe",pt:"a jarra"},
      {t:"lacuna",s:"Je voudrais ___ café, s'il vous plaît.",o:["un","une","la","des"],why:"«Café» é masculino, então: «un café».",fr:"Je voudrais un café, s'il vous plaît.",pt:"Eu gostaria de um café, por favor."},
      {t:"situacao",q:"Você terminou e quer pagar. O que diz ao garçom?",o:["L'addition, s'il vous plaît.","La carte, s'il vous plaît.","Un café, s'il vous plaît.","Une carafe d'eau, s'il vous plaît."],why:"«L'addition» é a conta. «La carte» é o cardápio.",fr:"L'addition, s'il vous plaît.",pt:"A conta, por favor."},
      {t:"situacao",q:"Você quer só água, sem pagar. O que pede?",o:["Une carafe d'eau, s'il vous plaît.","Une bouteille d'eau minérale, s'il vous plaît.","Un thé, s'il vous plaît.","Un verre de vin, s'il vous plaît."],why:"A água potável da casa é gratuita (veja «Cuidado»). As outras opções são itens do cardápio.",fr:"Une carafe d'eau, s'il vous plaît.",pt:"Uma jarra de água, por favor.",src:SRC_AG},
      {t:"ordenar",s:"Un thé et un croissant, s'il vous plaît.",why:"Primeiro o pedido («un thé et un croissant»), depois «s'il vous plaît».",pt:"Um chá e um croissant, por favor."},
      {t:"situacao",q:"O garçom pergunta: «Sur place ou à emporter ?» Você vai tomar o café ali mesmo, sentado(a). O que responde?",o:["Sur place, merci.","À emporter, merci.","Oui, merci.","L'addition, merci."],why:"«Sur place» é consumir no local. «À emporter» é levar embora.",fr:"Sur place, merci.",pt:"Para ficar, obrigado(a)."},
      {t:"cultura",q:"Você pediu só «un café» e veio uma xícara pequena de café preto, forte. O que aconteceu?",o:["Está certo: na França, «un café» costuma ser um café preto, pequeno, tipo expresso.","O garçom errou: «un café» deveria vir com leite.","Faltou dizer «s'il vous plaît», por isso veio pequeno.","Veio errado: «un café» é sempre um café coado grande."],why:"Para ter leite, peça «un café crème».",src:SRC_CM}
    ]
  },{
    id:"bonjour",t:"Bonjour !",pt:"Cumprimentar e se despedir",who:"Vizinha",cultT:"O que muda na França",
    img:"bonjour",alt:"Ilustração em aquarela: uma esquina de Paris com um prédio de porta azul, uma senhora acenando na porta, duas amigas se cumprimentando com beijinho no rosto, dois homens apertando a mão e uma padaria",pins:[[30,12],[11,56],[33,45],[61,58],[85,40],[7,26]],
    intro:"Você acaba de se mudar para um prédio em Paris. Cumprimenta a vizinha, encontra uma amiga na rua e entra na padaria.",
    legend:[[1,"l'immeuble","o prédio"],[2,"la voisine","a vizinha"],[3,"la bise","o beijinho no rosto"],[4,"la poignée de main","o aperto de mão"],[5,"la boulangerie","a padaria"],[6,"la porte","a porta"]],
    words:[
      {a:"",w:"bonjour",pt:"bom dia, olá (de dia)",d:""},{a:"",w:"bonsoir",pt:"boa noite, ao chegar (fim da tarde e noite)",d:""},
      {a:"",w:"salut",pt:"oi, tchau (entre amigos)",d:""},{a:"",w:"au revoir",pt:"até logo, tchau",d:""},
      {a:"",w:"bonne journée",pt:"tenha um bom dia (ao se despedir)",d:""},{a:"",w:"bonne soirée",pt:"tenha uma boa noite (ao se despedir)",d:""},
      {a:"",w:"merci",pt:"obrigado, obrigada",d:""},{a:"",w:"s'il vous plaît",pt:"por favor",d:""},
      {a:"",w:"enchanté",pt:"muito prazer (enchantée, se quem fala é mulher)",d:""},{a:"",w:"monsieur",pt:"senhor",d:""},{a:"",w:"madame",pt:"senhora",d:""},
      {a:"le",w:"voisin",pt:"vizinho (la voisine: vizinha)",d:""},{a:"la",w:"bise",pt:"beijinho no rosto, para cumprimentar",d:""},{a:"la",w:"poignée de main",pt:"aperto de mão",d:""}
    ],
    srcW:"Gênero de «bise» conferido no Wikcionário (fr.wiktionary.org, página aberta em 05/12/2026). «Voisin» já está no vocabulário do app. «Poignée de main»: a página não abriu, então o gênero é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour madame.","Bom dia, senhora.","Ao entrar numa loja ou encontrar alguém durante o dia."],
      ["Bonsoir monsieur.","Boa noite, senhor.","Ao chegar, no fim da tarde ou à noite."],
      ["Salut ! Ça va ?","Oi! Tudo bem?","Com amigos e pessoas próximas."],
      ["Ça va bien, merci. Et vous ?","Tudo bem, obrigado(a). E o(a) senhor(a)?","Para responder e devolver a pergunta com educação."],
      ["Je m'appelle Ana. Enchantée.","Eu me chamo Ana. Muito prazer.","Para se apresentar."],
      ["Je suis votre nouvelle voisine.","Sou sua nova vizinha.","Para se apresentar no prédio."],
      ["Au revoir, bonne journée !","Tchau, tenha um bom dia!","Ao sair de uma loja ou se despedir de dia."],
      ["Bonne soirée !","Tenha uma boa noite!","Ao se despedir no fim do dia."],
      ["On peut se tutoyer ?","Podemos nos tratar por «tu»?","Para propor um trato mais próximo."]
    ],
    dlg:[
      ["s","Bonjour !","Bom dia!"],
      ["c","Bonjour madame. Je suis votre nouvelle voisine. Je m'appelle Ana.","Bom dia, senhora. Sou sua nova vizinha. Eu me chamo Ana."],
      ["s","Enchantée, Ana ! Moi, c'est Madame Martin. Vous habitez au troisième ?","Muito prazer, Ana! Eu sou a senhora Martin. Você mora no terceiro andar?"],
      ["c","Oui, depuis lundi.","Sim, desde segunda-feira."],
      ["s","Bienvenue dans l'immeuble ! Ça va, l'installation ?","Bem-vinda ao prédio! E a mudança, está indo bem?"],
      ["c","Ça va bien, merci. Et vous ?","Tudo bem, obrigada. E a senhora?"],
      ["s","Très bien, merci. Bonne journée, Ana !","Muito bem, obrigada. Tenha um bom dia, Ana!"],
      ["c","Merci, à vous aussi. Au revoir, madame !","Obrigada, a senhora também. Até logo, senhora!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Adieu» não é o tchau de todo dia.",x:"«Adieu» dá a ideia de que vocês nunca mais vão se ver. Para se despedir, use «au revoir».",s:SRC_BS},
      {t:"«Tu» cedo demais soa íntimo demais.",x:"Com quem você não conhece bem (vizinhos, colegas, pessoas mais velhas), o normal é «vous». A troca para «tu» costuma vir quando os dois combinam. Se escapar um «tu», um pedido de desculpas rápido costuma bastar.",s:SRC_ET},
      {t:"Quando trocar «bonjour» por «bonsoir»?",x:"Não há uma hora fixa: a troca acontece quando a tarde vai acabando. A dica da página é seguir o que a outra pessoa disser.",s:SRC_BS}
    ],
    cult:[
      {t:"Cumprimentar ao entrar numa loja",x:"Ao entrar numa loja, diz-se «bonjour monsieur» ou «bonjour madame»; pular o cumprimento pode parecer grosseiro. Ao sair, espera-se «au revoir» ou «bonne journée».",s:SRC_ET},
      {t:"La bise: quantos beijinhos?",x:"Entre amigos, a «bise» substitui o aperto de mão. O número muda com a região: dois na maior parte do norte, às vezes três ou quatro em outros lugares. Nunca um só, e nunca na boca.",s:SRC_ET+" O Wikcionário (verbete «bise», aberto em 05/12/2026) também diz: de um a quatro, conforme a região."},
      {t:"Aperto de mão",x:"Apertar a mão é comum também fora do trabalho, inclusive com prestadores de serviço e conhecidos. Não apertar pode parecer falta de educação.",s:SRC_ET}
    ],
    ex:[
      {t:"situacao",q:"Você entra numa padaria às 10 da manhã. O que diz primeiro?",o:["Bonjour madame.","Adieu madame.","Bonne soirée !","Salut, ça va ?"],why:"Ao entrar numa loja, cumprimente com «bonjour madame» ou «bonjour monsieur». «Salut» é para amigos.",fr:"Bonjour madame.",pt:"Bom dia, senhora."},
      {t:"situacao",q:"A vizinha (que você trata por «vous») pergunta: «Ça va ?». Como você responde e devolve a pergunta?",o:["Ça va bien, merci. Et vous ?","Ça va bien, merci. Et toi ?","Adieu, merci.","Bonsoir, merci."],why:"Com a vizinha que você ainda não conhece bem, o normal é «vous»: «Et vous ?».",fr:"Ça va bien, merci. Et vous ?",pt:"Tudo bem, obrigado(a). E o(a) senhor(a)?"},
      {t:"lacuna",s:"Je ___appelle Ana.",o:["m'","t'","s'","l'"],why:"Para dizer o próprio nome: «je m'appelle» (eu me chamo).",fr:"Je m'appelle Ana.",pt:"Eu me chamo Ana."},
      {t:"ordenar",s:"Bonjour madame, je suis votre voisine.",why:"Primeiro o cumprimento («bonjour madame»), depois a apresentação.",pt:"Bom dia, senhora, sou sua vizinha."},
      {t:"cultura",q:"Você vai se despedir do padeiro, que verá de novo amanhã. O que diz?",o:["Au revoir, bonne journée !","Adieu !","Bonsoir, enchanté !","Salut, bise !"],why:"«Adieu» dá a ideia de nunca mais se ver. Para o dia a dia: «au revoir» e, se quiser, «bonne journée».",fr:"Au revoir, bonne journée !",pt:"Tchau, tenha um bom dia!",src:SRC_BS},
      {t:"cultura",q:"Uma amiga francesa se aproxima para fazer «la bise». Quantos beijinhos?",o:["Depende da região: em geral dois no norte, às vezes três ou quatro em outros lugares.","Sempre um só, em qualquer lugar.","Sempre três, em toda a França.","Nenhum: na França ninguém faz a bise."],why:"O número muda com a região, e nunca é um só.",src:SRC_ET},
      {t:"situacao",q:"São 20h e você chega ao prédio e encontra o zelador. Como cumprimenta?",o:["Bonsoir monsieur.","Bonne nuit monsieur.","Adieu monsieur.","Bonne journée monsieur."],why:"À noite, ao chegar, diz-se «bonsoir». «Bonne nuit» é para quando alguém vai dormir; «bonne journée» é despedida de dia.",fr:"Bonsoir monsieur.",pt:"Boa noite, senhor."},
      {t:"lacuna",h:"De manhã, ao sair da loja, complete a despedida.",s:"Au revoir, bonne ___ !",o:["journée","nuit","soir","an"],why:"«Bonne journée» deseja um bom dia na despedida. «Bonne nuit» é para a hora de dormir.",fr:"Au revoir, bonne journée !",pt:"Tchau, tenha um bom dia!"}
    ]
  }]
  ,it:[{
    id:"bar",t:"Al bar",
    img:"it-bar",alt:"Ilustração em aquarela: um bar italiano com balcão de mármore, máquina de café, barista, vitrine com cornetti, um cliente tomando café em pé, um caixa antigo e uma mesinha lá fora",pins:[[40,75],[27,27],[57,30],[22,62],[6,40],[92,50]],pt:"No bar (café italiano)",who:"Barista",cultT:"O que muda na Itália",place:"a Itália",
    intro:"Você entra num bar italiano (o café de lá), pede um café e algo para comer, escolhe se fica no balcão ou na mesa e paga.",
    legend:[[1,"il banco","o balcão"],[2,"il barista","o barista"],[3,"la tazzina","a xícara pequena (de café)"],[4,"il cornetto","o cornetto (doce parecido com o croissant)"],[5,"la cassa","o caixa"],[6,"il tavolo","a mesa"]],
    words:[
      {a:"il",w:"caffè",pt:"café (na Itália, um expresso)",d:"img:coffee"},{a:"il",w:"cappuccino",pt:"cappuccino",d:""},{a:"il",w:"latte",pt:"leite",d:"img:milk"},{a:"lo",w:"zucchero",pt:"açúcar",d:"img:sugar"},
      {a:"il",w:"cornetto",pt:"cornetto (doce de massa folhada, parecido com o croissant)",d:""},{a:"la",w:"torta",pt:"bolo, torta",d:"img:cake"},{a:"la",w:"tazzina",pt:"xícara pequena (de café)",d:""},{a:"il",w:"bicchiere",pt:"copo",d:"img:glass"},
      {a:"l'",w:"acqua",pt:"água",d:"img:water"},{a:"il",w:"banco",pt:"balcão (do bar)",d:""},{a:"il",w:"tavolo",pt:"mesa",d:"img:table"},{a:"la",w:"cassa",pt:"caixa (onde se paga)",d:""},
      {a:"lo",w:"scontrino",pt:"recibo, cupom do caixa",d:"img:receipt"},{a:"il",w:"resto",pt:"troco",d:"img:coin"}
    ],
    srcW:"Gênero de «banco» conferido no Wikcionário italiano (it.wiktionary.org, página aberta em 05/12/2026; o sentido de balcão de loja ou bar também está lá). Caffè, latte, zucchero, torta, bicchiere, acqua, tavolo, cassa, scontrino e resto já estão no vocabulário do app. Cappuccino, cornetto e tazzina: as páginas não abriram, então o gênero é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno, un caffè, per favore.","Bom dia, um café, por favor.","Para pedir um expresso."],
      ["Un cappuccino e un cornetto, per favore.","Um cappuccino e um cornetto, por favor.","Para pedir duas coisas de uma vez."],
      ["Avete dei cornetti?","Vocês têm cornetti?","Para saber o que há para comer."],
      ["Al banco, grazie.","No balcão, obrigado(a).","Quando vai tomar em pé, no balcão."],
      ["Un bicchiere d'acqua, per favore.","Um copo de água, por favor.","Para pedir água."],
      ["Quant'è?","Quanto é?","Para saber quanto vai pagar."],
      ["Pago alla cassa?","Pago no caixa?","Para saber onde pagar."],
      ["Posso pagare con la carta?","Posso pagar com cartão?","Na hora de pagar."],
      ["Il conto, per favore.","A conta, por favor.","Quando está sentado(a) à mesa e quer pagar."]
    ],
    dlg:[
      ["s","Buongiorno! Cosa prende?","Bom dia! O que vai querer?"],
      ["c","Buongiorno. Un caffè e un cornetto, per favore.","Bom dia. Um café e um cornetto, por favor."],
      ["s","Al banco o al tavolo?","No balcão ou na mesa?"],
      ["c","Al banco, grazie.","No balcão, obrigado(a)."],
      ["s","Ecco a Lei.","Aqui está (para o(a) senhor(a))."],
      ["c","Grazie. Quant'è?","Obrigado(a). Quanto é?"],
      ["s","Due euro e cinquanta.","Dois euros e cinquenta."],
      ["c","Ecco. Grazie, arrivederci!","Aqui está. Obrigado(a), até logo!"],
      ["s","Grazie a Lei, buona giornata!","Obrigado a você, tenha um bom dia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Un caffè» é um expresso.",x:"Na Itália, pedir «un caffè» traz um expresso. Para o café comprido, do jeito americano, o nome é «caffè americano».",s:SRC_LT},
      {t:"«Latte» é só leite.",x:"Quem pede «un latte» recebe um copo de leite. Para café com leite, peça «caffè latte».",s:SRC_TL},
      {t:"Em bar cheio, às vezes se paga antes.",x:"Em alguns bares você paga primeiro no caixa (la cassa), pega o recibo (lo scontrino) e mostra ao barista quando pede. Isso muda de um bar para outro: observe como os outros fazem.",s:SRC_TL+" "+SRC_LT}
    ],
    cult:[
      {t:"No balcão sai mais barato",x:"Tomar o café em pé, no balcão (al banco), custa menos do que sentado à mesa (al tavolo), onde há uma pequena taxa de serviço.",s:SRC_LT+" "+SRC_TL},
      {t:"Cappuccino é coisa da manhã",x:"Segundo a página, o cappuccino é visto como uma bebida só da manhã.",s:SRC_TL},
      {t:"Gorjeta",x:"A gorjeta (la mancia) é opcional e costuma ser uma moeda.",s:SRC_LT}
    ],
    ex:[
      {t:"ver",d:"img:coffee",o:["il caffè","il latte","lo zucchero","la torta"],why:"É o café, que na Itália é um expresso.",fr:"il caffè",pt:"o café"},
      {t:"ver",d:"img:sugar",o:["lo zucchero","il caffè","il bicchiere","il resto"],why:"É o açúcar: «lo zucchero».",fr:"lo zucchero",pt:"o açúcar"},
      {t:"lacuna",s:"Vorrei ___ cappuccino, per favore.",o:["un","una","uno","la"],why:"«Cappuccino» é masculino e começa com «c»: «un cappuccino». «Uno» vem antes de palavras com z ou s + consoante (uno zucchero, uno scontrino).",fr:"Vorrei un cappuccino, per favore.",pt:"Eu gostaria de um cappuccino, por favor."},
      {t:"situacao",q:"Você quer café com leite. O que pede?",o:["Un caffè latte, per favore.","Un latte, per favore.","Un caffè, per favore.","Uno scontrino, per favore."],why:"«Un latte» é só um copo de leite; «un caffè» é um expresso.",fr:"Un caffè latte, per favore.",pt:"Um café com leite, por favor.",src:SRC_TL},
      {t:"situacao",q:"O barista pergunta: «Al banco o al tavolo?» Você vai tomar em pé, no balcão. O que responde?",o:["Al banco, grazie.","Al tavolo, grazie.","Il conto, grazie.","Arrivederci, grazie."],why:"«Al banco» é no balcão; «al tavolo» é na mesa.",fr:"Al banco, grazie.",pt:"No balcão, obrigado(a)."},
      {t:"ordenar",s:"Un caffè e un cornetto, per favore.",why:"Primeiro o pedido («un caffè e un cornetto»), depois «per favore».",pt:"Um café e um cornetto, por favor."},
      {t:"cultura",q:"Onde o mesmo café costuma sair mais barato?",o:["Em pé, no balcão (al banco).","Sentado(a) à mesa (al tavolo).","É sempre o mesmo preço.","Só pedindo para levar."],why:"Na mesa há uma pequena taxa de serviço.",src:SRC_LT},
      {t:"cultura",q:"Num bar cheio, o barista pede o seu «scontrino». O que é?",o:["O recibo do que você já pagou no caixa: em alguns bares paga-se antes e mostra-se o recibo ao pedir.","O cardápio do dia.","Uma gorjeta obrigatória.","Uma mesa reservada."],why:"«Lo scontrino» é o recibo do caixa.",src:SRC_TL}
    ]
  },{
    id:"buongiorno",t:"Buongiorno!",
    img:"it-buongiorno",alt:"Ilustração em aquarela: uma rua italiana com um prédio de janelas verdes, uma senhora acenando na porta, duas amigas se cumprimentando com beijinho, dois homens apertando a mão e uma padaria",pins:[[38,13],[22,47],[32,36],[56,65],[80,47],[9,36]],pt:"Cumprimentar e se despedir",who:"Vizinha",cultT:"O que muda na Itália",place:"a Itália",
    intro:"Você acaba de se mudar para um prédio numa cidade italiana. Cumprimenta a vizinha, encontra uma amiga na rua e entra na padaria.",
    legend:[[1,"il palazzo","o prédio"],[2,"la vicina","a vizinha"],[3,"il bacio","o beijinho no rosto"],[4,"la stretta di mano","o aperto de mão"],[5,"il panificio","a padaria"],[6,"la porta","a porta"]],
    words:[
      {a:"",w:"buongiorno",pt:"bom dia, olá (de manhã até o começo da tarde)",d:""},{a:"",w:"buonasera",pt:"boa tarde, boa noite (do fim da tarde em diante)",d:""},
      {a:"",w:"ciao",pt:"oi, tchau (com amigos e família)",d:""},{a:"",w:"salve",pt:"olá (educado, serve para qualquer pessoa)",d:""},
      {a:"",w:"arrivederci",pt:"até logo, tchau (educado)",d:""},{a:"",w:"buona giornata",pt:"tenha um bom dia (ao se despedir)",d:""},
      {a:"",w:"grazie",pt:"obrigado, obrigada",d:""},{a:"",w:"per favore",pt:"por favor",d:""},
      {a:"",w:"piacere",pt:"muito prazer",d:""},{a:"",w:"signore",pt:"senhor",d:""},{a:"",w:"signora",pt:"senhora",d:""},
      {a:"il",w:"vicino",pt:"vizinho (la vicina: vizinha)",d:""},{a:"il",w:"bacio",pt:"beijo, beijinho",d:""},{a:"la",w:"stretta di mano",pt:"aperto de mão",d:""}
    ],
    srcW:"«Vicino» e «porta» já estão no vocabulário do app. Gênero de bacio, stretta di mano, palazzo e panificio: as páginas não foram abertas, então é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida; os horários de buongiorno e buonasera vêm da fonte citada em «Cuidado».",
    phrases:[
      ["Buongiorno, signora.","Bom dia, senhora.","Ao entrar numa loja ou encontrar alguém de manhã."],
      ["Buonasera, signore.","Boa tarde / boa noite, senhor.","Do fim da tarde em diante."],
      ["Ciao! Come stai?","Oi! Como você está?","Com amigos e pessoas próximas."],
      ["Bene, grazie. E Lei?","Bem, obrigado(a). E o(a) senhor(a)?","Para responder e devolver a pergunta com educação."],
      ["Mi chiamo Ana. Piacere.","Eu me chamo Ana. Muito prazer.","Para se apresentar."],
      ["Sono la nuova vicina.","Sou a nova vizinha.","Para se apresentar no prédio."],
      ["Arrivederci, buona giornata!","Até logo, tenha um bom dia!","Ao sair de uma loja ou se despedir de dia."],
      ["Buona serata!","Tenha uma boa noite!","Ao se despedir no fim do dia."],
      ["Possiamo darci del tu?","Podemos nos tratar por «tu»?","Para propor um trato mais próximo."]
    ],
    dlg:[
      ["s","Buongiorno!","Bom dia!"],
      ["c","Buongiorno, signora. Sono la nuova vicina. Mi chiamo Ana.","Bom dia, senhora. Sou a nova vizinha. Eu me chamo Ana."],
      ["s","Piacere, Ana! Io sono la signora Rossi. Abita al terzo piano?","Muito prazer, Ana! Eu sou a senhora Rossi. Você mora no terceiro andar?"],
      ["c","Sì, da lunedì.","Sim, desde segunda-feira."],
      ["s","Benvenuta! Come va il trasloco?","Bem-vinda! Como vai a mudança?"],
      ["c","Bene, grazie. E Lei, come sta?","Bem, obrigada. E a senhora, como está?"],
      ["s","Molto bene, grazie. Buona giornata, Ana!","Muito bem, obrigada. Tenha um bom dia, Ana!"],
      ["c","Grazie, altrettanto. Arrivederci, signora!","Obrigada, igualmente. Até logo, senhora!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Ciao» é só para quem é próximo.",x:"«Ciao» serve para oi e tchau com amigos, colegas da mesma idade e família. Com desconhecidos, use «buongiorno», «buonasera» ou «salve».",s:SRC_LS},
      {t:"«Lei» é o «você» educado.",x:"Com desconhecidos, pessoas mais velhas e profissionais, use «Lei». O verbo fica como o de «ele/ela»: «Come si chiama?» (Como o(a) senhor(a) se chama?).",s:SRC_LS},
      {t:"Quando trocar «buongiorno» por «buonasera»?",x:"«Buongiorno» vai da manhã até o começo da tarde; «buonasera», do fim da tarde até a noite.",s:SRC_LS}
    ],
    cult:[
      {t:"Aperto de mão",x:"O cumprimento comum é o aperto de mão, olhando nos olhos e sorrindo.",s:SRC_CAI},
      {t:"Beijinhos no rosto",x:"Com quem se conhece bem, é comum um beijinho em cada lado do rosto. A página diz para começar pela bochecha esquerda.",s:SRC_CAI},
      {t:"Senhor e senhora",x:"Use o título e o sobrenome até a pessoa convidar a usar o primeiro nome. Pessoas mais velhas preferem o trato educado, com «Signore» e «Signora».",s:SRC_CAI}
    ],
    ex:[
      {t:"situacao",q:"Você entra na padaria às 9 da manhã. O que diz primeiro?",o:["Buongiorno, signora.","Ciao, bella!","Buonanotte!","Arrivederci."],why:"Com desconhecidos, de manhã: «buongiorno». «Ciao» é para quem é próximo.",fr:"Buongiorno, signora.",pt:"Bom dia, senhora.",src:SRC_LS},
      {t:"situacao",q:"A vizinha (que você trata por «Lei») pergunta: «Come sta?». Como você responde e devolve a pergunta?",o:["Bene, grazie. E Lei?","Bene, grazie. E tu?","Ciao, grazie.","Buonasera, grazie."],why:"Com quem você trata por «Lei», devolva com «E Lei?».",fr:"Bene, grazie. E Lei?",pt:"Bem, obrigado(a). E o(a) senhor(a)?"},
      {t:"lacuna",s:"Mi ___ Ana.",o:["chiamo","chiami","chiama","chiamano"],why:"«Mi chiamo» = eu me chamo.",fr:"Mi chiamo Ana.",pt:"Eu me chamo Ana."},
      {t:"ordenar",s:"Buongiorno signora, sono la nuova vicina.",why:"Primeiro o cumprimento, depois a apresentação.",pt:"Bom dia, senhora, sou a nova vizinha."},
      {t:"cultura",q:"Com quem se usa «ciao»?",o:["Com amigos, colegas da mesma idade e família.","Com qualquer desconhecido, sempre.","Só por escrito.","Só à noite."],why:"«Ciao» é informal.",src:SRC_LS},
      {t:"cultura",q:"Quando é comum o beijinho no rosto?",o:["Com quem você conhece bem, um em cada lado do rosto.","Com qualquer pessoa, já no primeiro encontro.","Só um beijo, na testa.","Nunca: na Itália ninguém faz isso."],why:"Com conhecidos, o comum é o aperto de mão; o beijinho é para quem é próximo.",src:SRC_CAI},
      {t:"situacao",q:"São 20h e você chega ao prédio e encontra o porteiro. Como cumprimenta?",o:["Buonasera.","Buongiorno.","Buonanotte.","Arrivederci."],why:"Do fim da tarde em diante: «buonasera». «Buonanotte» é para a hora de dormir.",fr:"Buonasera.",pt:"Boa noite.",src:SRC_LS},
      {t:"lacuna",h:"De manhã, ao sair da loja, complete a despedida.",s:"Arrivederci, buona ___!",o:["giornata","notte","sera","anno"],why:"«Buona giornata» deseja um bom dia na despedida.",fr:"Arrivederci, buona giornata!",pt:"Até logo, tenha um bom dia!"}
    ]
  }]
  ,en:[{
    id:"cafe",t:"At the café",
    img:"en-cafe",alt:"Ilustração em aquarela: um café em Londres com balcão, barista, três pessoas na fila, mesa com bule, chá e bolo, e uma janela com um ônibus vermelho na chuva",pins:[[70,57],[87,31],[47,62],[8,57],[86,63],[22,42]],pt:"No café",who:"Barista",cultT:"O que muda no Reino Unido",place:"o Reino Unido",
    intro:"Você entra num café em Londres, espera na fila, pede algo para beber e comer, diz se vai comer ali ou levar e paga.",
    legend:[[1,"the counter","o balcão"],[2,"the barista","o barista"],[3,"the queue","a fila"],[4,"the teapot","o bule"],[5,"the cake","o bolo"],[6,"the window","a janela"]],
    words:[
      {a:"",w:"coffee",pt:"café",d:"img:coffee"},{a:"",w:"tea",pt:"chá",d:"img:teapot"},{a:"",w:"milk",pt:"leite",d:"img:milk"},{a:"",w:"sugar",pt:"açúcar",d:"img:sugar"},
      {a:"",w:"cake",pt:"bolo",d:"img:cake"},{a:"",w:"muffin",pt:"muffin (bolinho)",d:""},{a:"",w:"cup",pt:"xícara",d:""},{a:"",w:"glass",pt:"copo",d:"img:glass"},
      {a:"",w:"water",pt:"água",d:"img:water"},{a:"",w:"counter",pt:"balcão",d:""},{a:"",w:"table",pt:"mesa",d:"img:table"},{a:"",w:"queue",pt:"fila (inglês britânico)",d:""},
      {a:"",w:"bill",pt:"conta (do restaurante, no inglês britânico)",d:"img:receipt"},{a:"",w:"change",pt:"troco",d:"img:coin"}
    ],
    srcW:"Coffee, milk, sugar, cake, glass, water, table, bill e change já estão no vocabulário do app. Tea, muffin, cup, counter e queue: traduções de Claude, sem fonte conferida.",
    phrases:[
      ["Hi, can I have a coffee, please?","Oi, pode me ver um café, por favor?","Para pedir uma bebida."],
      ["A cup of tea and a muffin, please.","Uma xícara de chá e um muffin, por favor.","Para pedir duas coisas de uma vez."],
      ["Eat in, please.","Para comer aqui, por favor.","Quando vai ficar no café."],
      ["Take away, please.","Para levar, por favor.","Quando vai levar embora (inglês britânico)."],
      ["Can I have some water, please?","Pode me dar um pouco de água, por favor?","Para pedir água."],
      ["How much is it?","Quanto é?","Para saber quanto vai pagar."],
      ["Can I pay by card?","Posso pagar com cartão?","Na hora de pagar."],
      ["Could we have the bill, please?","Pode nos trazer a conta, por favor?","Quando está sentado(a) à mesa e quer pagar."],
      ["Sorry, is anyone sitting here?","Com licença, tem alguém sentado aqui?","Para pedir um lugar na mesa."]
    ],
    dlg:[
      ["s","Hi there! What can I get you?","Oi! O que vai querer?"],
      ["c","Hi. Can I have a cup of tea and a muffin, please?","Oi. Pode me ver uma xícara de chá e um muffin, por favor?"],
      ["s","Sure. Eat in or take away?","Claro. Para comer aqui ou para levar?"],
      ["c","Eat in, please.","Para comer aqui, por favor."],
      ["s","Anything else?","Mais alguma coisa?"],
      ["c","No, thanks. How much is it?","Não, obrigado(a). Quanto é?"],
      ["s","That's four pounds fifty.","São quatro libras e cinquenta."],
      ["c","Can I pay by card?","Posso pagar com cartão?"],
      ["s","Of course. Here you are.","Claro. Aqui está."],
      ["c","Thanks! Bye.","Obrigado(a)! Tchau."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Takeaway» é britânico.",x:"No Reino Unido e na Irlanda, comida para levar é «takeaway». Na América do Norte, o mais comum é «takeout».",s:SRC_TA},
      {t:"Nunca fure a fila.",x:"A fila (queue) é levada a sério: em nenhuma situação se deve passar na frente ou tentar escapar dela.",s:SRC_UCL},
      {t:"«Sorry» por tudo.",x:"Os britânicos pedem desculpas quase por reflexo, até quando não precisa. Se alguém esbarra em você, o normal é os dois dizerem «sorry».",s:SRC_UCL}
    ],
    cult:[
      {t:"Gorjeta",x:"Em restaurantes, muitos já cobram 10% a 15% de serviço; nesse caso não é preciso deixar mais, a não ser que você queira. Procure «service included» na conta.",s:SRC_UCL}
    ],
    ex:[
      {t:"ver",d:"img:teapot",o:["tea","coffee","milk","sugar"],why:"É um bule de chá: «tea».",fr:"tea",pt:"chá"},
      {t:"ver",d:"img:coin",o:["change","bill","cake","queue"],why:"As moedas que voltam depois de pagar são o troco: «change».",fr:"change",pt:"troco"},
      {t:"lacuna",s:"Can I ___ a coffee, please?",o:["have","has","having","to have"],why:"Depois de «can», o verbo fica na forma básica: «can I have».",fr:"Can I have a coffee, please?",pt:"Pode me ver um café, por favor?"},
      {t:"situacao",q:"O barista pergunta: «Eat in or take away?» Você vai sentar e tomar ali. O que responde?",o:["Eat in, please.","Take away, please.","The bill, please.","Bye!"],why:"«Eat in» é comer no local; «take away» é levar.",fr:"Eat in, please.",pt:"Para comer aqui, por favor."},
      {t:"situacao",q:"Você terminou na mesa e quer pagar. O que diz?",o:["Could we have the bill, please?","Could we have the queue, please?","Could we have the change, please?","Could we have the counter, please?"],why:"«The bill» é a conta.",fr:"Could we have the bill, please?",pt:"Pode nos trazer a conta, por favor?"},
      {t:"ordenar",s:"A cup of tea and a muffin, please.",why:"Primeiro o pedido, depois «please».",pt:"Uma xícara de chá e um muffin, por favor."},
      {t:"cultura",q:"Tem uma fila no balcão e você está com pressa. O que fazer?",o:["Entrar no fim da fila e esperar a vez.","Ir direto ao balcão, pela lateral.","Pedir para a pessoa da frente deixar você passar sem explicar.","Chamar o barista de longe."],why:"Furar a fila é muito malvisto.",src:SRC_UCL},
      {t:"cultura",q:"Nos Estados Unidos, alguém diz «takeout». O que é?",o:["Comida para levar: é o que os britânicos chamam de «takeaway».","Comida para comer no local.","A conta do restaurante.","O troco."],why:"«Takeout» (América do Norte) = «takeaway» (Reino Unido).",src:SRC_TA}
    ]
  },{
    id:"hello",t:"Hello!",
    img:"en-hello",alt:"Ilustração em aquarela: uma rua de Londres com uma casa de tijolos e porta azul, uma senhora acenando, duas amigas se abraçando, dois homens apertando a mão e uma padaria",pins:[[22,10],[19,40],[36,31],[61,57],[85,42],[4,22]],pt:"Cumprimentar e se despedir",who:"Vizinha",cultT:"O que muda no Reino Unido",place:"o Reino Unido",
    intro:"Você acaba de se mudar para uma rua em Londres. Cumprimenta a vizinha, encontra uma amiga e passa na padaria.",
    legend:[[1,"the house","a casa"],[2,"the neighbour","a vizinha"],[3,"the hug","o abraço"],[4,"the handshake","o aperto de mão"],[5,"the bakery","a padaria"],[6,"the door","a porta"]],
    words:[
      {a:"",w:"hello",pt:"olá",d:""},{a:"",w:"hi",pt:"oi",d:""},
      {a:"",w:"good morning",pt:"bom dia",d:""},{a:"",w:"good evening",pt:"boa noite (ao chegar)",d:""},
      {a:"",w:"goodbye",pt:"tchau, adeus (no dia a dia, só «tchau»)",d:""},{a:"",w:"see you later",pt:"até mais",d:""},
      {a:"",w:"thank you",pt:"obrigado, obrigada",d:""},{a:"",w:"please",pt:"por favor",d:""},
      {a:"",w:"nice to meet you",pt:"muito prazer",d:""},{a:"",w:"sorry",pt:"desculpe",d:""},{a:"",w:"Mrs",pt:"senhora (antes do sobrenome)",d:""},
      {a:"",w:"neighbour",pt:"vizinho, vizinha (inglês britânico; nos EUA, neighbor)",d:""},{a:"",w:"handshake",pt:"aperto de mão",d:""},{a:"",w:"hug",pt:"abraço",d:""}
    ],
    srcW:"«Neighbour» já está no vocabulário do app. As outras traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Good morning!","Bom dia!","Ao encontrar alguém de manhã."],
      ["Hi! How are you?","Oi! Como vai?","Com amigos e conhecidos."],
      ["I'm fine, thanks. And you?","Estou bem, obrigado(a). E você?","Para responder e devolver a pergunta."],
      ["My name is Ana. Nice to meet you.","Meu nome é Ana. Muito prazer.","Para se apresentar."],
      ["I'm your new neighbour.","Sou sua nova vizinha.","Para se apresentar na rua ou no prédio."],
      ["Good evening, Mrs Smith.","Boa noite, senhora Smith.","Ao chegar, à noite, com alguém que você trata com mais formalidade."],
      ["See you later!","Até mais!","Para se despedir de alguém que vai ver de novo."],
      ["Have a nice day!","Tenha um bom dia!","Ao se despedir de dia."],
      ["Sorry!","Desculpe!","Quando esbarra em alguém."]
    ],
    dlg:[
      ["s","Hello!","Olá!"],
      ["c","Hello! I'm your new neighbour. My name is Ana.","Olá! Sou sua nova vizinha. Meu nome é Ana."],
      ["s","Nice to meet you, Ana! I'm Mary. Are you at number twelve?","Muito prazer, Ana! Eu sou a Mary. Você está no número doze?"],
      ["c","Yes, since Monday.","Sim, desde segunda-feira."],
      ["s","Welcome to the street! How's the move going?","Bem-vinda à rua! Como vai a mudança?"],
      ["c","Fine, thanks. And how are you?","Bem, obrigada. E você, como vai?"],
      ["s","Very well, thanks. Have a nice day, Ana!","Muito bem, obrigada. Tenha um bom dia, Ana!"],
      ["c","Thank you, you too. See you later!","Obrigada, você também. Até mais!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Na dúvida, aperto de mão.",x:"Nem os britânicos têm uma regra clara de cumprimento. Num primeiro encontro, o aperto de mão é a escolha mais segura; em entrevista ou reunião de trabalho, um aperto de mão firme.",s:SRC_UCL},
      {t:"Entusiasmo demais pode soar estranho.",x:"Calor exagerado ou muitos elogios a quem você acabou de conhecer podem parecer íntimos demais, principalmente em situações formais.",s:SRC_CAB},
      {t:"«Sorry» é quase automático.",x:"Os britânicos pedem desculpas por reflexo. Se alguém esbarra em você, o normal é os dois dizerem «sorry».",s:SRC_UCL}
    ],
    cult:[
      {t:"Abraço e beijo, só com amigos próximos",x:"Amigos próximos podem se cumprimentar com um abraço ou um beijo no rosto. Com conhecidos, às vezes basta um aceno de cabeça ou um cumprimento falado.",s:SRC_CAB},
      {t:"Primeiro nome logo cedo",x:"Em situações do dia a dia as pessoas se apresentam pelo primeiro nome e passam a usá-lo rápido, até em ambientes formais. Num primeiro encontro formal, use título e sobrenome e uma frase como «It's a pleasure to meet you».",s:SRC_CAB}
    ],
    ex:[
      {t:"situacao",q:"Você conhece a nova chefe numa reunião formal. O que diz?",o:["It's a pleasure to meet you.","Hiya, mate!","Good night!","See you later!"],why:"Num primeiro encontro formal, uma frase educada como «It's a pleasure to meet you».",fr:"It's a pleasure to meet you.",pt:"É um prazer conhecer você.",src:SRC_CAB},
      {t:"cultura",q:"Primeiro encontro: você não sabe se aperta a mão ou dá um beijo. O que fazer?",o:["Apertar a mão: é a escolha mais segura.","Dar dois beijinhos no rosto.","Dar um abraço apertado.","Só acenar de longe."],why:"Na dúvida, aperto de mão.",src:SRC_UCL},
      {t:"lacuna",s:"Nice to ___ you.",o:["meet","know","make","do"],why:"A expressão fixa é «nice to meet you».",fr:"Nice to meet you.",pt:"Muito prazer."},
      {t:"ordenar",s:"Hello, I'm your new neighbour.",why:"Primeiro o cumprimento, depois a apresentação.",pt:"Olá, sou sua nova vizinha."},
      {t:"situacao",q:"São 20h e você chega em casa e encontra a vizinha. Como cumprimenta?",o:["Good evening!","Good night!","Good morning!","Goodbye!"],why:"Ao chegar, à noite: «good evening». «Good night» se diz ao se despedir ou ir dormir.",fr:"Good evening!",pt:"Boa noite!"},
      {t:"cultura",q:"Como os britânicos costumam usar o primeiro nome?",o:["Passam a usá-lo rápido, até em situações formais.","Só depois de anos de amizade.","Nunca: sempre usam o sobrenome.","Só por escrito."],why:"O primeiro nome é usado bem cedo.",src:SRC_CAB},
      {t:"lacuna",s:"Thank you very ___.",o:["much","many","more","lot"],why:"A expressão é «thank you very much».",fr:"Thank you very much.",pt:"Muito obrigado(a)."},
      {t:"cultura",q:"Na fila do café, alguém esbarra em você sem querer. O que é comum?",o:["Os dois dizerem «sorry».","Só a pessoa que esbarrou falar.","Ninguém dizer nada.","Pedir para chamar o gerente."],why:"Pedir desculpas é quase automático, dos dois lados.",src:SRC_UCL}
    ]
  }]};



  /* ---------- registro na lista de páginas (Volume 5 · Conversação) ---------- */
  VOLUME3.types=VOLUME3.types.concat([["cena","Cenas do dia a dia","Cena"]]);
  GAMENAME.cena="Cenas do dia a dia";STAGES.cena="#gstage";DOCKS.cena="none";GAMEFN.cena=startCena;
  Object.keys(CENAS).forEach(lang=>CENAS[lang].forEach((c,k)=>{
    VOLUME3.pages.push({id:"cena-"+lang+"-"+c.id,type:"cena",n:VOLUME3.pages.filter(p=>p.type==="cena").length+1,langs:[lang],themes:[],sub:c.pt,meta:"Cena · "+c.pt,cn:k});
  }));

  /* ---------- tela ---------- */
  let cn=null;
  const NAMES=["A cena","Palavras","Frases úteis","Diálogo","Cuidado"];
  function startCena(){
    seedNow();fitFn=null;
    const c=CENAS[S.lang][P.cn];
    const ex=c.ex.map(e=>{
      const o=e.o?e.o.slice():[],r={e:e};
      if(e.t==="ordenar"){
        const tk=e.s.split(" ");let sh=shuffle(tk),n=0;while(sh.join(" ")===tk.join(" ")&&n++<6)sh=shuffle(tk);
        r.tk=sh;r.pick=[];
      }else{r.opts=shuffle(o);r.ans=r.opts.indexOf(o[0]);}
      r.sel=null;r.ok=null;return r;
    });
    const st=NAMES.map((n,i)=>({k:["cena","palavras","frases","dlg","care"][i],n:n}));
    ex.forEach((r,i)=>st.push({k:"ex",i:i,n:"Exercício "+(i+1)+" de "+ex.length}));
    st.push({k:"fim",n:"Pronto"});
    cn={c:c,st:st,i:0,ex:ex,pts:0,rev:{}};renderCena();
  }
  const frLine=(t,pt)=>'<p class="cn-fr"><b>'+esc(t)+"</b> "+speakBtn(t)+"</p>"+(pt?'<p class="help">'+esc(pt)+"</p>":"");
  const fw=w=>!w.a?w.w:w.a==="l'"?"l'"+w.w:w.a+" "+w.w;
  /* cena em aquarela: imagem img/cenas/<arquivo>.webp com os números por cima (pins em % da largura/altura) */
  const sceneHtml=c=>c.img?'<div class="cn-pic"><img src="img/cenas/'+c.img+'.webp" alt="'+esc(c.alt||c.pt)+'" decoding="async">'+(c.pins||[]).map((p,i)=>'<span class="cn-bd cn-pin" style="left:'+p[0]+'%;top:'+p[1]+'%">'+(i+1)+"</span>").join("")+"</div>":(c.svg||sceneSvg)();
  function renderCena(){
    const c=cn.c,s=cn.st[cn.i],N=cn.st.length;
    let h='<div class="cn-prog" role="progressbar" aria-valuemin="0" aria-valuemax="'+(N-1)+'" aria-valuenow="'+cn.i+'"><i style="width:'+Math.round(cn.i/(N-1)*100)+'%"></i></div>';
    h+='<p class="help"><b>'+esc(c.t)+"</b> · "+esc(s.n)+"</p>";
    let nav="",next="Continuar";
    if(s.k==="cena"){
      h+='<h3 class="cn-t">'+esc(c.t)+"<small>"+esc(c.pt)+"</small></h3><p>"+esc(c.intro)+'</p><div class="cn-scene">'+sceneHtml(c)+"</div>";
      h+='<div class="cn-leg">'+c.legend.map(l=>'<div class="srow"><span class="cn-bd">'+l[0]+'</span><span class="pt"><b>'+esc(l[1])+"</b><br><small>"+esc(l[2])+"</small></span>"+speakBtn(l[1])+"</div>").join("")+"</div>";
      next="Conhecer as palavras";
    }else if(s.k==="palavras"){
      h+='<div class="cn-grid">'+c.words.map(w=>'<div class="cn-card">'+(w.d?'<span class="cn-dr">'+dsvg(w.d)+"</span>":"")+"<b>"+esc(fw(w))+"</b>"+speakBtn(fw(w))+"<small>"+esc(w.pt)+"</small></div>").join("")+"</div>";
      h+='<p class="help">'+esc(c.srcW)+"</p>";
    }else if(s.k==="frases"){
      h+=c.phrases.map(p=>'<div class="cn-ph">'+frLine(p[0],p[1])+'<p class="cn-when">'+esc(p[2])+"</p></div>").join("");
      h+='<p class="help">'+esc(c.srcP)+"</p>";
    }else if(s.k==="dlg"){
      h+='<p class="help">Ouça ou leia. A tradução de cada fala fica escondida até você pedir.</p><div class="cn-dlg">';
      h+=c.dlg.map((l,i)=>'<div class="cn-b '+(l[0]==="c"?"me":"sv")+'"><small>'+(l[0]==="c"?"Você":(c.who||"Garçom"))+"</small><p><b>"+esc(l[1])+"</b> "+speakBtn(l[1])+'</p>'+(cn.rev[i]?'<p class="help">'+esc(l[2])+"</p>":'<button type="button" class="btn small" data-cnr="'+i+'">Ver tradução</button>')+"</div>").join("")+"</div>";
      h+='<div class="row"><button type="button" class="btn" id="cn-allpt">Ver toda a tradução</button></div><p class="help">'+esc(c.srcP)+"</p>";
    }else if(s.k==="care"){
      h+='<h3 class="cn-t">Cuidado com estas</h3>'+c.care.map(x=>'<div class="note cn-n"><b>'+esc(x.t)+"</b><br>"+esc(x.x)+'<br><small>'+esc(x.s)+"</small></div>").join("");
      h+='<h3 class="cn-t">'+esc(c.cultT||"O que muda na França")+'</h3>'+c.cult.map(x=>'<div class="note cn-n"><b>'+esc(x.t)+"</b><br>"+esc(x.x)+'<br><small>'+esc(x.s)+"</small></div>").join("");
      next="Ir para os exercícios";
    }else if(s.k==="ex"){
      h+=exHtml(cn.ex[s.i]);
      const r=cn.ex[s.i];
      if(r.ok===null){next=null;}
      else next=cn.i===N-2?"Ver o resultado":"Continuar";
    }else{
      const t=cn.ex.length,r=cn.pts/t;
      h+='<h3 class="cn-t">Cena concluída</h3><p class="note"><b>'+cn.pts+" de "+t+"</b> exercícios certos de primeira. "+(r>=.99?"Tudo certo!":r>=.6?"Boa! Releia as frases úteis para fixar o que escapou.":"Vale repetir: volte às frases úteis e ao diálogo e tente de novo.")+"</p>";
      h+='<p class="help">Fatos sobre '+esc(c.place||"a França")+': conferidos nas fontes que aparecem em «Cuidado». Frases, diálogo, exercícios e traduções: escritos por Claude, sem fonte conferida.</p>';
      next="Concluir";
    }
    if(cn.i>0&&s.k!=="ex"&&s.k!=="fim")nav+='<button type="button" class="btn" id="cn-back">Voltar</button>';
    if(next)nav+='<button type="button" class="btn primary" id="cn-next">'+esc(next)+"</button>";
    else if(s.k==="ex"&&cn.ex[s.i].e.t==="ordenar"){const r=cn.ex[s.i];nav+='<button type="button" class="btn primary" id="cn-check"'+(r.pick.length===r.tk.length?"":" disabled")+">Verificar</button>";}
    $("#gstage").innerHTML=h+'<div class="row cn-nav">'+nav+"</div>";
  }
  function exHtml(r){
    const e=r.e,done=r.ok!==null;
    let h="";
    if(e.t==="ver"){
      h+='<p class="help">Qual é a palavra para este desenho?</p><div class="cn-big"><span class="cn-dr">'+dsvg(e.d)+"</span></div>";
    }else if(e.t==="lacuna"){
      h+='<p class="help">'+esc(e.h||"Complete a frase.")+'</p><p class="qz-s">'+esc(e.s).replace("___",'<span class="cn-blank">'+(done?esc(r.opts[r.ans]):"___")+"</span>")+"</p>";
    }else if(e.t==="ordenar"){
      h+='<p class="help">Monte a frase na ordem certa (toque nas palavras).</p><p class="cn-pt">'+esc(e.pt)+'</p>';
      h+='<div class="cn-ans" aria-live="polite">'+(r.pick.length?r.pick.map((ti,p)=>'<button type="button" class="cn-tk" data-cu="'+p+'"'+(done?" disabled":"")+">"+esc(r.tk[ti])+"</button>").join(""):'<span class="help">As palavras que você tocar aparecem aqui.</span>')+"</div>";
      h+='<div class="cn-bank">'+r.tk.map((t,i)=>r.pick.indexOf(i)<0?'<button type="button" class="cn-tk" data-ct="'+i+'"'+(done?" disabled":"")+">"+esc(t)+"</button>":"").join("")+"</div>";
    }else{
      h+='<p class="qz-s">'+esc(e.q)+"</p>";
    }
    if(e.t!=="ordenar"){
      h+='<div class="lopts">'+r.opts.map((o,i)=>'<button type="button" class="lopt'+(e.t==="situacao"||e.t==="cultura"?" long":"")+(done?(i===r.ans?" right":(i===r.sel?" wrong":"")):"")+'" data-cn="'+i+'"'+(done?" disabled":"")+">"+esc(o)+"</button>").join("")+"</div>";
    }
    if(done){
      const right=e.t==="ordenar"?e.s:r.opts[r.ans];
      h+='<p class="note"><b>'+(r.ok?"Certo!":"Quase.")+"</b> "+(r.ok?"":(e.t==="ordenar"?"A ordem certa é: ":"A resposta era: ")+"<b>"+esc(right)+"</b>. ")+esc(e.why||"");
      if(e.t==="ordenar")h+="<br><small>"+esc(e.pt)+"</small> "+speakBtn(e.s);
      else if(e.fr)h+="<br><small>"+esc(e.fr)+" · "+esc(e.pt)+"</small> "+speakBtn(e.fr);
      if(e.src)h+="<br><small>"+esc(e.src)+"</small>";
      h+="</p>";
    }
    return h;
  }
  function answer(ok){
    const r=cn.ex[cn.st[cn.i].i];r.ok=ok;if(ok)cn.pts++;
    bump();if(typeof gamAns==="function")gamAns(ok);sfx(ok?"ok":"bad");renderCena();
  }
  $("#gstage").addEventListener("click",ev=>{
    if(!P||P.type!=="cena"||!cn)return;
    const s=cn.st[cn.i];
    const rv=ev.target.closest("[data-cnr]");
    if(rv){cn.rev[+rv.dataset.cnr]=1;renderCena();return;}
    if(ev.target.closest("#cn-allpt")){cn.c.dlg.forEach((_,i)=>{cn.rev[i]=1;});renderCena();return;}
    if(ev.target.closest("#cn-back")){cn.i=Math.max(0,cn.i-1);renderCena();window.scrollTo(0,0);return;}
    if(ev.target.closest("#cn-next")){
      if(s.k==="fim"){
        markDone();sfx("done");
        openSheet("Cena concluída: "+cn.pts+" de "+cn.ex.length,cn.c.phrases.map(p=>'<div class="srow"><span class="pt"><b>'+esc(p[0])+"</b><br><small>"+esc(p[1])+"</small></span>"+speakBtn(p[0])+"</div>").join("")+'<p class="help">'+esc(cn.c.srcP)+"</p>",true);
        return;
      }
      cn.i=Math.min(cn.st.length-1,cn.i+1);renderCena();window.scrollTo(0,0);return;
    }
    if(s.k!=="ex")return;
    const r=cn.ex[s.i];if(r.ok!==null)return;
    const ob=ev.target.closest("[data-cn]");
    if(ob&&r.opts){r.sel=+ob.dataset.cn;answer(r.sel===r.ans);return;}
    const tk=ev.target.closest("[data-ct]");
    if(tk){r.pick.push(+tk.dataset.ct);renderCena();return;}
    const un=ev.target.closest("[data-cu]");
    if(un){r.pick.splice(+un.dataset.cu,1);renderCena();return;}
    if(ev.target.closest("#cn-check")){answer(r.pick.map(i=>r.tk[i]).join(" ")===r.e.s);}
  });
  window.__cnState=()=>cn;window.__cenaData=CENAS;
})();
