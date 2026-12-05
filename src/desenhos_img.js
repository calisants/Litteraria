/* ===== Ilustrações em aquarela (v1.79.0) =====
   Pedido dela (05/12/2026): trocar os desenhos vetoriais pelo estilo aquarela que ela escolheu.
   As imagens foram geradas por Claude no Canva da conta dela (grades de 8 objetos), recortadas e guardadas em img/d/<id>.webp.
   Cada imagem é ligada à palavra pelo significado em português, com as mesmas regras de desenhos_map.js
   (pula cores, verbos, descrições etc.; nos livros, só substantivos; lista NO de falsos amigos).
   Onde não há imagem, continua o desenho vetorial. As imagens só carregam quando aparecem (loading=lazy). */
(function(){
  const IDS="airport ambulance anchor apple arm armchair arrow atom autumn bag ball banana bandage bank baobab basket beach bean beanie bear beard bed bedroom bee beer bell belly belt beret bicycle bird blanket blood book boots bottle bread brick bridge bucket bus bush butter butterfly cabin cake cap car card carpet carriage carrot cart cart_shop castle cat caterpillar cave ceiling cell cellar chain chair cheek cheese chest chicken church cigar city clock cloud coal coast coat coffee coin computer contract cotton courtyard cow crown curtain dentist desert dessert diamond doctor dog donkey door drawer dress drop duck ear egg elephant email engine envelope euro eye face field finger fireplace fish flame flask flower fog foot forest fork fountain fox fruit garden garlic gift glass glasses globe glove goat gold grapes grass hair ham hammer hand handkerchief harbour hat head heart hedge hedgehog hen hill hoe honey horizon horse hospital hotel house hut ice ink inn island jam juice key kitchen knee knife laboratory ladder lake lamp lantern leaf leg lemon lettuce lightning lion lip livingroom magnifier map market match meadow meal meat medicine meeting menu microscope midnight milk mill mirror molecule money monkey moon mountain mouse mouth museum mushroom mustache napkin net newspaper nose nurse office oil onion orange painting palace paperbag park passport pasta paw pen pharmacy phone pig pistol pitcher plane plant potato pricetag prison rain ram raven receipt reed rice rifle ring river road roof rope sack saddle sail salad sand scarf school sea seaweed seed sheep shell shirt shoe shop shorts shutter skirt sky slippers snake snow sock sofa soup spindle spoon springtime stable stairs station steamship stone storm straw strawberry stream street subway sugar suitcase summer sun sweater sword syringe table taxi teapot temple thermometer thunder ticket tie tiger toast tomato tooth train treasure tree trousers trunk tunnel umbrella university valley volcano wagon waiter wall wand wardrobe water waterfall wave well wheat wheel wind window wine wing winter wolf woods".split(" ");
  const EXTRA={nurse:["enfermeiro","enfermeira"],banana:["banana"],beret:["boina"],bread:["pão"],cart_shop:["carrinho de compras","carrinho"],house:["casa","lar"],jam:["geleia"],lantern:["lampião","lanterna"],lemon:["limão"],lettuce:["alface"],oil:["azeite"],onion:["cebola"],orange:["laranja"],paperbag:["sacola","saco de papel"],pitcher:["jarra"],potato:["batata"],pricetag:["etiqueta","etiqueta de preço"],slippers:["pantufa","pantufas"],teapot:["bule"],tomato:["tomate"],umbrella:["guarda-chuva"]};
  const has={};IDS.forEach(i=>has[i]=1);
  const first=pt=>String(pt||"").split(/[,;\/(]/)[0].trim().toLowerCase();
  const imgOf={};
  Object.keys(window.__PT||{}).forEach(id=>{if(has[id])window.__PT[id].forEach(p=>{imgOf[p.toLowerCase()]=id;});});
  Object.keys(EXTRA).forEach(id=>{if(has[id])EXTRA[id].forEach(p=>{imgOf[p]=id;});});
  const SKIP={cores:1,verbos:1,descricoes:1,saudacoes:1,perguntas:1,numeros:1,dias:1,direcoes:1,pessoas:1,familia:1};
  const BAD={"compras|caixa":1};
  const NO={fr:{bourse:1,banc:1,langue:1,arrestation:1,quart:1,vapeur:1,chair:1,mouton:1,rayon:1},it:{raggio:1,figura:1,rimedio:1,vapore:1,saetta:1,stanza:1},en:{bench:1,goose:1,present:1,figure:1,dressing:1,examination:1,account:1,country:1,note:1,way:1,room:1,quarter:1,lounge:1,steam:1,flesh:1,breast:1,bosom:1}};
  const IMG=window.DRAWIMG={fr:{},it:{},en:{}};
  ["fr","it","en"].forEach(l=>{
    const d=DRAW[l]||(DRAW[l]={});
    Object.keys(VOCAB[l]||{}).forEach(cat=>{
      if(SKIP[cat])return;
      const isBook=!!(typeof BOOKCAT!=="undefined"&&BOOKCAT[cat]);
      VOCAB[l][cat].forEach(e=>{
        const k=e.w.toLowerCase();
        if(IMG[l][k]||(NO[l]&&NO[l][k]))return;
        if(isBook&&e.cls&&e.cls!=="substantivo")return;
        if(BAD[cat+"|"+first(e.pt)])return;
        const id=imgOf[first(e.pt)];
        if(!id)return;
        IMG[l][k]=id;
        /* palavra sem desenho vetorial: marca no DRAW para os jogos (memória etc.) a reconhecerem;
           o texto é único por imagem, então duas palavras com a mesma imagem não caem na mesma página */
        if(!d[k])d[k]="<!--img:"+id+"-->";
      });
    });
  });
  const old=window.drawSvg;
  window.drawSvg=drawSvg=function(lang,w,alt){
    const id=IMG[lang]&&IMG[lang][String(w).toLowerCase()];
    if(id)return '<img class="wdraw-svg wdraw-img" src="img/d/'+id+'.webp" loading="lazy" decoding="async" alt="Ilustração: '+esc(alt||w)+'">';
    return old(lang,w,alt);
  };
})();
