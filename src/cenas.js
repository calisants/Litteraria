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
      h+='<p class="help">Fatos sobre a França: conferidos nas fontes que aparecem em «Cuidado». Frases, diálogo, exercícios e traduções: escritos por Claude, sem fonte conferida.</p>';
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
