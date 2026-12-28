/* v1.108: mais uma série por idioma (lista escolhida por ela, 27/12/2026). Mesmas regras e campos de series.js:
   só fatos com fonte e textos escritos por nós; nada copiado das séries; ilustrações de lugares genéricos, sem personagens. */
(function(){
  const DIA="página aberta em 28/12/2026.",W=t=>"Conferido: Wikipédia em inglês, «"+t+"», "+DIA,PDC=t=>"Conferido: Papo de Cinema, «"+t+"», "+DIA,JW=t=>"Conferido: JustWatch Brasil, «"+t+"», "+DIA;
  const CLA="Escrito por Claude, sem fonte conferida.",SP="Textos, frases e diálogo: escritos por Claude para este app, sem fonte conferida. Nada foi copiado da série.",
    GF="Gênero dos substantivos conferido no Lefff 3.4, um dicionário eletrônico do francês, em 28/12/2026. As traduções são de Claude, sem fonte conferida.",
    GI="Gênero e tradução das palavras: de Claude, sem fonte conferida. As palavras que já estavam no vocabulário do app mantêm a tradução de lá.",
    GE="Tradução das palavras: de Claude, sem fonte conferida. As palavras que já estavam no vocabulário do app mantêm a tradução de lá.",
    GD="Gênero dos substantivos conferido no Wikcionário em alemão, pelo pacote german-nouns 1.2.5, em 28/12/2026. As traduções são de Claude, sem fonte conferida.";
  const GUI=W("An Astrological Guide for Broken Hearts"),MOL=W("Mole Antonelliana"),TUR=W("Turin"),ABB=W("Abbott Elementary"),MUR=W("Mural Arts Philadelphia"),ELE=W("Elementary schools in the United States"),
    HOO=W("The Hook Up Plan"),VER=W("Verlan"),ZIN="Conferido: UNESCO, «Skills of Parisian zinc roofers and ornamentalists», "+DIA,BIO=W("Biohackers"),UFR=W("University of Freiburg"),BAE=W("Freiburg Bächle");
  SERIES.it.push({
    id:"guida",serie:1,t:"Guida astrologica per cuori infranti",pt:"Guia Astrológico para Corações Partidos",who:"Giulia",cultT:"A história por trás da série",place:"a série e Turim",
    img:"serie-guida",alt:"Ilustração em aquarela: pequeno estúdio de televisão em Turim, com uma câmera, um refletor, um sofá, estrelas de papel penduradas, uma xícara numa mesinha e uma janela com a cidade e os Alpes",pins:[[50,20],[50,50],[50,10],[50,70],[60,30],[70,80]],off:1,
    intro:"Giulia tem uma entrevista de emprego amanhã e quer relaxar com uma comédia romântica. Aqui você aprende a falar de trabalho, de amizade e de signos.",
    fic:[["Título original","Guida astrologica per cuori infranti"],["Língua original","italiano"],["Criação","Bindu De Stoppani, a partir do livro de Silvia Zucca"],["Quando saiu","1ª temporada em 27/10/2021; 2ª em 08/03/2022"],["Tamanho","2 temporadas, 12 episódios"],["Do que trata","Alice é assistente numa pequena televisão de Turim. O ex-namorado vai se casar, e um ator que entende de astrologia vira o guia dela."]],
    ficS:GUI,avis:"Classificação no Brasil: 14 anos.",avisS:PDC("Guia Astrológico para Corações Partidos"),
    legend:[[1,"la finestra","a janela"],[2,"la telecamera","a câmera de TV"],[3,"il riflettore","o refletor"],[4,"il divano","o sofá"],[5,"la stella","a estrela"],[6,"la tazza","a xícara"]],
    words:[
      {a:"la",w:"stella",pt:"estrela",d:"img:star"},{a:"il",w:"cuore",pt:"coração",d:"img:heart"},{a:"la",w:"luna",pt:"lua",d:"img:moon"},{a:"il",w:"segno",pt:"signo; sinal",d:""},
      {a:"l'",w:"oroscopo",pt:"horóscopo",d:""},{a:"la",w:"fortuna",pt:"sorte",d:""},{a:"l'",w:"amicizia",pt:"amizade",d:""},{a:"il",w:"consiglio",pt:"conselho",d:""},
      {a:"il",w:"collega",pt:"colega de trabalho",d:""},{a:"il",w:"capo",pt:"chefe",d:""},{a:"la",w:"riunione",pt:"reunião",d:"img:meeting"},{a:"il",w:"colloquio",pt:"entrevista de emprego",d:""},
      {a:"la",w:"telecamera",pt:"câmera de TV",d:""},{a:"il",w:"divano",pt:"sofá",d:"img:sofa"}
    ],
    srcW:GI,
    phrases:[
      ["Di che segno sei?","De que signo você é?","Pergunta comum entre amigos."],
      ["Sono del Leone.","Sou de Leão.","O signo leva artigo: del Leone, della Vergine."],
      ["Alice crede nell'oroscopo.","Alice acredita no horóscopo.","«Credere in» = acreditar em. Nell' = in + l'."],
      ["Lavora in una piccola televisione.","Ela trabalha numa pequena emissora de TV.","Para falar do trabalho de alguém."],
      ["Il suo ex sta per sposarsi.","O ex dela está prestes a se casar.","«Stare per» + verbo = estar prestes a."],
      ["Ho bisogno di un consiglio.","Preciso de um conselho.","«Avere bisogno di» = precisar de."],
      ["Domani ho un colloquio.","Amanhã tenho uma entrevista de emprego.","Para contar uma novidade do trabalho."],
      ["In bocca al lupo!","Boa sorte!","Literalmente: na boca do lobo. A resposta tradicional é «Crepi!»."]
    ],
    txt:[
      ["Alice ha più di trent'anni e vive a Torino.","Alice tem mais de trinta anos e mora em Turim."],
      ["Lavora come assistente in una piccola televisione.","Trabalha como assistente numa pequena emissora de TV."],
      ["È single, e il suo ex sta per sposarsi.","Está solteira, e o ex dela está prestes a se casar."],
      ["Un giorno conosce Tio, un attore.","Um dia ela conhece Tio, um ator."],
      ["Tio sa molte cose sui segni e sulle stelle.","Tio sabe muitas coisas sobre os signos e as estrelas."],
      ["Diventa la sua guida.","Ele se torna o guia dela."],
      ["Alice cerca l'amore con l'aiuto dell'oroscopo.","Alice procura o amor com a ajuda do horóscopo."]
    ],
    dlg:[
      ["s","Ciao! Com'è andata la riunione?","Oi! Como foi a reunião?"],
      ["c","Male! Ho bisogno di una serie divertente.","Mal! Preciso de uma série divertida."],
      ["s","Ti piacciono le commedie romantiche?","Você gosta de comédias românticas?"],
      ["c","Sì! Conosci «Guida astrologica per cuori infranti»?","Sim! Você conhece «Guida astrologica per cuori infranti»?"],
      ["s","No. Di che cosa parla?","Não. É sobre o quê?"],
      ["c","Parla di Alice. Il suo ex sta per sposarsi, e lei crede nell'oroscopo.","É sobre a Alice. O ex dela está prestes a se casar, e ela acredita no horóscopo."],
      ["s","Mi piace già! Ma vado a letto presto: domani ho un colloquio.","Já gostei! Mas vou dormir cedo: amanhã tenho uma entrevista de emprego."],
      ["c","In bocca al lupo!","Boa sorte!"],
      ["s","Crepi! Ti scrivo dopo il colloquio.","Obrigada! Escrevo para você depois da entrevista."]
    ],
    srcP:SP,
    care:[
      {t:"«Colloquio» não é colóquio.",x:"Un colloquio di lavoro é uma entrevista de emprego. A entrevista de jornal ou TV é «un'intervista».",s:CLA},
      {t:"«In bocca al lupo!» não se agradece com «grazie».",x:"A resposta tradicional é «Crepi!» (que o lobo morra). Hoje muita gente prefere «Viva il lupo!» ou diz «grazie» mesmo assim.",s:CLA},
      {t:"«Capo» é chefe, não capô nem capa.",x:"Il mio capo = o meu chefe. «Capo» também aparece em «da capo» (do começo) e «capolavoro» (obra-prima).",s:CLA}
    ],
    cult:[
      {t:"A torre com um museu de cinema dentro",x:"A Mole Antonelliana, símbolo de Turim, tem 167,5 metros. Foi encomendada como sinagoga, em 1863. Desde 2000 abriga o Museu Nacional do Cinema.",s:MOL},
      {t:"O cinema italiano começou ali",x:"A primeira sessão de cinema da Itália foi em Turim, em março de 1896. Por isso a cidade é chamada de berço do cinema italiano.",s:TUR},
      {t:"Turim já foi capital",x:"Foi a primeira capital do Reino da Itália, de 1861 a 1865. Depois a capital passou para Florença e, mais tarde, para Roma.",s:TUR}
    ],
    ex:[
      {t:"ver",d:"img:star",o:["la stella","la luna","il divano","il cuore"],why:"É a estrela: «la stella».",fr:"la stella",pt:"a estrela"},
      {t:"ver",d:"img:heart",o:["il cuore","la stella","il capo","la riunione"],why:"É o coração: «il cuore».",fr:"il cuore",pt:"o coração"},
      {t:"lacuna",h:"Amanhã você vai tentar um emprego novo.",s:"Domani ho un ___.",o:["colloquio","divano","segno","cuore"],why:"«Il colloquio» = a entrevista de emprego.",fr:"Domani ho un colloquio.",pt:"Amanhã tenho uma entrevista de emprego."},
      {t:"situacao",q:"Giulia vai fazer uma entrevista de emprego. O que você deseja a ela?",o:["In bocca al lupo!","Di che segno sei?","Sono del Leone.","Non dirmi la fine!"],why:"É o «boa sorte» do italiano.",fr:"In bocca al lupo!",pt:"Boa sorte!"},
      {t:"ordenar",s:"Ho bisogno di un consiglio.",why:"«Avere bisogno di» pede o «di» antes da coisa.",pt:"Preciso de um conselho."},
      {t:"situacao",q:"Um amigo pergunta: «Di che segno sei?». O que você responde?",o:["Sono del Leone.","Ho un colloquio.","Com'è andata la riunione?","Crepi!"],why:"«Di che segno sei?» = de que signo você é?",fr:"Sono del Leone.",pt:"Sou de Leão."},
      {t:"situacao",q:"No texto que você leu: onde Alice trabalha?",o:["Numa pequena emissora de TV.","Num hotel.","Numa escola.","Num tribunal."],why:"«Lavora come assistente in una piccola televisione».",fr:"Lavora come assistente in una piccola televisione.",pt:"Trabalha como assistente numa pequena emissora de TV."},
      {t:"cultura",q:"O que funciona hoje dentro da Mole Antonelliana, em Turim?",o:["O Museu Nacional do Cinema.","Uma sinagoga.","Um hotel.","A prefeitura."],why:"Ela foi encomendada como sinagoga, mas abriga o museu desde 2000.",src:MOL}
    ]
  });
  SERIES.en.push({
    id:"abbott",serie:1,t:"Abbott Elementary",pt:"Abbott Elementary",who:"Tanya",cultT:"A história por trás da série",place:"a série e as escolas dos Estados Unidos",
    img:"serie-abbott",alt:"Ilustração em aquarela: sala de aula de uma escola americana, com uma janela grande, uma estante de livros, um globo, uma mochila numa cadeira, a mesa da professora e uma maçã",pins:[[50,20],[50,50],[50,10],[50,70],[60,30],[70,80]],off:1,
    intro:"Tanya é professora na Filadélfia e chegou cansada do trabalho. Vocês procuram uma comédia, e ela conhece uma que parece a escola dela.",
    fic:[["Título original","Abbott Elementary"],["Língua original","inglês (dos Estados Unidos)"],["Criação","Quinta Brunson"],["Quando saiu","estreou em 07/12/2021"],["Tamanho","5 temporadas e 93 episódios, segundo a página consultada"],["Do que trata","Professores de uma escola pública da Filadélfia, com pouco dinheiro, tentam ajudar os alunos. Tudo é filmado como um documentário."]],
    ficS:ABB,avis:"Classificação no Brasil: 12 anos.",avisS:JW("Abbott Elementary"),
    legend:[[1,"the window","a janela"],[2,"the bookshelf","a estante de livros"],[3,"the globe","o globo"],[4,"the backpack","a mochila"],[5,"the desk","a mesa de trabalho"],[6,"the apple","a maçã"]],
    words:[
      {a:"a",w:"teacher",pt:"professor, professora",d:""},{a:"a",w:"principal",pt:"diretor, diretora de escola",d:""},{a:"a",w:"substitute",pt:"professor substituto",d:""},{a:"a",w:"janitor",pt:"zelador da escola",d:""},
      {a:"a",w:"kid",pt:"criança (informal)",d:""},{a:"a",w:"grade",pt:"série escolar; nota",d:""},{a:"",w:"supplies",pt:"material (de escola, de escritório)",d:""},{a:"a",w:"budget",pt:"orçamento",d:""},
      {a:"a",w:"documentary",pt:"documentário",d:""},{a:"a",w:"backpack",pt:"mochila",d:""},{a:"a",w:"bookshelf",pt:"estante de livros",d:""},{a:"a",w:"globe",pt:"globo",d:"img:globe"},
      {a:"an",w:"apple",pt:"maçã",d:"img:apple"},{a:"a",w:"school",pt:"escola",d:"img:school"}
    ],
    srcW:GE,
    phrases:[
      ["It's set in a public school in Philadelphia.","Ela se passa numa escola pública da Filadélfia.","«Be set in» = passar-se em."],
      ["It's filmed like a documentary.","É filmada como um documentário.","Para explicar o jeito da série."],
      ["She teaches second grade.","Ela dá aula para o segundo ano.","Para dizer a série escolar."],
      ["They never have enough supplies.","Eles nunca têm material suficiente.","«Enough» vem antes do substantivo."],
      ["It always makes me laugh.","Ela sempre me faz rir.","«Make» + pessoa + verbo, sem «to»."],
      ["Guess what happened today!","Adivinhe o que aconteceu hoje!","Para contar uma novidade."],
      ["It was a long day.","Foi um dia longo.","Para dizer que você se cansou."],
      ["I can't wait for the next episode!","Mal posso esperar pelo próximo episódio!","«I can't wait» mostra entusiasmo."]
    ],
    txt:[
      ["Janine teaches second grade in Philadelphia.","Janine dá aula para o segundo ano na Filadélfia."],
      ["Her school is public, and it has very little money.","A escola dela é pública e tem muito pouco dinheiro."],
      ["The teachers often need supplies.","Os professores precisam de material com frequência."],
      ["A film crew follows them every day.","Uma equipe de filmagem os acompanha todos os dias."],
      ["The show looks like a documentary, but it's a comedy.","O programa parece um documentário, mas é uma comédia."],
      ["Gregory starts as a substitute and becomes a full-time teacher.","Gregory começa como substituto e vira professor fixo."],
      ["Janine stays positive and helps her students.","Janine continua otimista e ajuda os alunos."]
    ],
    dlg:[
      ["s","Hey! Guess what happened at school today!","Oi! Adivinhe o que aconteceu na escola hoje!"],
      ["c","You look tired. Was it a long day?","Você parece cansada. Foi um dia longo?"],
      ["s","Very long! I need something funny to watch.","Muito longo! Preciso de alguma coisa engraçada para ver."],
      ["c","Have you seen «Abbott Elementary»?","Você já viu «Abbott Elementary»?"],
      ["s","Of course! It's just like my school.","Claro! É igualzinha à minha escola."],
      ["c","Really? Do you need supplies too?","É mesmo? Vocês também precisam de material?"],
      ["s","Always! Do you want to watch it together?","Sempre! Quer ver junto comigo?"],
      ["c","Sure! It always makes me laugh.","Claro! Ela sempre me faz rir."],
      ["s","Great! I'll bring the popcorn.","Ótimo! Eu levo a pipoca."]
    ],
    srcP:SP,
    care:[
      {t:"«Principal» também é uma pessoa.",x:"The principal é a pessoa que dirige a escola nos Estados Unidos. No Reino Unido é mais comum dizer «head teacher».",s:CLA},
      {t:"«Grade» tem dois sentidos.",x:"She teaches second grade = ela dá aula para o segundo ano. I got a good grade = tirei uma nota boa.",s:CLA},
      {t:"«Teach» e «learn»",x:"Quem ensina «teaches»; quem aprende «learns». O passado de «teach» é irregular: taught.",s:CLA}
    ],
    cult:[
      {t:"O nome vem de uma professora real",x:"A criadora, Quinta Brunson, deu à escola o nome de Joyce Abbott, uma das professoras preferidas dela. A mãe de Quinta deu aula por 40 anos.",s:ABB},
      {t:"A cidade dos murais",x:"Desde 1986, um programa da Filadélfia reúne artistas e moradores para pintar muros. Ele diz ter feito mais de 4.000 murais; cerca de 2.000 ainda podem ser vistos.",s:MUR},
      {t:"Como é a escola elementar",x:"Nos Estados Unidos, ela costuma receber crianças de 5 a 10 anos. Em geral, a turma fica quase o dia todo com o mesmo professor, com 20 a 30 alunos.",s:ELE}
    ],
    ex:[
      {t:"ver",d:"img:globe",o:["the globe","the apple","the backpack","the school"],why:"É o globo: «the globe».",fr:"the globe",pt:"o globo"},
      {t:"ver",d:"img:school",o:["the school","the bookshelf","the budget","the globe"],why:"É a escola: «the school».",fr:"the school",pt:"a escola"},
      {t:"lacuna",h:"Falta lápis e papel na escola.",s:"They never have enough ___.",o:["supplies","apples","documentary","principal"],why:"«Supplies» = material. Usa-se no plural.",fr:"They never have enough supplies.",pt:"Eles nunca têm material suficiente."},
      {t:"situacao",q:"Você quer contar uma novidade do seu dia. Como começa?",o:["Guess what happened today!","No spoilers, please!","It's set in a public school in Philadelphia.","She teaches second grade."],why:"«Guess what…» = adivinhe o que…",fr:"Guess what happened today!",pt:"Adivinhe o que aconteceu hoje!"},
      {t:"ordenar",s:"It always makes me laugh.",why:"«Always» vem antes do verbo; depois de «makes me», o verbo fica sem «to».",pt:"Ela sempre me faz rir."},
      {t:"situacao",q:"Alguém pergunta como a série é filmada. O que você responde?",o:["It's filmed like a documentary.","It was a long day.","I'll bring the popcorn.","They never have enough supplies."],why:"«Like» = como, parecido com.",fr:"It's filmed like a documentary.",pt:"É filmada como um documentário."},
      {t:"situacao",q:"No texto que você leu: como Gregory começa na escola?",o:["Como professor substituto.","Como diretor.","Como zelador.","Como aluno."],why:"«Gregory starts as a substitute».",fr:"Gregory starts as a substitute and becomes a full-time teacher.",pt:"Gregory começa como substituto e vira professor fixo."},
      {t:"cultura",q:"De onde vem o nome da escola da série?",o:["De uma professora real, Joyce Abbott.","De um presidente dos Estados Unidos.","Do bairro onde ela fica.","De um personagem de livro."],why:"Foi uma das professoras preferidas da criadora da série.",src:ABB}
    ]
  });
  SERIES.fr.push({
    id:"plancoeur",serie:1,t:"Plan Cœur",pt:"Amor Ocasional",who:"Inès",cultT:"A história por trás da série",place:"a série e Paris",
    img:"serie-plancoeur",alt:"Ilustração em aquarela: varanda em Paris no fim da tarde, com telhados de zinco ao fundo, um cordão de luzes, vasos de flores, uma cadeira e uma mesinha com dois copos e um celular",pins:[[50,20],[50,50],[50,10],[50,70],[60,30],[70,80]],off:1,
    intro:"Inès escreve para você no fim do trabalho: quer ver uma comédia romântica. Aqui você aprende a marcar um encontro, a falar de amizade e um pouco de gíria de Paris.",
    fic:[["Título original","Plan Cœur"],["Língua original","francês"],["Criação","Noémie Saglio, Julien Teisseire e Chris Lang"],["Quando saiu","de 07/12/2018 a 01/01/2022"],["Tamanho","3 temporadas e 1 especial, 21 episódios"],["Do que trata","Elsa, quase com trinta anos, ainda pensa no ex. As amigas contratam um homem para sair com ela, e ela não sabe."]],
    ficS:HOO,avis:"Classificação no Brasil: 16 anos.",avisS:PDC("Amor Ocasional"),
    legend:[[1,"les toits","os telhados"],[2,"la guirlande lumineuse","o cordão de luzes"],[3,"les fleurs","as flores"],[4,"la chaise","a cadeira"],[5,"le téléphone","o telefone"],[6,"les verres","os copos"]],
    words:[
      {a:"la",w:"copine",pt:"amiga; namorada",d:""},{a:"le",w:"copain",pt:"amigo; namorado",d:""},{a:"l'",w:"amitié",pt:"amizade",d:""},{a:"le",w:"rendez-vous",pt:"encontro; hora marcada",d:""},
      {a:"le",w:"message",pt:"mensagem",d:""},{a:"le",w:"téléphone",pt:"telefone",d:"img:phone"},{a:"le",w:"boulot",pt:"trabalho (informal)",d:""},{a:"la",w:"rupture",pt:"término, rompimento",d:""},
      {a:"le",w:"conseil",pt:"conselho",d:""},{a:"la",w:"vérité",pt:"verdade",d:""},{a:"la",w:"fête",pt:"festa",d:""},{a:"le",w:"toit",pt:"telhado",d:"img:roof"},
      {a:"le",w:"balcon",pt:"varanda, sacada",d:""},{a:"le",w:"verre",pt:"copo; vidro",d:"img:glass"}
    ],
    srcW:GF,
    phrases:[
      ["On se voit ce soir ?","A gente se vê hoje à noite?","Para marcar um encontro com alguém próximo."],
      ["Je t'envoie un message.","Eu te mando uma mensagem.","O presente já serve para o futuro próximo."],
      ["Je suis en retard, désolée !","Estou atrasada, desculpe!","Um homem escreve «désolé»."],
      ["Je finis le boulot à dix-huit heures.","Saio do trabalho às seis da tarde.","«Le boulot» é o jeito informal de «le travail»."],
      ["Elsa pense encore à son ex.","Elsa ainda pensa no ex.","«Penser à» = pensar em."],
      ["Ses copines ont un plan.","As amigas dela têm um plano.","Para contar o começo da história."],
      ["Raconte-moi tout !","Me conte tudo!","Para ouvir uma história com detalhes."],
      ["C'est un truc de ouf !","É uma coisa de louco!","Gíria: «ouf» é «fou» (louco) ao contrário. Só entre amigos."]
    ],
    txt:[
      ["Elsa a presque trente ans et vit à Paris.","Elsa tem quase trinta anos e mora em Paris."],
      ["Son travail n'est pas très intéressant.","O trabalho dela não é muito interessante."],
      ["Elle pense encore à son ex.","Ela ainda pensa no ex."],
      ["Pourtant, ils se sont séparés il y a deux ans.","No entanto, eles se separaram há dois anos."],
      ["Ses copines veulent l'aider.","As amigas dela querem ajudá-la."],
      ["Elles paient un homme pour sortir avec elle.","Elas pagam um homem para sair com ela."],
      ["Mais Elsa ne connaît pas la vérité.","Mas Elsa não sabe a verdade."]
    ],
    dlg:[
      ["s","Salut ! On se voit ce soir ?","Oi! A gente se vê hoje à noite?"],
      ["c","Oui ! Je finis le boulot à dix-huit heures.","Sim! Saio do trabalho às seis da tarde."],
      ["s","Super ! Tu veux regarder quoi ?","Ótimo! O que você quer ver?"],
      ["c","« Plan Cœur ». C'est une comédie romantique.","«Plan Cœur». É uma comédia romântica."],
      ["s","Ça parle de quoi ?","É sobre o quê?"],
      ["c","Elsa pense encore à son ex, et ses copines ont un plan.","Elsa ainda pensa no ex, e as amigas dela têm um plano."],
      ["s","Un plan secret ? C'est un truc de ouf !","Um plano secreto? É uma coisa de louco!"],
      ["c","Oui ! J'arrive bientôt, je t'envoie un message.","É! Chego logo, eu te mando uma mensagem."],
      ["s","Parfait ! J'apporte deux verres sur le balcon.","Perfeito! Eu levo dois copos para a varanda."]
    ],
    srcP:SP,
    care:[
      {t:"«Ma copine» ou «une copine»?",x:"«Une copine» costuma ser uma amiga. «Ma copine», dito sozinho, quase sempre é a namorada. O mesmo vale para «un copain» e «mon copain».",s:CLA},
      {t:"«Rendez-vous» não é só romântico.",x:"Un rendez-vous chez le médecin é uma consulta médica. Prendre rendez-vous = marcar hora.",s:CLA},
      {t:"«Ouf» muda de sentido.",x:"«Ouf !», sozinho, é o nosso «ufa!». «Un truc de ouf» é gíria: uma coisa de louco. Não use no trabalho nem numa mensagem formal.",s:CLA}
    ],
    cult:[
      {t:"O verlan, a língua ao contrário",x:"É uma gíria que troca as sílabas de lugar. O próprio nome é um exemplo: «l'envers» (o avesso) virou «verlan». Assim, «français» vira «céfran».",s:VER},
      {t:"Três palavras de verlan",x:"«Meuf» vem de «femme» (mulher), «ouf» vem de «fou» (louco) e «relou» vem de «lourd» (pesado) e quer dizer chato, irritante.",s:VER},
      {t:"Os telhados de zinco de Paris",x:"Quase 80% dos telhados de Paris são de zinco. O ofício de quem os conserta entrou em 2024 na lista do patrimônio imaterial da UNESCO.",s:ZIN}
    ],
    ex:[
      {t:"ver",d:"img:roof",o:["le toit","le verre","le balcon","la fête"],why:"É o telhado: «le toit».",fr:"le toit",pt:"o telhado"},
      {t:"ver",d:"img:glass",o:["le verre","le téléphone","le message","le toit"],why:"É o copo: «le verre».",fr:"le verre",pt:"o copo"},
      {t:"lacuna",h:"Você vai avisar pelo celular.",s:"Je t'envoie un ___.",o:["message","balcon","boulot","toit"],why:"«Envoyer un message» = mandar uma mensagem.",fr:"Je t'envoie un message.",pt:"Eu te mando uma mensagem."},
      {t:"situacao",q:"Você quer marcar algo com uma amiga para hoje à noite. O que você escreve?",o:["On se voit ce soir ?","Raconte-moi tout !","Ses copines ont un plan.","Je suis en retard, désolée !"],why:"«On se voit» = a gente se vê.",fr:"On se voit ce soir ?",pt:"A gente se vê hoje à noite?"},
      {t:"ordenar",s:"Elsa pense encore à son ex.",why:"«Encore» (ainda) vem depois do verbo, e «penser» pede «à».",pt:"Elsa ainda pensa no ex."},
      {t:"situacao",q:"Uma amiga começa a contar uma história ótima. Como você pede os detalhes?",o:["Raconte-moi tout !","On se voit ce soir ?","Je finis le boulot à dix-huit heures.","Bonne nuit !"],why:"«Raconter» = contar uma história.",fr:"Raconte-moi tout !",pt:"Me conte tudo!"},
      {t:"situacao",q:"No texto que você leu: há quanto tempo Elsa e o ex se separaram?",o:["Há dois anos.","Há dois dias.","Há trinta anos.","Há uma semana."],why:"«Il y a deux ans» = há dois anos.",fr:"Ils se sont séparés il y a deux ans.",pt:"Eles se separaram há dois anos."},
      {t:"cultura",q:"De onde vem a palavra «verlan»?",o:["De «l'envers» (o avesso), com as sílabas trocadas.","Do nome de um bairro de Paris.","De uma palavra alemã.","Do nome de um cantor."],why:"A palavra faz com ela mesma o que o verlan faz com as outras.",src:VER}
    ]
  });
  SERIES.de.push({
    id:"biohackers",serie:1,t:"Biohackers",pt:"Biohackers",who:"Lena",cultT:"A história por trás da série",place:"a série e Freiburg",
    img:"serie-biohackers",alt:"Ilustração em aquarela: laboratório de universidade em Freiburg, com um microscópio, uma planta que brilha, tubos de ensaio, um jaleco pendurado, um caderno e uma janela com a cidade velha e a Floresta Negra",pins:[[50,20],[50,50],[50,10],[50,70],[60,30],[70,80]],off:1,
    intro:"Lena mora numa república e chama você para ver um suspense sobre ciência. Aqui você aprende palavras da universidade e do laboratório.",
    fic:[["Título original","Biohackers"],["Língua original","alemão"],["Criação","Christian Ditter"],["Quando saiu","1ª temporada em 20/08/2020; 2ª em 09/07/2021"],["Tamanho","2 temporadas, 12 episódios"],["Do que trata","Mia estuda medicina em Freiburg. Ela investiga a morte do irmão e descobre experiências genéticas ilegais."]],
    ficS:BIO,avis:"Classificação no Brasil: 14 anos.",avisS:JW("Biohackers"),
    legend:[[1,"das Fenster","a janela"],[2,"das Mikroskop","o microscópio"],[3,"die Pflanze","a planta"],[4,"das Reagenzglas","o tubo de ensaio"],[5,"der Kittel","o jaleco"],[6,"das Heft","o caderno"]],
    words:[
      {a:"das",w:"Labor",pt:"laboratório",d:"img:laboratory"},{a:"das",w:"Mikroskop",pt:"microscópio",d:"img:microscope"},{a:"die",w:"Pflanze",pt:"planta",d:"img:plant"},{a:"die",w:"Zelle",pt:"célula",d:"img:cell"},
      {a:"das",w:"Gen",pt:"gene",d:""},{a:"der",w:"Versuch",pt:"experiência; tentativa",d:""},{a:"die",w:"Forschung",pt:"pesquisa",d:""},{a:"der",w:"Kittel",pt:"jaleco",d:""},
      {a:"das",w:"Studium",pt:"curso universitário",d:""},{a:"die",w:"Studentin",pt:"estudante universitária",d:""},{a:"die",w:"Professorin",pt:"professora universitária",d:""},{a:"die",w:"WG",pt:"república, casa dividida",d:""},
      {a:"die",w:"Wahrheit",pt:"verdade",d:""},{a:"die",w:"Gefahr",pt:"perigo",d:""}
    ],
    srcW:GD,
    phrases:[
      ["Die Serie spielt in Freiburg.","A série se passa em Freiburg.","«Spielen» também é «passar-se»."],
      ["Mia studiert Medizin.","Mia faz faculdade de medicina.","Com o curso não se usa artigo."],
      ["Sie wohnt in einer WG.","Ela mora numa república.","WG se lê «vê-guê»."],
      ["Sie sucht die Wahrheit.","Ela procura a verdade.","Para contar o que a personagem quer."],
      ["Was ist im Labor passiert?","O que aconteceu no laboratório?","«Im» = in + dem."],
      ["Das ist streng geheim!","Isso é ultrassecreto!","«Streng» reforça «geheim»."],
      ["Treffen wir uns um acht?","A gente se encontra às oito?","Para marcar com alguém próximo."],
      ["Ich muss noch lernen.","Ainda preciso estudar.","Estudar para a prova é «lernen»."]
    ],
    txt:[
      ["Mia studiert Medizin in Freiburg.","Mia faz medicina em Freiburg."],
      ["Sie wohnt in einer WG.","Ela mora numa república."],
      ["An der Universität lernt sie Professorin Lorenz kennen.","Na universidade ela conhece a professora Lorenz."],
      ["Mia sucht die Wahrheit über ihren Bruder.","Mia procura a verdade sobre o irmão."],
      ["Er ist tot, und sie will wissen, warum.","Ele morreu, e ela quer saber por quê."],
      ["Im Labor gibt es geheime Versuche mit Genen.","No laboratório há experiências secretas com genes."],
      ["Mia ist in Gefahr, und ihre Freunde auch.","Mia está em perigo, e os amigos dela também."]
    ],
    dlg:[
      ["s","Hallo! Was machst du heute Abend?","Oi! O que você vai fazer hoje à noite?"],
      ["c","Ich muss noch lernen. Treffen wir uns um acht?","Ainda preciso estudar. A gente se encontra às oito?"],
      ["s","Gern! Schauen wir eine Serie?","Com prazer! Vamos ver uma série?"],
      ["c","Ja! Kennst du «Biohackers»? Die Serie spielt in Freiburg.","Sim! Você conhece «Biohackers»? A série se passa em Freiburg."],
      ["s","Nein. Worum geht es?","Não. É sobre o quê?"],
      ["c","Es geht um Mia. Sie studiert Medizin und sucht die Wahrheit.","É sobre a Mia. Ela faz medicina e procura a verdade."],
      ["s","Und was ist im Labor passiert?","E o que aconteceu no laboratório?"],
      ["c","Das ist streng geheim!","Isso é ultrassecreto!"],
      ["s","Na gut, keine Spoiler! Bis acht in der WG!","Tá bom, sem spoiler! Até as oito, na república!"]
    ],
    srcP:SP,
    care:[
      {t:"«Studieren» não é «lernen».",x:"Ich studiere Medizin = faço faculdade de medicina. Ich lerne für die Prüfung = estudo para a prova.",s:CLA},
      {t:"WG = Wohngemeinschaft.",x:"É um apartamento dividido por pessoas que não são da mesma família, muito comum entre estudantes. Cada um tem o seu quarto.",s:CLA},
      {t:"«Labor» não é trabalho.",x:"Das Labor é o laboratório. Trabalho é «die Arbeit».",s:CLA}
    ],
    cult:[
      {t:"Uma universidade de 1457",x:"A Universidade de Freiburg foi fundada em 1457. Até outubro de 2020, 22 ganhadores do Nobel tinham estudado, ensinado ou pesquisado lá.",s:UFR},
      {t:"Os riachinhos das ruas",x:"Pelo centro velho de Freiburg correm canais estreitos, os Bächle, citados já em 1220. Dizem que quem pisa num deles sem querer vai se casar com alguém da cidade.",s:BAE},
      {t:"A estreia adiada",x:"A série ia sair em 30 de abril de 2020. A Netflix adiou para 20 de agosto, porque algumas cenas podiam lembrar a pandemia de covid-19.",s:BIO}
    ],
    ex:[
      {t:"ver",d:"img:microscope",o:["das Mikroskop","der Kittel","die Zelle","das Labor"],why:"É o microscópio: «das Mikroskop».",fr:"das Mikroskop",pt:"o microscópio"},
      {t:"ver",d:"img:plant",o:["die Pflanze","das Gen","die Gefahr","der Versuch"],why:"É a planta: «die Pflanze».",fr:"die Pflanze",pt:"a planta"},
      {t:"lacuna",h:"Mia divide a casa com outros estudantes.",s:"Sie wohnt in einer ___.",o:["WG","Zelle","Gefahr","Forschung"],why:"WG = Wohngemeinschaft, a casa dividida.",fr:"Sie wohnt in einer WG.",pt:"Ela mora numa república."},
      {t:"situacao",q:"Você quer combinar um horário com a Lena. O que você diz?",o:["Treffen wir uns um acht?","Das ist streng geheim!","Sie sucht die Wahrheit.","Was ist im Labor passiert?"],why:"«Sich treffen» = encontrar-se.",fr:"Treffen wir uns um acht?",pt:"A gente se encontra às oito?"},
      {t:"ordenar",s:"Die Serie spielt in Freiburg.",why:"O verbo («spielt») fica na segunda posição.",pt:"A série se passa em Freiburg."},
      {t:"situacao",q:"Amanhã tem prova, e Lena chama você para sair. O que você responde?",o:["Ich muss noch lernen.","Mia studiert Medizin.","Die Serie spielt in Freiburg.","Guten Appetit!"],why:"Estudar para a prova é «lernen».",fr:"Ich muss noch lernen.",pt:"Ainda preciso estudar."},
      {t:"situacao",q:"No texto que você leu: sobre quem Mia procura a verdade?",o:["Sobre o irmão.","Sobre a vizinha.","Sobre o pai.","Sobre um professor de música."],why:"«Mia sucht die Wahrheit über ihren Bruder».",fr:"Mia sucht die Wahrheit über ihren Bruder.",pt:"Mia procura a verdade sobre o irmão."},
      {t:"cultura",q:"O que dizem que acontece com quem pisa sem querer num «Bächle» de Freiburg?",o:["Vai se casar com alguém da cidade.","Vai ficar rico.","Vai ter sete anos de azar.","Vai voltar à cidade todo ano."],why:"É uma superstição local sobre os canais das ruas.",src:BAE}
    ]
  });
})();
