/* Cenas do dia a dia em alemão, etapa 2 (v1.106): 14 cenas, no formato de CENAS (cenas.js, que junta window.CENAS_DE a CENAS.de).
   Fatos: só de páginas abertas (fonte em cada item). Frases, diálogos e explicações de língua: Claude, sem fonte conferida.
   Atalhos: V = ver o desenho, L = lacuna, S = situação, O = ordenar, C = cultura; a primeira opção é sempre a certa (o app embaralha). */
(function(){
  const CL="Escrito por Claude, sem fonte conferida.";
  const SW="Gênero dos substantivos conferido no Wikcionário em alemão, pelo pacote german-nouns 1.2.5, em 27/12/2026 (em palavras compostas que não estão lá, como Kinderpunsch, vale o gênero do último pedaço). As traduções são de Claude, sem fonte conferida.";
  const SP="Frases e diálogo: escritos por Claude, sem fonte conferida.";
  const F=(quem,titulo,site)=>"Conferido: "+quem+", «"+titulo+"» ("+site+"), página aberta em 27/12/2026.";
  const WP=(t)=>F("Wikipédia em inglês",t,"en.wikipedia.org");
  const S_STA=WP("Stammtisch"),S_VIK=WP("Viktualienmarkt"),S_TIM=WP("Date and time notation in Europe"),S_UB=WP("Berlin U-Bahn"),S_AMP=WP("Ampelmännchen"),S_DES=WP("Peter Desaga");
  const S_SPA=F("IamExpat","10 facts about Spargelzeit AKA asparagus season","iamexpat.de");
  const S_TUT=F("Verbraucherzentrale (defesa do consumidor)","Plastiktüten-Verbot","verbraucherzentrale.de");
  const S_PFA=F("Universidade de Wuppertal","Bottle deposit system in Germany","uni-wuppertal.de");
  const S_KOE="Conferido: Wikipédia em inglês, «Köln Hauptbahnhof» (lida pelo espelho wikiwand.com), página aberta em 27/12/2026.";
  const S_RES=F("Deutsche Bahn","Seat reservation on long-distance services","int.bahn.de");
  const S_UMT=F("Verbraucherzentrale Hamburg (defesa do consumidor)","Umtausch und Rückgabe: Welche Rechte habe ich?","vzhh.de");
  const S_BVG=F("BVG (transporte de Berlim)","FAQ tourists","bvg.de");
  const S_MEL=F("Haufe","Meldepflicht in Beherbergungsstätten","haufe.de");
  const S_BEH=F("Prefeitura de Dresden","Information on the accommodation tax","dresden.de");
  const S_ADA=F("ADAC (automóvel clube alemão)","Fußgänger im Straßenverkehr: Diese Regeln gelten","adac.de");
  const S_NOT=F("aponet.de","Notdienstgebühr in der Apotheke","aponet.de");
  const S_116=F("Ministério da Saúde da Alemanha","Medizinische Hilfe rund um die Uhr","bundesgesundheitsministerium.de");
  const S_MED=F("gesund.bund.de, portal de saúde do governo alemão","Medication with and without a prescription","gesund.bund.de");
  const S_FLU=F("Aeroporto de Frankfurt","FAQ Hand Luggage","frankfurt-airport.com");
  const S_FRA="Conferido: Wikipédia em inglês, «Frankfurt Airport» (lida pelo espelho wikiwand.com), página aberta em 27/12/2026.";
  const S_LUF=F("The Local Germany","German word of the day: Lüften","thelocal.de, 13/05/2022");
  const S_WG=F("deutschland.de","Way of life: Germany, cellar, cleaning week, no kitchen","deutschland.de");
  const S_NOTE=F("How to Germany","Grades","how-to-germany.com");
  const S_SCH=F("Make it in Germany, portal do governo alemão","School system","make-it-in-germany.com");
  const S_FIS=F("Science History Institute","Otto Hahn, Lise Meitner, and Fritz Strassmann","sciencehistory.org");
  const S_GEB=F("site do Exército dos EUA, texto para famílias que moram na Alemanha","Celebrating the big day, German style","army.mil");
  const S_FOL=F("USC, arquivo de folclore","No Early Birthday Wishes in Germany","folklore.usc.edu; é o relato de uma pessoa");
  const S_STR=F("Prefeitura de Dresden","Striezelmarkt","dresden.de");
  const S_TAS=F("Correctiv","Darf man Glühweintassen trotz Pfand vom Weihnachtsmarkt mitnehmen?","correctiv.org, 15/12/2023");
  const S_DAT=F("Universidade Leuphana de Lüneburg","The first date: the man almost always pays","leuphana.de, 18/08/2025");

  const W=(s,pt,d)=>{const m=s.match(/^(der|die|das) (.+)$/);return {a:m?m[1]:"",w:m?m[2]:s,pt:pt,d:d?"img:"+d:""};};
  const V=(d,o,pt)=>({t:"ver",d:"img:"+d,o:o,why:"O desenho mostra: «"+o[0]+"».",fr:o[0],pt:pt});
  const L=(s,o,why,pt,h)=>Object.assign({t:"lacuna",s:s,o:o,why:why,fr:s.replace("___",o[0]),pt:pt},h?{h:h}:{});
  const S=(q,o,why,pt,fr)=>({t:"situacao",q:q,o:o,why:why,fr:fr||o[0],pt:pt}); /* fr: a frase em alemão a ouvir, quando as opções estão em português */
  const O=(s,why,pt)=>({t:"ordenar",s:s,why:why,pt:pt});
  const C=(q,o,why,src)=>({t:"cultura",q:q,o:o,why:why,src:src});
  const D=o=>Object.assign({cultT:"O que muda na Alemanha",place:"a Alemanha",srcW:SW,srcP:SP},o);

  window.CENAS_DE=[
  D({id:"gasthaus",t:"Im Wirtshaus",pt:"No restaurante",who:"Garçonete",
    intro:"É hora do almoço em Munique. Você entra num restaurante tradicional, com mesa reservada, e pede um prato típico.",
    words:[W("das Restaurant","restaurante"),W("die Vorspeise","entrada"),W("das Hauptgericht","prato principal"),W("die Suppe","sopa","soup"),W("der Schweinebraten","assado de porco"),W("der Knödel","bolinho cozido, de pão ou batata"),W("das Rotkraut","repolho roxo"),W("der Salat","salada","salad"),W("der Apfelstrudel","strudel de maçã"),W("der Teller","prato (a louça)","plate"),W("die Gabel","garfo","fork"),W("das Messer","faca","knife"),W("der Löffel","colher","spoon"),W("die Beilage","acompanhamento")],
    phrases:[
      ["Ich habe einen Tisch reserviert.","Eu reservei uma mesa.","Ao chegar."],
      ["Auf den Namen Souza.","No nome Souza.","Para dizer em que nome está a reserva."],
      ["Was empfehlen Sie?","O que a senhora recomenda?","Quando você não sabe o que escolher."],
      ["Ich nehme den Schweinebraten mit Knödel.","Vou querer o assado de porco com Knödel.","Para pedir o prato."],
      ["Ich esse kein Fleisch.","Eu não como carne.","Para avisar antes de pedir."],
      ["Haben Sie etwas Vegetarisches?","Vocês têm algo vegetariano?","Para pedir outra opção."],
      ["Es hat sehr gut geschmeckt.","Estava muito gostoso.","Quando perguntam se você gostou."],
      ["Ich bin satt, danke.","Estou satisfeito(a), obrigado(a).","Para recusar mais comida."],
      ["Ich möchte bitte zahlen.","Eu gostaria de pagar, por favor.","Para pedir a conta."]],
    dlg:[
      ["s","Grüß Gott! Haben Sie reserviert?","Olá! O senhor ou a senhora reservou?"],
      ["c","Ja, ich habe einen Tisch reserviert. Auf den Namen Souza.","Sim, eu reservei uma mesa. No nome Souza."],
      ["s","Hier am Fenster, bitte. Wissen Sie schon, was Sie möchten?","Aqui na janela, por favor. Já sabe o que deseja?"],
      ["c","Noch nicht. Was empfehlen Sie?","Ainda não. O que a senhora recomenda?"],
      ["s","Der Schweinebraten ist heute sehr gut.","O assado de porco está muito bom hoje."],
      ["c","Gut, ich nehme den Schweinebraten mit Knödel.","Está bem, vou querer o assado de porco com Knödel."],
      ["s","So, hat es Ihnen geschmeckt?","Então, o senhor ou a senhora gostou?"],
      ["c","Ja, es hat sehr gut geschmeckt. Ich möchte bitte zahlen.","Sim, estava muito gostoso. Eu gostaria de pagar, por favor."],
      ["s","Gern, ich bringe die Rechnung.","Claro, eu trago a conta."]],
    care:[
      {t:"«Grüß Gott» é só «olá».",x:"Na Baviera e na Áustria se ouve «Grüß Gott» como cumprimento comum em loja e restaurante. Pode responder «Grüß Gott» ou «Guten Tag».",s:CL},
      {t:"«Ich nehme» para pedir.",x:"Literalmente é «eu pego»: ich nehme den Salat = vou querer a salada. É normal e educado. «Ich will» (eu quero) soa mal-educado num pedido.",s:CL},
      {t:"«Das Menü» não é o cardápio.",x:"«Das Menü» é uma refeição de preço fixo, com vários pratos. O cardápio é «die Speisekarte».",s:CL}],
    cult:[
      {t:"A mesa dos fregueses",x:"«Stammtisch» é o encontro regular de um grupo e também a mesa, quase sempre grande e redonda, onde ele se reúne. Por tradição, uma placa avisa que ela é reservada aos fregueses de sempre.",s:S_STA},
      {t:"Ser convidado era uma honra",x:"Na segunda metade do século 19, chamar um desconhecido para sentar no Stammtisch era sinal de grande consideração. Hoje a ideia ligada a ele é mais de comunidade e interesses em comum.",s:S_STA}],
    ex:[
      V("fork",["die Gabel","das Messer","der Löffel","der Teller"],"o garfo"),
      V("soup",["die Suppe","der Salat","die Beilage","der Löffel"],"a sopa"),
      L("Ich nehme ___ Schweinebraten.",["den","der","das","dem"],"«Schweinebraten» é masculino (der). Como é a coisa pedida, «der» vira «den».","Vou querer o assado de porco."),
      S("Você chega e tem uma reserva. O que diz?",["Ich habe einen Tisch reserviert.","Ich bin satt, danke.","Ich möchte bitte zahlen.","Es hat sehr gut geschmeckt."],"«Reserviert» = reservado. A frase diz que você já reservou a mesa.","Eu reservei uma mesa."),
      S("Você não sabe o que pedir. O que pergunta?",["Was empfehlen Sie?","Hat es Ihnen geschmeckt?","Haben Sie reserviert?","Wie viel Uhr ist es?"],"«Empfehlen» = recomendar.","O que a senhora recomenda?"),
      O("Ich möchte bitte zahlen.","«Möchte» vem logo depois de «ich», e o outro verbo («zahlen», pagar) vai para o fim.","Eu gostaria de pagar, por favor."),
      S("A garçonete oferece mais comida, mas você já comeu bastante. O que responde?",["Ich bin satt, danke.","Ich esse kein Fleisch.","Auf den Namen Souza.","Was empfehlen Sie?"],"«Satt» = satisfeito, sem fome.","Estou satisfeito(a), obrigado(a)."),
      C("Você vê uma mesa grande com a placa «Stammtisch». O que ela quer dizer?",["A mesa é reservada para um grupo que se reúne sempre ali.","É a mesa mais barata do restaurante.","É a mesa onde se paga a conta.","É a mesa para quem come sozinho."],"«Stammtisch» é a mesa dos fregueses de sempre.",S_STA)]}),

  D({id:"wochenmarkt",t:"Auf dem Markt",pt:"Na feira",who:"Feirante",
    intro:"É uma manhã de maio em Munique. Você vai à feira ao ar livre comprar aspargos, morangos e batatas.",
    words:[W("der Markt","mercado, feira","market"),W("der Marktstand","barraca de feira"),W("der Spargel","aspargo"),W("die Erdbeere","morango","strawberry"),W("die Kartoffel","batata","potato"),W("der Apfel","maçã","apple"),W("die Karotte","cenoura","carrot"),W("die Tomate","tomate","tomato"),W("die Gurke","pepino","cucumber"),W("die Zwiebel","cebola","onion"),W("das Pfund","meio quilo (500 g)"),W("das Kilo","quilo"),W("der Korb","cesta","basket"),W("der Verkäufer","vendedor")],
    phrases:[
      ["Wer ist der Nächste, bitte?","Quem é o próximo, por favor?","É o feirante quem pergunta."],
      ["Ein Pfund Spargel, bitte.","Meio quilo de aspargos, por favor.","«Ein Pfund» são 500 gramas."],
      ["Ein Kilo Kartoffeln, bitte.","Um quilo de batatas, por favor.","Para pedir por peso."],
      ["Woher kommen die Erdbeeren?","De onde vêm os morangos?","Para saber a origem."],
      ["Darf ich probieren?","Posso provar?","Antes de comprar."],
      ["Was kostet ein Kilo?","Quanto custa um quilo?","Para saber o preço por quilo."],
      ["Darf es noch etwas sein?","Deseja mais alguma coisa?","É o feirante quem pergunta."],
      ["Das ist alles, danke.","É só isso, obrigado(a).","Quando você terminou."],
      ["Ich habe einen Korb dabei.","Eu trouxe uma cesta.","Para não precisar de sacola."]],
    dlg:[
      ["s","Wer ist der Nächste, bitte?","Quem é o próximo, por favor?"],
      ["c","Ich! Ein Pfund Spargel, bitte.","Eu! Meio quilo de aspargos, por favor."],
      ["s","Gern. Darf es noch etwas sein?","Claro. Deseja mais alguma coisa?"],
      ["c","Ja. Woher kommen die Erdbeeren?","Sim. De onde vêm os morangos?"],
      ["s","Aus der Region, ganz frisch. Möchten Sie probieren?","Daqui da região, fresquinhos. Quer provar?"],
      ["c","Sehr gern! Mmh, die sind süß. Ein Kilo, bitte.","Quero, sim! Hum, são doces. Um quilo, por favor."],
      ["s","Brauchen Sie eine Tüte?","Precisa de uma sacola?"],
      ["c","Nein, danke, ich habe einen Korb dabei. Was macht das zusammen?","Não, obrigado(a), eu trouxe uma cesta. Quanto dá tudo?"],
      ["s","Zusammen vierzehn Euro fünfzig, bitte.","Tudo junto, catorze euros e cinquenta, por favor."]],
    care:[
      {t:"«Ein Pfund» = 500 gramas.",x:"Na feira, «ein Pfund» quer dizer meio quilo. Não é a libra inglesa (cerca de 454 g). Na dúvida, peça em gramas: «fünfhundert Gramm».",s:CL},
      {t:"Depois do número, o peso não vai para o plural.",x:"Zwei Kilo Kartoffeln, drei Pfund Äpfel: «Kilo» e «Pfund» ficam iguais. Quem vai para o plural é o alimento.",s:CL},
      {t:"Leve a sua sacola.",x:"Desde 1º de janeiro de 2022 as sacolas plásticas leves, com menos de 0,05 mm, são proibidas nas lojas alemãs. As fininhas para fruta e verdura ainda são permitidas.",s:S_TUT}],
    cult:[
      {t:"Tempo de aspargo",x:"«Spargelzeit» é a temporada do aspargo. Começa por volta do início de abril e termina em 24 de junho, para a planta se recuperar. O branco cresce coberto de terra, sem luz, e por isso não fica verde.",s:S_SPA},
      {t:"O Viktualienmarkt, em Munique",x:"Foi criado por decreto do rei Maximiliano I em 2 de maio de 1807, porque a praça antiga (hoje Marienplatz) ficou pequena. Tem cerca de 140 barracas e lojas e fecha aos domingos e feriados.",s:S_VIK}],
    ex:[
      V("strawberry",["die Erdbeere","die Karotte","der Apfel","die Tomate"],"o morango"),
      V("potato",["die Kartoffel","die Zwiebel","die Gurke","der Korb"],"a batata"),
      S("Você quer 500 gramas de aspargos. O que pede?",["Ein Pfund Spargel, bitte.","Zwei Kilo Spargel, bitte.","Ein Pfund Karotten, bitte.","Darf ich probieren?"],"«Ein Pfund» = 500 g.","Meio quilo de aspargos, por favor."),
      L("Woher ___ die Erdbeeren?",["kommen","kommt","kommst","komme"],"«Die Erdbeeren» é plural (eles): o verbo fica «kommen».","De onde vêm os morangos?"),
      O("Ich habe einen Korb dabei.","«Dabei haben» = ter consigo. «Dabei» vai para o fim da frase.","Eu trouxe uma cesta."),
      S("Você quer experimentar um morango antes de comprar. O que pergunta?",["Darf ich probieren?","Was kostet ein Kilo?","Darf es noch etwas sein?","Wer ist der Nächste, bitte?"],"«Darf ich…?» = posso…? «Probieren» = provar.","Posso provar?"),
      S("O feirante pergunta: «Darf es noch etwas sein?». Você já tem tudo. O que responde?",["Das ist alles, danke.","Ein Kilo Kartoffeln, bitte.","Woher kommen die Erdbeeren?","Guten Appetit!"],"«Das ist alles» = é só isso.","É só isso, obrigado(a)."),
      C("Por que o aspargo da feira é branco?",["Porque cresce coberto de terra, sem luz.","Porque é lavado com leite.","Porque é importado.","Porque é colhido no inverno."],"Sem luz não se forma a clorofila, que deixa a planta verde.",S_SPA)]}),

  D({id:"bahnhof",t:"Am Bahnhof",pt:"Na estação de trem",who:"Atendente",
    intro:"Você está na estação central de Colônia e quer ir de trem para Berlim. Compra a passagem e pergunta de que plataforma o trem sai.",
    words:[W("der Bahnhof","estação de trem","station"),W("der Zug","trem","train"),W("das Gleis","via, plataforma (o número que você procura)"),W("der Bahnsteig","plataforma (onde se espera)"),W("die Fahrkarte","passagem","ticket"),W("der Fahrkartenautomat","máquina de passagens"),W("die Uhr","relógio","clock"),W("der Koffer","mala","suitcase"),W("der Fahrplan","quadro de horários"),W("die Abfahrt","partida"),W("die Ankunft","chegada"),W("die Verspätung","atraso"),W("der Sitzplatz","lugar para sentar"),W("die Reservierung","reserva")],
    phrases:[
      ["Eine Fahrkarte nach Berlin, bitte.","Uma passagem para Berlim, por favor.","No balcão."],
      ["Einfach oder hin und zurück?","Só ida ou ida e volta?","É o atendente quem pergunta."],
      ["Wann fährt der nächste Zug?","Quando sai o próximo trem?","Para saber o horário."],
      ["Von welchem Gleis fährt der Zug?","De que plataforma sai o trem?","Para achar o lugar certo."],
      ["Muss ich umsteigen?","Preciso trocar de trem?","Para saber se há baldeação."],
      ["Wie spät ist es?","Que horas são?","Para perguntar as horas."],
      ["Es ist halb neun.","São oito e meia.","Atenção: não é nove e meia."],
      ["Der Zug hat zehn Minuten Verspätung.","O trem está dez minutos atrasado.","Aviso comum na plataforma."],
      ["Ist dieser Platz reserviert?","Este lugar está reservado?","Antes de se sentar no trem."]],
    dlg:[
      ["s","Guten Morgen! Wohin möchten Sie?","Bom dia! Para onde deseja ir?"],
      ["c","Guten Morgen! Eine Fahrkarte nach Berlin, bitte.","Bom dia! Uma passagem para Berlim, por favor."],
      ["s","Einfach oder hin und zurück?","Só ida ou ida e volta?"],
      ["c","Einfach, bitte. Wann fährt der nächste Zug?","Só ida, por favor. Quando sai o próximo trem?"],
      ["s","Um halb neun. Möchten Sie einen Sitzplatz reservieren?","Às oito e meia. Quer reservar um lugar?"],
      ["c","Ja, gern. Muss ich umsteigen?","Sim, por favor. Preciso trocar de trem?"],
      ["s","Nein, der Zug fährt direkt.","Não, o trem é direto."],
      ["c","Von welchem Gleis fährt der Zug?","De que plataforma sai o trem?"],
      ["s","Von Gleis vier. Gute Reise!","Da plataforma quatro. Boa viagem!"]],
    care:[
      {t:"«Halb neun» é 8h30.",x:"O alemão conta a metade que falta para a hora seguinte: halb neun = meia hora antes das nove. Halb zwei = 1h30. Esse jeito vale no país todo.",s:S_TIM},
      {t:"«Viertel» muda com a região.",x:"14h45 pode ser «Viertel vor drei» (quinze para as três) ou «drei viertel drei» (três quartos do caminho até as três), comum no leste. Se confundir, pergunte a hora em números: «Vierzehn Uhr fünfundvierzig?».",s:S_TIM},
      {t:"A passagem não garante lugar.",x:"Nos trens de longa distância (ICE, IC, EC), reservar o lugar é opcional na maioria das viagens e se paga à parte. Sem reserva, procure um lugar livre.",s:S_RES}],
    cult:[
      {t:"O relógio de 24 horas",x:"Na escrita, a Alemanha usa quase sempre o relógio de 24 horas: 18:30 Uhr. Na conversa, muita gente usa o de 12: halb sieben. A data vai em dia, mês e ano, com pontos: 15.04.2026.",s:S_TIM},
      {t:"A estação ao lado da catedral",x:"A estação central de Colônia fica do lado da catedral da cidade. A primeira foi aberta em 5 de dezembro de 1859. Passam por ela cerca de 280 mil viajantes num dia comum.",s:S_KOE}],
    ex:[
      V("suitcase",["der Koffer","die Uhr","der Fahrplan","die Fahrkarte"],"a mala"),
      V("train",["der Zug","der Bahnsteig","das Gleis","die Abfahrt"],"o trem"),
      S("O trem sai «um halb neun». A que horas você precisa estar lá?",["Um 8:30 Uhr","Um 9:30 Uhr","Um 9:00 Uhr","Um 8:00 Uhr"],"«Halb neun» = meia hora antes das nove.","Às 8h30"),
      L("Von welchem ___ fährt der Zug?",["Gleis","Koffer","Uhr","Verspätung"],"«Das Gleis» é a via, com o número que você procura na estação.","De que plataforma sai o trem?"),
      O("Wann fährt der nächste Zug?","Na pergunta com «wann», o verbo vem em segundo lugar, antes do sujeito.","Quando sai o próximo trem?"),
      S("Você quer só a ida. O que responde a «Einfach oder hin und zurück?»?",["Einfach, bitte.","Hin und zurück, bitte.","Von Gleis vier.","Um halb neun."],"«Einfach» = só ida. «Hin und zurück» = ida e volta.","Só ida, por favor."),
      S("Você quer saber se vai precisar trocar de trem. O que pergunta?",["Muss ich umsteigen?","Wie spät ist es?","Ist dieser Platz reserviert?","Wohin möchten Sie?"],"«Umsteigen» = trocar de trem, fazer baldeação.","Preciso trocar de trem?"),
      C("Você comprou uma passagem de ICE sem reserva. O que isso quer dizer?",["Posso viajar, mas não tenho um lugar garantido.","Não posso entrar no trem.","Tenho de viajar em pé.","Meu lugar é sempre o número 1."],"A reserva de lugar é opcional na maioria das viagens e se paga à parte.",S_RES)]}),

  D({id:"kleidung",t:"Im Modegeschäft",pt:"Na loja de roupas",who:"Vendedora",
    intro:"Faz frio em Hamburgo e você precisa de um casaco. Entra numa loja, pede o seu tamanho e experimenta.",
    words:[W("die Jacke","jaqueta, casaco curto"),W("der Mantel","casaco comprido","coat"),W("die Hose","calça","trousers"),W("das Kleid","vestido","dress"),W("das Hemd","camisa","shirt"),W("der Pullover","suéter","sweater"),W("der Schal","cachecol","scarf"),W("der Schuh","sapato","shoe"),W("die Größe","tamanho"),W("die Farbe","cor"),W("die Umkleidekabine","provador"),W("der Spiegel","espelho","mirror"),W("der Umtausch","troca (de uma compra)"),W("das Angebot","oferta, promoção")],
    phrases:[
      ["Ich schaue mich nur um, danke.","Só estou olhando, obrigado(a).","Quando a vendedora oferece ajuda."],
      ["Ich suche eine warme Jacke.","Estou procurando um casaco quente.","Para dizer o que você quer."],
      ["Haben Sie das in Größe achtunddreißig?","Vocês têm isto no tamanho 38?","Para pedir o seu tamanho."],
      ["Kann ich das anprobieren?","Posso experimentar?","Para usar o provador."],
      ["Wo ist die Umkleidekabine?","Onde fica o provador?","Para achar o provador."],
      ["Die Jacke ist mir zu groß.","O casaco está grande para mim.","Quando não serve."],
      ["Haben Sie das auch in Blau?","Vocês têm isto em azul também?","Para pedir outra cor."],
      ["Die Jacke passt gut.","O casaco serve bem.","Quando o tamanho está certo."],
      ["Kann ich das umtauschen?","Posso trocar isto?","Pergunte antes de pagar."]],
    dlg:[
      ["s","Guten Tag! Kann ich Ihnen helfen?","Boa tarde! Posso ajudar?"],
      ["c","Ja, bitte. Ich suche eine warme Jacke.","Sim, por favor. Estou procurando um casaco quente."],
      ["s","Welche Größe haben Sie?","Qual é o seu tamanho?"],
      ["c","Größe achtunddreißig. Haben Sie das auch in Blau?","Tamanho 38. Vocês têm isto em azul também?"],
      ["s","Ja, hier ist sie in Blau.","Sim, aqui está em azul."],
      ["c","Schön! Kann ich das anprobieren?","Que bonito! Posso experimentar?"],
      ["s","Natürlich, die Umkleidekabine ist dort hinten.","Claro, o provador fica ali atrás."],
      ["c","Die Jacke passt gut. Kann ich das umtauschen?","O casaco serve bem. Posso trocar isto?"],
      ["s","Ja, innerhalb von vierzehn Tagen, mit Kassenbon.","Sim, em até catorze dias, com o recibo."]],
    care:[
      {t:"«Passen» e «stehen» não são iguais.",x:"«Die Jacke passt mir» = serve, o tamanho está certo. «Die Jacke steht mir» = fica bem em mim, combina comigo.",s:CL},
      {t:"«Die Hose» é singular.",x:"Em português dizemos «as calças» ou «a calça». Em alemão, uma peça é sempre «die Hose». «Die Hosen» são várias.",s:CL},
      {t:"«Zu» antes do adjetivo = demais.",x:"Zu groß = grande demais. Zu klein = pequeno demais. Zu teuer = caro demais.",s:CL}],
    cult:[
      {t:"Trocar porque não gostou",x:"Na Alemanha não existe direito legal de trocar uma roupa comprada na loja só porque você mudou de ideia. A troca é uma gentileza, e a loja define as condições, por exemplo dar só um vale.",s:S_UMT},
      {t:"Com defeito é diferente",x:"Se a peça tem defeito, a loja precisa resolver: aí o cliente tem direitos por lei. Por isso, pergunte sobre a troca antes de pagar.",s:S_UMT}],
    ex:[
      V("sweater",["der Pullover","das Hemd","die Hose","der Schuh"],"o suéter"),
      V("dress",["das Kleid","der Mantel","der Schal","die Jacke"],"o vestido"),
      S("Você só quer olhar, sem ajuda. O que diz à vendedora?",["Ich schaue mich nur um, danke.","Ich suche eine warme Jacke.","Wo ist die Umkleidekabine?","Die Jacke passt gut."],"«Sich umschauen» = dar uma olhada. «Nur» = só.","Só estou olhando, obrigado(a)."),
      L("Die Jacke ist mir ___ groß.",["zu","so","mit","auf"],"«Zu groß» = grande demais.","O casaco está grande para mim.","O casaco não serve: sobra pano."),
      O("Kann ich das anprobieren?","O verbo «kann» vem primeiro na pergunta, e «anprobieren» (experimentar) vai para o fim.","Posso experimentar?"),
      S("Você gostou do casaco, mas prefere outra cor. O que pergunta?",["Haben Sie das auch in Blau?","Haben Sie das in Größe achtunddreißig?","Kann ich das umtauschen?","Welche Größe haben Sie?"],"«Auch in Blau» = também em azul.","Vocês têm isto em azul também?"),
      S("O tamanho está certo. O que você diz?",["Die Jacke passt gut.","Die Jacke ist mir zu groß.","Ich schaue mich nur um, danke.","Wo ist die Umkleidekabine?"],"«Passen» = servir (de tamanho).","O casaco serve bem."),
      C("Você comprou um casaco numa loja em Hamburgo e, em casa, não gostou da cor. O que vale?",["A loja decide se troca: não é um direito por lei.","A loja é obrigada a devolver o dinheiro em 30 dias.","É proibido trocar roupa na Alemanha.","Só turista pode trocar."],"Sem defeito, a troca na loja é uma gentileza do comerciante.",S_UMT)]}),

  D({id:"ubahn",t:"In der U-Bahn",pt:"No metrô",who:"Passageira",
    intro:"Você está na estação Alexanderplatz, em Berlim, e quer ir de metrô até a Ilha dos Museus.",
    words:[W("die U-Bahn","metrô","subway"),W("die Station","estação (de metrô)"),W("die Linie","linha"),W("die Richtung","direção, sentido"),W("die Haltestelle","ponto, parada"),W("die Einzelfahrkarte","bilhete de uma viagem"),W("die Tageskarte","bilhete para o dia todo"),W("der Automat","máquina"),W("der Entwerter","máquina que carimba o bilhete"),W("der Eingang","entrada"),W("der Ausgang","saída"),W("die Rolltreppe","escada rolante"),W("der Fahrgast","passageiro"),W("die Kontrolle","fiscalização")],
    phrases:[
      ["Wie komme ich zur Museumsinsel?","Como eu chego à Ilha dos Museus?","Para pedir o caminho."],
      ["Welche Linie fährt dorthin?","Que linha vai até lá?","Para saber a linha."],
      ["Nehmen Sie die U5 Richtung Hauptbahnhof.","Pegue a U5 no sentido Hauptbahnhof.","A direção é o nome da última estação."],
      ["Wie viele Stationen sind es?","São quantas estações?","Para saber quando descer."],
      ["Wo kann ich eine Fahrkarte kaufen?","Onde posso comprar um bilhete?","Para achar a máquina."],
      ["Wo muss ich aussteigen?","Onde eu tenho de descer?","Para saber a parada."],
      ["Steigen Sie hier aus?","O senhor ou a senhora desce aqui?","Para conseguir passar até a porta."],
      ["Die Fahrkarten, bitte!","Os bilhetes, por favor!","É o fiscal quem diz."],
      ["Zurückbleiben, bitte!","Afastem-se, por favor!","Aviso quando as portas vão fechar."]],
    dlg:[
      ["c","Entschuldigung, wie komme ich zur Museumsinsel?","Com licença, como eu chego à Ilha dos Museus?"],
      ["s","Das ist einfach. Nehmen Sie die U5 Richtung Hauptbahnhof.","É fácil. Pegue a U5 no sentido Hauptbahnhof."],
      ["c","Wie viele Stationen sind es?","São quantas estações?"],
      ["s","Nur zwei. Sie steigen an der Station Museumsinsel aus.","Só duas. O senhor ou a senhora desce na estação Museumsinsel."],
      ["c","Und wo kann ich eine Fahrkarte kaufen?","E onde posso comprar um bilhete?"],
      ["s","Dort am Automaten. Vergessen Sie nicht, die Fahrkarte zu entwerten!","Ali na máquina. Não se esqueça de validar o bilhete!"],
      ["c","Danke! Und wo ist der Eingang?","Obrigado(a)! E onde é a entrada?"],
      ["s","Hier links, die Rolltreppe runter.","Aqui à esquerda, descendo a escada rolante."],
      ["c","Vielen Dank für Ihre Hilfe!","Muito obrigado(a) pela ajuda!"]],
    care:[
      {t:"Comprar não basta: valide.",x:"Em Berlim, o bilhete de papel precisa ser carimbado nas caixas amarelas ou vermelhas. O bilhete do aplicativo precisa ser ativado antes da viagem.",s:S_BVG},
      {t:"«Einsteigen, aussteigen, umsteigen»",x:"Einsteigen = entrar no trem. Aussteigen = descer. Umsteigen = trocar de linha. Na frase, o começo da palavra vai para o fim: «Ich steige hier aus».",s:CL},
      {t:"Do aeroporto, a zona muda.",x:"Berlim tem as zonas A (centro), B (até o limite da cidade) e C (arredores). O aeroporto BER fica na zona C: para ir ao centro, o bilhete é o ABC.",s:S_BVG}],
    cult:[
      {t:"Quase sem catraca",x:"O metrô de Berlim funciona na confiança: há poucas catracas. Mas fiscais conferem os bilhetes dentro do trem, e a multa por viajar sem bilhete é de € 60, segundo a página.",s:S_UB},
      {t:"Estações-fantasma",x:"O metrô de Berlim abriu em 1902. Depois do Muro, em 1961, alguns trens do lado ocidental passavam sem parar pelas estações de Berlim Oriental, vigiadas por guardas: as «Geisterbahnhöfe».",s:S_UB}],
    ex:[
      V("subway",["die U-Bahn","die Rolltreppe","der Automat","der Ausgang"],"o metrô"),
      S("A placa diz «Ausgang». O que você acha ali?",["A saída","A entrada","A máquina de bilhetes","A escada rolante"],"«Aus» = para fora. «Der Eingang» é a entrada.","a saída","der Ausgang"),
      L("Wie komme ich ___ Museumsinsel?",["zur","zum","nach","in"],"«Zu» + «der» = «zur», porque «die Insel» é feminino.","Como eu chego à Ilha dos Museus?"),
      S("Você quer saber em que estação descer. O que pergunta?",["Wo muss ich aussteigen?","Wo kann ich eine Fahrkarte kaufen?","Wie viel kostet das?","Welche Größe haben Sie?"],"«Aussteigen» = descer.","Onde eu tenho de descer?"),
      O("Wie viele Stationen sind es?","«Wie viele» = quantos(as), com coisas que se contam.","São quantas estações?"),
      S("O trem está cheio e você precisa chegar à porta. O que pergunta a quem está na frente?",["Steigen Sie hier aus?","Zurückbleiben, bitte!","Die Fahrkarten, bitte!","Welche Linie fährt dorthin?"],"É o jeito comum de avisar que você quer descer.","O senhor ou a senhora desce aqui?"),
      S("Um homem entra no vagão e diz: «Die Fahrkarten, bitte!». O que você faz?",["Mostro o meu bilhete.","Compro um bilhete dele.","Desço na próxima estação.","Fecho a porta."],"É o fiscal: ele quer ver o bilhete já validado.","Os bilhetes, por favor!","Die Fahrkarten, bitte!"),
      C("Você comprou um bilhete de papel em Berlim. O que falta fazer?",["Carimbar na caixa amarela ou vermelha.","Assinar no verso.","Guardar para o dia seguinte.","Mostrar ao motorista."],"Sem o carimbo, o bilhete de papel não vale.",S_BVG)]}),

  D({id:"hotel",t:"Im Hotel",pt:"No hotel",who:"Recepcionista",
    intro:"Você chega a um hotel em Dresden com uma reserva. Faz o check-in e, no quarto, descobre que o aquecedor não funciona.",
    words:[W("das Hotel","hotel","hotel"),W("die Rezeption","recepção"),W("das Einzelzimmer","quarto para uma pessoa"),W("das Doppelzimmer","quarto para duas pessoas"),W("der Schlüssel","chave","key"),W("der Reisepass","passaporte","passport"),W("das Gepäck","bagagem"),W("der Aufzug","elevador"),W("der Stock","andar"),W("das Erdgeschoss","térreo"),W("das Bett","cama","bed"),W("die Dusche","chuveiro"),W("das Handtuch","toalha"),W("die Heizung","aquecedor")],
    phrases:[
      ["Ich habe ein Zimmer reserviert.","Eu reservei um quarto.","Ao chegar."],
      ["Für zwei Nächte, bitte.","Para duas noites, por favor.","Para dizer quanto tempo fica."],
      ["Ihren Pass, bitte.","O seu passaporte, por favor.","É a recepcionista quem pede."],
      ["Ihr Zimmer ist im dritten Stock.","O seu quarto fica no terceiro andar.","É a recepcionista quem informa."],
      ["Wann gibt es Frühstück?","A que horas é o café da manhã?","Para saber o horário."],
      ["Wo ist der Aufzug?","Onde fica o elevador?","Quando você tem malas."],
      ["Die Heizung funktioniert nicht.","O aquecedor não funciona.","Para avisar um problema."],
      ["Kann ich noch ein Handtuch haben?","Posso receber mais uma toalha?","Para pedir algo a mais."],
      ["Kann ich mein Gepäck hier lassen?","Posso deixar a minha bagagem aqui?","No dia de ir embora."]],
    dlg:[
      ["s","Guten Abend! Willkommen in Dresden.","Boa noite! Bem-vindo(a) a Dresden."],
      ["c","Guten Abend! Ich habe ein Zimmer reserviert, für zwei Nächte.","Boa noite! Eu reservei um quarto para duas noites."],
      ["s","Ihren Pass, bitte. Und hier noch eine Unterschrift.","O seu passaporte, por favor. E uma assinatura aqui."],
      ["c","Hier, bitte. Wann gibt es Frühstück?","Aqui está. A que horas é o café da manhã?"],
      ["s","Von sieben bis zehn Uhr. Ihr Zimmer ist im dritten Stock.","Das sete às dez. O seu quarto fica no terceiro andar."],
      ["c","Danke. Wo ist der Aufzug?","Obrigado(a). Onde fica o elevador?"],
      ["s","Gleich hier rechts. Kann ich noch etwas für Sie tun?","Logo aqui à direita. Posso ajudar em mais alguma coisa?"],
      ["c","Ja, die Heizung funktioniert nicht.","Sim, o aquecedor não funciona."],
      ["s","Das tut mir leid. Ich schicke sofort jemanden.","Sinto muito. Vou mandar alguém agora mesmo."]],
    care:[
      {t:"«Erster Stock» não é o térreo.",x:"O térreo é «das Erdgeschoss» (muitas vezes «EG» ou «E» no elevador). «Der erste Stock» é o andar de cima, como o nosso primeiro andar.",s:CL},
      {t:"«Zimmer» ou «Raum»?",x:"«Das Zimmer» é o cômodo onde se mora ou se dorme: Hotelzimmer, Schlafzimmer. «Der Raum» é um espaço qualquer ou uma sala.",s:CL},
      {t:"«Das Frühstück» e «frühstücken»",x:"O substantivo é o café da manhã; o verbo quer dizer «tomar café da manhã»: Ich frühstücke um acht Uhr.",s:CL}],
    cult:[
      {t:"Estrangeiro ainda preenche a ficha",x:"Desde 1º de janeiro de 2025, hóspedes alemães não preenchem mais a ficha de registro do hotel. Para estrangeiros ela continua: preencher no dia da chegada, assinar à mão e mostrar o passaporte.",s:S_MEL},
      {t:"A taxa de Dresden",x:"Em Dresden, quem se hospeda paga um imposto de 6% sobre o preço da diária, cobrado no próprio hotel. Menores de idade não pagam. Em outras cidades a regra pode ser diferente.",s:S_BEH}],
    ex:[
      V("key",["der Schlüssel","das Handtuch","die Dusche","der Aufzug"],"a chave"),
      V("bed",["das Bett","die Heizung","die Rezeption","das Gepäck"],"a cama"),
      S("O quarto está frio porque o aquecedor não liga. O que você diz?",["Die Heizung funktioniert nicht.","Kann ich noch ein Handtuch haben?","Wo ist der Aufzug?","Wann gibt es Frühstück?"],"«Funktioniert nicht» = não funciona.","O aquecedor não funciona."),
      L("Ich habe ein Zimmer ___.",["reserviert","reservieren","reserviere","Reservierung"],"No passado com «haben», o outro verbo vai para o fim na forma «reserviert».","Eu reservei um quarto."),
      O("Kann ich noch ein Handtuch haben?","«Noch ein» = mais um. O verbo «haben» vai para o fim.","Posso receber mais uma toalha?"),
      S("Você quer saber a hora do café da manhã. O que pergunta?",["Wann gibt es Frühstück?","Wo ist das Frühstück?","Was kostet das Zimmer?","Kann ich mein Gepäck hier lassen?"],"«Wann» = quando. «Es gibt» = há, tem.","A que horas é o café da manhã?"),
      S("No elevador há o botão «EG». Onde ele para?",["No térreo","No último andar","Na garagem","No terceiro andar"],"«EG» = Erdgeschoss, o térreo.","o andar térreo","das Erdgeschoss"),
      C("Você é do Brasil e chega a um hotel na Alemanha. O que precisa fazer?",["Preencher e assinar a ficha e mostrar o passaporte.","Nada: a ficha acabou para todos.","Ir à polícia no mesmo dia.","Deixar o passaporte na recepção até ir embora."],"Desde 2025 a ficha acabou só para quem tem nacionalidade alemã.",S_MEL)]}),

  D({id:"weg",t:"Nach dem Weg fragen",pt:"Pedir informação na rua",who:"Senhor na rua",
    intro:"Você está perdido(a) em Heidelberg e pergunta a um senhor como chegar ao castelo.",
    words:[W("der Weg","caminho"),W("die Straße","rua","street"),W("die Ecke","esquina"),W("die Ampel","semáforo"),W("die Kreuzung","cruzamento"),W("die Brücke","ponte","bridge"),W("der Fluss","rio","river"),W("der Platz","praça"),W("die Kirche","igreja","church"),W("das Schloss","castelo","castle"),W("die Altstadt","centro histórico"),W("der Stadtplan","mapa da cidade","map"),W("der Fußgänger","pedestre"),W("der Radweg","ciclovia")],
    phrases:[
      ["Entschuldigung, wie komme ich zum Schloss?","Com licença, como eu chego ao castelo?","Para começar a pergunta."],
      ["Gehen Sie geradeaus bis zur Ampel.","Siga em frente até o semáforo.","Instrução comum."],
      ["Biegen Sie links ab.","Vire à esquerda.","Instrução comum."],
      ["Nehmen Sie die zweite Straße rechts.","Pegue a segunda rua à direita.","Instrução comum."],
      ["Ist das weit von hier?","É longe daqui?","Para decidir se vai a pé."],
      ["Zu Fuß sind es zehn Minuten.","A pé são dez minutos.","Resposta comum."],
      ["Ich habe mich verlaufen.","Eu me perdi.","Quando você está a pé."],
      ["Können Sie das bitte wiederholen?","O senhor pode repetir, por favor?","Quando você não entendeu."],
      ["Können Sie mir das auf dem Stadtplan zeigen?","O senhor pode me mostrar no mapa?","Para ver em vez de ouvir."]],
    dlg:[
      ["c","Entschuldigung, wie komme ich zum Schloss?","Com licença, como eu chego ao castelo?"],
      ["s","Gehen Sie geradeaus bis zur Ampel und biegen Sie dann links ab.","Siga em frente até o semáforo e depois vire à esquerda."],
      ["c","Können Sie das bitte wiederholen?","O senhor pode repetir, por favor?"],
      ["s","Natürlich: geradeaus bis zur Ampel, dann links.","Claro: em frente até o semáforo, depois à esquerda."],
      ["c","Ist das weit von hier?","É longe daqui?"],
      ["s","Nein, zu Fuß sind es zehn Minuten.","Não, a pé são dez minutos."],
      ["c","Können Sie mir das auf dem Stadtplan zeigen?","O senhor pode me mostrar no mapa?"],
      ["s","Ja, wir sind hier an der Brücke, und dort oben ist das Schloss.","Sim, nós estamos aqui na ponte, e lá em cima fica o castelo."],
      ["c","Jetzt verstehe ich. Vielen Dank!","Agora eu entendi. Muito obrigado(a)!"]],
    care:[
      {t:"«Das Schloss» tem dois sentidos.",x:"Pode ser «castelo, palácio» ou «fechadura, cadeado». Só a frase diz qual é.",s:CL},
      {t:"«Zum» ou «zur»?",x:"Zu + dem = zum (com der e das): zum Bahnhof, zum Schloss. Zu + der = zur (com die): zur Kirche, zur Ampel.",s:CL},
      {t:"«Gehen» é a pé.",x:"Para ir a pé se diz «gehen». Com carro, trem ou bicicleta é «fahren»: Ich gehe zum Markt. Ich fahre nach Berlin.",s:CL}],
    cult:[
      {t:"Vermelho é vermelho",x:"Atravessar a pé no sinal vermelho dá multa na Alemanha: 5 euros, ou 10 se isso causar um acidente. Espere o verde, mesmo que não venha carro.",s:S_ADA},
      {t:"O homenzinho do semáforo",x:"O «Ampelmännchen», o pedestre de chapéu dos semáforos, foi criado em Berlim Oriental em 1961 pelo psicólogo Karl Peglau. Quase sumiu depois de 1990, mas campanhas o salvaram. Heidelberg o usa em alguns cruzamentos.",s:S_AMP}],
    ex:[
      V("bridge",["die Brücke","die Kirche","die Ampel","der Platz"],"a ponte"),
      V("castle",["das Schloss","die Straße","der Fluss","die Ecke"],"o castelo"),
      S("Alguém diz: «Biegen Sie links ab.» O que você faz?",["Viro à esquerda.","Viro à direita.","Sigo em frente.","Volto."],"«Links» = à esquerda. «Rechts» = à direita.","Vire à esquerda.","Biegen Sie links ab."),
      L("Gehen Sie geradeaus bis ___ Ampel.",["zur","zum","zu","nach"],"«Die Ampel» é feminino: zu + der = zur.","Siga em frente até o semáforo."),
      O("Ist das weit von hier?","Na pergunta de sim ou não, o verbo («ist») vem primeiro.","É longe daqui?"),
      S("A pessoa falou depressa e você não entendeu. O que pede?",["Können Sie das bitte wiederholen?","Ist das weit von hier?","Zu Fuß sind es zehn Minuten.","Nehmen Sie die zweite Straße rechts."],"«Wiederholen» = repetir.","O senhor pode repetir, por favor?"),
      S("Você andou a pé e não sabe mais onde está. O que diz?",["Ich habe mich verlaufen.","Ich bin satt, danke.","Biegen Sie links ab.","Ich schaue mich nur um."],"«Sich verlaufen» = perder-se a pé.","Eu me perdi."),
      C("São onze da noite, a rua está vazia e o sinal de pedestre está vermelho. O que diz a regra?",["Esperar o verde: atravessar no vermelho dá multa.","Pode atravessar, porque a multa só vale de dia.","Pode atravessar, se correr.","A regra só vale para carros."],"A multa para pedestre é de 5 euros.",S_ADA)]}),

  D({id:"apotheke",t:"In der Apotheke",pt:"Na farmácia",who:"Farmacêutica",
    intro:"Você está em Leipzig com tosse e dor de garganta e procura uma farmácia. Esta cena ensina a língua: não é conselho médico.",
    words:[W("die Apotheke","farmácia","pharmacy"),W("die Apothekerin","farmacêutica"),W("das Medikament","remédio","medicine"),W("die Tablette","comprimido"),W("das Rezept","receita (do médico)"),W("der Husten","tosse"),W("der Hustensaft","xarope para tosse"),W("der Schnupfen","nariz escorrendo, resfriado"),W("das Fieber","febre","thermometer"),W("die Halsschmerzen","dor de garganta (usa-se no plural)"),W("die Kopfschmerzen","dor de cabeça (usa-se no plural)"),W("das Pflaster","curativo","bandage"),W("die Salbe","pomada"),W("die Allergie","alergia")],
    phrases:[
      ["Ich habe Husten und Halsschmerzen.","Estou com tosse e dor de garganta.","Para dizer o que você sente."],
      ["Haben Sie etwas gegen Husten?","A senhora tem algo para tosse?","«Gegen» = contra."],
      ["Seit wann haben Sie das?","Desde quando está assim?","É a farmacêutica quem pergunta."],
      ["Seit zwei Tagen.","Há dois dias.","Para dizer desde quando."],
      ["Haben Sie Fieber?","O senhor ou a senhora está com febre?","É a farmacêutica quem pergunta."],
      ["Ich bin allergisch gegen Penicillin.","Sou alérgico(a) a penicilina.","Avise sempre antes."],
      ["Wie oft soll ich das nehmen?","Quantas vezes devo tomar isto?","Para entender a dose."],
      ["Dreimal am Tag, nach dem Essen.","Três vezes por dia, depois de comer.","Resposta comum."],
      ["Brauche ich ein Rezept?","Preciso de receita?","Alguns remédios só com receita."]],
    dlg:[
      ["s","Guten Tag! Was kann ich für Sie tun?","Boa tarde! Em que posso ajudar?"],
      ["c","Guten Tag! Ich habe Husten und Halsschmerzen.","Boa tarde! Estou com tosse e dor de garganta."],
      ["s","Seit wann haben Sie das? Haben Sie Fieber?","Desde quando está assim? Está com febre?"],
      ["c","Seit zwei Tagen. Nein, ich habe kein Fieber.","Há dois dias. Não, não estou com febre."],
      ["s","Nehmen Sie andere Medikamente?","Toma outros remédios?"],
      ["c","Nein, aber ich bin allergisch gegen Penicillin.","Não, mas sou alérgico(a) a penicilina."],
      ["s","Gut zu wissen. Dieser Hustensaft ist ohne Rezept.","Bom saber. Este xarope é sem receita."],
      ["c","Wie oft soll ich das nehmen?","Quantas vezes devo tomar isto?"],
      ["s","Dreimal am Tag, nach dem Essen. Gute Besserung!","Três vezes por dia, depois de comer. Melhoras!"]],
    care:[
      {t:"«Das Rezept» tem dois sentidos.",x:"É a receita do médico e também a receita de cozinha. Na farmácia é sempre a do médico.",s:CL},
      {t:"«Gute Besserung!»",x:"Quer dizer «melhoras!». É o que se diz a quem está doente, também ao sair da farmácia.",s:CL},
      {t:"Apotheke não é Drogerie.",x:"A maioria dos remédios só se compra na «Apotheke». Drogarias e supermercados vendem coisas mais leves, como chás medicinais, pastilhas para a garganta e vitaminas.",s:S_MED}],
    cult:[
      {t:"Farmácia de plantão",x:"À noite, uma farmácia de plantão («Notdienst») atende. De 20h às 6h, e aos domingos e feriados, ela pode cobrar 2,50 euros a mais, uma vez por visita.",s:S_NOT},
      {t:"112 ou 116117?",x:"112 é a emergência: risco de vida, dor forte no peito, ferimento grave. 116117 é o médico de plantão, para quando o consultório está fechado e não dá para esperar o dia seguinte. As duas ligações são gratuitas.",s:S_116}],
    ex:[
      V("bandage",["das Pflaster","die Tablette","die Salbe","das Rezept"],"o curativo"),
      V("pharmacy",["die Apotheke","das Medikament","der Hustensaft","die Allergie"],"a farmácia"),
      S("Você está com tosse. O que pede?",["Haben Sie etwas gegen Husten?","Haben Sie etwas gegen Kopfschmerzen?","Wo ist die Umkleidekabine?","Brauche ich einen Reisepass?"],"«Etwas gegen Husten» = algo contra tosse.","A senhora tem algo para tosse?"),
      L("Ich habe ___ Fieber.",["kein","nicht","keine","nein"],"Antes de substantivo sem artigo, a negação é «kein». «Fieber» é neutro: kein Fieber.","Não estou com febre.","Diga que você não está com febre."),
      O("Wie oft soll ich das nehmen?","«Soll» vem em segundo lugar e «nehmen» (tomar) vai para o fim.","Quantas vezes devo tomar isto?"),
      S("A farmacêutica pergunta: «Seit wann haben Sie das?». O que responde?",["Seit zwei Tagen.","Dreimal am Tag.","Zwei Tabletten.","Nach dem Essen."],"«Seit wann» = desde quando.","Há dois dias."),
      S("Um amigo está doente e vai para casa. O que você diz?",["Gute Besserung!","Guten Appetit!","Herzlichen Glückwunsch!","Gute Reise!"],"«Gute Besserung» = melhoras.","Melhoras!"),
      C("É sábado à noite, o consultório está fechado e você está com febre, sem risco de vida. Para que número liga?",["116117","112","110","190"],"116117 é o médico de plantão. 112 é para risco de vida.",S_116)]}),

  D({id:"flughafen",t:"Am Flughafen",pt:"No aeroporto",who:"Atendente",
    intro:"Você está no aeroporto de Frankfurt para voltar ao Brasil. Despacha a mala e escolhe o lugar.",
    words:[W("der Flughafen","aeroporto","airport"),W("das Flugzeug","avião","plane"),W("der Flug","voo"),W("der Schalter","balcão de atendimento"),W("die Bordkarte","cartão de embarque"),W("der Reisepass","passaporte","passport"),W("der Koffer","mala","suitcase"),W("das Handgepäck","bagagem de mão"),W("der Fensterplatz","lugar na janela"),W("der Gangplatz","lugar no corredor"),W("der Flugsteig","portão de embarque"),W("die Sicherheitskontrolle","controle de segurança"),W("der Abflug","partida (do avião)"),W("die Flüssigkeit","líquido")],
    phrases:[
      ["Ich fliege nach São Paulo.","Vou voar para São Paulo.","No balcão."],
      ["Möchten Sie einen Koffer aufgeben?","Quer despachar uma mala?","É a atendente quem pergunta."],
      ["Das ist mein Handgepäck.","Esta é a minha bagagem de mão.","Para mostrar o que vai com você."],
      ["Ich hätte gern einen Fensterplatz.","Eu gostaria de um lugar na janela.","Para escolher o lugar."],
      ["Ist der Flug pünktlich?","O voo está no horário?","Para saber de atrasos."],
      ["Wo ist der Flugsteig B zwanzig?","Onde fica o portão B20?","Para achar o portão."],
      ["Wann beginnt das Einsteigen?","Quando começa o embarque?","Para se organizar."],
      ["Haben Sie Flüssigkeiten dabei?","Está levando líquidos?","Pergunta no controle de segurança."],
      ["Ich wünsche Ihnen einen guten Flug!","Desejo um bom voo!","Despedida comum."]],
    dlg:[
      ["s","Guten Tag! Wohin fliegen Sie heute?","Boa tarde! Para onde vai voar hoje?"],
      ["c","Ich fliege nach São Paulo. Hier ist mein Reisepass.","Vou voar para São Paulo. Aqui está o meu passaporte."],
      ["s","Danke. Möchten Sie einen Koffer aufgeben?","Obrigada. Quer despachar uma mala?"],
      ["c","Ja, diesen Koffer. Und das ist mein Handgepäck.","Sim, esta mala. E esta é a minha bagagem de mão."],
      ["s","Fensterplatz oder Gangplatz?","Janela ou corredor?"],
      ["c","Ich hätte gern einen Fensterplatz.","Eu gostaria de um lugar na janela."],
      ["s","Gern. Hier ist Ihre Bordkarte, Flugsteig B zwanzig.","Claro. Aqui está o seu cartão de embarque, portão B20."],
      ["c","Danke. Ist der Flug pünktlich?","Obrigado(a). O voo está no horário?"],
      ["s","Ja. Das Einsteigen beginnt um halb zehn. Guten Flug!","Sim. O embarque começa às nove e meia. Bom voo!"]],
    care:[
      {t:"«Flugsteig» ou «Gate»?",x:"As duas palavras aparecem para «portão de embarque». «Gate», do inglês, é muito comum nos avisos e na fala.",s:CL},
      {t:"«Nach» com cidade e país.",x:"Ich fliege nach São Paulo, nach Brasilien. Mas alguns países têm artigo e usam «in»: in die Schweiz (para a Suíça).",s:CL},
      {t:"«Pünktlich» e «verspätet»",x:"Pünktlich = no horário. Verspätet = atrasado. No painel, procure essas duas palavras.",s:CL}],
    cult:[
      {t:"Líquidos na bagagem de mão",x:"Em Frankfurt, cada frasco pode ter até 100 ml, e todos devem caber num saco transparente que feche, de até 1 litro, um por pessoa. Remédios e comida de bebê não têm esse limite, mas são mostrados à parte.",s:S_FLU},
      {t:"O mais movimentado do país",x:"O aeroporto de Frankfurt é o que recebe mais passageiros na Alemanha. Fica a uns 12 km do centro, e o trem da linha S8 ou S9 chega à estação central em 10 a 12 minutos.",s:S_FRA}],
    ex:[
      V("plane",["das Flugzeug","der Koffer","der Schalter","die Bordkarte"],"o avião"),
      V("passport",["der Reisepass","der Flug","das Handgepäck","der Flugsteig"],"o passaporte"),
      S("Você quer olhar pela janela durante o voo. O que pede?",["Ich hätte gern einen Fensterplatz.","Ich hätte gern einen Gangplatz.","Ich hätte gern einen Kaffee.","Das ist mein Handgepäck."],"«Das Fenster» = janela; «der Platz» = lugar.","Eu gostaria de um lugar na janela."),
      L("Ich fliege ___ São Paulo.",["nach","zu","in","bei"],"Com nome de cidade, «para» é «nach».","Vou voar para São Paulo."),
      O("Wann beginnt das Einsteigen?","Depois de «wann» vem o verbo («beginnt») e só então o sujeito.","Quando começa o embarque?"),
      S("Você teme um atraso. O que pergunta?",["Ist der Flug pünktlich?","Wohin fliegen Sie heute?","Fensterplatz oder Gangplatz?","Haben Sie Flüssigkeiten dabei?"],"«Pünktlich» = no horário.","O voo está no horário?"),
      S("A atendente pergunta: «Möchten Sie einen Koffer aufgeben?». O que ela quer saber?",["Se você quer despachar uma mala.","Se você perdeu uma mala.","Se você quer comprar uma mala.","Se a sua mala está aberta."],"«Einen Koffer aufgeben» = despachar uma mala.","Quer despachar uma mala?","Möchten Sie einen Koffer aufgeben?"),
      C("Você tem um xampu de 250 ml na bagagem de mão, em Frankfurt. O que acontece?",["Não passa: o limite é de 100 ml por frasco.","Passa, se for transparente.","Passa, se você provar o xampu.","Passa, porque é menos de 1 litro."],"O limite de 1 litro é do saco. Cada frasco vai até 100 ml.",S_FLU)]}),

  D({id:"morgens",t:"Am Morgen",pt:"A rotina da manhã",who:"Colega de casa",
    intro:"Você divide um apartamento em Leipzig com a Lena. São sete horas, e vocês se arrumam ao mesmo tempo.",
    words:[W("der Wecker","despertador","clock"),W("aufwachen","acordar"),W("aufstehen","levantar-se"),W("sich duschen","tomar banho (de chuveiro)"),W("sich anziehen","vestir-se"),W("frühstücken","tomar café da manhã"),W("die Zahnbürste","escova de dentes"),W("die Seife","sabonete"),W("das Bad","banheiro"),W("die Küche","cozinha","kitchen"),W("das Fenster","janela","window"),W("der Müll","lixo"),W("die Wohngemeinschaft","casa dividida com colegas (abreviação: WG)"),W("die Mitbewohnerin","colega de casa (mulher)")],
    phrases:[
      ["Hast du gut geschlafen?","Você dormiu bem?","Para começar a conversa."],
      ["Ich stehe um sieben Uhr auf.","Eu me levanto às sete horas.","Para contar a rotina."],
      ["Ich putze mir die Zähne.","Eu escovo os dentes.","Para contar a rotina."],
      ["Ich ziehe mich schnell an.","Eu me visto depressa.","Para contar a rotina."],
      ["Ist das Bad frei?","O banheiro está livre?","Quando se divide a casa."],
      ["Ich brauche noch fünf Minuten.","Preciso de mais cinco minutos.","Quando pedem o banheiro."],
      ["Ich mache das Fenster auf.","Vou abrir a janela.","Para arejar o quarto."],
      ["Kannst du den Müll rausbringen?","Você pode levar o lixo para fora?","Para dividir as tarefas."],
      ["Ich bin spät dran!","Estou atrasado(a)!","Quando falta tempo."]],
    dlg:[
      ["s","Guten Morgen! Hast du gut geschlafen?","Bom dia! Você dormiu bem?"],
      ["c","Ja, danke. Ist das Bad frei?","Sim, obrigado(a). O banheiro está livre?"],
      ["s","Ich putze mir noch die Zähne. Zwei Minuten!","Ainda estou escovando os dentes. Dois minutos!"],
      ["c","Kein Problem, ich mache das Fenster auf.","Sem problema, vou abrir a janela."],
      ["s","Gute Idee. Willst du auch frühstücken?","Boa ideia. Você também quer tomar café?"],
      ["c","Nein, ich bin spät dran! Ich ziehe mich schnell an.","Não, estou atrasado(a)! Vou me vestir depressa."],
      ["s","Dann nimm ein Brötchen mit. Kannst du den Müll rausbringen?","Então leve um pãozinho. Você pode levar o lixo para fora?"],
      ["c","Klar, das mache ich. Bis heute Abend!","Claro, eu levo. Até hoje à noite!"],
      ["s","Tschüss, schönen Tag!","Tchau, tenha um bom dia!"]],
    care:[
      {t:"O verbo se parte em dois.",x:"Aufstehen = levantar-se. Na frase, «auf» vai para o fim: «Ich stehe um sieben Uhr auf». O mesmo com anziehen: «Ich ziehe mich an».",s:CL},
      {t:"«Die Zähne», não «meus dentes».",x:"Para partes do corpo o alemão usa «mir» + artigo: «Ich putze mir die Zähne». Em português também dizemos «escovo os dentes».",s:CL},
      {t:"«Das Bad» e «die Toilette»",x:"«Das Bad» (ou Badezimmer) é o cômodo com chuveiro ou banheira. Fora de casa, para pedir o banheiro, diga «die Toilette».",s:CL}],
    cult:[
      {t:"Abrir a janela no inverno",x:"«Lüften» é arejar a casa. O jeito recomendado, «Stoßlüften», é abrir bem as janelas por pouco tempo, ao menos duas vezes por dia: uns 5 minutos no inverno. Evita mofo, e muitos contratos de aluguel falam disso.",s:S_LUF},
      {t:"Morar numa WG",x:"Mais de quatro milhões de pessoas na Alemanha dividem banheiro e cozinha com quem não é da família. É a moradia preferida dos estudantes. O lixo é separado em vários cestos, e domingo é dia de silêncio.",s:S_WG}],
    ex:[
      V("window",["das Fenster","die Küche","der Wecker","die Seife"],"a janela"),
      V("kitchen",["die Küche","das Bad","der Müll","die Zahnbürste"],"a cozinha"),
      L("Ich stehe um sieben Uhr ___.",["auf","an","aus","ab"],"«Aufstehen» se separa: «stehe» fica no começo e «auf» vai para o fim.","Eu me levanto às sete horas."),
      S("Você quer usar o banheiro, mas a porta está fechada. O que pergunta?",["Ist das Bad frei?","Hast du gut geschlafen?","Willst du auch frühstücken?","Wo ist die Küche?"],"«Frei» = livre.","O banheiro está livre?"),
      O("Ich ziehe mich schnell an.","«Anziehen» se separa: «an» vai para o fim. «Mich» = me.","Eu me visto depressa."),
      S("Falta pouco para o seu ônibus. O que você diz?",["Ich bin spät dran!","Ich habe gut geschlafen.","Ich brauche ein Handtuch.","Ich mache das Fenster auf."],"«Spät dran sein» = estar atrasado.","Estou atrasado(a)!"),
      S("A Lena diz: «Kannst du den Müll rausbringen?». O que ela quer?",["Que você leve o lixo para fora.","Que você abra a janela.","Que você faça o café.","Que você saia do banheiro."],"«Der Müll» = lixo; «rausbringen» = levar para fora.","Você pode levar o lixo para fora?","Kannst du den Müll rausbringen?"),
      C("É janeiro, faz frio, e a sua colega abre todas as janelas por cinco minutos. Por quê?",["Para arejar a casa e evitar mofo.","Para esfriar a comida.","Porque o aquecedor quebrou.","Para chamar os vizinhos."],"É o «Stoßlüften»: janelas bem abertas por pouco tempo.",S_LUF)]}),

  D({id:"deutschkurs",t:"Im Deutschkurs",pt:"A sala de aula",who:"Professor",cultT:"Como é a escola na Alemanha",
    intro:"É a sua primeira semana num curso de alemão em Berlim. Você esqueceu o caderno e não entendeu uma palavra.",
    words:[W("der Kurs","curso"),W("der Lehrer","professor"),W("die Tafel","lousa, quadro"),W("das Heft","caderno"),W("das Buch","livro","book"),W("der Bleistift","lápis","pencil"),W("der Kugelschreiber","caneta","pen"),W("das Wörterbuch","dicionário"),W("die Hausaufgabe","dever de casa"),W("die Übung","exercício"),W("der Fehler","erro"),W("der Satz","frase"),W("die Note","nota (da escola)"),W("die Pause","intervalo")],
    phrases:[
      ["Ich habe mein Heft vergessen.","Esqueci o meu caderno.","Para avisar."],
      ["Ich habe das nicht verstanden.","Eu não entendi isso.","Pode dizer sem medo."],
      ["Was bedeutet dieses Wort?","O que quer dizer esta palavra?","Para perguntar o sentido."],
      ["Wie schreibt man das?","Como se escreve isso?","Para anotar certo."],
      ["Können Sie bitte langsamer sprechen?","O senhor pode falar mais devagar, por favor?","Quando a fala é rápida."],
      ["Wie sagt man das auf Deutsch?","Como se diz isso em alemão?","Quando falta a palavra."],
      ["Ich habe eine Frage.","Tenho uma pergunta.","Para pedir a palavra."],
      ["Ist das richtig?","Está certo?","Para conferir a resposta."],
      ["Wann ist die Pause?","Quando é o intervalo?","Para se organizar."]],
    dlg:[
      ["s","Guten Morgen! Bitte öffnen Sie die Hefte.","Bom dia! Por favor, abram os cadernos."],
      ["c","Entschuldigung, ich habe mein Heft vergessen.","Desculpe, esqueci o meu caderno."],
      ["s","Kein Problem, hier ist ein Blatt Papier.","Não tem problema, aqui está uma folha de papel."],
      ["c","Danke. Ich habe eine Frage: Was bedeutet dieses Wort?","Obrigado(a). Tenho uma pergunta: o que quer dizer esta palavra?"],
      ["s","«Pünktlich» bedeutet: genau zur richtigen Zeit.","«Pünktlich» quer dizer: exatamente na hora certa."],
      ["c","Können Sie bitte langsamer sprechen?","O senhor pode falar mais devagar, por favor?"],
      ["s","Natürlich. Der Zug ist pünktlich: Er kommt nicht zu spät.","Claro. O trem é «pünktlich»: ele não chega atrasado."],
      ["c","Jetzt verstehe ich. Wie schreibt man das?","Agora eu entendi. Como se escreve isso?"],
      ["s","Ich schreibe es an die Tafel. Sehr gute Frage!","Vou escrever na lousa. Ótima pergunta!"]],
    care:[
      {t:"«Die Note» é a nota da escola.",x:"Também é a nota musical. O bilhete ou anotação é «die Notiz», e o dinheiro de papel é «der Geldschein».",s:CL},
      {t:"«Man» = a gente, se.",x:"«Wie sagt man das?» = como se diz isso? «Man» serve para falar das pessoas em geral. Não confunda com «der Mann» (homem).",s:CL},
      {t:"Verbo no fim com «haben».",x:"«Ich habe mein Heft vergessen»: «habe» fica no começo e «vergessen» vai para o fim.",s:CL}],
    cult:[
      {t:"Na Alemanha, 1 é a melhor nota",x:"As notas vão de 1 a 6: 1 sehr gut, 2 gut, 3 befriedigend, 4 ausreichend, 5 mangelhaft, 6 ungenügend. O 4 é o mínimo para passar.",s:S_NOTE},
      {t:"Escola obrigatória a partir dos 6",x:"As crianças precisam ir à escola a partir dos seis anos. Ensino em casa só é aceito em casos excepcionais, como doença longa. A «Grundschule» vai até o 4º ano, e até o 6º em Berlim e Brandemburgo.",s:S_SCH}],
    ex:[
      V("book",["das Buch","die Tafel","die Note","das Heft"],"o livro"),
      V("pencil",["der Bleistift","der Kugelschreiber","der Fehler","der Satz"],"o lápis"),
      L("Ich habe mein Heft ___.",["vergessen","vergesse","vergisst","Vergessen"],"Com «habe», o outro verbo vai para o fim: «vergessen» (esquecido).","Esqueci o meu caderno."),
      S("O professor fala rápido demais. O que você pede?",["Können Sie bitte langsamer sprechen?","Wann ist die Pause?","Ist das richtig?","Ich habe mein Heft vergessen."],"«Langsamer» = mais devagar.","O senhor pode falar mais devagar, por favor?"),
      O("Was bedeutet dieses Wort?","Depois de «was» vem o verbo («bedeutet» = significa).","O que quer dizer esta palavra?"),
      S("Você sabe a palavra em português, mas não em alemão. O que pergunta?",["Wie sagt man das auf Deutsch?","Wie schreibt man das?","Was bedeutet dieses Wort?","Wie spät ist es?"],"«Auf Deutsch» = em alemão.","Como se diz isso em alemão?"),
      S("Você terminou o exercício e quer conferir. O que pergunta?",["Ist das richtig?","Wann ist die Pause?","Ich habe eine Frage.","Ist das Bad frei?"],"«Richtig» = certo.","Está certo?"),
      C("Uma criança chega em casa feliz: tirou 1 na prova. Por quê?",["Porque 1 é a melhor nota.","Porque a prova valia 1 ponto.","Porque quem tira 1 não faz dever de casa.","Porque 1 é a nota mínima para passar."],"De 1 (sehr gut) a 6 (ungenügend).",S_NOTE)]}),

  D({id:"labor",t:"Im Chemielabor",pt:"O laboratório de química",who:"Professora",cultT:"Química na Alemanha",
    intro:"Aula prática de química numa escola em Heidelberg. A turma vai aquecer uma solução azul.",
    words:[W("das Labor","laboratório","laboratory"),W("der Versuch","experimento"),W("die Schutzbrille","óculos de proteção"),W("der Kittel","jaleco"),W("der Handschuh","luva","glove"),W("das Reagenzglas","tubo de ensaio"),W("der Kolben","balão de vidro","flask"),W("das Becherglas","béquer"),W("die Pipette","pipeta"),W("die Waage","balança"),W("der Bunsenbrenner","bico de Bunsen"),W("die Flamme","chama","flame"),W("die Lösung","solução"),W("die Säure","ácido")],
    phrases:[
      ["Heute machen wir einen Versuch.","Hoje vamos fazer um experimento.","É a professora quem diz."],
      ["Setzen Sie die Schutzbrille auf!","Coloquem os óculos de proteção!","Regra de segurança."],
      ["Wie viel Wasser brauchen wir?","De quanta água precisamos?","Para medir."],
      ["Fünfzig Milliliter.","Cinquenta mililitros.","Resposta com medida."],
      ["Vorsicht, das ist heiß!","Cuidado, isso está muito quente!","Para avisar."],
      ["Die Lösung wird blau.","A solução fica azul.","Para contar o que mudou."],
      ["Was ist passiert?","O que aconteceu?","Para falar do resultado."],
      ["Ich schreibe das Ergebnis auf.","Vou anotar o resultado.","No fim."],
      ["Bitte machen Sie die Flamme aus.","Por favor, apaguem a chama.","Ao terminar."]],
    dlg:[
      ["s","Heute machen wir einen Versuch. Setzen Sie die Schutzbrille auf!","Hoje vamos fazer um experimento. Coloquem os óculos de proteção!"],
      ["c","Wie viel Wasser brauchen wir?","De quanta água precisamos?"],
      ["s","Fünfzig Milliliter. Messen Sie genau.","Cinquenta mililitros. Meçam com exatidão."],
      ["c","Fertig. Soll ich den Bunsenbrenner anmachen?","Pronto. Devo acender o bico de Bunsen?"],
      ["s","Ja, aber vorsichtig. Das Glas wird heiß!","Sim, mas com cuidado. O vidro fica muito quente!"],
      ["c","Die Lösung wird blau! Was ist passiert?","A solução ficou azul! O que aconteceu?"],
      ["s","Das Kupfersulfat hat sich im Wasser gelöst.","O sulfato de cobre se dissolveu na água."],
      ["c","Ich schreibe das Ergebnis auf.","Vou anotar o resultado."],
      ["s","Sehr gut. Und bitte machen Sie die Flamme aus.","Muito bem. E, por favor, apaguem a chama."]],
    care:[
      {t:"«Die Lösung» tem dois sentidos.",x:"É a solução química e também a resposta de um problema: «die Lösung der Aufgabe».",s:CL},
      {t:"«Werden» = ficar, tornar-se.",x:"«Die Lösung wird blau» = a solução fica azul. «Das Glas wird heiß» = o vidro fica quente. Não confunda com «ist» (é, está).",s:CL},
      {t:"Palavras compostas",x:"Schutz (proteção) + Brille (óculos) = Schutzbrille. O último pedaço manda no artigo: die Brille, die Schutzbrille.",s:CL}],
    cult:[
      {t:"O bico de Bunsen nasceu em Heidelberg",x:"Em 1855, na Universidade de Heidelberg, o técnico Peter Desaga aperfeiçoou para Robert Bunsen um queimador a gás criado antes por Michael Faraday. Nenhum dos dois tirou patente, e surgiram muitas imitações.",s:S_DES},
      {t:"Lise Meitner e o Nobel que não veio",x:"Em 1938, Otto Hahn e Fritz Strassmann acharam bário ao bombardear urânio. Lise Meitner, que tinha fugido do nazismo, explicou com Otto Frisch que o núcleo se partia. O Nobel de Química de 1944 foi só para Hahn.",s:S_FIS}],
    ex:[
      V("glove",["der Handschuh","die Schutzbrille","der Kittel","die Waage"],"a luva"),
      V("flame",["die Flamme","die Pipette","die Säure","die Lösung"],"a chama"),
      S("O vidro acabou de sair do fogo e um colega vai pegar. O que você diz?",["Vorsicht, das ist heiß!","Ich schreibe das Ergebnis auf.","Fünfzig Milliliter.","Wie viel Wasser brauchen wir?"],"«Vorsicht» = cuidado. «Heiß» = muito quente.","Cuidado, isso está muito quente!"),
      L("Die Lösung ___ blau.",["wird","werden","wirst","werde"],"«Werden» com «ela» (die Lösung) fica «wird».","A solução fica azul."),
      O("Heute machen wir einen Versuch.","Quando a frase começa com «heute», o verbo continua em segundo lugar: machen wir.","Hoje vamos fazer um experimento."),
      S("Você quer saber a quantidade de água. O que pergunta?",["Wie viel Wasser brauchen wir?","Was ist passiert?","Wo ist das Labor?","Soll ich den Bunsenbrenner anmachen?"],"«Wie viel» = quanto(a).","De quanta água precisamos?"),
      S("A professora diz: «Setzen Sie die Schutzbrille auf!». O que você faz?",["Coloco os óculos de proteção.","Visto o jaleco.","Apago a chama.","Peso o pó na balança."],"«Aufsetzen» = pôr (óculos, chapéu).","Coloquem os óculos de proteção!","Setzen Sie die Schutzbrille auf!"),
      C("Em que cidade foi aperfeiçoado o bico de Bunsen?",["Heidelberg","Berlim","Munique","Hamburgo"],"Foi em 1855, na Universidade de Heidelberg.",S_DES)]}),

  D({id:"geburtstag",t:"Omas Geburtstag",pt:"A reunião em família",who:"Avó",cultT:"Aniversário na Alemanha",
    intro:"A avó do seu amigo faz 80 anos, perto de Freiburg. A família se reúne no jardim para tomar café com bolo.",
    words:[W("die Oma","vovó"),W("der Opa","vovô"),W("die Tochter","filha"),W("der Sohn","filho"),W("die Enkelin","neta"),W("der Gast","convidado"),W("der Geburtstag","aniversário"),W("die Torte","bolo recheado, torta","cake"),W("die Kerze","vela","candle"),W("das Geschenk","presente","gift"),W("der Blumenstrauß","buquê de flores"),W("die Kaffeekanne","bule de café"),W("der Garten","jardim","garden"),W("die Feier","festa, comemoração")],
    phrases:[
      ["Herzlichen Glückwunsch zum Geburtstag!","Parabéns pelo aniversário!","No dia, nunca antes."],
      ["Alles Gute!","Tudo de bom!","Mais curto."],
      ["Das ist für Sie.","Isto é para a senhora.","Ao dar o presente."],
      ["Danke für die Einladung!","Obrigado(a) pelo convite!","Ao chegar."],
      ["Das ist meine Tochter.","Esta é a minha filha.","Para apresentar alguém."],
      ["Möchten Sie noch ein Stück Torte?","Quer mais um pedaço de bolo?","É a avó quem oferece."],
      ["Ja, gern, aber nur ein kleines.","Sim, aceito, mas só um pequeno.","Para aceitar pouco."],
      ["Wie alt werden Sie?","Quantos anos a senhora faz?","Só com quem não se importa."],
      ["Die Torte schmeckt wunderbar!","O bolo está maravilhoso!","Para elogiar."]],
    dlg:[
      ["c","Herzlichen Glückwunsch zum Geburtstag! Das ist für Sie.","Parabéns pelo aniversário! Isto é para a senhora."],
      ["s","Oh, was für ein schöner Blumenstrauß! Vielen Dank.","Oh, que buquê bonito! Muito obrigada."],
      ["c","Danke für die Einladung!","Obrigado(a) pelo convite!"],
      ["s","Setzen Sie sich! Das ist meine Tochter und das ist mein Mann.","Sente-se! Esta é a minha filha e este é o meu marido."],
      ["c","Freut mich! Haben Sie auch Enkel?","Prazer! A senhora também tem netos?"],
      ["s","Ja, eine Enkelin. Sie zündet gerade die Kerzen an.","Sim, uma neta. Ela está acendendo as velas agora."],
      ["c","Die Torte schmeckt wunderbar!","O bolo está maravilhoso!"],
      ["s","Die habe ich selbst gemacht. Möchten Sie noch ein Stück?","Fui eu mesma que fiz. Quer mais um pedaço?"],
      ["c","Ja, gern, aber nur ein kleines.","Sim, aceito, mas só um pequeno."]],
    care:[
      {t:"«Kuchen» ou «Torte»?",x:"«Der Kuchen» é o bolo simples, de assadeira ou de forma. «Die Torte» é o bolo em camadas, com creme ou recheio.",s:CL},
      {t:"«Mein Mann» = meu marido.",x:"«Der Mann» é homem, mas «mein Mann» é o meu marido, e «meine Frau» é a minha esposa.",s:CL},
      {t:"«Wie alt werden Sie?»",x:"«Werden» aqui é completar: «Ich werde achtzig» = faço 80 anos. «Ich bin achtzig» = tenho 80 anos.",s:CL}],
    cult:[
      {t:"Nunca antes do dia",x:"Na Alemanha não se dá parabéns antes da data: diz a crença que dá azar por um ano. Abrir presente antes também. Se não puder ir no dia, cumprimente depois.",s:S_GEB},
      {t:"Quem faz aniversário oferece",x:"O adulto costuma fazer ou levar o próprio bolo e pagar a comida e a bebida da festa. No trabalho, é ele quem leva doces para os colegas.",s:S_GEB}],
    ex:[
      V("candle",["die Kerze","die Torte","das Geschenk","die Kaffeekanne"],"a vela"),
      V("gift",["das Geschenk","der Garten","der Blumenstrauß","die Feier"],"o presente"),
      S("Hoje é o aniversário da avó. O que você diz ao chegar?",["Herzlichen Glückwunsch zum Geburtstag!","Gute Besserung!","Gute Reise!","Guten Appetit!"],"«Glückwunsch» = parabéns; «Geburtstag» = aniversário.","Parabéns pelo aniversário!"),
      L("Das ist ___ Tochter.",["meine","mein","meinen","meiner"],"«Tochter» é feminino (die): meine Tochter.","Esta é a minha filha."),
      O("Danke für die Einladung!","«Danke für…» = obrigado por… «Die Einladung» = o convite.","Obrigado(a) pelo convite!"),
      S("A avó oferece mais bolo e você quer só um pouco. O que responde?",["Ja, gern, aber nur ein kleines.","Nein, das ist meine Tochter.","Das ist für Sie.","Wie alt werden Sie?"],"«Nur ein kleines» = só um pequeno.","Sim, aceito, mas só um pequeno."),
      S("Você quer elogiar o bolo. O que diz?",["Die Torte schmeckt wunderbar!","Die Torte ist teuer!","Alles Gute!","Danke für die Einladung!"],"«Schmecken» = ter gosto bom, estar gostoso.","O bolo está maravilhoso!"),
      C("O aniversário da sua colega alemã é amanhã, e você viaja hoje. O que é melhor fazer?",["Dar os parabéns no dia ou depois, por mensagem.","Dar os parabéns hoje mesmo.","Entregar o presente hoje e pedir para abrir.","Cantar parabéns hoje à noite."],"Parabéns antes da data dão azar, segundo a crença.",S_FOL)]}),

  D({id:"weihnachtsmarkt",t:"Ein Date auf dem Weihnachtsmarkt",pt:"O encontro de casal",who:"Jonas",cultT:"Mercado de Natal e primeiro encontro",
    intro:"É dezembro em Dresden. Você e o Jonas marcaram o primeiro encontro no mercado de Natal, com frio e bebida quente.",
    words:[W("das Date","encontro romântico"),W("die Verabredung","encontro marcado, compromisso"),W("der Weihnachtsmarkt","mercado de Natal"),W("der Glühwein","vinho quente com especiarias"),W("der Kinderpunsch","ponche quente sem álcool"),W("die Tasse","xícara, caneca"),W("das Pfand","depósito, que volta para você"),W("der Lebkuchen","pão de mel com especiarias"),W("der Stollen","pão doce de Natal, com frutas secas"),W("die Bratwurst","linguiça grelhada"),W("das Riesenrad","roda-gigante"),W("der Stern","estrela","star"),W("der Schnee","neve","snow"),W("die Mütze","gorro","beanie")],
    phrases:[
      ["Schön, dich zu sehen!","Que bom ver você!","Ao se encontrar."],
      ["Möchtest du einen Glühwein?","Quer um vinho quente?","Para oferecer."],
      ["Ich trinke keinen Alkohol.","Eu não bebo álcool.","Para escolher outra bebida."],
      ["Darf ich dich einladen?","Posso pagar para você?","«Einladen» = convidar, e aqui é pagar."],
      ["Mir ist kalt.","Estou com frio.","Não diga «Ich bin kalt»."],
      ["Erzähl mir von dir!","Me conte sobre você!","Para conhecer a pessoa."],
      ["Es war ein schöner Abend.","Foi uma noite bonita.","No fim do encontro."],
      ["Ich würde dich gern wiedersehen.","Eu gostaria de ver você de novo.","Se você gostou."],
      ["Schreib mir, wenn du zu Hause bist!","Me escreva quando chegar em casa!","Um jeito carinhoso de se despedir."]],
    dlg:[
      ["s","Hallo! Schön, dich zu sehen! Wartest du schon lange?","Oi! Que bom ver você! Faz tempo que está esperando?"],
      ["c","Nein, gar nicht. Der Weihnachtsmarkt ist so schön!","Não, nem um pouco. O mercado de Natal é tão bonito!"],
      ["s","Möchtest du einen Glühwein?","Quer um vinho quente?"],
      ["c","Ich trinke keinen Alkohol. Gibt es Kinderpunsch?","Eu não bebo álcool. Tem ponche sem álcool?"],
      ["s","Klar! Darf ich dich einladen?","Claro! Posso pagar para você?"],
      ["c","Danke, das ist nett. Mir ist wirklich kalt!","Obrigado(a), é gentil. Estou com muito frio!"],
      ["s","Hier, das macht warm. Erzähl mir von dir!","Aqui, isto esquenta. Me conte sobre você!"],
      ["c","Es war ein schöner Abend. Ich würde dich gern wiedersehen.","Foi uma noite bonita. Eu gostaria de ver você de novo."],
      ["s","Ich dich auch! Schreib mir, wenn du zu Hause bist!","Eu também! Me escreva quando chegar em casa!"]],
    care:[
      {t:"«Mir ist kalt», não «ich bin kalt».",x:"Para dizer que sente frio, use «Mir ist kalt» (literalmente «para mim está frio»). «Ich bin kalt» soa como «sou uma pessoa fria».",s:CL},
      {t:"«Einladen» pode ser pagar.",x:"«Ich lade dich ein» num café ou restaurante quer dizer «eu pago para você». Se cada um paga o seu: «Wir zahlen getrennt».",s:CL},
      {t:"«Ich mag dich» e «ich liebe dich»",x:"«Ich mag dich» = gosto de você. «Ich liebe dich» = amo você, e é bem forte: não é frase de primeiro encontro.",s:CL}],
    cult:[
      {t:"A caneca tem depósito",x:"No mercado de Natal você paga um depósito («Pfand») pela caneca e recebe de volta quando a devolve. Levar a caneca, pela lei, não é permitido, embora algumas cidades tolerem. O melhor é perguntar na barraca.",s:S_TAS},
      {t:"O Striezelmarkt, desde 1434",x:"O mercado de Natal de Dresden foi autorizado em 1434 pelo príncipe Frederico II. O nome vem de «Striezel», nome antigo do Stollen, o pão doce de Natal.",s:S_STR},
      {t:"Quem paga o primeiro encontro?",x:"Uma pesquisa da Universidade Leuphana comparou o programa de TV «First Dates» alemão e o britânico: nos dois, o homem quase sempre paga, e raramente se divide a conta. É TV, não uma regra.",s:S_DAT}],
    ex:[
      V("star",["der Stern","der Schnee","die Mütze","die Tasse"],"a estrela"),
      V("beanie",["die Mütze","der Stollen","das Riesenrad","der Stern"],"o gorro"),
      S("Você está com frio. O que diz?",["Mir ist kalt.","Ich bin kalt.","Mir ist warm.","Es schmeckt gut."],"Sensação de frio: «Mir ist kalt».","Estou com frio."),
      L("Ich trinke ___ Alkohol.",["keinen","nicht","keine","nein"],"«Der Alkohol» é masculino e é a coisa bebida: keinen Alkohol.","Eu não bebo álcool."),
      O("Ich würde dich gern wiedersehen.","«Würde» fica em segundo lugar e «wiedersehen» (ver de novo) vai para o fim.","Eu gostaria de ver você de novo."),
      S("O Jonas pergunta: «Darf ich dich einladen?», na barraca de bebidas. O que ele quer?",["Pagar a sua bebida.","Dividir a conta.","Ir embora.","Pedir a sua caneca."],"«Einladen» = convidar; na hora de pagar, é «eu pago».","Posso pagar para você?","Darf ich dich einladen?"),
      S("Vocês acabaram de se encontrar. O que você diz?",["Schön, dich zu sehen!","Es war ein schöner Abend.","Schreib mir, wenn du zu Hause bist!","Wir zahlen getrennt."],"«Schön, dich zu sehen» = que bom ver você.","Que bom ver você!"),
      C("Você pagou 8 euros por um Glühwein, com 4 euros de «Pfand». O que são esses 4 euros?",["Um depósito: voltam quando você devolve a caneca.","A gorjeta do vendedor.","Um imposto de Natal.","O preço do segundo copo."],"«Pfand» é o depósito pela caneca.",S_TAS)]})
  ];
  /* Ilustração de cada cena: [descrição, posição dos 6 números em % (x, y), legenda]. Cena sem ilustração fica escondida (off). */
  const IMG={
    gasthaus:["restaurante tradicional em Munique; a garçonete anota o pedido ao lado de um fogão de azulejos verdes; na mesa, assado com Knödel e repolho roxo, um copo de água, talheres e o cardápio; pela janela se veem as duas torres de uma igreja",[[28, 72], [17, 93], [42, 72], [49, 74], [74, 76], [86, 47]],[["der Knödel", "o bolinho cozido"], ["der Teller", "o prato"], ["das Rotkraut", "o repolho roxo"], ["die Gabel", "o garfo"], ["die Speisekarte", "o cardápio"], ["der Kachelofen", "o fogão de azulejos, que aquece a sala"]]],
    wochenmarkt:["feira ao ar livre em Munique na primavera; o feirante de avental verde mostra um maço de aspargos brancos a uma cliente com cesta; na banca há morangos, batatas, maçãs e cenouras; ao fundo, uma igreja de duas torres",[[36, 59], [31, 83], [57, 88], [79, 72], [96, 96], [12, 72]],[["der Spargel", "o aspargo"], ["die Erdbeere", "o morango"], ["die Kartoffel", "a batata"], ["der Apfel", "a maçã"], ["die Karotte", "a cenoura"], ["der Korb", "a cesta"]]],
    bahnhof:["estação de trem de Colônia; uma viajante com mochila e mala fala com o funcionário da ferrovia; ao lado, um trem branco com faixa vermelha, o relógio da plataforma, a máquina de bilhetes e um banco; ao fundo, as duas torres da catedral",[[60, 62], [70, 26], [40, 86], [14, 30], [73, 82], [31, 17]],[["der Zug", "o trem"], ["die Uhr", "o relógio"], ["der Koffer", "a mala"], ["der Fahrkartenautomat", "a máquina de bilhetes"], ["die Bank", "o banco (de sentar)"], ["der Dom", "a catedral"]]],
    kleidung:["loja de roupas em Hamburgo num dia de chuva; a vendedora, de véu, mostra um paletó azul a uma cliente diante do espelho; há casacos na arara, suéteres e cachecóis na mesa e um provador com cortina; pela janela, o porto e os armazéns de tijolo",[[47, 62], [56, 21], [77, 24], [84, 86], [6, 60], [32, 85]],[["die Jacke", "o casaco curto, a jaqueta"], ["das Kleid", "o vestido"], ["der Spiegel", "o espelho"], ["die Umkleidekabine", "o provador"], ["der Pullover", "o suéter"], ["der Schal", "o cachecol"]]],
    ubahn:["plataforma do metrô de Berlim, com paredes de azulejo verde e colunas de ferro; uma senhora mostra o caminho a uma turista com um mapa na mão; há um trem amarelo de portas abertas, a máquina de bilhetes, a caixinha vermelha que valida o bilhete, a escada rolante e um banco",[[4, 55], [30, 47], [57, 78], [66, 53], [85, 30], [82, 84]],[["die U-Bahn", "o metrô"], ["der Stadtplan", "o mapa da cidade"], ["der Fahrkartenautomat", "a máquina de bilhetes"], ["der Entwerter", "a máquina que valida o bilhete"], ["die Rolltreppe", "a escada rolante"], ["die Bank", "o banco (de sentar)"]]],
    hotel:["recepção de um hotel antigo em Dresden; o recepcionista entrega a chave a uma hóspede com mala; ao fundo, a porta verde do elevador e uma escada de madeira; embaixo da janela, o aquecedor branco; pela janela, a cúpula de uma igreja barroca",[[16, 66], [31, 27], [56, 14], [64, 75], [59, 90], [78, 74]],[["die Rezeption", "a recepção"], ["der Schlüssel", "a chave"], ["der Aufzug", "o elevador"], ["die Treppe", "a escada"], ["der Koffer", "a mala"], ["die Heizung", "o aquecedor"]]],
    weg:["rua à beira do rio em Heidelberg; um senhor de chapéu aponta para as ruínas do castelo de pedra vermelha no morro, e uma turista olha com o mapa na mão; há uma ponte antiga de pedra, a torre de uma igreja, um semáforo verde para pedestres e uma bicicleta",[[40, 20], [56, 55], [78, 63], [78, 26], [88, 33], [49, 37]],[["das Schloss", "o castelo"], ["die Brücke", "a ponte"], ["der Fluss", "o rio"], ["die Kirche", "a igreja"], ["die Ampel", "o semáforo"], ["der Stadtplan", "o mapa da cidade"]]],
    apotheke:["uma farmácia antiga em Leipzig; a farmacêutica, de jaleco branco, entrega um frasco de xarope a uma cliente de cachecol",[[76, 27], [43, 37], [56, 72], [71, 82], [96, 60], [13, 38]],[["die Apothekerin", "a farmacêutica"], ["der Hustensaft", "o xarope para tosse"], ["die Tabletten", "os comprimidos"], ["das Pflaster", "o curativo adesivo"], ["die Waage", "a balança"], ["der Schal", "o cachecol"]]],
    flughafen:["balcão de check-in do aeroporto de Frankfurt; a atendente, de véu, entrega o cartão de embarque a um viajante de mochila; a mala está na balança e, pela janela, há um avião branco",[[7, 66], [38, 29], [43, 66], [81, 20], [67, 50], [34, 90]],[["der Koffer", "a mala"], ["die Bordkarte", "o cartão de embarque"], ["der Schalter", "o balcão de atendimento"], ["das Flugzeug", "o avião"], ["der Rucksack", "a mochila"], ["die Waage", "a balança"]]],
    morgens:["cozinha ensolarada de um apartamento dividido em Leipzig; uma moça de roupão e toalha na cabeça escova os dentes na porta do banheiro, a colega abre a janela, e a mesa do café da manhã está posta",[[88, 14], [21, 22], [64, 14], [78, 52], [69, 88], [4, 40]],[["der Wecker", "o despertador"], ["die Zahnbürste", "a escova de dentes"], ["das Fenster", "a janela"], ["die Brötchen", "os pãezinhos"], ["der Mülleimer", "a lixeira"], ["der Bademantel", "o roupão de banho"]]],
    deutschkurs:["sala de aula para adultos em Berlim; o professor está ao lado da lousa verde e vazia, uma aluna levanta a mão e, pela janela, aparece a torre de televisão",[[63, 18], [90, 22], [7, 84], [42, 88], [73, 85], [21, 10]],[["der Lehrer", "o professor"], ["die Tafel", "a lousa"], ["das Heft", "o caderno"], ["das Buch", "o livro"], ["der Bleistift", "o lápis"], ["der Fernsehturm", "a torre de televisão"]]],
    labor:["laboratório de química de uma escola em Heidelberg; a professora e dois alunos, de jaleco e óculos de proteção, aquecem um líquido azul; pela janela, as ruínas do castelo",[[65, 45], [53, 52], [12, 92], [42, 91], [64, 91], [27, 92]],[["die Schutzbrille", "os óculos de proteção"], ["der Kolben", "o balão de vidro (Erlenmeyer)"], ["das Reagenzglas", "o tubo de ensaio"], ["der Bunsenbrenner", "o bico de Bunsen"], ["die Waage", "a balança"], ["das Becherglas", "o béquer"]]],
    geburtstag:["aniversário de 80 anos num jardim perto de Freiburg; a avó recebe um buquê de flores diante da mesa com bolo, café e presente; em volta, o avô e a família, e ao fundo as montanhas da Floresta Negra",[[31, 24], [46, 22], [49, 86], [29, 90], [24, 53], [67, 88]],[["die Oma", "a avó"], ["der Blumenstrauß", "o buquê de flores"], ["die Torte", "o bolo"], ["das Geschenk", "o presente"], ["die Kaffeekanne", "o bule de café"], ["die Enkelin", "a neta"]]],
    weihnachtsmarkt:["mercado de Natal em Dresden ao anoitecer, com neve leve; um casal com canecas quentes, corações de pão de mel numa barraca, uma estrela iluminada, a roda-gigante e a cúpula de uma igreja barroca",[[24, 12], [19, 54], [39, 73], [46, 37], [50, 18], [86, 12]],[["der Stern", "a estrela"], ["der Lebkuchen", "o pão de mel"], ["die Tasse", "a caneca"], ["die Mütze", "o gorro"], ["das Riesenrad", "a roda-gigante"], ["die Kirche", "a igreja"]]],
    /*IMG*/
  };
  window.CENAS_DE.forEach(c=>{const m=IMG[c.id];c.img="de-"+c.id;if(!m){c.off=1;return;}c.alt="Ilustração em aquarela: "+m[0];c.pins=m[1];c.legend=m[2].map((x,i)=>[i+1,x[0],x[1]]);});
})();
