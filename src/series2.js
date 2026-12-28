/* v1.103: Séries feitas em francês, italiano e inglês (pedido dela, 27/12/2026). Mesmas regras e campos de series.js:
   só fatos com fonte e textos escritos por nós; nada copiado das séries; ilustrações de lugares genéricos, sem personagens. */
(function(){
  const DIA="página aberta em 27/12/2026.",W=t=>"Conferido: Wikipédia em inglês, «"+t+"», "+DIA,N=t=>"Conferido: página de «"+t+"» na Netflix Brasil, "+DIA;
  const CLA="Escrito por Claude, sem fonte conferida.",SP="Textos, frases e diálogo: escritos por Claude para este app, sem fonte conferida. Nada foi copiado da série.",
    SEM="Não consegui conferir a classificação no Brasil. Veja a idade indicada no serviço em que você for assistir.",
    GF="Gênero dos substantivos conferido no Lefff 3.4, um dicionário eletrônico do francês, em 27/12/2026. As traduções são de Claude, sem fonte conferida.",
    GI="Gênero e tradução das palavras: de Claude, sem fonte conferida. As palavras que já estavam no vocabulário do app mantêm a tradução de lá.",
    GE="Tradução das palavras: de Claude, sem fonte conferida. As palavras que já estavam no vocabulário do app mantêm a tradução de lá.";
  const LUP=W("Lupin (French TV series)"),ARS=W("Arsène Lupin"),PYR=W("Louvre Pyramid"),DPC=W("Call My Agent!"),REV=W("The Returned (French TV series)"),TIG=W("Tignes"),
    BAB=W("Baby (Italian TV series)"),SEI=W("Secondary education in Italy"),PAR=W("Parioli"),CUR=W("Curon"),LRE=W("Lake Reschen"),GRV=W("Graun im Vinschgau"),MON=W("Inspector Montalbano (TV series)"),CAM=W("Andrea Camilleri"),ARA=W("Arancini"),
    LEG=W("The Law According to Lidia Poët"),LID=W("Lidia Poët"),STR=W("Stranger Things"),DND=W("Dungeons & Dragons"),RUN=W("Running Up That Hill"),
    SHE=W("Sherlock (TV series)"),B221=W("221B Baker Street"),DOW=W("Downton Abbey"),HIG=W("Highclere Castle");
  SERIES.fr=[{
    id:"lupin",serie:1,t:"Lupin",pt:"Lupin",who:"Karim",cultT:"A história por trás da série",place:"a série e a França",
    img:"serie-lupin",alt:"Ilustração em aquarela: sala de museu em Paris à noite, com janela alta e luar, um colar de diamantes numa vitrine de vidro, escadaria de mármore, um quadro grande do rio e um chapéu preto num banco com uma lanterna ao lado",pins:[[6,25],[34,49],[31,20],[55,50],[78,43],[71,65]],
    intro:"Seu amigo Karim quer uma série para o fim de semana. Você indica «Lupin», sobre um ladrão muito esperto em Paris. Aqui você aprende a falar dela, sem estragar as surpresas.",
    fic:[["Título original","Lupin"],["Língua original","francês"],["Criação","George Kay e François Uzan"],["Quando saiu","1ª parte em 08/01/2021; 4ª parte em 23/10/2026"],["Tamanho","4 partes, 25 episódios"],["Do que trata","Assane Diop, um ladrão profissional, se inspira em Arsène Lupin, personagem dos livros que ganhou do pai."]],
    ficS:LUP,avis:"Classificação na Netflix Brasil: 16 anos.",avisS:N("Lupin"),
    legend:[[1,"la fenêtre","a janela"],[2,"le collier","o colar"],[3,"la vitrine","a vitrine"],[4,"l'escalier","a escada"],[5,"le tableau","o quadro"],[6,"le chapeau","o chapeau"]],
    words:[
      {a:"la",w:"série",pt:"série",d:""},{a:"la",w:"saison",pt:"temporada; estação do ano",d:""},{a:"l'",w:"épisode",pt:"episódio",d:""},{a:"le",w:"voleur",pt:"ladrão",d:""},
      {a:"le",w:"collier",pt:"colar",d:""},{a:"le",w:"diamant",pt:"diamante",d:"img:diamond"},{a:"le",w:"musée",pt:"museu",d:"img:museum"},{a:"le",w:"tableau",pt:"quadro",d:"img:painting"},
      {a:"le",w:"chapeau",pt:"chapéu",d:"img:hat"},{a:"le",w:"plan",pt:"plano; mapa",d:""},{a:"le",w:"déguisement",pt:"disfarce",d:""},{a:"la",w:"police",pt:"polícia",d:""},
      {a:"le",w:"livre",pt:"livro",d:"img:book"},{a:"le",w:"père",pt:"pai",d:""}
    ],
    srcW:GF,
    phrases:[
      ["Tu connais la série « Lupin » ?","Você conhece a série «Lupin»?","Para começar o assunto."],
      ["De quoi ça parle ?","É sobre o quê?","Para perguntar o assunto da história."],
      ["Ça parle d'un voleur très malin.","É sobre um ladrão muito esperto.","«Ça parle de…» responde «De quoi ça parle ?»."],
      ["Ne me raconte pas la fin !","Não me conte o final!","Quando alguém vai contar demais."],
      ["Je regarde en français avec les sous-titres.","Vejo em francês com legendas.","Para contar como você assiste."],
      ["Il change souvent de déguisement.","Ele troca de disfarce com frequência.","«Changer de» = trocar de."],
      ["Personne ne le reconnaît.","Ninguém o reconhece.","«Personne ne…» = ninguém…"],
      ["On regarde un autre épisode ?","Vamos ver outro episódio?","«On» é o «a gente» do francês."]
    ],
    txt:[
      ["« Lupin » est une série française.","«Lupin» é uma série francesa."],
      ["L'histoire se passe à Paris.","A história se passa em Paris."],
      ["Assane est un voleur très intelligent.","Assane é um ladrão muito inteligente."],
      ["Quand il était jeune, son père lui a donné un livre.","Quando ele era jovem, o pai lhe deu um livro."],
      ["Le héros du livre s'appelle Arsène Lupin.","O herói do livro se chama Arsène Lupin."],
      ["Aujourd'hui, Assane fait comme lui : il change de nom et de vêtements.","Hoje, Assane faz como ele: troca de nome e de roupa."],
      ["Il veut voler un collier au musée.","Ele quer roubar um colar no museu."]
    ],
    dlg:[
      ["s","Tu regardes quoi en ce moment ?","O que você está vendo no momento?"],
      ["c","Je regarde « Lupin ». Tu connais ?","Estou vendo «Lupin». Você conhece?"],
      ["s","Non. De quoi ça parle ?","Não. É sobre o quê?"],
      ["c","Ça parle d'un voleur très malin, à Paris.","É sobre um ladrão muito esperto, em Paris."],
      ["s","Et la police ne le trouve pas ?","E a polícia não o encontra?"],
      ["c","Non, il change souvent de déguisement.","Não, ele troca de disfarce com frequência."],
      ["s","Ça a l'air bien ! Il y a combien d'épisodes ?","Parece legal! Quantos episódios são?"],
      ["c","Vingt-cinq. On regarde le premier ensemble ?","Vinte e cinco. Vamos ver o primeiro juntos?"],
      ["s","D'accord ! Mais ne me raconte pas la fin.","Combinado! Mas não me conte o final."]
    ],
    srcP:SP,
    care:[
      {t:"«Voler» tem dois sentidos.",x:"Il vole un collier = ele rouba um colar. L'oiseau vole = o pássaro voa. O resto da frase mostra qual é.",s:CLA},
      {t:"«Saison» também é a estação do ano.",x:"La saison 2 = a 2ª temporada. L'été est une saison = o verão é uma estação.",s:CLA},
      {t:"«Personne» pode ser «ninguém».",x:"Une personne = uma pessoa. Personne ne sait = ninguém sabe. Sem artigo e com «ne», é «ninguém».",s:CLA}
    ],
    cult:[
      {t:"Arsène Lupin tem mais de cem anos",x:"O personagem foi criado pelo escritor Maurice Leblanc. O primeiro conto saiu em 15 de julho de 1905, numa revista chamada «Je sais tout».",s:ARS},
      {t:"Sherlock virou Herlock",x:"Leblanc pôs Sherlock Holmes numa história de Lupin. Conan Doyle reclamou, e o nome passou a ser «Herlock Sholmès».",s:ARS},
      {t:"A pirâmide do Louvre",x:"A série foi gravada dentro e fora do Louvre. A entrada principal do museu é uma pirâmide de vidro de 21,6 metros, terminada em 1989.",s:PYR+" Gravação no Louvre: "+LUP}
    ],
    ex:[
      {t:"ver",d:"img:diamond",o:["le diamant","le chapeau","le livre","le musée"],why:"É o diamante: «le diamant».",fr:"le diamant",pt:"o diamante"},
      {t:"ver",d:"img:painting",o:["le tableau","le collier","le voleur","le père"],why:"É o quadro: «le tableau».",fr:"le tableau",pt:"o quadro"},
      {t:"situacao",q:"Karim pergunta: «De quoi ça parle ?». O que ele quer saber?",o:["Do que trata a história.","A que horas começa.","Quem está falando.","Quanto custa."],why:"A resposta começa com «Ça parle de…».",fr:"De quoi ça parle ?",pt:"É sobre o quê?"},
      {t:"lacuna",h:"Assane muda de roupa e de nome para não ser reconhecido.",s:"Il change souvent de ___.",o:["déguisement","musée","saison","père"],why:"«Déguisement» = disfarce.",fr:"Il change souvent de déguisement.",pt:"Ele troca de disfarce com frequência."},
      {t:"ordenar",s:"Je regarde un épisode ce soir.",why:"A ordem é a mesma do português: quem, verbo, o quê, quando.",pt:"Vou ver um episódio hoje à noite."},
      {t:"situacao",q:"Um colega vai contar o final. O que você diz?",o:["Ne me raconte pas la fin !","On regarde un autre épisode ?","De quoi ça parle ?","Bonne nuit !"],why:"«La fin» = o final.",fr:"Ne me raconte pas la fin !",pt:"Não me conte o final!"},
      {t:"situacao",q:"No texto que você leu: o que o pai deu a Assane?",o:["Um livro.","Um colar.","Um chapéu.","Um quadro."],why:"«Son père lui a donné un livre»: o pai lhe deu um livro.",fr:"Son père lui a donné un livre.",pt:"O pai lhe deu um livro."},
      {t:"cultura",q:"Quem criou o personagem Arsène Lupin?",o:["Maurice Leblanc.","Conan Doyle.","Charles Perrault.","Jules Verne."],why:"O primeiro conto saiu em 1905.",src:ARS}
    ]
  },{
    id:"dixpourcent",serie:1,t:"Dix pour cent",pt:"Dix pour cent",who:"Camille",cultT:"A história por trás da série",place:"a série e o cinema francês",
    img:"serie-dixpourcent",alt:"Escritório em Paris com telefone e roteiro sobre a mesa, poltrona vinho, planta e refletor; pela janela, os telhados da cidade",pins:[[34,16],[26,72],[56,79],[63,56],[72,36],[90,40]],
    intro:"Sua colega Camille adora cinema. Vocês conversam sobre «Dix pour cent», uma comédia sobre as pessoas que cuidam da carreira dos atores.",
    fic:[["Título original","Dix pour cent (dez por cento)"],["Língua original","francês"],["Criação","Fanny Herrero"],["Quando saiu","de 14/10/2015 a 04/11/2020"],["Tamanho","4 temporadas, 24 episódios"],["Do que trata","Quatro agentes de atores tentam salvar a agência ASK, em Paris, depois da morte do fundador."]],
    ficS:DPC,avis:"Classificação na Netflix Brasil: 14 anos.",avisS:N("Dix pour cent"),
    legend:[[1,"la fenêtre","a janela"],[2,"le téléphone","o telefone"],[3,"le scénario","o roteiro"],[4,"le fauteuil","a poltrona"],[5,"la plante","a planta"],[6,"le projecteur","o refletor"]],
    words:[
      {a:"l'",w:"agence",pt:"agência",d:""},{a:"l'",w:"agent",pt:"agente",d:""},{a:"l'",w:"acteur",pt:"ator",d:""},{a:"l'",w:"actrice",pt:"atriz",d:""},
      {a:"le",w:"rôle",pt:"papel (de ator)",d:""},{a:"le",w:"tournage",pt:"filmagem",d:""},{a:"le",w:"scénario",pt:"roteiro",d:"img:paper"},{a:"le",w:"contrat",pt:"contrato",d:"img:contract"},
      {a:"le",w:"cinéma",pt:"cinema",d:""},{a:"la",w:"vedette",pt:"estrela (pessoa famosa)",d:""},{a:"le",w:"bureau",pt:"escritório; escrivaninha",d:"img:office"},{a:"le",w:"téléphone",pt:"telefone",d:"img:phone"},
      {a:"la",w:"réunion",pt:"reunião",d:"img:meeting"},{a:"le",w:"mensonge",pt:"mentira",d:""}
    ],
    srcW:GF,
    phrases:[
      ["C'est une comédie sur le cinéma.","É uma comédia sobre o cinema.","Para dizer o tipo de história."],
      ["Il joue son propre rôle.","Ele faz o papel dele mesmo.","«Jouer un rôle» = fazer um papel."],
      ["J'ai beaucoup ri.","Eu ri muito.","Para dizer que foi engraçado."],
      ["Elle travaille dans une agence.","Ela trabalha numa agência.","Para falar do trabalho de alguém."],
      ["Le tournage commence demain.","A filmagem começa amanhã.","Para falar de um filme em produção."],
      ["Il faut signer le contrat.","É preciso assinar o contrato.","«Il faut» + verbo = é preciso."],
      ["Quel est ton acteur préféré ?","Qual é o seu ator preferido?","Para continuar a conversa."],
      ["Je te rappelle plus tard.","Eu te ligo de volta mais tarde.","Frase de telefone, muito útil."]
    ],
    txt:[
      ["« Dix pour cent » est une comédie française.","«Dix pour cent» é uma comédia francesa."],
      ["L'histoire se passe dans une agence à Paris.","A história se passa numa agência em Paris."],
      ["Les agents trouvent des rôles pour les acteurs.","Os agentes acham papéis para os atores."],
      ["Ils gagnent dix pour cent du contrat.","Eles ganham dez por cento do contrato."],
      ["Un jour, le patron de l'agence meurt.","Um dia, o chefe da agência morre."],
      ["Les agents doivent sauver leur travail.","Os agentes precisam salvar o trabalho deles."],
      ["Dans la série, de vraies vedettes jouent leur propre rôle.","Na série, estrelas de verdade fazem o papel delas mesmas."]
    ],
    dlg:[
      ["s","Salut ! Tu as vu quelque chose de drôle ?","Oi! Você viu alguma coisa engraçada?"],
      ["c","Oui, « Dix pour cent ». J'ai beaucoup ri.","Vi, «Dix pour cent». Eu ri muito."],
      ["s","Pourquoi ce titre ?","Por que esse título?"],
      ["c","Parce que les agents gagnent dix pour cent.","Porque os agentes ganham dez por cento."],
      ["s","Ah, c'est une série sur le cinéma !","Ah, é uma série sobre o cinema!"],
      ["c","Oui, et de vrais acteurs jouent leur propre rôle.","Sim, e atores de verdade fazem o papel deles mesmos."],
      ["s","Génial ! Quel est ton épisode préféré ?","Demais! Qual é o seu episódio preferido?"],
      ["c","Le premier, avec une actrice très connue.","O primeiro, com uma atriz muito conhecida."],
      ["s","Je le regarde ce soir. Merci !","Vou ver hoje à noite. Obrigada!"]
    ],
    srcP:SP,
    care:[
      {t:"«Rôle» é papel de ator, não de escrever.",x:"Un rôle = um papel num filme. Le papier = o papel de escrever.",s:CLA},
      {t:"«Drôle» muda de sentido.",x:"C'est drôle = é engraçado. Une drôle d'histoire = uma história estranha.",s:CLA},
      {t:"«Vedette» é sempre feminino.",x:"Diz-se «une vedette» também para um homem: George est une vedette.",s:CLA}
    ],
    cult:[
      {t:"Gente famosa fazendo piada de si mesma",x:"Cada episódio costuma girar em torno de um ator de verdade no papel dele mesmo. Apareceram, por exemplo, Juliette Binoche, Jean Dujardin e Sigourney Weaver.",s:DPC},
      {t:"Prêmio de melhor comédia",x:"A série ganhou o Emmy Internacional de melhor comédia, na 49ª edição do prêmio.",s:DPC},
      {t:"Uma ideia que viajou",x:"Outros países fizeram versões próprias: Turquia, Reino Unido, Coreia do Sul, Itália e Alemanha, entre outros.",s:DPC}
    ],
    ex:[
      {t:"ver",d:"img:contract",o:["le contrat","le téléphone","la réunion","le bureau"],why:"É o contrato: «le contrat».",fr:"le contrat",pt:"o contrato"},
      {t:"ver",d:"img:phone",o:["le téléphone","le scénario","le contrat","l'agence"],why:"É o telefone: «le téléphone».",fr:"le téléphone",pt:"o telefone"},
      {t:"situacao",q:"Você está ocupada e o telefone toca. O que você diz para ligar depois?",o:["Je te rappelle plus tard.","J'ai beaucoup ri.","Le tournage commence demain.","Il joue son propre rôle."],why:"«Rappeler» = ligar de volta.",fr:"Je te rappelle plus tard.",pt:"Eu te ligo de volta mais tarde."},
      {t:"lacuna",h:"O ator aparece na série como ele mesmo.",s:"Il joue son propre ___.",o:["rôle","contrat","bureau","cinéma"],why:"«Jouer un rôle» = fazer um papel.",fr:"Il joue son propre rôle.",pt:"Ele faz o papel dele mesmo."},
      {t:"ordenar",s:"Il faut signer le contrat aujourd'hui.",why:"Depois de «il faut» vem o verbo no infinitivo: signer.",pt:"É preciso assinar o contrato hoje."},
      {t:"situacao",q:"Camille diz: «J'ai beaucoup ri». O que ela achou da série?",o:["Engraçada.","Triste.","Longa demais.","Difícil de entender."],why:"«Ri» vem de «rire», rir.",fr:"J'ai beaucoup ri.",pt:"Eu ri muito."},
      {t:"situacao",q:"No texto que você leu: quanto ganham os agentes?",o:["Dez por cento do contrato.","Metade do contrato.","Um salário igual ao do ator.","Nada."],why:"«Ils gagnent dix pour cent du contrat».",fr:"Ils gagnent dix pour cent du contrat.",pt:"Eles ganham dez por cento do contrato."},
      {t:"cultura",q:"O que é especial nos atores convidados?",o:["São famosos de verdade fazendo o papel deles mesmos.","São todos crianças.","Só falam inglês.","São desenhos animados."],why:"Quase todo episódio gira em torno de um deles.",src:DPC}
    ]
  },{
    id:"revenants",serie:1,t:"Les Revenants",pt:"Les Revenants",who:"Karim",cultT:"A história por trás da série",place:"a série e a França",
    img:"serie-revenants",alt:"Ilustração em aquarela: vilarejo de pedra nos Alpes ao anoitecer, com a torre do sino, um lago calmo com neblina, uma represa entre montanhas nevadas e uma estrada de pedra com um poste de luz aceso",pins:[[39,24],[61,39],[62,64],[21,21],[34,80],[85,30]],
    intro:"Se você gosta do clima de «Dark», Karim tem uma sugestão francesa: «Les Revenants», um mistério numa cidadezinha de montanha.",
    fic:[["Título original","Les Revenants (os que voltam)"],["Língua original","francês"],["Criação","Fabrice Gobert"],["Quando saiu","de 26/11/2012 a 19/10/2015"],["Tamanho","2 temporadas, 16 episódios"],["Do que trata","Numa cidadezinha de montanha, pessoas que tinham morrido voltam para casa como se nada tivesse acontecido."]],
    ficS:REV,avis:SEM,avisS:"",
    legend:[[1,"la montagne","a montanha"],[2,"le barrage","a represa"],[3,"le lac","o lago"],[4,"le clocher","a torre do sino"],[5,"la route","a estrada"],[6,"le réverbère","o poste de luz"]],
    words:[
      {a:"la",w:"montagne",pt:"montanha",d:"img:mountain"},{a:"le",w:"lac",pt:"lago",d:"img:lake"},{a:"le",w:"barrage",pt:"represa",d:""},{a:"le",w:"village",pt:"vilarejo",d:""},
      {a:"la",w:"nuit",pt:"noite",d:"img:moon"},{a:"le",w:"brouillard",pt:"neblina",d:"img:fog"},{a:"la",w:"lumière",pt:"luz",d:"img:lamp"},{a:"la",w:"mort",pt:"morte",d:""},
      {a:"la",w:"vie",pt:"vida",d:""},{a:"le",w:"retour",pt:"volta",d:""},{a:"le",w:"passé",pt:"passado",d:""},{a:"la",w:"peur",pt:"medo",d:""},
      {a:"le",w:"mystère",pt:"mistério",d:""},{a:"la",w:"famille",pt:"família",d:""}
    ],
    srcW:GF,
    phrases:[
      ["C'est une série mystérieuse.","É uma série misteriosa.","Para dizer o clima da história."],
      ["Ça fait peur ?","Dá medo?","Para saber antes de assistir."],
      ["Un peu, mais c'est surtout triste.","Um pouco, mas é principalmente triste.","«Surtout» = principalmente."],
      ["Ils ne se souviennent de rien.","Eles não se lembram de nada.","«Ne… rien» = nada."],
      ["Qu'est-ce qui s'est passé ?","O que aconteceu?","Pergunta para qualquer surpresa."],
      ["Je n'ai pas compris la fin.","Não entendi o final.","Para pedir ajuda com a história."],
      ["Elle rentre à la maison.","Ela volta para casa.","«Rentrer» = voltar para casa."],
      ["Je préfère la regarder le jour.","Prefiro vê-la de dia.","Quando a série é assustadora."]
    ],
    txt:[
      ["L'histoire se passe dans un village de montagne.","A história se passa num vilarejo de montanha."],
      ["Près du village, il y a un barrage et un grand lac.","Perto do vilarejo há uma represa e um grande lago."],
      ["Un soir, une jeune fille rentre à la maison.","Uma noite, uma moça volta para casa."],
      ["Sa famille a très peur : elle est morte il y a quatre ans.","A família fica com muito medo: ela morreu há quatro anos."],
      ["Mais elle ne se souvient de rien.","Mas ela não se lembra de nada."],
      ["D'autres personnes reviennent aussi.","Outras pessoas voltam também."],
      ["Et l'eau du lac commence à baisser.","E a água do lago começa a baixar."]
    ],
    dlg:[
      ["s","Tu aimes les séries mystérieuses ?","Você gosta de séries misteriosas?"],
      ["c","Oui, beaucoup ! Tu en connais une bonne ?","Sim, muito! Você conhece uma boa?"],
      ["s","« Les Revenants ». Ça se passe à la montagne.","«Les Revenants». Se passa na montanha."],
      ["c","Ça fait peur ?","Dá medo?"],
      ["s","Un peu, mais c'est surtout triste.","Um pouco, mas é principalmente triste."],
      ["c","Et qu'est-ce qui se passe dans le village ?","E o que acontece no vilarejo?"],
      ["s","Des morts reviennent et ne se souviennent de rien.","Mortos voltam e não se lembram de nada."],
      ["c","Alors je préfère la regarder le jour !","Então prefiro vê-la de dia!"],
      ["s","Bonne idée ! On en parle après.","Boa ideia! A gente conversa depois."]
    ],
    srcP:SP,
    care:[
      {t:"Revenir, rentrer, retourner: três «voltar».",x:"Revenir = voltar para onde está quem fala. Rentrer = voltar para casa. Retourner = ir de novo a um lugar.",s:CLA},
      {t:"«La mort», «le mort», «la morte».",x:"La mort = a morte. Le mort = o morto. La morte = a morta. Uma letra muda tudo.",s:CLA},
      {t:"Avoir peur = «ter medo».",x:"O francês usa «avoir» (ter), como o português: j'ai peur, elle a peur.",s:CLA}
    ],
    cult:[
      {t:"Onde foi gravada",x:"As gravações foram feitas na Alta Saboia, principalmente em Annecy. A represa que aparece é a de Tignes.",s:REV},
      {t:"Um vilarejo debaixo d'água",x:"Isso aconteceu de verdade em Tignes: o vilarejo antigo foi coberto pela água da represa em 1952. Cerca de uma vez a cada 10 anos o lago é esvaziado, e as ruínas aparecem.",s:TIG},
      {t:"Prêmio e música",x:"Ganhou o Emmy Internacional de melhor drama em 2013. A trilha é da banda escocesa Mogwai.",s:REV}
    ],
    ex:[
      {t:"ver",d:"img:mountain",o:["la montagne","le lac","la nuit","la lumière"],why:"É a montanha: «la montagne».",fr:"la montagne",pt:"a montanha"},
      {t:"ver",d:"img:lake",o:["le lac","le brouillard","la montagne","la famille"],why:"É o lago: «le lac».",fr:"le lac",pt:"o lago"},
      {t:"situacao",q:"Você quer saber se a série é assustadora. O que pergunta?",o:["Ça fait peur ?","De quelle couleur ?","Il est quelle heure ?","Ça coûte combien ?"],why:"«Faire peur» = dar medo.",fr:"Ça fait peur ?",pt:"Dá medo?"},
      {t:"lacuna",h:"A água fica presa atrás de um muro enorme.",s:"Près du village, il y a un ___.",o:["barrage","passé","mystère","retour"],why:"«Le barrage» = a represa.",fr:"Près du village, il y a un barrage.",pt:"Perto do vilarejo há uma represa."},
      {t:"ordenar",s:"Je n'ai pas compris la fin.",why:"«N'… pas» abraça o verbo «ai»; «compris» vem depois.",pt:"Não entendi o final."},
      {t:"situacao",q:"Você chega e todos estão assustados. Como pergunta o que aconteceu?",o:["Qu'est-ce qui s'est passé ?","Je préfère le jour.","Elle rentre à la maison.","Bonne idée !"],why:"«Se passer» = acontecer.",fr:"Qu'est-ce qui s'est passé ?",pt:"O que aconteceu?"},
      {t:"situacao",q:"No texto que você leu: o que acontece com o lago?",o:["A água começa a baixar.","A água fica quente.","O lago congela.","O lago some do mapa."],why:"«Baisser» = baixar.",fr:"L'eau du lac commence à baisser.",pt:"A água do lago começa a baixar."},
      {t:"cultura",q:"O que aconteceu com o vilarejo antigo de Tignes em 1952?",o:["Foi coberto pela água da represa.","Foi comprado por um ator.","Virou capital da França.","Foi levado para Paris."],why:"Quando o lago é esvaziado, as ruínas aparecem.",src:TIG}
    ]
  }];
  SERIES.it=[{
    id:"baby",serie:1,t:"Baby",pt:"Baby",who:"Giulia",cultT:"A história por trás da série",place:"a série e a Itália",
    img:"serie-baby",alt:"Ilustração em aquarela: pátio de uma escola antiga em Roma, com escadaria e portão de madeira, uma lambreta verde, pinheiros altos, uma fonte e, num banco de pedra, uma mochila azul ao lado de um caderno",pins:[[33,22],[4,57],[74,69],[96,84],[91,47],[76,5]],
    intro:"Giulia mora em Roma e quer conversar sobre «Baby», uma série italiana sobre alunos de um colégio de elite. Aqui você aprende a falar de escola, amizade, segredos e mentiras.",
    fic:[["Título original","Baby"],["Língua original","italiano"],["Criação","GRAMS, um grupo de cinco roteiristas"],["Quando saiu","de 30/11/2018 a 16/09/2020"],["Tamanho","3 temporadas, 18 episódios"],["Do que trata","Chiara e Ludovica, alunas de um colégio de elite de Roma, passam a levar uma vida dupla."]],
    ficS:BAB,avis:"Classificação na Netflix Brasil: 16 anos. A série trata de exploração sexual de adolescentes. Esta lição fala só da escola, da amizade e de Roma.",avisS:N("Baby"),
    legend:[[1,"il portone","o portão do prédio"],[2,"il motorino","a lambreta"],[3,"lo zaino","a mochila"],[4,"il quaderno","o caderno"],[5,"la fontana","a fonte"],[6,"il pino","o pinheiro"]],
    words:[
      {a:"l'",w:"amica",pt:"amiga",d:""},{a:"l'",w:"amicizia",pt:"amizade",d:""},{a:"il",w:"segreto",pt:"segredo",d:""},{a:"la",w:"bugia",pt:"mentira",d:""},
      {a:"la",w:"scuola",pt:"escola",d:"img:school"},{a:"il",w:"liceo",pt:"escola de ensino médio",d:""},{a:"il",w:"preside",pt:"diretor de escola",d:""},{a:"il",w:"compagno",pt:"colega, companheiro",d:""},
      {a:"lo",w:"zaino",pt:"mochila",d:""},{a:"il",w:"motorino",pt:"lambreta, moto pequena",d:""},{a:"il",w:"genitore",pt:"pai ou mãe",d:""},{a:"il",w:"quartiere",pt:"bairro",d:""},
      {a:"la",w:"stagione",pt:"temporada; estação do ano",d:""},{a:"la",w:"puntata",pt:"episódio",d:""}
    ],
    srcW:GI,
    phrases:[
      ["Che serie stai guardando?","Que série você está vendo?","Para começar o assunto."],
      ["Di che cosa parla?","É sobre o quê?","Para perguntar o assunto da história."],
      ["Parla di due compagne di scuola.","É sobre duas colegas de escola.","«Parla di…» responde «Di che cosa parla?»."],
      ["È ambientata a Roma.","Ela se passa em Roma.","«Ambientata» termina em -a porque «la serie» é feminino."],
      ["Hanno un segreto.","Elas têm um segredo.","Para contar a história sem estragar a surpresa."],
      ["Non dire bugie!","Não diga mentiras!","Para falar com alguém próximo: «non» + verbo no infinitivo."],
      ["Mi fido di te.","Confio em você.","«Fidarsi di» = confiar em."],
      ["Non è una serie per bambini.","Não é uma série para crianças.","Para avisar que o tema é pesado."]
    ],
    txt:[
      ["La serie racconta la storia di due compagne di scuola.","A série conta a história de duas colegas de escola."],
      ["Si chiamano Chiara e Ludovica.","Elas se chamam Chiara e Ludovica."],
      ["Studiano in un liceo esclusivo di Roma.","Estudam num colégio exclusivo de Roma."],
      ["Abitano in un quartiere ricco.","Moram num bairro rico."],
      ["Sono stanche della famiglia e dei compagni.","Estão cansadas da família e dos colegas."],
      ["Diventano amiche e hanno un segreto.","Elas se tornam amigas e têm um segredo."],
      ["Per nasconderlo, dicono molte bugie.","Para escondê-lo, dizem muitas mentiras."]
    ],
    dlg:[
      ["s","Ciao! Che serie stai guardando?","Oi! Que série você está vendo?"],
      ["c","Sto guardando «Baby», una serie italiana.","Estou vendo «Baby», uma série italiana."],
      ["s","Non la conosco. Di che cosa parla?","Não conheço. É sobre o quê?"],
      ["c","Parla di due compagne di scuola. Hanno un segreto.","É sobre duas colegas de escola. Elas têm um segredo."],
      ["s","È ambientata ai Parioli, vero? Ci abita mia zia!","Ela se passa nos Parioli, não é? Minha tia mora lá!"],
      ["c","Davvero? Com'è il quartiere?","É mesmo? Como é o bairro?"],
      ["s","Elegante, e un po' caro! La serie ti piace?","Elegante, e um pouco caro! Você gosta da série?"],
      ["c","Sì, ma non è una serie per bambini.","Gosto, mas não é uma série para crianças."],
      ["s","Allora la guardo stasera. Non dirmi la fine!","Então vejo hoje à noite. Não me conte o final!"]
    ],
    srcP:SP,
    care:[
      {t:"«Preside» não é presidente.",x:"Il preside (ou la preside, se for mulher) dirige a escola. O presidente do país é «il presidente».",s:CLA},
      {t:"«Compagno» depende do que vem depois.",x:"Il compagno di classe = o colega de turma. Il mio compagno, sozinho, costuma ser o parceiro, o namorado que mora junto.",s:CLA},
      {t:"«Fidarsi» pede «di».",x:"Em português, confiamos em alguém. Em italiano: mi fido di te, ti fidi di me, si fida di lui.",s:CLA}
    ],
    cult:[
      {t:"Cinco anos de escola superior",x:"Na Itália, a «scuola superiore» vai dos 14 aos 19 anos. No fim há um exame com nota até 100. Para passar, são precisos 60 pontos.",s:SEI},
      {t:"De onde vem o nome Parioli",x:"A série acompanha jovens dos Parioli, bairro de Roma. O nome vem dos Monti Parioli, colinas de tufo. Outra explicação é «peraioli», os colhedores de pera, porque ali havia pomares.",s:PAR},
      {t:"Roteiristas quase da idade dos personagens",x:"Os cinco autores do grupo GRAMS tinham entre 21 e 28 anos quando deram entrevista sobre a série.",s:"Conferido: entrevista na Rolling Stone Italia, «Baby: noi, ragazzi dei Parioli», "+DIA}
    ],
    ex:[
      {t:"ver",d:"img:school",o:["la scuola","il motorino","lo zaino","il quartiere"],why:"É a escola: «la scuola».",fr:"la scuola",pt:"a escola"},
      {t:"lacuna",h:"Chiara e Ludovica vão à mesma escola.",s:"Studiano in un ___ esclusivo di Roma.",o:["liceo","motorino","segreto","compagno"],why:"«Il liceo» = escola de ensino médio.",fr:"Studiano in un liceo esclusivo di Roma.",pt:"Estudam num colégio exclusivo de Roma."},
      {t:"situacao",q:"Giulia vai contar um segredo e quer saber se você confia nela. O que você diz?",o:["Mi fido di te.","Di che cosa parla?","È ambientata a Roma.","Abitano in un quartiere ricco."],why:"«Mi fido di te» = confio em você.",fr:"Mi fido di te.",pt:"Confio em você."},
      {t:"lacuna",h:"Você quer ver o próximo episódio.",s:"Guardiamo un'altra ___?",o:["puntata","bugia","scuola","amica"],why:"«La puntata» = o episódio.",fr:"Guardiamo un'altra puntata?",pt:"Vamos ver outro episódio?"},
      {t:"ordenar",s:"Non è una serie per bambini.",why:"O «non» fica antes do verbo: non è.",pt:"Não é uma série para crianças."},
      {t:"situacao",q:"Um amigo está inventando uma história. O que você diz a ele?",o:["Non dire bugie!","Buonanotte!","Hanno un segreto.","Che serie stai guardando?"],why:"«La bugia» = a mentira.",fr:"Non dire bugie!",pt:"Não diga mentiras!"},
      {t:"situacao",q:"No texto que você leu: do que Chiara e Ludovica estão cansadas?",o:["Da família e dos colegas.","Do trânsito de Roma.","Da comida da escola.","Do barulho do bairro."],why:"«Sono stanche della famiglia e dei compagni».",fr:"Sono stanche della famiglia e dei compagni.",pt:"Estão cansadas da família e dos colegas."},
      {t:"cultura",q:"Quantos anos dura a «scuola superiore» na Itália?",o:["Cinco.","Dois.","Três.","Oito."],why:"Vai dos 14 aos 19 anos.",src:SEI}
    ]
  },{
    id:"curon",serie:1,t:"Curon",pt:"Curon",who:"Sofia",cultT:"A história por trás da série",place:"a série e o lago",
    img:"serie-curon",alt:"Ilustração em aquarela: campanário de pedra que sai da água de um lago, montanhas com neve ao fundo, um hotel de madeira na margem, um barco preso a um píer e uma chave sobre uma pedra",pins:[[40,32],[60,62],[56,14],[79,33],[37,66],[94,91]],
    intro:"Sofia mora na montanha, no norte da Itália, perto do lago de «Curon», uma série de mistério e terror. Aqui você aprende a falar do lugar, da lenda e do medo, sem estragar as surpresas.",
    fic:[["Título original","Curon"],["Línguas originais","italiano e alemão"],["Criação","Ezio Abbate, Ivano Fachin, Giovanni Galassi e Tommaso Matano"],["Quando saiu","10/06/2020"],["Tamanho","1 temporada, 7 episódios"],["Do que trata","Anna volta à cidade natal com os filhos gêmeos, depois de 17 anos. Quando ela desaparece, os dois precisam descobrir os segredos do lugar."]],
    ficS:CUR,avis:"Classificação na Netflix Brasil: 16 anos. É uma série de terror.",avisS:N("Curon"),
    legend:[[1,"il campanile","o campanário"],[2,"il lago","o lago"],[3,"la montagna","a montanha"],[4,"l'albergo","o hotel"],[5,"la barca","o barco"],[6,"la chiave","a chave"]],
    words:[
      {a:"il",w:"lago",pt:"lago",d:"img:lake"},{a:"il",w:"campanile",pt:"campanário, torre do sino",d:""},{a:"la",w:"campana",pt:"sino",d:"img:bell"},{a:"la",w:"diga",pt:"represa, barragem",d:""},
      {a:"il",w:"ghiaccio",pt:"gelo",d:"img:ice"},{a:"la",w:"montagna",pt:"montanha",d:"img:mountain"},{a:"il",w:"bosco",pt:"bosque",d:"img:forest"},{a:"l'",w:"albergo",pt:"hotel",d:"img:hotel"},
      {a:"la",w:"chiave",pt:"chave",d:"img:key"},{a:"la",w:"madre",pt:"mãe",d:""},{a:"il",w:"gemello",pt:"gêmeo",d:""},{a:"il",w:"mistero",pt:"mistério",d:""},
      {a:"la",w:"leggenda",pt:"lenda",d:""},{a:"la",w:"paura",pt:"medo",d:""}
    ],
    srcW:GI,
    phrases:[
      ["Conosci la serie «Curon»?","Você conhece a série «Curon»?","Para começar o assunto."],
      ["Si svolge in un paese di montagna.","Ela se passa numa cidadezinha de montanha.","«Svolgersi» = passar-se, acontecer."],
      ["C'è un campanile in mezzo al lago.","Há um campanário no meio do lago.","«In mezzo a» = no meio de."],
      ["La madre è scomparsa.","A mãe desapareceu.","«Scomparire» = desaparecer."],
      ["Che cosa nasconde il paese?","O que a cidadezinha esconde?","Uma pergunta boa para histórias de mistério."],
      ["Mi fa paura!","Isso me dá medo!","O italiano «faz» medo: fare paura."],
      ["Non guardarla da sola di notte!","Não a veja sozinha à noite!","Para um homem: da solo."],
      ["Secondo la leggenda, le campane suonano ancora.","Segundo a lenda, os sinos ainda tocam.","«Secondo» = segundo, de acordo com."]
    ],
    txt:[
      ["Anna torna a Curon dopo diciassette anni.","Anna volta a Curon depois de dezessete anos."],
      ["Con lei ci sono i suoi figli gemelli, Mauro e Daria.","Com ela estão os filhos gêmeos, Mauro e Daria."],
      ["Curon è un paese di montagna vicino a un lago.","Curon é uma cidadezinha de montanha perto de um lago."],
      ["In mezzo all'acqua c'è un vecchio campanile.","No meio da água há um velho campanário."],
      ["Nessuno è contento del loro ritorno.","Ninguém está contente com a volta deles."],
      ["Un giorno Anna scompare.","Um dia, Anna desaparece."],
      ["I gemelli la cercano e scoprono i segreti del paese.","Os gêmeos a procuram e descobrem os segredos do lugar."]
    ],
    dlg:[
      ["s","Ciao! Cerchi una serie per stasera?","Oi! Está procurando uma série para hoje à noite?"],
      ["c","Sì! Conosci la serie «Curon»?","Sim! Você conhece a série «Curon»?"],
      ["s","Certo! Si svolge vicino a casa mia.","Claro! Ela se passa perto da minha casa."],
      ["c","Davvero? C'è un campanile in mezzo al lago?","É mesmo? Há um campanário no meio do lago?"],
      ["s","Sì! D'inverno il lago gela e ci vai a piedi.","Sim! No inverno o lago congela e você vai até lá a pé."],
      ["c","Che meraviglia! E la serie fa paura?","Que maravilha! E a série dá medo?"],
      ["s","Un po' sì. Non guardarla da sola di notte!","Um pouco, sim. Não a veja sozinha à noite!"],
      ["c","Allora la guardo con te!","Então vejo com você!"],
      ["s","Va bene! Io porto la cioccolata calda.","Combinado! Eu levo o chocolate quente."]
    ],
    srcP:SP,
    care:[
      {t:"«Paese» é país e também cidadezinha.",x:"L'Italia è un bel paese = a Itália é um belo país. Un paese di montagna = uma cidadezinha de montanha. A frase mostra qual é.",s:CLA},
      {t:"Campana, campanile, campanello.",x:"La campana é o sino. Il campanile é a torre onde ele fica. Il campanello é a campainha da porta.",s:CLA},
      {t:"Gêmeos de sexos diferentes: «i gemelli».",x:"Mauro e Daria são «i gemelli», no masculino plural. Duas irmãs gêmeas são «le gemelle».",s:CLA}
    ],
    cult:[
      {t:"O campanário existe",x:"Ele é de uma igreja do século XIV e fica no lago de Resia, perto de Curon Venosta. A represa ficou pronta em julho de 1950, e a água cobriu 163 casas.",s:LRE},
      {t:"A lenda dos sinos",x:"Dizem que, no inverno, ainda se ouvem os sinos. Só que eles foram retirados em 18 de julho de 1950, antes de a igreja ser demolida.",s:LRE},
      {t:"Uma cidade italiana que fala alemão",x:"Curon Venosta também se chama Graun im Vinschgau. No censo de 2024, o alemão era a primeira língua de 97% dos moradores.",s:GRV}
    ],
    ex:[
      {t:"ver",d:"img:bell",o:["la campana","la chiave","il bosco","l'albergo"],why:"É o sino: «la campana».",fr:"la campana",pt:"o sino"},
      {t:"ver",d:"img:key",o:["la chiave","la diga","il ghiaccio","la montagna"],why:"É a chave: «la chiave».",fr:"la chiave",pt:"a chave"},
      {t:"lacuna",h:"Uma torre de igreja sai da água.",s:"C'è un ___ in mezzo al lago.",o:["campanile","gemello","albergo","bosco"],why:"«Il campanile» = a torre do sino.",fr:"C'è un campanile in mezzo al lago.",pt:"Há um campanário no meio do lago."},
      {t:"situacao",q:"Um amigo pergunta onde se passa a série. O que você responde?",o:["Si svolge in un paese di montagna.","La madre è scomparsa.","Allora la guardo con te!","Mi fa paura!"],why:"«Svolgersi» = passar-se.",fr:"Si svolge in un paese di montagna.",pt:"Ela se passa numa cidadezinha de montanha."},
      {t:"ordenar",s:"I gemelli cercano la madre.",why:"Primeiro quem procura (i gemelli), depois o verbo e quem é procurado.",pt:"Os gêmeos procuram a mãe."},
      {t:"situacao",q:"Aparece uma cena assustadora. O que você diz?",o:["Mi fa paura!","Che meraviglia!","Buongiorno!","Va bene!"],why:"«Fare paura» = dar medo.",fr:"Mi fa paura!",pt:"Isso me dá medo!"},
      {t:"situacao",q:"No texto que você leu: com quem Anna volta a Curon?",o:["Com os filhos gêmeos.","Com o marido.","Com uma amiga.","Sozinha."],why:"«Con lei ci sono i suoi figli gemelli».",fr:"Con lei ci sono i suoi figli gemelli, Mauro e Daria.",pt:"Com ela estão os filhos gêmeos, Mauro e Daria."},
      {t:"cultura",q:"Qual é a primeira língua da maioria dos moradores de Curon Venosta?",o:["Alemão.","Italiano.","Francês.","Espanhol."],why:"A cidade fica no norte da Itália, no Alto Ádige, onde muita gente fala alemão.",src:GRV}
    ]
  },{
    id:"montalbano",serie:1,t:"Il commissario Montalbano",pt:"O Comissário Montalbano",who:"Marco",cultT:"A história por trás da série",place:"a série e a Sicília",
    img:"serie-montalbano",alt:"Terraço de frente para o mar, com uma cadeira azul, uma mesa com arancini, a praia e um farol ao longe",pins:[[16,17],[50,33],[30,42],[17,65],[70,59],[45,90]],
    intro:"Marco é siciliano e cresceu vendo «Il commissario Montalbano», sobre um policial que resolve crimes à beira-mar e leva a comida muito a sério.",
    fic:[["Título original","Il commissario Montalbano"],["Línguas originais","italiano e siciliano"],["Base","livros e contos de Andrea Camilleri"],["Quando saiu","de 06/05/1999 a 08/03/2021"],["Tamanho","15 temporadas, 37 episódios"],["Do que trata","Salvo Montalbano, chefe de polícia de Vigàta, cidade inventada da Sicília, resolve crimes com a sua equipe."]],
    ficS:MON,avis:SEM,avisS:"",
    legend:[[1,"il faro","o farol"],[2,"il mare","o mar"],[3,"la spiaggia","a praia"],[4,"la terrazza","o terraço"],[5,"gli arancini","os bolinhos de arroz"],[6,"la sedia","a cadeira"]],
    words:[
      {a:"il",w:"commissario",pt:"delegado, comissário",d:""},{a:"il",w:"caso",pt:"caso",d:""},{a:"l'",w:"indizio",pt:"pista",d:""},{a:"il",w:"testimone",pt:"testemunha",d:""},
      {a:"il",w:"colpevole",pt:"culpado",d:""},{a:"la",w:"verità",pt:"verdade",d:""},{a:"la",w:"spiaggia",pt:"praia",d:"img:beach"},{a:"il",w:"mare",pt:"mar",d:"img:sea"},
      {a:"il",w:"pesce",pt:"peixe",d:"img:fish"},{a:"la",w:"terrazza",pt:"terraço",d:""},{a:"il",w:"faro",pt:"farol",d:""},{a:"la",w:"squadra",pt:"equipe; time",d:""},
      {a:"l'",w:"isola",pt:"ilha",d:"img:island"},{a:"il",w:"telefono",pt:"telefone",d:"img:phone"}
    ],
    srcW:GI,
    phrases:[
      ["Chi è il colpevole?","Quem é o culpado?","A pergunta de toda história policial."],
      ["Secondo me è il vicino.","Para mim, é o vizinho.","«Secondo me» = na minha opinião."],
      ["Non dirmi chi è stato!","Não me diga quem foi!","Contra spoiler."],
      ["C'è un indizio importante.","Há uma pista importante.","«C'è» = há (uma coisa só)."],
      ["Il testimone non dice la verità.","A testemunha não diz a verdade.","Para comentar o caso."],
      ["Quando mangia, non vuole parlare.","Quando come, ele não quer falar.","Um traço famoso do personagem."],
      ["Ogni puntata dura quasi due ore.","Cada episódio dura quase duas horas.","Parece um filme."],
      ["Mi piacerebbe visitare la Sicilia.","Eu gostaria de visitar a Sicília.","Para falar de um desejo."]
    ],
    txt:[
      ["Salvo Montalbano è un commissario di polizia.","Salvo Montalbano é um delegado de polícia."],
      ["Lavora a Vigàta, una città inventata della Sicilia.","Trabalha em Vigàta, uma cidade inventada da Sicília."],
      ["Abita in una casa sulla spiaggia.","Mora numa casa na praia."],
      ["Gli piacciono il mare e la buona cucina.","Ele gosta do mar e da boa comida."],
      ["In ogni puntata c'è un caso difficile.","Em cada episódio há um caso difícil."],
      ["Montalbano parla con i testimoni e cerca gli indizi.","Montalbano fala com as testemunhas e procura as pistas."],
      ["Alla fine trova quasi sempre la verità.","No fim, quase sempre encontra a verdade."]
    ],
    dlg:[
      ["s","Ti piacciono i gialli?","Você gosta de histórias policiais?"],
      ["c","Sì! Sto guardando «Il commissario Montalbano».","Sim! Estou vendo «Il commissario Montalbano»."],
      ["s","È ambientato nella mia Sicilia! Chi è il colpevole?","Se passa na minha Sicília! Quem é o culpado?"],
      ["c","Non lo so ancora. Secondo me è il vicino.","Ainda não sei. Para mim, é o vizinho."],
      ["s","Hmm, io lo so già…","Hmm, eu já sei…"],
      ["c","Non dirmi chi è stato!","Não me diga quem foi!"],
      ["s","Va bene. Ma hai visto che posti?","Tudo bem. Mas você viu que lugares?"],
      ["c","Bellissimi! Mi piacerebbe visitare la Sicilia.","Lindíssimos! Eu gostaria de visitar a Sicília."],
      ["s","Vieni! E mangiamo gli arancini.","Venha! E comemos arancini."]
    ],
    srcP:SP,
    care:[
      {t:"«Giallo» é amarelo e história policial.",x:"Il giallo = a cor amarela. Leggere un giallo = ler um romance policial. A frase mostra qual é.",s:CLA},
      {t:"«Squadra» não é esquadra.",x:"La squadra é a equipe e também o time de futebol: la squadra del cuore = o time do coração.",s:CLA},
      {t:"«Testimone» serve para homem e mulher.",x:"Só o artigo muda: il testimone (ele), la testimone (ela).",s:CLA}
    ],
    cult:[
      {t:"Uma cidade inventada que mudou o mapa",x:"Vigàta foi inspirada em Porto Empedocle, onde Camilleri nasceu. Em 2003, a cidade real acrescentou «Vigàta» ao próprio nome.",s:CAM},
      {t:"A casa existe",x:"A casa de praia da série fica em Punta Secca. Boa parte das gravações foi na província de Ragusa, no sul da Sicília.",s:MON},
      {t:"Arancino ou arancina?",x:"São bolinhos de arroz recheados e fritos, paixão de Montalbano. No leste da Sicília o nome costuma ser masculino; no oeste, feminino. Vem de «laranja», pela forma e pela cor.",s:ARA}
    ],
    ex:[
      {t:"ver",d:"img:beach",o:["la spiaggia","l'isola","il pesce","il telefono"],why:"É a praia: «la spiaggia».",fr:"la spiaggia",pt:"a praia"},
      {t:"ver",d:"img:fish",o:["il pesce","il mare","il faro","la squadra"],why:"É o peixe: «il pesce».",fr:"il pesce",pt:"o peixe"},
      {t:"situacao",q:"Marco já viu o final. O que você diz para ele não contar?",o:["Non dirmi chi è stato!","C'è un indizio importante.","Mi piacerebbe visitare la Sicilia.","Buon appetito!"],why:"«Chi è stato» = quem foi.",fr:"Non dirmi chi è stato!",pt:"Não me diga quem foi!"},
      {t:"lacuna",h:"Quem viu o crime conta o que sabe.",s:"Il ___ non dice la verità.",o:["testimone","faro","pesce","mare"],why:"«Il testimone» = a testemunha.",fr:"Il testimone non dice la verità.",pt:"A testemunha não diz a verdade."},
      {t:"ordenar",s:"Abita in una casa sulla spiaggia.",why:"«Sulla» = su + la (na, em cima da).",pt:"Ele mora numa casa na praia."},
      {t:"situacao",q:"Você quer dar a sua opinião. Como começa?",o:["Secondo me…","C'era una volta…","Tanti auguri…","A domani…"],why:"«Secondo me» = na minha opinião.",fr:"Secondo me è il vicino.",pt:"Para mim, é o vizinho."},
      {t:"situacao",q:"No texto que você leu: de que Montalbano gosta?",o:["Do mar e da boa comida.","De neve e de montanha.","De carros velozes.","De acordar tarde."],why:"«Gli piacciono il mare e la buona cucina».",fr:"Gli piacciono il mare e la buona cucina.",pt:"Ele gosta do mar e da boa comida."},
      {t:"cultura",q:"A cidade de Vigàta existe?",o:["Não, foi inspirada em Porto Empedocle.","Sim, é a capital da Sicília.","Sim, fica perto de Milão.","Não, foi copiada de Paris."],why:"Camilleri nasceu em Porto Empedocle.",src:CAM}
    ]
  },{
    id:"lidia",serie:1,t:"La legge di Lidia Poët",pt:"As Leis de Lidia Poët",who:"Chiara",cultT:"A história por trás da série",place:"a série e a Lidia Poët de verdade",
    img:"serie-lidia",alt:"Escritório antigo em Turim, com escrivaninha, luminária acesa, estante de livros, chapéu no cabideiro e uma bicicleta; pela janela, os Alpes com neve",pins:[[8,14],[30,50],[40,78],[58,20],[82,32],[82,72]],
    intro:"Chiara estuda direito em Turim e quer falar de «La legge di Lidia Poët», inspirada na primeira advogada da Itália.",
    fic:[["Título original","La legge di Lidia Poët"],["Língua original","italiano"],["Criação","Guido Iuculano e Davide Orsini"],["Quando saiu","1ª temporada em 15/02/2023; 3ª em 15/04/2026"],["Tamanho","3 temporadas, 18 episódios"],["Do que trata","Turim, 1883: proibida de advogar por ser mulher, Lidia trabalha no escritório do irmão e investiga crimes."]],
    ficS:LEG,avis:"Classificação na Netflix Brasil: 16 anos.",avisS:N("As Leis de Lidia Poët"),
    legend:[[1,"la finestra","a janela"],[2,"la lampada","a lâmpada, a luminária"],[3,"la scrivania","a escrivaninha"],[4,"la libreria","a estante de livros"],[5,"il cappello","o chapéu"],[6,"la bicicletta","a bicicleta"]],
    words:[
      {a:"la",w:"legge",pt:"lei",d:""},{a:"l'",w:"avvocata",pt:"advogada",d:""},{a:"il",w:"tribunale",pt:"tribunal",d:""},{a:"il",w:"giudice",pt:"juiz",d:""},
      {a:"il",w:"processo",pt:"julgamento, processo",d:""},{a:"la",w:"prova",pt:"prova",d:""},{a:"il",w:"diritto",pt:"direito",d:""},{a:"lo",w:"studio",pt:"escritório (de advogado); estudo",d:"img:office"},
      {a:"il",w:"fratello",pt:"irmão",d:""},{a:"la",w:"lettera",pt:"carta",d:"img:envelope"},{a:"l'",w:"inchiostro",pt:"tinta (de escrever)",d:"img:ink"},{a:"il",w:"cappello",pt:"chapéu",d:"img:hat"},
      {a:"la",w:"bicicletta",pt:"bicicleta",d:"img:bicycle"},{a:"la",w:"libertà",pt:"liberdade",d:""}
    ],
    srcW:GI,
    phrases:[
      ["È ispirata a una storia vera.","É inspirada numa história real.","A série é feminina: ispirata."],
      ["Lidia vuole fare l'avvocata.","Lidia quer ser advogada.","«Fare» + profissão com artigo."],
      ["Non è giusto!","Não é justo!","Para reclamar de uma injustiça."],
      ["Ha ragione lei.","Quem tem razão é ela.","«Lei» no fim dá força."],
      ["Ci vogliono le prove.","É preciso ter provas.","«Ci vuole / ci vogliono» = é preciso."],
      ["Non si arrende mai.","Ela não desiste nunca.","«Non… mai» = nunca."],
      ["Lavora nello studio del fratello.","Trabalha no escritório do irmão.","«Nello» = in + lo."],
      ["Il giudice ha detto di no.","O juiz disse que não.","«Dire di no» = dizer que não."]
    ],
    txt:[
      ["Siamo a Torino, nel 1883.","Estamos em Turim, em 1883."],
      ["Lidia Poët è la prima avvocata d'Italia.","Lidia Poët é a primeira advogada da Itália."],
      ["Ma il tribunale dice di no: è una donna.","Mas o tribunal diz não: ela é mulher."],
      ["Lidia non si arrende.","Lidia não desiste."],
      ["Va a lavorare nello studio del fratello.","Ela vai trabalhar no escritório do irmão."],
      ["Cerca le prove e aiuta le persone.","Procura as provas e ajuda as pessoas."],
      ["Vuole cambiare la legge.","Ela quer mudar a lei."]
    ],
    dlg:[
      ["s","Che serie mi consigli?","Que série você me recomenda?"],
      ["c","«La legge di Lidia Poët». È ispirata a una storia vera.","«La legge di Lidia Poët». É inspirada numa história real."],
      ["s","Chi era Lidia Poët?","Quem era Lidia Poët?"],
      ["c","La prima avvocata d'Italia.","A primeira advogada da Itália."],
      ["s","E poteva lavorare in tribunale?","E ela podia trabalhar no tribunal?"],
      ["c","No, perché era una donna. Non è giusto!","Não, porque era mulher. Não é justo!"],
      ["s","Infatti! E lei che cosa fa?","Pois é! E ela, o que faz?"],
      ["c","Lavora nello studio del fratello e non si arrende mai.","Trabalha no escritório do irmão e não desiste nunca."],
      ["s","Mi piace già! La guardo stasera.","Já gosto dela! Vou ver hoje à noite."]
    ],
    srcP:SP,
    care:[
      {t:"«Libreria» não é biblioteca.",x:"La libreria é a loja de livros ou a estante de casa. O lugar que empresta livros é «la biblioteca».",s:CLA},
      {t:"«Studio» é o escritório do advogado.",x:"Lo studio dell'avvocato = o escritório do advogado. Com «st-» no começo, o artigo é «lo».",s:CLA},
      {t:"Avvocata ou avvocato?",x:"«Avvocata» é o feminino regular. Você também vai ouvir «avvocato» para mulher, uso mais antigo.",s:CLA}
    ],
    cult:[
      {t:"A Lidia de verdade esperou até 1920",x:"Ela se formou em Turim em 1881 e entrou na ordem dos advogados em 9 de agosto de 1883, mas a justiça anulou. Só foi aceita em 1920, aos 65 anos.",s:LID},
      {t:"A lei que mudou",x:"Em 17 de julho de 1919, uma lei italiana abriu às mulheres várias profissões e cargos públicos.",s:LID},
      {t:"A série inventa bastante",x:"Ela é só livremente inspirada na vida de Lidia. Um sobrinho-neto criticou a personagem, por achá-la diferente da pessoa real.",s:LEG}
    ],
    ex:[
      {t:"ver",d:"img:ink",o:["l'inchiostro","la lettera","il cappello","la bicicletta"],why:"É a tinta: «l'inchiostro».",fr:"l'inchiostro",pt:"a tinta"},
      {t:"ver",d:"img:bicycle",o:["la bicicletta","la prova","il giudice","la legge"],why:"É a bicicleta: «la bicicletta».",fr:"la bicicletta",pt:"a bicicleta"},
      {t:"situacao",q:"Você acha errado o que fizeram com Lidia. O que diz?",o:["Non è giusto!","Buon viaggio!","Ho fame.","È ispirata a una storia vera."],why:"«Giusto» = justo.",fr:"Non è giusto!",pt:"Não é justo!"},
      {t:"lacuna",h:"Para ganhar o processo, é preciso mostrar o que aconteceu.",s:"Lidia cerca le ___.",o:["prove","biciclette","lettere","leggi"],why:"«La prova», no plural «le prove» = as provas.",fr:"Lidia cerca le prove.",pt:"Lidia procura as provas."},
      {t:"ordenar",s:"Lavora nello studio del fratello.",why:"«Nello» = in + lo; «del» = di + il.",pt:"Ela trabalha no escritório do irmão."},
      {t:"situacao",q:"Lidia tenta de novo, sempre. Como você a descreve?",o:["Non si arrende mai.","Dorme molto.","Non ha fratelli.","È sempre in ritardo."],why:"«Arrendersi» = desistir; «non… mai» = nunca.",fr:"Non si arrende mai.",pt:"Ela não desiste nunca."},
      {t:"situacao",q:"No texto que você leu: o que Lidia quer mudar?",o:["A lei.","A cidade.","O nome.","O irmão."],why:"«Vuole cambiare la legge».",fr:"Vuole cambiare la legge.",pt:"Ela quer mudar a lei."},
      {t:"cultura",q:"Quando Lidia Poët foi enfim aceita como advogada?",o:["Em 1920, aos 65 anos.","Em 1883, para sempre.","Em 1950, aos 95 anos.","Nunca."],why:"A lei de 1919 abriu o caminho.",src:LID}
    ]
  }];
  SERIES.en=[{
    id:"stranger",serie:1,t:"Stranger Things",pt:"Stranger Things",who:"Megan",cultT:"A história por trás da série",place:"a série e os anos 1980",
    img:"serie-stranger",alt:"Ilustração em aquarela: rua de uma cidadezinha americana à noite, casa de madeira com varanda e luzinhas coloridas, um walkie-talkie nos degraus, uma bicicleta vermelha na grama, um poste aceso e um bosque com neblina",pins:[[8,43],[20,9],[36,62],[8,72],[48,30],[84,40]],
    intro:"Megan é americana e quer rever «Stranger Things» desde o começo. Vocês combinam de ver juntas e conversam sobre a história, sem estragar o final.",
    fic:[["Título original","Stranger Things"],["Língua original","inglês (dos Estados Unidos)"],["Criação","os irmãos Matt e Ross Duffer"],["Quando saiu","de 15/07/2016 a 31/12/2025"],["Tamanho","5 temporadas, 42 episódios"],["Do que trata","Em 1983, um menino some em Hawkins, cidade inventada de Indiana. Os amigos o procuram e encontram uma menina com poderes."]],
    ficS:STR,avis:"Classificação na Netflix Brasil: 16 anos.",avisS:N("Stranger Things"),
    legend:[[1,"the porch","a varanda"],[2,"the fairy lights","as luzinhas"],[3,"the walkie-talkie","o walkie-talkie"],[4,"the bike","a bicicleta"],[5,"the street light","o poste de luz"],[6,"the woods","o bosque"]],
    words:[
      {a:"a",w:"season",pt:"temporada; estação do ano",d:""},{a:"an",w:"episode",pt:"episódio",d:""},{a:"the",w:"woods",pt:"bosque",d:"img:woods"},{a:"a",w:"bike",pt:"bicicleta",d:"img:bicycle"},
      {a:"a",w:"basement",pt:"porão",d:"img:cellar"},{a:"a",w:"flashlight",pt:"lanterna (nos EUA)",d:""},{a:"a",w:"monster",pt:"monstro",d:""},{a:"a",w:"power",pt:"poder",d:""},
      {a:"a",w:"scientist",pt:"cientista",d:""},{a:"a",w:"lab",pt:"laboratório",d:"img:laboratory"},{a:"a",w:"friend",pt:"amigo, amiga",d:""},{a:"a",w:"clue",pt:"pista",d:""},
      {a:"a",w:"wall",pt:"parede; muro",d:"img:wall"},{a:"a",w:"battery",pt:"pilha, bateria",d:""}
    ],
    srcW:GE+" «Flashlight» é a palavra dos Estados Unidos; no Reino Unido se diz «torch».",
    phrases:[
      ["Have you seen «Stranger Things»?","Você já viu «Stranger Things»?","«Have you seen» = você já viu."],
      ["What's it about?","É sobre o quê?","Para perguntar o assunto."],
      ["It's about a boy who goes missing.","É sobre um menino que desaparece.","«Go missing» = desaparecer."],
      ["No spoilers, please!","Sem spoiler, por favor!","Quando alguém vai contar demais."],
      ["It's set in the eighties.","Se passa nos anos oitenta.","«Be set in» = passar-se em."],
      ["I'm on season two.","Estou na segunda temporada.","Para dizer onde você parou."],
      ["It's a bit scary.","Dá um pouco de medo.","«Scary» = assustador."],
      ["Just one more episode!","Só mais um episódio!","E já é uma da manhã."]
    ],
    txt:[
      ["«Stranger Things» is set in a small American town.","«Stranger Things» se passa numa cidadezinha americana."],
      ["It's 1983.","É 1983."],
      ["One night, a boy called Will goes missing.","Uma noite, um menino chamado Will desaparece."],
      ["His friends get on their bikes and look for him.","Os amigos sobem nas bicicletas e o procuram."],
      ["In the woods, they find a girl.","No bosque, eles encontram uma menina."],
      ["She doesn't talk much, but she has strange powers.","Ela não fala muito, mas tem poderes estranhos."],
      ["There is a secret lab near the town.","Há um laboratório secreto perto da cidade."]
    ],
    dlg:[
      ["s","What are you watching these days?","O que você anda vendo?"],
      ["c","«Stranger Things». I'm on season two.","«Stranger Things». Estou na segunda temporada."],
      ["s","I love it! Do you like the eighties music?","Eu adoro! Você gosta da música dos anos oitenta?"],
      ["c","Yes, a lot. But it's a bit scary.","Sim, muito. Mas dá um pouco de medo."],
      ["s","Wait until you see the end of the season!","Espere só até ver o fim da temporada!"],
      ["c","No spoilers, please!","Sem spoiler, por favor!"],
      ["s","Sorry! Do you want to watch it together?","Desculpe! Quer ver junto comigo?"],
      ["c","Sure! Just one episode, though.","Claro! Mas só um episódio."],
      ["s","That's what everyone says!","É o que todo mundo diz!"]
    ],
    srcP:SP,
    care:[
      {t:"«Stranger» tem dois sentidos.",x:"A stranger = um desconhecido. Stranger = mais estranho (strange + -er). No título é «coisas mais estranhas».",s:CLA},
      {t:"«Season» e «series».",x:"Nos Estados Unidos, a temporada é «season». No Reino Unido, muita gente diz «series» para a temporada: series two.",s:CLA},
      {t:"«Look for» não é «look at».",x:"Look for = procurar. Look at = olhar para. A palavrinha depois do verbo muda tudo.",s:CLA}
    ],
    cult:[
      {t:"O jogo do porão",x:"Os meninos jogam Dungeons & Dragons, jogo de mesa publicado em 1974 por Gary Gygax e Dave Arneson. Um jogador, o «Dungeon Master», conta a história e aplica as regras.",s:DND},
      {t:"Uma música de volta ao primeiro lugar",x:"«Running Up That Hill», de Kate Bush, é de 1985. Depois da 4ª temporada, em 2022, chegou ao 1º lugar no Reino Unido, 37 anos depois do lançamento.",s:RUN},
      {t:"Hawkins não existe",x:"A cidade foi inventada. As gravações foram feitas principalmente na região de Atlanta, na Geórgia.",s:STR}
    ],
    ex:[
      {t:"ver",d:"img:bicycle",o:["a bike","a wall","a battery","a lab"],why:"É a bicicleta: «a bike».",fr:"a bike",pt:"a bicicleta"},
      {t:"ver",d:"img:cellar",o:["a basement","the woods","a friend","a clue"],why:"É o porão: «a basement».",fr:"a basement",pt:"o porão"},
      {t:"situacao",q:"Megan pergunta: «What's it about?». O que ela quer saber?",o:["Do que trata a história.","A que horas começa.","Onde você está.","Quanto custa."],why:"A resposta começa com «It's about…».",fr:"What's it about?",pt:"É sobre o quê?"},
      {t:"lacuna",h:"Você já terminou a primeira temporada e começou a segunda.",s:"I'm on ___ two.",o:["season","basement","monster","power"],why:"«Season two» = segunda temporada.",fr:"I'm on season two.",pt:"Estou na segunda temporada."},
      {t:"ordenar",s:"She has strange powers.",why:"Em inglês o adjetivo («strange») vem antes do substantivo e não muda no plural.",pt:"Ela tem poderes estranhos."},
      {t:"situacao",q:"Você quer dizer que a série se passa nos anos 1980. O que diz?",o:["It's set in the eighties.","I'm eighty years old.","It costs eighty dollars.","See you at eight."],why:"«Be set in» = passar-se em.",fr:"It's set in the eighties.",pt:"Se passa nos anos oitenta."},
      {t:"situacao",q:"No texto que você leu: onde os amigos encontram a menina?",o:["No bosque.","Na escola.","No laboratório.","No porão."],why:"«In the woods, they find a girl».",fr:"In the woods, they find a girl.",pt:"No bosque, eles encontram uma menina."},
      {t:"cultura",q:"De que ano é a música «Running Up That Hill»?",o:["1985","1974","2016","2022"],why:"Em 2022 ela voltou às paradas por causa da série.",src:RUN}
    ]
  },{
    id:"sherlock",serie:1,t:"Sherlock",pt:"Sherlock",who:"Tom",cultT:"A história por trás da série",place:"a série e Sherlock Holmes",
    img:"serie-sherlock",alt:"Sala de um apartamento antigo em Londres num dia de chuva, com poltrona de couro, violino, lareira acesa, notebook e uma lupa sobre a mesa",pins:[[15,14],[45,46],[36,72],[87,42],[62,71],[77,86]],
    intro:"Tom mora em Londres e adora mistérios. Vocês falam de «Sherlock», que põe o detetive dos livros na Londres de hoje. O livro com as histórias originais está em Livros.",
    fic:[["Título original","Sherlock"],["Língua original","inglês (do Reino Unido)"],["Criação","Steven Moffat e Mark Gatiss"],["Quando saiu","de 25/07/2010 a 15/01/2017"],["Tamanho","4 temporadas e 1 especial, 13 episódios"],["Do que trata","Sherlock Holmes resolve crimes na Londres atual com o doutor John Watson, com quem divide o apartamento."]],
    ficS:SHE,avis:SEM,avisS:"",
    legend:[[1,"the window","a janela"],[2,"the violin","o violino"],[3,"the armchair","a poltrona"],[4,"the fireplace","a lareira"],[5,"the laptop","o notebook"],[6,"the magnifying glass","a lupa"]],
    words:[
      {a:"a",w:"detective",pt:"detetive",d:""},{a:"a",w:"flatmate",pt:"colega de apartamento",d:""},{a:"a",w:"crime",pt:"crime",d:""},{a:"a",w:"murder",pt:"assassinato",d:""},
      {a:"a",w:"suspect",pt:"suspeito",d:""},{a:"the",w:"evidence",pt:"provas, indícios",d:""},{a:"a",w:"lie",pt:"mentira",d:""},{a:"a",w:"scarf",pt:"cachecol",d:"img:scarf"},
      {a:"a",w:"violin",pt:"violino",d:""},{a:"a",w:"magnifying glass",pt:"lupa",d:"img:magnifier"},{a:"an",w:"armchair",pt:"poltrona",d:"img:armchair"},{a:"a",w:"fireplace",pt:"lareira",d:"img:fireplace"},
      {a:"a",w:"taxi",pt:"táxi",d:"img:taxi"},{a:"a",w:"mind",pt:"mente",d:""}
    ],
    srcW:GE,
    phrases:[
      ["Who did it?","Quem foi (que fez isso)?","A pergunta de toda história policial."],
      ["I think he's lying.","Acho que ele está mentindo.","«Lie» = mentir; com -ing vira «lying»."],
      ["How did you know that?","Como você sabia disso?","Todo mundo pergunta isso a Sherlock."],
      ["It's obvious!","É óbvio!","E ele responde assim."],
      ["That doesn't make sense.","Isso não faz sentido.","Quando a história não fecha."],
      ["I didn't see that coming.","Por essa eu não esperava.","Quando a surpresa pega você."],
      ["Let's look at the evidence.","Vamos olhar as provas.","«Evidence» não tem plural."],
      ["He speaks too fast for me.","Ele fala rápido demais para mim.","Use sem vergonha: é verdade."]
    ],
    txt:[
      ["Sherlock Holmes is a detective in modern London.","Sherlock Holmes é um detetive na Londres de hoje."],
      ["He shares a flat with John Watson.","Ele divide um apartamento com John Watson."],
      ["John is a doctor, and he writes a blog about their cases.","John é médico e escreve um blog sobre os casos deles."],
      ["Sherlock notices small things: a ring, a phone, a shoe.","Sherlock repara em coisas pequenas: um anel, um telefone, um sapato."],
      ["The police often ask him for help.","A polícia muitas vezes pede ajuda a ele."],
      ["He is brilliant, but he isn't always polite.","Ele é brilhante, mas nem sempre é educado."],
      ["John is his best friend.","John é o melhor amigo dele."]
    ],
    dlg:[
      ["s","Did you watch «Sherlock» last night?","Você viu «Sherlock» ontem à noite?"],
      ["c","Yes! I didn't see that coming.","Vi! Por essa eu não esperava."],
      ["s","Who did you think it was?","Quem você achou que era?"],
      ["c","The neighbour. I thought he was lying.","O vizinho. Achei que ele estava mentindo."],
      ["s","Do you find it hard to follow?","Você acha difícil acompanhar?"],
      ["c","A bit. He speaks too fast for me.","Um pouco. Ele fala rápido demais para mim."],
      ["s","For me too, and I'm English!","Para mim também, e eu sou inglês!"],
      ["c","So I'll use subtitles.","Então vou usar legendas."],
      ["s","Good idea. Have you read the books?","Boa ideia. Você leu os livros?"]
    ],
    srcP:SP,
    care:[
      {t:"«Evidence» não tem plural.",x:"Diz-se «some evidence» ou «a piece of evidence» (uma prova). Nunca «evidences».",s:CLA},
      {t:"«Lie» é mentir e também deitar.",x:"He's lying to me = ele está mentindo para mim. He's lying on the sofa = ele está deitado no sofá.",s:CLA},
      {t:"«Flat» e «apartment».",x:"No Reino Unido, apartamento é «flat», e quem divide é «flatmate». Nos Estados Unidos, «apartment» e «roommate».",s:CLA}
    ],
    cult:[
      {t:"221B não existia",x:"Quando os contos saíram, a numeração de Baker Street não chegava a 221. O número 221B foi dado ao museu de Sherlock Holmes em 1990.",s:B221},
      {t:"A rua da série é outra",x:"A porta do apartamento foi filmada no número 187 da North Gower Street, em Londres. Grande parte da série foi gravada em Cardiff, no País de Gales.",s:SHE},
      {t:"Cartas para um personagem",x:"A partir de 1932, a empresa de crédito Abbey National, que ficava naquele trecho da rua, recebia cartas para Holmes, até 30 por mês, e tinha uma pessoa só para responder.",s:B221}
    ],
    ex:[
      {t:"ver",d:"img:magnifier",o:["a magnifying glass","a violin","a scarf","a taxi"],why:"É a lupa: «a magnifying glass».",fr:"a magnifying glass",pt:"a lupa"},
      {t:"ver",d:"img:fireplace",o:["a fireplace","an armchair","a suspect","a detective"],why:"É a lareira: «a fireplace».",fr:"a fireplace",pt:"a lareira"},
      {t:"situacao",q:"O final foi uma surpresa total. O que você diz?",o:["I didn't see that coming.","It's obvious!","Nice to meet you.","Let's split the bill."],why:"Ao pé da letra: não vi isso chegando.",fr:"I didn't see that coming.",pt:"Por essa eu não esperava."},
      {t:"lacuna",h:"John e Sherlock dividem o mesmo apartamento.",s:"John is Sherlock's ___.",o:["flatmate","scarf","murder","mind"],why:"Flat (apartamento) + mate (colega).",fr:"John is Sherlock's flatmate.",pt:"John é o colega de apartamento de Sherlock."},
      {t:"ordenar",s:"He speaks too fast for me.",why:"«Too» antes do adjetivo ou advérbio = demais: too fast.",pt:"Ele fala rápido demais para mim."},
      {t:"situacao",q:"A explicação do suspeito não fecha. O que você diz?",o:["That doesn't make sense.","Good night!","It's my treat.","I'm on season two."],why:"«Make sense» = fazer sentido.",fr:"That doesn't make sense.",pt:"Isso não faz sentido."},
      {t:"situacao",q:"No texto que você leu: qual é a profissão de John?",o:["Médico.","Taxista.","Policial.","Professor."],why:"«John is a doctor».",fr:"John is a doctor.",pt:"John é médico."},
      {t:"cultura",q:"Onde foi filmada a porta do apartamento da série?",o:["Na North Gower Street, em Londres.","Na própria Baker Street.","Em Nova York.","Em Paris."],why:"Na série, a rua faz o papel de Baker Street.",src:SHE}
    ]
  },{
    id:"downton",serie:1,t:"Downton Abbey",pt:"Downton Abbey",who:"Emma",cultT:"A história por trás da série",place:"a série e a Inglaterra do começo do século XX",
    img:"serie-downton",alt:"Cozinha antiga de uma casa inglesa, com sinos na parede, escada de madeira, fogão de ferro, avental pendurado, bandeja e bule sobre a mesa",pins:[[58,22],[13,36],[56,50],[86,42],[72,66],[47,76]],
    intro:"Emma convida você para o chá e fala de «Downton Abbey», sobre uma família nobre inglesa e os empregados que trabalham no andar de baixo.",
    fic:[["Título original","Downton Abbey"],["Língua original","inglês (do Reino Unido)"],["Criação","Julian Fellowes"],["Quando saiu","de 26/09/2010 a 25/12/2015"],["Tamanho","6 temporadas, 52 episódios, e 3 filmes depois"],["Do que trata","De 1912 a 1925, a vida da família Crawley e dos seus empregados numa grande casa de Yorkshire."]],
    ficS:DOW,avis:"Classificação no JustWatch Brasil: 12 anos.",avisS:"Conferido: página de «Downton Abbey» no JustWatch Brasil, "+DIA,
    legend:[[1,"the bells","as campainhas, os sininhos"],[2,"the stairs","a escada"],[3,"the stove","o fogão"],[4,"the apron","o avental"],[5,"the teapot","o bule de chá"],[6,"the tray","a bandeja"]],
    words:[
      {a:"a",w:"servant",pt:"empregado, criado",d:""},{a:"a",w:"butler",pt:"mordomo",d:""},{a:"a",w:"maid",pt:"criada, arrumadeira",d:""},{a:"a",w:"cook",pt:"cozinheiro, cozinheira",d:""},
      {a:"an",w:"heir",pt:"herdeiro",d:""},{a:"an",w:"earl",pt:"conde",d:""},{a:"a",w:"teapot",pt:"bule de chá",d:"img:teapot"},{a:"a",w:"tray",pt:"bandeja",d:""},
      {a:"a",w:"bell",pt:"sino, campainha",d:"img:bell"},{a:"an",w:"apron",pt:"avental",d:""},{a:"the",w:"stairs",pt:"escada",d:"img:stairs"},{a:"a",w:"dress",pt:"vestido",d:"img:dress"},
      {a:"a",w:"war",pt:"guerra",d:""},{a:"a",w:"glove",pt:"luva",d:"img:glove"}
    ],
    srcW:GE,
    phrases:[
      ["Dinner is served.","O jantar está servido.","A frase clássica do mordomo."],
      ["Would you like some more tea?","Você quer mais um pouco de chá?","Oferta educada."],
      ["Yes, that would be lovely.","Sim, seria ótimo.","Resposta educada, bem inglesa."],
      ["Who is your favourite character?","Quem é o seu personagem preferido?","«Character» = personagem."],
      ["I like the cook best.","Gosto mais da cozinheira.","«Like… best» = gostar mais de."],
      ["The servants live downstairs.","Os empregados vivem no andar de baixo.","«Downstairs» = embaixo; «upstairs» = em cima."],
      ["Everything changes after the war.","Tudo muda depois da guerra.","Para contar a história."],
      ["The costumes are beautiful.","Os figurinos são lindos.","«Costume» = roupa de personagem."]
    ],
    txt:[
      ["The Crawley family lives in a very big house.","A família Crawley mora numa casa muito grande."],
      ["The father is an earl, and he has three daughters.","O pai é conde e tem três filhas."],
      ["But a daughter can't be the heir.","Mas uma filha não pode ser a herdeira."],
      ["Downstairs, the servants work all day.","No andar de baixo, os empregados trabalham o dia todo."],
      ["When a bell rings, a maid goes upstairs.","Quando uma campainha toca, uma criada sobe."],
      ["Then the war begins, and life changes for everyone.","Então a guerra começa, e a vida muda para todos."],
      ["The old rules slowly disappear.","As regras antigas somem aos poucos."]
    ],
    dlg:[
      ["s","Would you like some more tea?","Você quer mais um pouco de chá?"],
      ["c","Yes, that would be lovely. I feel like I'm in Downton Abbey!","Sim, seria ótimo. Eu me sinto em Downton Abbey!"],
      ["s","Oh, do you watch it?","Ah, você assiste?"],
      ["c","Yes, I love it. The costumes are beautiful.","Sim, eu adoro. Os figurinos são lindos."],
      ["s","Who is your favourite character?","Quem é o seu personagem preferido?"],
      ["c","I like the cook best. She's funny.","Gosto mais da cozinheira. Ela é engraçada."],
      ["s","Mine is the butler. So serious!","O meu é o mordomo. Tão sério!"],
      ["c","Is the house real?","A casa é de verdade?"],
      ["s","Yes! You can visit it in the summer.","É! Dá para visitar no verão."]
    ],
    srcP:SP,
    care:[
      {t:"Em «heir» o h não se ouve.",x:"Por isso é «an heir». O som é igual ao de «air». Outro h mudo: «hour».",s:CLA},
      {t:"«Character» é personagem.",x:"E também o caráter de alguém. «Caractere» de texto é a mesma palavra em inglês.",s:CLA},
      {t:"«Costume» não é costume.",x:"Costume = figurino, fantasia. Hábito, em inglês, é «habit» (de uma pessoa) ou «custom» (de um povo).",s:CLA}
    ],
    cult:[
      {t:"A casa é de verdade",x:"É o castelo de Highclere, em Hampshire, onde vive a família dos condes de Carnarvon. No verão e em outras épocas, abre para visitas.",s:HIG},
      {t:"A cozinha é cenário",x:"A cozinha e os quartos dos empregados foram construídos num estúdio, em Londres (Ealing Studios).",s:DOW},
      {t:"Uma ligação com Tutancâmon",x:"O 5º conde de Carnarvon, dono de Highclere, contratou Howard Carter, o arqueólogo que achou o túmulo de Tutancâmon em 1922.",s:HIG}
    ],
    ex:[
      {t:"ver",d:"img:teapot",o:["a teapot","a bell","a glove","a tray"],why:"É o bule de chá: «a teapot».",fr:"a teapot",pt:"o bule de chá"},
      {t:"ver",d:"img:glove",o:["a glove","a dress","an apron","the stairs"],why:"É a luva: «a glove».",fr:"a glove",pt:"a luva"},
      {t:"situacao",q:"Emma pergunta: «Would you like some more tea?». Você quer. O que responde?",o:["Yes, that would be lovely.","Who did it?","The servants live downstairs.","Dinner is served."],why:"«Lovely» = ótimo, adorável.",fr:"Yes, that would be lovely.",pt:"Sim, seria ótimo."},
      {t:"lacuna",h:"Ele abre a porta, serve o vinho e chefia os empregados.",s:"He is the ___.",o:["butler","teapot","war","earl"],why:"«The butler» = o mordomo.",fr:"He is the butler.",pt:"Ele é o mordomo."},
      {t:"ordenar",s:"Everything changes after the war.",why:"«Everything» conta como singular: changes, com -s.",pt:"Tudo muda depois da guerra."},
      {t:"situacao",q:"Você quer elogiar as roupas da série. O que diz?",o:["The costumes are beautiful.","The habits are beautiful.","The customs are beautiful.","The bells are beautiful."],why:"Roupa de personagem é «costume».",fr:"The costumes are beautiful.",pt:"Os figurinos são lindos."},
      {t:"situacao",q:"No texto que você leu: o que acontece quando a campainha toca?",o:["Uma criada sobe.","O jantar acaba.","A família sai de casa.","A guerra começa."],why:"«When a bell rings, a maid goes upstairs».",fr:"When a bell rings, a maid goes upstairs.",pt:"Quando uma campainha toca, uma criada sobe."},
      {t:"cultura",q:"Onde foi filmada a casa da família?",o:["No castelo de Highclere.","No palácio de Buckingham.","Na Torre de Londres.","Num castelo da Escócia."],why:"Highclere fica em Hampshire, na Inglaterra.",src:HIG}
    ]
  }];
})();
