/* v1.109: complementos das séries (lista e ideias dela, aprovadas em 27/12/2026):
   nível (estimativa nossa) e lugar da história na ficha, e 3 exercícios por série:
   "recado"   = traduzir uma mensagem curta entre amigos, montando a frase com palavras (x = palavras que sobram);
   "tom"      = escolher entre a frase formal e a informal;
   "lacouvir" = ouvir a frase inteira na voz do aparelho e completar a palavra que falta (nunca trecho da série).
   Mensagens, frases e explicações: escritas por Claude, sem fonte conferida. Nada foi copiado das séries. */
(function(){
  const X={
  "fr:lupin":{niv:"B1-B2",reg:"Paris",
    rec:{pt:"Vamos ver outro episódio hoje à noite?",s:"On regarde un autre épisode ce soir\u00a0?",x:["demain","une"],why:"«Épisode» é masculino: un autre épisode."},
    tom:{q:"Você pergunta a uma senhora no museu se ela conhece a série. Qual frase é a formal?",o:["Vous connaissez la série « Lupin » ?","Tu connais la série « Lupin » ?"],why:"Com quem você não conhece, use «vous». «Tu» é para amigos e família.",pt:"A senhora conhece a série «Lupin»?"},
    ouv:{s:"Il change souvent de ___.",w:"déguisement",o:["collier","chapeau","musée"],pt:"Ele troca de disfarce com frequência."}},
  "fr:dixpourcent":{niv:"B2",reg:"Paris",
    rec:{pt:"Eu te ligo de volta mais tarde.",s:"Je te rappelle plus tard.",x:["vous","moins"],why:"O pronome «te» fica antes do verbo."},
    tom:{q:"Você escreve para um cliente da agência. Qual frase é a formal?",o:["Je vous rappelle plus tard.","Je te rappelle plus tard."],why:"Com cliente, use «vous». A frase é a mesma; só o pronome muda.",pt:"Ligo de volta para o senhor mais tarde."},
    ouv:{s:"Le ___ commence demain.",w:"tournage",o:["contrat","rôle","film"],pt:"A filmagem começa amanhã."}},
  "fr:revenants":{niv:"B1-B2",reg:"uma cidadezinha de montanha",
    rec:{pt:"Não entendi o final.",s:"Je n'ai pas compris la fin.",x:["le","suis"],why:"«Fin» é feminino (la fin), e «comprendre» usa «avoir» no passado."},
    tom:{q:"Uma vizinha idosa parece assustada. Qual pergunta é a formal?",o:["Excusez-moi, que s'est-il passé ?","Hé, il s'est passé quoi ?"],why:"«Excusez-moi» e a pergunta com inversão («s'est-il») deixam a frase formal.",pt:"Com licença, o que aconteceu?"},
    ouv:{s:"Ils ne se souviennent de ___.",w:"rien",o:["tout","loin","bien"],pt:"Eles não se lembram de nada."}},
  "fr:plancoeur":{niv:"B1-B2",reg:"Paris",
    rec:{pt:"Estou atrasada, te mando uma mensagem.",s:"Je suis en retard, je t'envoie un message.",x:["une","ai"],why:"«Estar atrasada» é «être en retard», com «être»."},
    tom:{q:"Você marca uma reunião com a sua chefe. Qual frase combina?",o:["Est-ce que nous pouvons nous voir ce soir ?","On se voit ce soir ?"],why:"«Nous» e «est-ce que» deixam a pergunta mais formal. «On se voit ?» é para amigos.",pt:"Podemos nos ver hoje à noite?"},
    ouv:{s:"Je finis le ___ à dix-huit heures.",w:"boulot",o:["balcon","conseil","verre"],pt:"Saio do trabalho às seis da tarde."}},
  "it:baby":{niv:"B1-B2",reg:"Roma (bairro Parioli)",
    rec:{pt:"Confio em você, me conte tudo.",s:"Mi fido di te, raccontami tutto.",x:["a","niente"],why:"«Fidarsi» pede «di»: mi fido di te."},
    tom:{q:"Você pergunta à diretora da escola que série ela está vendo. Qual frase é a formal?",o:["Che serie sta guardando?","Che serie stai guardando?"],why:"Com «Lei» (formal), o verbo vai para a 3ª pessoa: sta. Com «tu»: stai.",pt:"Que série a senhora está vendo?"},
    ouv:{s:"Hanno un ___.",w:"segreto",o:["liceo","zaino","compagno"],pt:"Elas têm um segredo."}},
  "it:curon":{niv:"B1-B2",reg:"Alto Ádige, na fronteira com a Áustria",
    rec:{pt:"Não a veja sozinha à noite!",s:"Non guardarla da sola di notte!",x:["solo","il"],why:"Falando com uma mulher, «da sola». Para proibir com «tu»: «non» + infinitivo."},
    tom:{q:"No hotel, você pergunta ao dono sobre o campanário. Qual frase é a formal?",o:["Scusi, conosce la storia del campanile?","Scusa, conosci la storia del campanile?"],why:"«Scusi» e «conosce» são formas de «Lei». «Scusa» e «conosci» são de «tu».",pt:"Com licença, o senhor conhece a história do campanário?"},
    ouv:{s:"C'è un ___ in mezzo al lago.",w:"campanile",o:["bosco","ghiaccio","gemello"],pt:"Há um campanário no meio do lago."}},
  "it:montalbano":{niv:"B2-C1 (os personagens misturam italiano e siciliano)",reg:"Vigàta, cidade inventada da Sicília",
    rec:{pt:"Não me diga quem foi!",s:"Non dirmi chi è stato!",x:["che","sei"],why:"«Quem» é «chi». «Dirmi» = dire + mi."},
    tom:{q:"O delegado fala com uma testemunha que não conhece. Qual frase é a formal?",o:["Mi dica la verità.","Dimmi la verità."],why:"«Mi dica» é o pedido com «Lei». «Dimmi» é com «tu».",pt:"Diga-me a verdade."},
    ouv:{s:"C'è un ___ importante.",w:"indizio",o:["testimone","commissario","pesce"],pt:"Há uma pista importante."}},
  "it:lidia":{niv:"B2",reg:"Turim, no fim do século XIX",
    rec:{pt:"Você tem razão, não é justo!",s:"Hai ragione, non è giusto!",x:["sei","giusta"],why:"Em italiano se «tem» razão: avere ragione."},
    tom:{q:"No tribunal, você fala com o juiz. Qual frase é a formal?",o:["Mi scusi, posso parlare?","Scusami, posso parlare?"],why:"«Mi scusi» é com «Lei»; «scusami» é com «tu».",pt:"Com licença, posso falar?"},
    ouv:{s:"Ci vogliono le ___.",w:"prove",o:["lettere","leggi","donne"],pt:"É preciso ter provas."}},
  "it:guida":{niv:"A2-B1",reg:"Turim",
    rec:{pt:"Boa sorte na entrevista!",s:"In bocca al lupo per il colloquio!",x:["lo","della"],why:"O «boa sorte» italiano é «in bocca al lupo», e «para a entrevista» é «per il colloquio»."},
    tom:{q:"Você escreve um e-mail para marcar a entrevista de emprego. Qual frase combina?",o:["Buongiorno, vorrei fissare un colloquio.","Ciao, quando ci vediamo?"],why:"«Buongiorno» e «vorrei» (eu gostaria) são o tom do trabalho. «Ciao» é para amigos.",pt:"Bom dia, eu gostaria de marcar uma entrevista."},
    ouv:{s:"Ho bisogno di un ___.",w:"consiglio",o:["divano","collega","segno"],pt:"Preciso de um conselho."}},
  "en:stranger":{niv:"B1-B2",reg:"Hawkins, cidade inventada de Indiana, nos Estados Unidos",
    rec:{pt:"Quer ver junto comigo hoje à noite?",s:"Do you want to watch it together tonight?",x:["are","watching"],why:"A pergunta começa com «do», e «want» pede «to» antes do outro verbo."},
    tom:{q:"Você pede silêncio a um desconhecido no cinema. Qual frase é a mais educada?",o:["Excuse me, could you speak more quietly, please?","Hey, be quiet!"],why:"«Could you… please?» é um pedido. «Be quiet!» é uma ordem.",pt:"Com licença, você poderia falar mais baixo, por favor?"},
    ouv:{s:"It's a bit ___.",w:"scary",o:["secret","sorry","small"],pt:"Dá um pouco de medo."}},
  "en:sherlock":{niv:"B2-C1 (fala rápida)",reg:"Londres",
    rec:{pt:"Eu não esperava por isso!",s:"I didn't see that coming!",x:["saw","came"],why:"Depois de «didn't», o verbo fica na forma simples: see, e não saw."},
    tom:{q:"Você manda uma mensagem a um possível cliente. Qual frase combina?",o:["I would like to meet you this afternoon.","Come round at three!"],why:"«I would like to» é o jeito educado de propor. «Come round» é para amigos.",pt:"Eu gostaria de encontrá-lo hoje à tarde."},
    ouv:{s:"He lives at 221B Baker ___.",w:"Street",o:["Station","House","Park"],pt:"Ele mora na Baker Street, 221B."}},
  "en:downton":{niv:"B2",reg:"Yorkshire, na Inglaterra",
    rec:{pt:"Quer um chá?",s:"Do you want some tea?",x:["a","does"],why:"Entre amigos, «do you want» basta. Ao oferecer, usa-se «some»."},
    tom:{q:"Você oferece chá a uma visita importante. Qual frase é a mais formal?",o:["Would you like some tea?","Want some tea?"],why:"«Would you like» é a oferta educada. Sem «do you», «want some tea?» é bem informal.",pt:"A senhora aceita um chá?"},
    ouv:{s:"That would be ___.",w:"lovely",o:["early","lonely","likely"],pt:"Seria ótimo."}},
  "en:abbott":{niv:"B1-B2",reg:"Filadélfia, nos Estados Unidos",
    rec:{pt:"Adivinhe o que aconteceu na escola!",s:"Guess what happened at school!",x:["happen","on"],why:"«Happened» está no passado, e «na escola» é «at school»."},
    tom:{q:"Você escreve para a diretora pedindo material. Qual frase combina?",o:["Could we have some more supplies, please?","We need stuff now!"],why:"«Could we have… please?» é um pedido educado. «Stuff» (coisas) é informal.",pt:"Poderíamos receber mais material, por favor?"},
    ouv:{s:"She teaches second ___.",w:"grade",o:["school","globe","kid"],pt:"Ela dá aula para o segundo ano."}},
  "de:dark":{niv:"B2",reg:"Winden, cidadezinha inventada da Alemanha",
    rec:{pt:"Sem spoiler, por favor!",s:"Keine Spoiler, bitte!",x:["Kein","danke"],why:"«Spoiler» aqui é plural, então «keine»."},
    tom:{q:"Você pergunta ao vizinho mais velho se ele conhece a série. Qual frase é a formal?",o:["Kennen Sie die Serie «Dark»?","Kennst du die Serie «Dark»?"],why:"«Sie», com maiúscula, é o tratamento formal. «Du» é para amigos e família.",pt:"O senhor conhece a série «Dark»?"},
    ouv:{s:"Ich schaue gerade die erste ___.",w:"Staffel",o:["Serie","Höhle","Familie"],pt:"Estou vendo a primeira temporada."}},
  "de:kaiserin":{niv:"B2",reg:"Viena, na Áustria do século XIX",
    rec:{pt:"O que você acha da série?",s:"Wie findest du die Serie?",x:["Was","der"],why:"A pergunta usa «wie» (como): como você acha a série?"},
    tom:{q:"Você pede a opinião de uma professora. Qual frase é a formal?",o:["Wie finden Sie die Serie?","Wie findest du die Serie?"],why:"Com «Sie», o verbo termina em -en: finden Sie. Com «du», em -st: findest du.",pt:"O que a senhora acha da série?"},
    ouv:{s:"Das ist eine wahre ___.",w:"Geschichte",o:["Schwester","Hochzeit","Freiheit"],pt:"É uma história real."}},
  "de:d83":{niv:"B2",reg:"as duas Alemanhas de 1983",
    rec:{pt:"Eu não sabia disso.",s:"Ich habe das nicht gewusst.",x:["bin","kein"],why:"O particípio («gewusst») vai para o fim, e a negação é «nicht»."},
    tom:{q:"Você pede a um senhor que conte mais sobre 1983. Qual frase é a formal?",o:["Erzählen Sie mir bitte mehr!","Erzähl mir mehr!"],why:"No pedido formal, o «Sie» aparece depois do verbo: erzählen Sie.",pt:"Conte-me mais, por favor!"},
    ouv:{s:"Er arbeitet als ___.",w:"Spion",o:["Koch","Lehrer","Arzt"],pt:"Ele trabalha como espião."}},
  "de:biohackers":{niv:"B1-B2",reg:"Freiburg, no sudoeste da Alemanha",
    rec:{pt:"A gente se encontra às oito na república?",s:"Treffen wir uns um acht in der WG?",x:["am","die"],why:"Com horas usa-se «um»: um acht."},
    tom:{q:"Você quer uma hora com a professora da universidade. Qual frase é a formal?",o:["Haben Sie morgen kurz Zeit für mich?","Hast du morgen kurz Zeit für mich?"],why:"Com a professora, «Sie». Entre estudantes, «du».",pt:"A senhora tem um tempinho para mim amanhã?"},
    ouv:{s:"Ich muss noch ___.",w:"lernen",o:["schlafen","kochen","gehen"],pt:"Ainda preciso estudar."}}
  };
  Object.keys(SERIES).forEach(l=>SERIES[l].forEach(c=>{
    const x=X[l+":"+c.id];if(!x)return;
    c.fic.push(["Onde se passa",x.reg],["Nível para assistir",x.niv]);c.niv=1;
    c.ex.push(
      {t:"recado",s:x.rec.s,x:x.rec.x,why:x.rec.why,pt:x.rec.pt},
      {t:"tom",q:x.tom.q,o:x.tom.o,why:x.tom.why,fr:x.tom.o[0],pt:x.tom.pt},
      {t:"lacouvir",s:x.ouv.s,o:[x.ouv.w].concat(x.ouv.o),why:"",fr:x.ouv.s.replace("___",x.ouv.w),pt:x.ouv.pt});
  }));
})();
