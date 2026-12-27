/* v1.102: Séries feitas originalmente em alemão (pedido dela, 27/12/2026). Usa o motor das Cenas (cenas.js), com página própria (tipo "serie"), fora da trilha «Hoje».
   REGRA: as séries têm direitos autorais. Aqui só entram fatos com fonte e textos, frases, diálogos e exercícios escritos por nós.
   Nunca copie falas, legendas, roteiro, cartaz, imagem oficial nem música. As ilustrações são lugares genéricos, sem personagens.
   Campos a mais que os de uma Cena: serie:1, fic (ficha: [rótulo, valor]), ficS (fontes da ficha), avis (aviso de idade), txt (leitura: [alemão, tradução]). */
(function(){
  const DIA="página aberta em 27/12/2026.";
  const W_DARK="Conferido: Wikipédia em inglês, «Dark (TV series)», "+DIA,
    NFX="Conferido: página de «Dark» na Netflix Brasil, "+DIA,
    NFP="Conferido: página de «A Imperatriz» na Netflix Portugal, "+DIA,
    GOE="Conferido: Goethe-Institut, «Séries alemãs: Dark», "+DIA,
    W_NUK="Conferido: Wikipédia em inglês, «Nuclear power in Germany», "+DIA,
    W_EMP="Conferido: Wikipédia em inglês, «The Empress (TV series)», "+DIA,
    SJ="Conferido: serienjunkies.de, notícia de 12/11/2026, "+DIA,
    W_SIS="Conferido: Wikipédia em inglês, «Empress Elisabeth of Austria», "+DIA,
    W_SER="Conferido: Wikipédia em inglês, «Servus», "+DIA,
    W_D83="Conferido: Wikipédia em inglês, «Deutschland 83», "+DIA,
    W_MUR="Conferido: Wikipédia em inglês, «Berlin Wall», "+DIA,
    W_KAF="Conferido: Wikipédia em inglês, «East German coffee crisis», "+DIA,
    W_STA="Conferido: Wikipédia em inglês, «Stasi», "+DIA,
    GEN="Gênero dos substantivos conferido no Wikcionário em alemão, pelo pacote german-nouns 1.2.5, em 27/12/2026. As traduções são de Claude, sem fonte conferida.",
    CLA="Escrito por Claude, sem fonte conferida.",
    SP="Textos, frases e diálogo: escritos por Claude para este app, sem fonte conferida. Nada foi copiado da série.";
  window.SERIES={de:[{
    id:"dark",serie:1,t:"Dark",pt:"Dark",who:"Lena",cultT:"A história por trás da série",place:"a série e a Alemanha",
    img:"serie-dark",alt:"Ilustração em aquarela: floresta de pinheiros com neblina, a entrada escura de uma caverna, uma lanterna acesa, um caminho com poças, uma bicicleta encostada num pinheiro e um vilarejo com igreja ao fundo",pins:[[19,40],[23,74],[56,82],[77,58],[45,20],[73,34]],
    intro:"Você e a sua amiga Lena vão conversar sobre «Dark», uma série de mistério sobre o tempo. Aqui você aprende as palavras para falar dela, sem estragar as surpresas.",
    fic:[["Título original","Dark"],["Língua original","alemão"],["Criação","Baran bo Odar e Jantje Friese"],["Quando saiu","de 1º/12/2017 a 27/06/2020"],["Tamanho","3 temporadas, 26 episódios"],["Do que trata","Crianças somem em Winden, uma cidadezinha inventada, e quatro famílias têm segredos ligados ao tempo."]],
    ficS:W_DARK,avis:"Classificação na Netflix Brasil: 16 anos.",avisS:NFX,
    legend:[[1,"die Höhle","a caverna"],[2,"die Laterne","a lanterna"],[3,"der Weg","o caminho"],[4,"das Fahrrad","a bicicleta"],[5,"der Wald","a floresta"],[6,"das Dorf","o vilarejo"]],
    words:[
      {a:"die",w:"Serie",pt:"série",d:""},{a:"die",w:"Staffel",pt:"temporada",d:""},{a:"die",w:"Folge",pt:"episódio",d:""},{a:"der",w:"Untertitel",pt:"legenda",d:""},
      {a:"der",w:"Wald",pt:"floresta",d:"img:forest"},{a:"die",w:"Höhle",pt:"caverna",d:"img:cave"},{a:"die",w:"Laterne",pt:"lanterna",d:"img:lantern"},{a:"der",w:"Regen",pt:"chuva",d:"img:rain"},
      {a:"die",w:"Zeit",pt:"tempo (das horas)",d:""},{a:"die",w:"Zeitreise",pt:"viagem no tempo",d:""},{a:"die",w:"Vergangenheit",pt:"passado",d:""},{a:"die",w:"Zukunft",pt:"futuro",d:""},
      {a:"das",w:"Geheimnis",pt:"segredo",d:""},{a:"das",w:"Atomkraftwerk",pt:"usina nuclear",d:""}
    ],
    srcW:GEN,
    phrases:[
      ["Kennst du die Serie «Dark»?","Você conhece a série «Dark»?","Para começar o assunto."],
      ["Ich schaue gerade die erste Staffel.","Estou vendo a primeira temporada.","«Gerade» mostra que é agora, nestes dias."],
      ["Keine Spoiler, bitte!","Sem spoiler, por favor!","Quando alguém vai contar demais."],
      ["Worum geht es?","É sobre o quê?","Para perguntar o assunto da história."],
      ["Es geht um eine Kleinstadt und ein Geheimnis.","É sobre uma cidadezinha e um segredo.","«Es geht um…» responde «Worum geht es?»."],
      ["Ich schaue mit Untertiteln auf Deutsch.","Vejo com legendas em alemão.","Para contar como você assiste."],
      ["Das ist mir zu schnell.","Isso é rápido demais para mim.","Quando a fala corre e você não acompanha."],
      ["Noch eine Folge?","Mais um episódio?","O convite clássico de quem está no sofá."]
    ],
    txt:[
      ["«Dark» ist eine deutsche Serie.","«Dark» é uma série alemã."],
      ["Sie spielt in einer Kleinstadt am Wald.","Ela se passa numa cidadezinha perto da floresta."],
      ["Eines Tages verschwindet ein Kind.","Um dia, uma criança desaparece."],
      ["Vier Familien suchen Antworten.","Quatro famílias procuram respostas."],
      ["Aber jede Familie hat ein Geheimnis.","Mas cada família tem um segredo."],
      ["Im Wald gibt es eine dunkle Höhle.","Na floresta há uma caverna escura."],
      ["Das große Thema der Serie ist die Zeit.","O grande tema da série é o tempo."]
    ],
    dlg:[
      ["s","Hallo! Was machst du heute Abend?","Oi! O que você vai fazer hoje à noite?"],
      ["c","Ich schaue eine Serie: «Dark». Kennst du sie?","Vou ver uma série: «Dark». Você conhece?"],
      ["s","Ja, ich liebe sie! Welche Staffel schaust du?","Sim, eu adoro! Que temporada você está vendo?"],
      ["c","Die erste Staffel. Keine Spoiler, bitte!","A primeira temporada. Sem spoiler, por favor!"],
      ["s","Versprochen! Schaust du auf Deutsch?","Prometido! Você vê em alemão?"],
      ["c","Ja, mit Untertiteln. Sie sprechen sehr schnell.","Sim, com legendas. Eles falam muito rápido."],
      ["s","Das wird besser. Mach am Anfang oft Pause.","Isso melhora. No começo, pause bastante."],
      ["c","Gute Idee! Schauen wir zusammen eine Folge?","Boa ideia! Vamos ver um episódio juntos?"],
      ["s","Gern! Ich bringe Popcorn mit.","Com prazer! Eu levo pipoca."]
    ],
    srcP:SP,
    care:[
      {t:"«Staffel» e «Folge» não são a mesma coisa.",x:"«Die Staffel» é a temporada inteira. «Die Folge» é um episódio só. Exemplo: Staffel 1, Folge 3 = temporada 1, episódio 3.",s:CLA},
      {t:"Palavra comprida? Corte em pedaços.",x:"Zeit (tempo) + Reise (viagem) = Zeitreise. Kleinstadt = klein (pequena) + Stadt (cidade). O último pedaço decide o artigo: die Reise, então die Zeitreise.",s:CLA},
      {t:"«Zeit» é o tempo do relógio.",x:"Para o tempo de chuva e sol, o alemão usa outra palavra: «das Wetter».",s:CLA}
    ],
    cult:[
      {t:"A primeira em alemão da Netflix",x:"«Dark» foi a primeira série original da Netflix feita em alemão. Em 2018, ganhou o prêmio Grimme, dado a programas de TV na Alemanha.",s:W_DARK},
      {t:"Winden existe?",x:"A Winden da série é inventada. Existe um lugar de verdade com esse nome, Winden im Elztal, na Floresta Negra, mas os criadores dizem que não é ele.",s:GOE},
      {t:"As usinas nucleares na vida real",x:"A história passa perto de uma usina nuclear. Na Alemanha real, as três últimas usinas foram desligadas em 15 de abril de 2023.",s:W_NUK}
    ],
    ex:[
      {t:"ver",d:"img:cave",o:["die Höhle","der Wald","die Laterne","der Regen"],why:"É a caverna: «die Höhle».",fr:"die Höhle",pt:"a caverna"},
      {t:"ver",d:"img:forest",o:["der Wald","die Zeit","die Höhle","die Folge"],why:"É a floresta: «der Wald».",fr:"der Wald",pt:"a floresta"},
      {t:"situacao",q:"Uma amiga pergunta: «Worum geht es?». O que ela quer saber?",o:["Do que trata a história.","A que horas começa.","Quanto custa.","Onde fica o cinema."],why:"«Worum geht es?» = é sobre o quê? A resposta começa com «Es geht um…».",fr:"Worum geht es?",pt:"É sobre o quê?"},
      {t:"lacuna",h:"Você já viu dez episódios e terminou a temporada 1.",s:"Ich habe die erste ___ gesehen.",o:["Staffel","Folge","Höhle","Zeit"],why:"Dez episódios formam uma temporada: «die Staffel».",fr:"Ich habe die erste Staffel gesehen.",pt:"Vi a primeira temporada."},
      {t:"ordenar",s:"Ich schaue heute eine neue Serie.",why:"Na frase comum, o verbo («schaue») fica na segunda posição.",pt:"Hoje vou ver uma série nova."},
      {t:"situacao",q:"Um colega vai contar o final. O que você diz?",o:["Keine Spoiler, bitte!","Noch eine Folge?","Worum geht es?","Guten Morgen!"],why:"«Keine Spoiler» = nenhum spoiler.",fr:"Keine Spoiler, bitte!",pt:"Sem spoiler, por favor!"},
      {t:"situacao",q:"No texto que você leu: o que cada família tem?",o:["Um segredo.","Uma lanterna.","Uma bicicleta.","Uma legenda."],why:"«Jede Familie hat ein Geheimnis»: cada família tem um segredo.",fr:"Aber jede Familie hat ein Geheimnis.",pt:"Mas cada família tem um segredo."},
      {t:"cultura",q:"O que é verdade sobre «Dark»?",o:["Foi a primeira série original da Netflix feita em alemão.","Foi filmada em inglês e dublada em alemão.","Conta a vida de uma imperatriz.","Tem só um episódio."],why:"A língua original é o alemão.",src:W_DARK}
    ]
  },{
    id:"kaiserin",off:1,serie:1,t:"Die Kaiserin",pt:"A Imperatriz",who:"Paul",cultT:"A história por trás da série",place:"a série e a imperatriz Elisabeth",
    img:"serie-kaiserin",alt:"Ilustração em aquarela: pátio de um palácio amarelo em Viena, com carruagem e cavalo branco, escadaria de pedra, fonte, roseira e um banco com um leque e uma luva",pins:[[14,40],[30,55],[50,55],[70,40],[86,62],[80,80]],
    intro:"Você viu «Die Kaiserin», sobre a imperatriz Elisabeth da Áustria, a Sisi. Seu amigo Paul quer saber se vale a pena.",
    fic:[["Título original","Die Kaiserin"],["Língua original","alemão"],["Criação","Katharina Eyssen"],["Quando saiu","29/09/2022; 3ª e última temporada em 12/11/2026"],["Tamanho","3 temporadas, 18 episódios"],["Do que trata","Elisabeth, uma duquesa da Baviera de 16 anos, casa com o imperador Franz Joseph e precisa aprender a viver na corte de Viena."]],
    ficS:W_EMP+" Estreia da 3ª temporada: "+SJ,avis:"Na Netflix de Portugal aparece 13+. Não consegui conferir a do Brasil: veja a idade indicada no serviço em que você for assistir.",avisS:NFP,
    legend:[[1,"die Kutsche","a carruagem"],[2,"das Pferd","o cavalo"],[3,"die Treppe","a escadaria"],[4,"das Schloss","o palácio"],[5,"die Rose","a rosa"],[6,"der Fächer","o leque"]],
    words:[
      {a:"die",w:"Kaiserin",pt:"imperatriz",d:"img:crown"},{a:"der",w:"Kaiser",pt:"imperador",d:""},{a:"das",w:"Schloss",pt:"palácio, castelo",d:"img:palace"},{a:"der",w:"Hof",pt:"corte; pátio",d:""},
      {a:"die",w:"Hofdame",pt:"dama da corte",d:""},{a:"die",w:"Hochzeit",pt:"casamento (a festa)",d:""},{a:"die",w:"Kutsche",pt:"carruagem",d:"img:carriage"},{a:"das",w:"Pferd",pt:"cavalo",d:"img:horse"},
      {a:"die",w:"Treppe",pt:"escada",d:"img:stairs"},{a:"der",w:"Fächer",pt:"leque",d:"img:fan"},{a:"das",w:"Kleid",pt:"vestido",d:"img:dress"},{a:"die",w:"Schwester",pt:"irmã",d:""},
      {a:"die",w:"Schwiegermutter",pt:"sogra",d:""},{a:"die",w:"Freiheit",pt:"liberdade",d:""}
    ],
    srcW:GEN,
    phrases:[
      ["Wie findest du die Serie?","O que você acha da série?","Para pedir uma opinião."],
      ["Ich finde sie spannend.","Acho ela emocionante.","«Spannend» é a história que prende."],
      ["Die Kleider sind wunderschön.","Os vestidos são lindos.","Para elogiar."],
      ["Das ist eine wahre Geschichte.","É uma história real.","Quando a série vem de fatos."],
      ["Nicht alles ist wirklich passiert.","Nem tudo aconteceu de verdade.","Para lembrar que é ficção."],
      ["Wer ist deine Lieblingsfigur?","Quem é o seu personagem favorito?","Para continuar a conversa."],
      ["Der Kaiser liebt die Kaiserin.","O imperador ama a imperatriz.","«Der» faz a ação; «die» recebe."],
      ["Ich möchte die nächste Folge sehen.","Quero ver o próximo episódio.","O verbo «sehen» vai para o fim."]
    ],
    txt:[
      ["Die Serie erzählt von Elisabeth von Österreich.","A série fala de Elisabeth da Áustria."],
      ["Elisabeth kommt aus Bayern und ist sechzehn Jahre alt.","Elisabeth vem da Baviera e tem dezesseis anos."],
      ["Der Kaiser soll ihre Schwester heiraten.","O imperador deve se casar com a irmã dela."],
      ["Aber er verliebt sich in Elisabeth.","Mas ele se apaixona por Elisabeth."],
      ["Nach der Hochzeit lebt sie im Schloss in Wien.","Depois do casamento, ela vive no palácio em Viena."],
      ["Dort gibt es viele Regeln.","Lá há muitas regras."],
      ["Elisabeth sucht ihre Freiheit.","Elisabeth busca a sua liberdade."]
    ],
    dlg:[
      ["s","Servus! Hast du am Wochenende etwas gesehen?","Oi! Você viu alguma coisa no fim de semana?"],
      ["c","Ja, «Die Kaiserin». Es geht um Elisabeth von Österreich.","Sim, «Die Kaiserin». É sobre Elisabeth da Áustria."],
      ["s","Ach, Sisi! Wie findest du die Serie?","Ah, a Sisi! O que você acha da série?"],
      ["c","Ich finde sie spannend. Die Kleider sind wunderschön.","Acho emocionante. Os vestidos são lindos."],
      ["s","Ist das eine wahre Geschichte?","É uma história real?"],
      ["c","Ja, aber nicht alles ist wirklich passiert.","É, mas nem tudo aconteceu de verdade."],
      ["s","Wer ist deine Lieblingsfigur?","Quem é o seu personagem favorito?"],
      ["c","Elisabeth! Sie sucht ihre Freiheit.","A Elisabeth! Ela busca a liberdade dela."],
      ["s","Gut, ich schaue heute die erste Folge.","Certo, hoje vou ver o primeiro episódio."]
    ],
    srcP:SP,
    care:[
      {t:"Kaiser, Kaiserin: o «-in» faz o feminino.",x:"Der Kaiser (o imperador), die Kaiserin (a imperatriz). O mesmo acontece em der Freund, die Freundin (o amigo, a amiga).",s:CLA},
      {t:"«Hof» tem dois sentidos.",x:"É o pátio de uma casa e também a corte de um rei. Pela frase você descobre: «am Hof leben» é viver na corte.",s:CLA},
      {t:"«Servus» não se usa em toda parte.",x:"É um cumprimento informal da Áustria e do sul da Alemanha. Serve para chegar e, em muitas regiões, também para ir embora.",s:W_SER}
    ],
    cult:[
      {t:"O casamento de verdade",x:"Elisabeth e Franz Joseph se casaram em Viena, em 24 de abril de 1854. Ela tinha 16 anos. A mãe dele queria que ele escolhesse Helene, a irmã mais velha.",s:W_SIS},
      {t:"Sisi ou Sissi?",x:"O apelido dela se escreve «Sisi». A forma «Sissi», com dois s, aparece no título dos filmes dos anos 1950.",s:W_SIS},
      {t:"O palácio da série não é o de Viena",x:"As cenas externas do palácio de Schönbrunn foram gravadas em outro lugar, o Schloss Weißenstein, na Alemanha.",s:W_EMP}
    ],
    ex:[
      {t:"ver",d:"img:carriage",o:["die Kutsche","das Pferd","die Treppe","das Kleid"],why:"É a carruagem: «die Kutsche».",fr:"die Kutsche",pt:"a carruagem"},
      {t:"ver",d:"img:palace",o:["das Schloss","der Fächer","der Kaiser","die Schwester"],why:"É o palácio: «das Schloss».",fr:"das Schloss",pt:"o palácio"},
      {t:"situacao",q:"Paul pergunta: «Wie findest du die Serie?». Você gostou. O que responde?",o:["Ich finde sie spannend.","Ich komme aus Brasilien.","Auf Wiedersehen!","Was kostet das?"],why:"«Ich finde sie…» = eu acho ela…",fr:"Ich finde sie spannend.",pt:"Acho ela emocionante."},
      {t:"lacuna",h:"O imperador é «der Kaiser». E a imperatriz?",s:"Elisabeth ist die ___.",o:["Kaiserin","Kaiser","Hof","Kutsche"],why:"O «-in» no fim faz o feminino: Kaiser, Kaiserin.",fr:"Elisabeth ist die Kaiserin.",pt:"Elisabeth é a imperatriz."},
      {t:"ordenar",s:"Ich möchte die nächste Folge sehen.",why:"Com «möchte» (quero, gostaria), o outro verbo («sehen») vai para o fim.",pt:"Quero ver o próximo episódio."},
      {t:"situacao",q:"Paul pergunta se tudo na série é verdade. O que você responde?",o:["Nein, nicht alles ist wirklich passiert.","Ja, die Kleider sind wunderschön.","Servus!","Noch eine Folge?"],why:"«Wirklich passiert» = aconteceu de verdade.",fr:"Nicht alles ist wirklich passiert.",pt:"Nem tudo aconteceu de verdade."},
      {t:"situacao",q:"No texto que você leu: com quem o imperador devia se casar?",o:["Com a irmã de Elisabeth.","Com a sogra.","Com uma dama da corte.","Com ninguém."],why:"«Der Kaiser soll ihre Schwester heiraten»: ele deve se casar com a irmã dela.",fr:"Der Kaiser soll ihre Schwester heiraten.",pt:"O imperador deve se casar com a irmã dela."},
      {t:"cultura",q:"Como se escreve o apelido da imperatriz Elisabeth?",o:["Sisi","Lisa","Elsa","Betty"],why:"«Sisi», com um s no meio. «Sissi» é a forma do título dos filmes.",src:W_SIS}
    ]
  },{
    id:"d83",off:1,serie:1,t:"Deutschland 83",pt:"Deutschland 83",who:"Lena",cultT:"A história por trás da série",place:"a série e as duas Alemanhas",
    img:"serie-d83",alt:"Ilustração em aquarela: sala simples de 1983 com televisão antiga, bule de café, mala de couro, telefone de disco e abajur; pela janela, prédios cinzentos e um muro",pins:[[14,40],[45,55],[56,78],[84,56],[92,28],[52,28]],
    intro:"Em 1983 a Alemanha estava dividida em duas. Lena quer conhecer essa história, e você conta sobre «Deutschland 83», uma série de espiões.",
    fic:[["Título original","Deutschland 83"],["Língua original","alemão"],["Criação","Anna Winger e Joerg Winger"],["Quando saiu","2015"],["Tamanho","8 episódios; continua em «Deutschland 86» e «Deutschland 89»"],["Do que trata","Martin, guarda de fronteira da Alemanha Oriental, vira espião na Alemanha Ocidental, com outro nome."]],
    ficS:W_D83,avis:"Não consegui conferir a classificação no Brasil. Veja a idade indicada no serviço em que você for assistir.",avisS:"",
    legend:[[1,"der Fernseher","a televisão"],[2,"die Kaffeekanne","o bule de café"],[3,"der Koffer","a mala"],[4,"das Telefon","o telefone"],[5,"die Lampe","o abajur"],[6,"die Mauer","o muro"]],
    words:[
      {a:"der",w:"Spion",pt:"espião",d:""},{a:"die",w:"Grenze",pt:"fronteira",d:""},{a:"die",w:"Mauer",pt:"muro",d:"img:wall"},{a:"der",w:"Osten",pt:"leste; a Alemanha Oriental",d:""},
      {a:"der",w:"Westen",pt:"oeste; a Alemanha Ocidental",d:""},{a:"der",w:"Auftrag",pt:"missão, tarefa",d:""},{a:"der",w:"Deckname",pt:"codinome",d:""},{a:"der",w:"Koffer",pt:"mala",d:"img:suitcase"},
      {a:"das",w:"Telefon",pt:"telefone",d:"img:phone"},{a:"der",w:"Fernseher",pt:"televisão (o aparelho)",d:""},{a:"der",w:"Brief",pt:"carta",d:"img:envelope"},{a:"die",w:"Zeitung",pt:"jornal",d:"img:newspaper"},
      {a:"die",w:"Angst",pt:"medo",d:""},{a:"der",w:"Frieden",pt:"paz",d:""}
    ],
    srcW:GEN,
    phrases:[
      ["Die Serie spielt im Jahr 1983.","A série se passa em 1983.","«Spielen» também é «passar-se». O ano se lê neunzehnhundertdreiundachtzig."],
      ["Damals gab es zwei deutsche Staaten.","Naquela época havia dois Estados alemães.","«Es gab» = havia."],
      ["Er kommt aus dem Osten.","Ele vem do Leste.","Para dizer de onde alguém é."],
      ["Er arbeitet als Spion.","Ele trabalha como espião.","Profissão com «als», sem artigo."],
      ["Niemand darf das wissen.","Ninguém pode saber disso.","Para falar de um segredo."],
      ["Ich habe das nicht gewusst.","Eu não sabia disso.","Quando você aprende algo novo."],
      ["Das war vor meiner Zeit.","Isso foi antes do meu tempo.","Quando algo aconteceu antes de você nascer."],
      ["Erzähl mir mehr!","Conte mais!","Para mostrar interesse."]
    ],
    txt:[
      ["Die Serie spielt im Jahr 1983.","A série se passa em 1983."],
      ["Damals gibt es zwei deutsche Staaten: die DDR im Osten und die BRD im Westen.","Naquela época há dois Estados alemães: a RDA no leste e a RFA no oeste."],
      ["Martin kommt aus dem Osten und arbeitet an der Grenze.","Martin é do Leste e trabalha na fronteira."],
      ["Er bekommt einen geheimen Auftrag.","Ele recebe uma missão secreta."],
      ["Er geht in den Westen und hat dort einen anderen Namen.","Ele vai para o Oeste e lá tem outro nome."],
      ["Jetzt ist er ein Spion.","Agora ele é um espião."],
      ["Niemand darf das wissen.","Ninguém pode saber disso."]
    ],
    dlg:[
      ["s","Was schaust du gerade?","O que você está vendo?"],
      ["c","«Deutschland 83». Die Serie spielt im Jahr 1983.","«Deutschland 83». A série se passa em 1983."],
      ["s","Das war vor meiner Zeit! Worum geht es?","Isso foi antes do meu tempo! É sobre o quê?"],
      ["c","Es geht um Martin. Er kommt aus dem Osten.","É sobre o Martin. Ele vem do Leste."],
      ["s","Und was macht er?","E o que ele faz?"],
      ["c","Er arbeitet als Spion im Westen.","Ele trabalha como espião no Oeste."],
      ["s","Oh! Hat er keine Angst?","Nossa! Ele não tem medo?"],
      ["c","Doch! Aber niemand darf das wissen.","Tem, sim! Mas ninguém pode saber disso."],
      ["s","Das klingt spannend. Erzähl mir mehr!","Parece emocionante. Conte mais!"]
    ],
    srcP:SP,
    care:[
      {t:"DDR e BRD",x:"DDR é a sigla da Alemanha Oriental (em português, RDA). BRD é a sigla da Alemanha Ocidental (em português, RFA).",s:CLA},
      {t:"«Doch» é um «sim» especial.",x:"Ele responde a uma pergunta com «não». «Hat er keine Angst?» (Ele não tem medo?) «Doch!» (Tem, sim!). Se você disser só «ja», a resposta fica confusa.",s:CLA},
      {t:"Mauer ou Wand?",x:"«Die Mauer» é o muro, do lado de fora. A parede de dentro de casa é «die Wand».",s:CLA}
    ],
    cult:[
      {t:"O Muro de Berlim",x:"A construção começou em 13 de agosto de 1961. A passagem foi aberta em 9 de novembro de 1989, e a Alemanha se reunificou em 3 de outubro de 1990.",s:W_MUR},
      {t:"O café que veio do outro lado",x:"Por volta de 1977, faltou café na Alemanha Oriental: o preço subiu depois de uma safra ruim no Brasil. Pacotes enviados por parentes do Oeste supriam de 20 a 25% do consumo.",s:W_KAF},
      {t:"A Stasi",x:"Era a polícia política da Alemanha Oriental, de 1950 a 1990. O nome vem de «Staatssicherheit», segurança do Estado. Desde os anos 1990, as pessoas podem pedir para ler a própria ficha.",s:W_STA}
    ],
    ex:[
      {t:"ver",d:"img:suitcase",o:["der Koffer","das Telefon","die Zeitung","die Mauer"],why:"É a mala: «der Koffer».",fr:"der Koffer",pt:"a mala"},
      {t:"ver",d:"img:newspaper",o:["die Zeitung","der Brief","der Spion","der Fernseher"],why:"É o jornal: «die Zeitung».",fr:"die Zeitung",pt:"o jornal"},
      {t:"situacao",q:"Lena pergunta: «Hat er keine Angst?» (Ele não tem medo?). Ele tem medo, sim. O que você responde?",o:["Doch!","Nein!","Danke!","Bitte!"],why:"Para dizer «sim» a uma pergunta com «não», o alemão usa «doch».",fr:"Doch!",pt:"Tem, sim!"},
      {t:"lacuna",h:"Martin trabalha em segredo no outro país.",s:"Er arbeitet als ___.",o:["Spion","Koffer","Grenze","Westen"],why:"«Als» + profissão, sem artigo: als Spion.",fr:"Er arbeitet als Spion.",pt:"Ele trabalha como espião."},
      {t:"ordenar",s:"Damals gab es zwei deutsche Staaten.",why:"A frase começa com «damals», e o verbo («gab») continua na segunda posição.",pt:"Naquela época havia dois Estados alemães."},
      {t:"situacao",q:"A história aconteceu antes de você nascer. O que você diz?",o:["Das war vor meiner Zeit.","Niemand darf das wissen.","Er kommt aus dem Osten.","Keine Spoiler, bitte!"],why:"«Vor meiner Zeit» = antes do meu tempo.",fr:"Das war vor meiner Zeit.",pt:"Isso foi antes do meu tempo."},
      {t:"situacao",q:"No texto que você leu: onde Martin trabalha no começo?",o:["Na fronteira.","Num jornal.","Numa padaria.","Num palácio."],why:"«Er arbeitet an der Grenze»: ele trabalha na fronteira.",fr:"Martin arbeitet an der Grenze.",pt:"Martin trabalha na fronteira."},
      {t:"cultura",q:"Quando a passagem pelo Muro de Berlim foi aberta?",o:["Em 9 de novembro de 1989.","Em 13 de agosto de 1961.","Em 24 de abril de 1854.","Em 1º de dezembro de 2017."],why:"Em 13/08/1961 a construção começou; em 09/11/1989 a passagem abriu.",src:W_MUR}
    ]
  }]};
})();
