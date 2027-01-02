/* ===== Ilustrações em aquarela (v1.79.0) =====
   Pedido dela (05/12/2026): trocar os desenhos vetoriais pelo estilo aquarela que ela escolheu.
   As imagens foram geradas por Claude no Canva da conta dela (grades de 8 objetos), recortadas e guardadas em img/d/<id>.webp.
   Cada imagem é ligada à palavra pelo significado em português, com as mesmas regras de desenhos_map.js
   (pula cores, verbos, descrições etc.; nos livros, só substantivos; lista NO de falsos amigos).
   Onde não há imagem, continua o desenho vetorial. As imagens só carregam quando aparecem (loading=lazy). */
(function(){
  const IDS="airport ambulance anchor apple arm armchair arrow atom autumn bag ball banana bandage bank baobab basket beach bean beanie bear beard bed bedroom bee beer bell belly belt beret bicycle bird blanket blood book boots bottle bread brick bridge bucket bus bush butter butterfly cabin cake cap car card carpet carriage carrot cart cart_shop castle cat caterpillar cave ceiling cell cellar chain chair cheek cheese chest chicken church cigar city clock cloud coal coast coat coffee coin computer contract cotton courtyard cow crown curtain dentist desert dessert diamond doctor doctor_f doctor_w dentist_f nurse_f dog donkey door drawer dress drop duck ear egg elephant email engine envelope euro eye face field finger fireplace fish flame flask flower fog foot forest fork fountain fox fruit garden garlic gift glass glasses globe glove goat gold grapes grass hair ham hammer hand handkerchief harbour hat head heart hedge hedgehog hen hill hoe honey horizon horse hospital hotel house hut ice ink inn island jam juice key kitchen knee knife laboratory ladder lake lamp lantern leaf leg lemon lettuce lightning lion lip livingroom magnifier map market match meadow meal meat medicine meeting menu microscope midnight milk mill mirror molecule money monkey moon mountain mouse mouth museum mushroom mustache napkin net newspaper nose nurse office oil onion orange painting palace paperbag park passport pasta paw pen pharmacy phone pig pistol pitcher plane plant potato pricetag prison rain ram raven receipt reed rice rifle ring river road roof rope sack saddle sail salad sand scarf school sea seaweed seed sheep shell shirt shoe shop shorts shutter skirt sky slippers snake snow sock sofa soup spindle spoon springtime stable stairs station steamship stone storm straw strawberry stream street subway sugar suitcase summer sun sweater sword syringe table taxi teapot temple thermometer thunder ticket tie tiger toast tomato tooth train treasure tree trousers trunk tunnel umbrella university valley volcano wagon waiter wall wand wardrobe water waterfall wave well wheat wheel wind window wine wing winter wolf woods".split(" ");
  const EXTRA={nurse:["enfermeiro","enfermeira"],banana:["banana"],beret:["boina"],bread:["pão"],cart_shop:["carrinho de compras","carrinho"],house:["casa","lar"],jam:["geleia"],lantern:["lampião","lanterna"],lemon:["limão"],lettuce:["alface"],oil:["azeite"],onion:["cebola"],orange:["laranja"],paperbag:["sacola","saco de papel"],pitcher:["jarra"],potato:["batata"],pricetag:["etiqueta","etiqueta de preço"],slippers:["pantufa","pantufas"],teapot:["bule"],tomato:["tomate"],umbrella:["guarda-chuva"]};
  /* v1.82.0: aquarelas das palavras que ainda tinham só o desenho vetorial (6 grades novas) */
  const IDS2="plate rabbit star pencil paper poison ship fire boat signpost sledge smoke pocket crumb candle frog tail branch hole music fan pie box puddle crab rose stick list cabbage radish pea blackberry pipe chimney button gate rake wheelbarrow loaf bun pot cucumber jar bench goose teacup teardrop sunbeam".split(" ");
  Object.assign(EXTRA,{plate:["prato"],rabbit:["coelho"],star:["estrela"],pencil:["lápis"],paper:["papel"],poison:["veneno"],ship:["navio"],fire:["fogo"],boat:["barco"],signpost:["sinal"],sledge:["trenó"],smoke:["fumaça"],pocket:["bolso"],crumb:["migalha"],candle:["vela"],frog:["sapo"],tail:["cauda"],branch:["galho"],hole:["buraco"],music:["música","canção"],fan:["leque"],pie:["torta"],puddle:["poça"],crab:["caranguejo"],stick:["pau"],list:["lista"],cabbage:["repolho"],radish:["rabanete"],pea:["ervilha"],blackberry:["amora-preta"],pipe:["cachimbo"],chimney:["chaminé"],button:["botão"],gate:["portão"],rake:["ancinho"],wheelbarrow:["carrinho de mão"],loaf:["pão de forma"],bun:["pãozinho"],pot:["pote"],cucumber:["pepino"],goose:["ganso"],teacup:["chá"],teardrop:["lágrima"],globe:["mundo"],stairs:["degrau"]});
  /* palavra -> imagem escolhida à mão (quando a 1ª tradução é ambígua ou cai na lista NO) */
  const OVR={fr:{"médecin":"doctor_w",dentiste:"dentist_f",mets:"meal",rayon:"sunbeam",banc:"bench",lettre:"envelope"},it:{dentista:"dentist_f",vela:"sail"},en:{doctor:"doctor_f",nurse:"nurse_f",jar:"jar",bench:"bench",goose:"goose",picture:"painting",box:"box",rose:"rose",letter:"envelope"},de:{"töpfchen":"pot"}};
  IDS2.forEach(i=>IDS.push(i));
  const has={};IDS.forEach(i=>has[i]=1);
  const first=pt=>String(pt||"").split(/[,;\/(]/)[0].trim().toLowerCase();
  const imgOf={};
  Object.keys(window.__PT||{}).forEach(id=>{if(has[id])window.__PT[id].forEach(p=>{imgOf[p.toLowerCase()]=id;});});
  Object.keys(EXTRA).forEach(id=>{if(has[id])EXTRA[id].forEach(p=>{imgOf[p]=id;});});
  const SKIP={cores:1,verbos:1,descricoes:1,saudacoes:1,perguntas:1,numeros:1,dias:1,direcoes:1,pessoas:1,familia:1};
  const BAD={"compras|caixa":1};
  const NO={fr:{bourse:1,banc:1,langue:1,arrestation:1,quart:1,vapeur:1,chair:1,mouton:1,rayon:1},it:{raggio:1,figura:1,rimedio:1,vapore:1,saetta:1,stanza:1},en:{bench:1,goose:1,present:1,figure:1,dressing:1,examination:1,account:1,country:1,note:1,way:1,room:1,quarter:1,lounge:1,steam:1,flesh:1,breast:1,bosom:1},de:{bluse:1}};
  const IMG=window.DRAWIMG={fr:{},it:{},en:{},de:{},zh:{}};
  ["fr","it","en","de"].forEach(l=>{
    const d=DRAW[l]||(DRAW[l]={});
    Object.keys(VOCAB[l]||{}).forEach(cat=>{
      if(SKIP[cat])return;
      const isBook=!!(typeof BOOKCAT!=="undefined"&&BOOKCAT[cat]);
      VOCAB[l][cat].forEach(e=>{
        const k=e.w.toLowerCase();
        const o=OVR[l]&&OVR[l][k];
        if(o&&has[o]&&!IMG[l][k]){IMG[l][k]=o;if(!d[k])d[k]="<!--img:"+o+"-->";return;}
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
  /* v1.114: aquarelas novas (desenhos_novas.js). Valem também para pessoas, família, cores, verbos e descrições, que antes ficavam de fora.
     Nos livros, só substantivos e verbos. NO3 = palavra com outro sentido. Chamada de novo em cenas.js, depois que as palavras das Cenas entram no vocabulário. */
  const NO3={fr:{"sûreté":1,"tas":1,"cendre":1,"jeter":1,"étage":1,"espérer":1},it:{"vocina":1,"sicurezza":1,"processo":1,"cenere":1,"gettare":1,"buttare":1,"piano":1,"sperare":1,"procurare":1,"tardo":1},en:{"language":1,"mrs":1,"safety":1,"pile":1,"cinder":1,"throw":1,"toss":1,"ride":1,"expect":1,"great":1},de:{"stock":1}};
  const n3={};String(window.IMGNOVAS||"").split("|").forEach(x=>{const p=x.split("=");if(p[1])p[1].split(",").forEach(q=>{n3[q]=p[0];});});
  window.linkImgs=function(){
    ["fr","it","en","de"].forEach(l=>{const d=DRAW[l];
      Object.keys(VOCAB[l]||{}).forEach(cat=>VOCAB[l][cat].forEach(e=>{
        const k=e.w.toLowerCase(),id=(l==="en"&&k==="swimsuit")?"swimsuit":n3[first(e.pt)];
        if(!id||IMG[l][k]||NO3[l][k])return;
        IMG[l][k]=id;d[k]="<!--img:"+id+"-->";
      }));
    });
  };
  linkImgs();
  const old=window.drawSvg;
  window.drawSvg=drawSvg=function(lang,w,alt){
    const id=IMG[lang]&&IMG[lang][String(w).toLowerCase()];
    if(id)return '<img class="wdraw-svg wdraw-img" src="img/d/'+id+'.webp" loading="lazy" decoding="async" alt="Ilustração: '+esc(alt||w)+'">';
    return old(lang,w,alt);
  };
})();
