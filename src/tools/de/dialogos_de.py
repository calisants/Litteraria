"""Diálogos (18, 4 falas cada) e frases (6 páginas de 4) em alemão. Texto, traduções e notas: escritos por Claude, sem fonte conferida.
Os temas seguem a mesma ordem dos outros idiomas (títulos das páginas em content.js / content4.js). Usado por mk_de.py."""
DIA=[
 [ # 1 café
  ("Guten Tag, was möchten Sie trinken?","Bom dia, o que deseja beber?","«Sie» com maiúscula é o tratamento formal (o senhor, a senhora)."),
  ("Ich hätte gern einen Kaffee, bitte.","Eu queria um café, por favor.","«Ich hätte gern» é o jeito educado de pedir. «Kaffee» é masculino: como objeto, «einen»."),
  ("Mit Milch und Zucker?","Com leite e açúcar?","«Mit» quer dizer «com»; o contrário é «ohne» (sem)."),
  ("Nur mit Milch, danke.","Só com leite, obrigado(a).","«Nur» quer dizer «só, apenas»."),
 ],[ # 2 apresentações
  ("Hallo, wie heißt du?","Oi, como você se chama?","«Du» é o tratamento informal. O formal seria «Wie heißen Sie?»."),
  ("Ich heiße Julia, und du?","Eu me chamo Julia, e você?","«Heißen» quer dizer «chamar-se»: não precisa de «me»."),
  ("Ich bin Lukas und komme aus Hamburg.","Eu sou o Lukas e sou de Hamburgo.","«Kommen aus» + lugar diz de onde a pessoa é."),
  ("Freut mich, dich kennenzulernen!","Prazer em conhecer você!","«Kennenlernen» quer dizer «conhecer (pela primeira vez)». O «zu» entra no meio do verbo."),
 ],[ # 3 direções
  ("Entschuldigung, wo ist der Bahnhof?","Com licença, onde fica a estação?","«Entschuldigung» serve para chamar a atenção de alguém e para pedir desculpas."),
  ("Gehen Sie geradeaus und dann links.","Siga em frente e depois à esquerda.","No pedido formal, o verbo vem antes de «Sie»: «Gehen Sie»."),
  ("Ist es weit von hier?","É longe daqui?","Pergunta de sim ou não: o verbo vem primeiro."),
  ("Nein, nur fünf Minuten zu Fuß.","Não, só cinco minutos a pé.","«Zu Fuß» quer dizer «a pé»."),
 ],[ # 4 compras
  ("Kann ich Ihnen helfen?","Posso ajudar?","«Helfen» pede o dativo: «Ihnen» (ao senhor, à senhora)."),
  ("Ja, ich suche einen Pullover in Blau.","Sim, procuro um suéter azul.","«Pullover» é masculino: como objeto, «einen»."),
  ("Welche Größe haben Sie?","Que tamanho o senhor usa?","«Größe» é o tamanho da roupa; em alemão se diz «ter» um tamanho."),
  ("Größe M. Darf ich ihn anprobieren?","Tamanho M. Posso experimentar?","«Dürfen» pede permissão. «Ihn» retoma «der Pullover»."),
 ],[ # 5 restaurante
  ("Haben Sie schon gewählt?","Já escolheram?","Perfekt: «haben» + particípio («gewählt») no fim."),
  ("Ja, ich nehme die Suppe und den Fisch.","Sim, vou querer a sopa e o peixe.","No restaurante, «ich nehme» quer dizer «vou querer»."),
  ("Und was möchten Sie dazu trinken?","E o que deseja beber para acompanhar?","«Dazu» quer dizer «para acompanhar isso»."),
  ("Ein Glas Wasser, bitte.","Um copo de água, por favor.","Em alemão não há «de» entre o copo e a bebida: «ein Glas Wasser»."),
 ],[ # 6 hotel
  ("Guten Abend, ich habe ein Zimmer reserviert.","Boa noite, reservei um quarto.","Os verbos em «-ieren» não levam «ge-» no particípio: «reserviert»."),
  ("Auf welchen Namen, bitte?","Em nome de quem, por favor?","«Auf den Namen …» é como se diz «em nome de…» numa reserva."),
  ("Auf den Namen Silva, für zwei Nächte.","Em nome de Silva, por duas noites.","«Nächte» é o plural de «Nacht»: a vogal ganha trema."),
  ("Hier ist Ihr Schlüssel, Zimmer zwölf.","Aqui está a sua chave, quarto doze.","«Ihr» com maiúscula é «seu/sua» no tratamento formal."),
 ],[ # 7 farmácia
  ("Guten Tag, haben Sie etwas gegen Kopfschmerzen?","Bom dia, a senhora tem algo para dor de cabeça?","Remédio «para» uma dor se diz «gegen» (contra)."),
  ("Ja, diese Tabletten helfen schnell.","Sim, estes comprimidos ajudam rápido.","«Tabletten» é o plural de «die Tablette»."),
  ("Wie oft soll ich sie nehmen?","Quantas vezes devo tomar?","«Sollen» pergunta o que a pessoa deve fazer, segundo a orientação de alguém."),
  ("Das steht hier auf der Packung.","Está escrito aqui na embalagem.","«Stehen» também quer dizer «estar escrito»."),
 ],[ # 8 telefone
  ("Guten Tag, hier spricht Anna Weber.","Bom dia, aqui fala Anna Weber.","Ao telefone se diz «hier spricht» ou «hier ist» + o nome."),
  ("Guten Tag, kann ich bitte Herrn Koch sprechen?","Bom dia, posso falar com o senhor Koch, por favor?","«Herr» vira «Herrn» quando não é o sujeito da frase."),
  ("Er ist leider nicht da.","Infelizmente ele não está.","«Da sein» quer dizer «estar presente»."),
  ("Dann rufe ich später noch einmal an.","Então ligo de novo mais tarde.","«Anrufen» se separa: «rufe» no começo e «an» no fim."),
 ],[ # 9 táxi
  ("Guten Abend, zum Flughafen bitte.","Boa noite, para o aeroporto, por favor.","«Zum» = «zu dem»."),
  ("Gern. Haben Sie Gepäck?","Claro. A senhora tem bagagem?","«Gepäck» não tem plural em alemão."),
  ("Ja, einen großen Koffer.","Sim, uma mala grande.","O adjetivo antes do substantivo ganha terminação: «einen großen Koffer»."),
  ("Kein Problem, der passt in den Kofferraum.","Sem problema, ela cabe no porta-malas.","«Passen» quer dizer «caber, servir»."),
 ],[ # 10 clima
  ("Wie wird das Wetter morgen?","Como vai estar o tempo amanhã?","«Werden» fala do que vai acontecer."),
  ("Es soll den ganzen Tag regnen.","Dizem que vai chover o dia inteiro.","«Es soll…» conta o que os outros dizem ou a previsão."),
  ("Schade, dann bleiben wir zu Hause.","Que pena, então ficamos em casa.","Depois de «dann», o verbo vem antes do sujeito."),
  ("Oder wir nehmen einen Regenschirm mit!","Ou levamos um guarda-chuva!","«Mitnehmen» (levar consigo) se separa: o «mit» vai para o fim."),
 ],[ # 11 aeroporto
  ("Ihren Pass und die Bordkarte, bitte.","Seu passaporte e o cartão de embarque, por favor.","«Pass» é masculino: como objeto, «Ihren Pass»."),
  ("Hier, bitte. Von welchem Gate geht der Flug?","Aqui está. De que portão sai o voo?","«Hier, bitte» se diz ao entregar algo."),
  ("Von Gate acht, in vierzig Minuten.","Do portão oito, em quarenta minutos.","«In» + tempo diz daqui a quanto tempo."),
  ("Vielen Dank, dann habe ich noch Zeit.","Muito obrigado(a), então ainda tenho tempo.","«Noch» quer dizer «ainda»."),
 ],[ # 12 supermercado
  ("Entschuldigung, wo finde ich die Eier?","Com licença, onde encontro os ovos?","«Eier» é o plural de «das Ei»."),
  ("Im zweiten Gang, neben der Milch.","No segundo corredor, ao lado do leite.","«Neben» (ao lado de) pede o dativo quando diz onde algo está."),
  ("Danke. Brauche ich eine Tüte?","Obrigado(a). Preciso de uma sacola?","«Brauchen» quer dizer «precisar de»: em alemão não há «de»."),
  ("Tüten gibt es an der Kasse.","Há sacolas no caixa.","«Es gibt» quer dizer «há, existe»."),
 ],[ # 13 médico
  ("Was fehlt Ihnen denn?","O que o senhor tem?","É a pergunta comum no consultório; ao pé da letra, «o que lhe falta?»."),
  ("Ich habe seit gestern Fieber und Husten.","Estou com febre e tosse desde ontem.","Com «seit» (desde), o verbo fica no presente em alemão."),
  ("Machen Sie bitte den Mund auf.","Abra a boca, por favor.","«Aufmachen» (abrir) se separa: «auf» vai para o fim."),
  ("Muss ich im Bett bleiben?","Preciso ficar na cama?","«Müssen» fala de necessidade."),
 ],[ # 14 convite
  ("Hast du am Samstag schon etwas vor?","Você já tem algum plano para sábado?","«Vorhaben» (ter planos) se separa: «vor» vai para o fim."),
  ("Nein, noch nicht. Warum?","Não, ainda não. Por quê?","«Noch nicht» quer dizer «ainda não»."),
  ("Ich mache eine Party und lade dich ein.","Vou dar uma festa e estou convidando você.","«Einladen» (convidar) se separa: «ein» vai para o fim."),
  ("Super, ich komme gern!","Ótimo, vou com prazer!","«Gern» mostra que a pessoa faz algo com gosto."),
 ],[ # 15 universidade
  ("Was studierst du?","O que você estuda na faculdade?","«Studieren» é estudar na universidade; estudar para a prova é «lernen»."),
  ("Ich studiere Biologie im dritten Semester.","Estudo biologia, no terceiro semestre.","Não se usa artigo antes do nome do curso."),
  ("Ist das nicht sehr schwer?","Não é muito difícil?","«Schwer» quer dizer «difícil» e também «pesado»."),
  ("Doch, aber es macht mir Spaß.","É, sim, mas eu gosto.","«Doch» responde «sim» a uma pergunta feita com «não»."),
 ],[ # 16 objeto perdido
  ("Ich habe meine Tasche im Zug vergessen.","Esqueci minha bolsa no trem.","Perfekt: o particípio «vergessen» vai para o fim."),
  ("Wie sieht die Tasche aus?","Como é a bolsa?","«Aussehen» (parecer, ter aparência) se separa: «aus» vai para o fim."),
  ("Sie ist klein, braun und aus Leder.","Ela é pequena, marrom e de couro.","Depois de «sein», o adjetivo não muda. «Aus» diz de que material é."),
  ("Einen Moment, ich sehe im Fundbüro nach.","Um momento, vou olhar nos achados e perdidos.","«Nachsehen» (verificar) se separa: «nach» vai para o fim."),
 ],[ # 17 banco
  ("Ich möchte ein Konto eröffnen.","Eu gostaria de abrir uma conta.","Depois de «möchte», o segundo verbo vai para o fim, no infinitivo."),
  ("Gern. Haben Sie Ihren Ausweis dabei?","Claro. O senhor está com o documento?","«Dabeihaben» quer dizer «ter consigo»."),
  ("Ja, hier ist mein Reisepass.","Sim, aqui está meu passaporte.","«Reisepass» junta «Reise» (viagem) e «Pass» (passaporte)."),
  ("Danke. Bitte unterschreiben Sie hier unten.","Obrigado(a). Assine aqui embaixo, por favor.","«Unterschreiben» (assinar) não se separa."),
 ],[ # 18 passatempos
  ("Was machst du gern in deiner Freizeit?","O que você gosta de fazer no tempo livre?","Verbo + «gern» quer dizer «gostar de fazer»."),
  ("Ich lese viel und spiele Gitarre.","Leio muito e toco violão.","«Spielen» + instrumento não leva artigo."),
  ("Toll! Spielst du in einer Band?","Que legal! Você toca numa banda?","«Toll» quer dizer «ótimo, legal»."),
  ("Nein, nur für mich und meine Freunde.","Não, só para mim e meus amigos.","«Für» pede o acusativo: «mich»."),
 ]]
FRA=[
 [ # Ordem das palavras
  ("Heute trinke ich keinen Kaffee.","Hoje não tomo café.","O verbo fica sempre na segunda posição: «Heute» + «trinke» + «ich»."),
  ("Meine Mutter kommt morgen nicht.","Minha mãe não vem amanhã.","«Nicht» costuma vir no fim quando nega a frase inteira."),
  ("Ich kann dich sehr gut verstehen.","Consigo entender você muito bem.","Com «können», o segundo verbo vai para o fim, no infinitivo."),
  ("Er bleibt zu Hause, weil er müde ist.","Ele fica em casa porque está cansado.","Depois de «weil», o verbo vai para o fim."),
 ],[ # Concordância e artigos
  ("Das ist ein kleines Haus.","É uma casa pequena.","«Haus» é neutro: depois de «ein», o adjetivo ganha «-es»."),
  ("Ich habe eine neue Wohnung.","Tenho um apartamento novo.","«Wohnung» é feminino: «eine neue»."),
  ("Wir suchen den alten Schlüssel.","Procuramos a chave antiga.","«Schlüssel» é masculino. Como objeto: «den alten»."),
  ("Die Kinder sind sehr nett.","As crianças são muito simpáticas.","No plural, o artigo é «die». Depois de «sein», o adjetivo não muda."),
 ],[ # Passado e futuro
  ("Gestern habe ich lange gearbeitet.","Ontem trabalhei bastante tempo.","Perfekt com «haben»: o particípio vai para o fim."),
  ("Wir sind um neun Uhr angekommen.","Chegamos às nove horas.","«Ankommen» indica deslocamento e usa «sein»: «sind angekommen»."),
  ("Früher war hier ein Kino.","Antigamente havia um cinema aqui.","«War» é o passado (Präteritum) de «sein»."),
  ("Nächstes Jahr werden wir umziehen.","No ano que vem vamos nos mudar.","Futuro: «werden» + infinitivo no fim."),
 ],[ # Perguntas
  ("Was machst du am Wochenende?","O que você vai fazer no fim de semana?","A palavra de pergunta vem primeiro e o verbo vem logo depois."),
  ("Wann fährt der nächste Zug?","Quando sai o próximo trem?","«Wann» pergunta o momento."),
  ("Hast du meine Nachricht gelesen?","Você leu minha mensagem?","Sem palavra de pergunta, o verbo «haben» vem primeiro."),
  ("Wie viel kostet diese Jacke?","Quanto custa esta jaqueta?","«Wie viel» pergunta quantidade ou preço."),
 ],[ # Pronomes e possessivos
  ("Ich habe ihn gestern gesehen.","Eu o vi ontem.","«Ihn» é «ele» como objeto direto."),
  ("Sie gibt mir ihr Buch.","Ela me dá o livro dela.","«Mir» quer dizer «a mim»; «ihr Buch» é «o livro dela»."),
  ("Unser Lehrer kommt aus Wien.","Nosso professor é de Viena.","«Unser» é «nosso»; no feminino e no plural, «unsere»."),
  ("Das Geschenk ist für euch.","O presente é para vocês.","«Euch» é «vocês» como objeto (informal)."),
 ],[ # Lugar e tempo
  ("Die Katze schläft unter dem Tisch.","O gato dorme embaixo da mesa.","Onde algo está: dativo. «der Tisch» vira «dem Tisch»."),
  ("Am Montag gehe ich zum Arzt.","Na segunda-feira vou ao médico.","Com dias da semana se usa «am»."),
  ("Wir wohnen seit drei Jahren hier.","Moramos aqui há três anos.","«Seit» pede o dativo («Jahren») e o verbo fica no presente."),
  ("Im Sommer fahren wir ans Meer.","No verão vamos ao mar.","Para onde se vai: acusativo. «Ans» = «an das»."),
 ]]
