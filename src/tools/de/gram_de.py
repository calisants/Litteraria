"""Gramática do alemão (v1.105): itens e cartões de regra, conjugações para o Treino. Gera ../../alemao_gram.js.
Uso: python3 -I gram_de.py [nouns.csv do german-nouns, para conferir os plurais]
Conjugações: verbos_de.json (ext_verbos.py). Frases e explicações: Claude, com as fontes de regra indicadas em cada cartão."""
import json,os,sys,random,csv,collections,re
H=os.path.dirname(os.path.abspath(__file__))
V=json.load(open(H+'/verbos_de.json',encoding='utf8'))
R=random.Random(1105)
IT=collections.OrderedDict()
def mk(q,ok,wr,w,s=None,k=None,d=None):
    assert ok not in wr and len(set(wr))==len(wr) and 2<=len(wr)<=3,(q,ok,wr)
    o=[ok]+wr;R.shuffle(o)
    if s is None:s=re.sub(r'\s*\([^()]*\)\s*$','',q).replace('___',ok) if '___' in q else ok
    r={'q':q,'o':o,'a':o.index(ok),'w':w,'s':s,'k':k or s}
    if d:r['d']=d
    return r
def page(t,items):
    assert len(items)==6,(t,len(items));IT.setdefault(t,[]).append(items)
PR=['ich','du','er','wir','ihr','sie (eles)']
PN=['ich','du','er','wir','ihr','sie']
TN={'pres':'presente','pret':'Präteritum','k2':'Konjunktiv II'}
def forms(v,t):return V[v][t]
def tab(v,t):return ' · '.join(PN[i]+' '+forms(v,t)[i] for i in range(6))
def conj(v,i,t,wr=None):
    F=forms(v,t);ok=F[i];c=[x for x in dict.fromkeys(F) if x!=ok]
    if wr is None:
        R.shuffle(c);wr=c[:3]
        if len(wr)<3:
            for t2 in ('pres','pret','k2'):
                for x in V[v][t2]:
                    if x!=ok and x not in wr and len(wr)<3:wr.append(x)
    d={}
    for x in wr:
        if x in F:d[x]='«%s» é a forma de %s no %s de «%s», não a que o exercício pede.'%(x,' / '.join('«'+PN[j]+'»' for j in range(6) if F[j]==x),TN[t],v)
    return mk('%s ___  (%s, %s)'%(PR[i],v,TN[t]),ok,wr,('Presente' if t=='pres' else TN[t])+' de «%s»: %s.'%(v,tab(v,t)),s=PN[i]+' '+ok,d=d)
def F(q,ok,wr,w,**k):return mk(q,ok,wr.split('/'),w,**k)
def C(pt,ok,wr,w):return mk('Como dizer: '+pt,ok,wr.split('/'),w)

# ---------- classes ----------
DEF={'ADJETIVO':('um adjetivo','O adjetivo descreve ou qualifica um substantivo.'),'VERBO':('um verbo','O verbo indica ação ou estado e muda com a pessoa e o tempo.'),
'SUBSTANTIVO':('um substantivo','O substantivo dá nome a pessoas, coisas e lugares. Em alemão ele sempre começa com letra maiúscula.'),'ADVÉRBIO':('um advérbio','O advérbio diz como, onde, quando ou quanto.'),
'ARTIGO':('um artigo','O artigo vem antes do substantivo e mostra o gênero.'),'PREPOSIÇÃO':('uma preposição','A preposição liga palavras e indica lugar, tempo, companhia etc.'),
'PRONOME':('um pronome','O pronome fica no lugar de um substantivo.'),'CONJUNÇÃO':('uma conjunção','A conjunção liga duas partes da frase.'),'INTERJEIÇÃO':('uma interjeição','A interjeição mostra uma emoção ou reação.')}
def cls(s,c,ok,wr):
    a,b=DEF[c];g='a' if a.startswith('uma') else 'o'
    return mk(s+'\nQual palavra é '+g+' '+c+'?',ok,wr.split('/'),'«%s» é %s. %s'%(ok,a,b),s=s,k=s)
page('classes',[cls('Die kleine Katze schläft auf dem Sofa.','ADJETIVO','kleine','Katze/schläft/Sofa'),cls('Der Hund trinkt kaltes Wasser.','VERBO','trinkt','Hund/kaltes/Wasser'),
 cls('Meine Schwester kauft ein Buch.','SUBSTANTIVO','Buch','kauft/meine/ein'),cls('Wir gehen heute ins Kino.','ADVÉRBIO','heute','gehen/wir/Kino'),
 cls('Der Lehrer schreibt einen Brief.','ARTIGO','Der','Lehrer/schreibt/Brief'),cls('Anna wohnt mit ihrer Mutter.','PREPOSIÇÃO','mit','wohnt/ihrer/Mutter')])
page('classes',[cls('Das alte Auto fährt langsam.','ADVÉRBIO','langsam','alte/Auto/fährt'),cls('Das Kind isst einen roten Apfel.','ADJETIVO','roten','Kind/isst/Apfel'),
 cls('Morgen lerne ich Deutsch.','VERBO','lerne','Morgen/ich/Deutsch'),cls('Die Sonne scheint durch das Fenster.','PREPOSIÇÃO','durch','Sonne/scheint/Fenster'),
 cls('Im Garten steht ein großer Baum.','SUBSTANTIVO','Baum','steht/großer/ein'),cls('Eine Frau wartet dort.','ARTIGO','Eine','Frau/wartet/dort')])
page('classes',[cls('Paul ist müde, aber er arbeitet weiter.','PRONOME','er','müde/arbeitet/weiter'),cls('Ich esse Brot und trinke Milch.','CONJUNÇÃO','und','Brot/esse/Milch'),
 cls('Aua! Mein Fuß tut weh.','INTERJEIÇÃO','Aua','Fuß/weh/mein'),cls('Siehst du das Haus? Ich finde es schön.','PRONOME','es','Haus/finde/schön'),
 cls('Ich bleibe zu Hause, weil es regnet.','CONJUNÇÃO','weil','bleibe/regnet/Hause'),cls('Ach, das wusste ich nicht!','INTERJEIÇÃO','Ach','wusste/nicht/das')])
# ---------- artigos, página 2 (a 1ª é a do piloto, em alemao.js) ----------
page('artigos',[F('Ich habe ___ Schwester.  (uma irmã)','eine','ein/einen/der','«Schwester» é feminino: «eine». O feminino não muda quando é objeto.'),
 F('Das ist ___ Hund.  (um cachorro)','ein','einen/eine/das','«Hund» é masculino e aqui vem depois de «ist» (é). Depois de «sein» não há objeto, então fica «ein».'),
 F('Ich sehe ___ Hund.  (um cachorro)','einen','ein/eine/der','«Hund» é masculino e é a coisa vista (objeto): «ein» vira «einen».'),
 F('Er kauft ___ Auto.  (um carro)','ein','einen/eine/die','«Auto» é neutro: «ein», e o neutro não muda como objeto.'),
 F('___ Kinder spielen im Park.  (as crianças)','Die','Der/Das/Den','No plural o artigo é «die» para os três gêneros: das Kind, die Kinder.'),
 F('Ich habe ___ Zeit.  (nenhum tempo, não tenho tempo)','keine','kein/keinen/nicht','«Zeit» é feminino: «keine». «Kein» é «ein» com k- e leva as mesmas terminações.')])
# ---------- plural ----------
PLU=[[('der Tag','Tage',['Tagen','Täge','Täger'],'Muitos masculinos e neutros ganham «-e».'),('die Blume','Blumen',['Blume','Blumes','Blümer'],'A maioria dos femininos ganha «-n» ou «-en».'),
 ('das Kind','Kinder',['Kinde','Kinden','Kinds'],'Alguns neutros ganham «-er».'),('das Auto','Autos',['Auten','Autoer','Autoe'],'Palavras emprestadas costumam ganhar «-s».'),
 ('der Lehrer','Lehrer',['Lehrers','Lehreren','Lehrere'],'Masculinos e neutros em «-er», «-el» e «-en» em geral não mudam.'),('die Hand','Hände',['Handen','Hands','Händer'],'Alguns femininos de uma sílaba ganham trema e «-e».')],
 [('das Mädchen','Mädchen',['Mädchens','Mädchene','Mädcher'],'Palavras em «-chen» e «-lein» não mudam no plural.'),('die Wohnung','Wohnungen',['Wohnunge','Wohnungs','Wohnünger'],'Femininos em «-ung» ganham «-en».'),
 ('der Apfel','Äpfel',['Apfels','Äpfeln','Apfeln'],'Alguns masculinos em «-el» só ganham trema.'),('das Haus','Häuser',['Hause','Hausen','Hauser'],'Neutros de uma sílaba podem ganhar «-er» com trema.'),
 ('der Baum','Bäume',['Baume','Bäumer','Baumen'],'Muitos masculinos ganham trema e «-e».'),('die Tochter','Töchter',['Tochtern','Töchtern','Tochters'],'«Mutter» e «Tochter» só ganham trema: Mütter, Töchter.')]]
for pg in PLU:page('plural',[mk('%s  →  die ___'%a,b,w,e,s='die '+b,k='die '+b) for a,b,w,e in pg])
# ---------- presente ----------
page('presente',[conj('sein',0,'pres'),conj('haben',2,'pres'),conj('machen',1,'pres'),conj('wohnen',3,'pres',['wohne','wohnst','wohnt']),conj('sein',4,'pres'),conj('arbeiten',2,'pres')])
page('presente',[conj('sprechen',1,'pres',['spreche','sprechst','spricht']),conj('fahren',2,'pres',['fahrt','fährst','fahren']),conj('essen',2,'pres',['esst','esse','essen']),conj('lesen',1,'pres',['lese','lest','lesen']),conj('nehmen',2,'pres',['nehmt','nehme','nimmst']),conj('schlafen',1,'pres',['schlafst','schlafe','schläft'])])
page('presente',[conj('können',0,'pres',['könne','kannst','können']),conj('müssen',2,'pres',['musst','müssen','müsst']),conj('wollen',1,'pres',['will','wollt','wollst']),conj('mögen',0,'pres'),conj('wissen',2,'pres',['weißt','wisst','wissen']),conj('werden',2,'pres',['werdet','wirst','werden'])])
# ---------- negacao ----------
page('negacao',[C('Eu não falo inglês.','Ich spreche kein Englisch.','Ich nicht spreche Englisch./Ich spreche Englisch kein./Ich kein spreche Englisch.','«Englisch» está sem artigo: nega-se com «kein», antes do substantivo.'),
 C('Ele não vem hoje.','Er kommt heute nicht.','Er nicht kommt heute./Er kommt kein heute./Nicht er heute kommt.','Para negar o verbo usa-se «nicht». Aqui ele vai para o fim da frase, depois do tempo.'),
 C('Eu não tenho carro.','Ich habe kein Auto.','Ich habe nicht Auto./Ich nicht habe Auto./Ich habe keinen Auto.','«Ter um carro» levaria «ein»; a negação de «ein» é «kein». «Auto» é neutro: «kein».'),
 C('A sopa não está quente.','Die Suppe ist nicht heiß.','Die Suppe ist kein heiß./Die Suppe nicht ist heiß./Die Suppe ist heiß nicht.','Com «sein» + adjetivo, «nicht» vem antes do adjetivo.'),
 C('Você mora aqui? (pergunta correta)','Wohnst du hier?','Du hier wohnst?/Hier du wohnst?/Tust du wohnen hier?','Na pergunta de sim ou não, o verbo vem primeiro. O alemão não usa um auxiliar como o «do» do inglês.'),
 C('Onde você mora? (pergunta correta)','Wo wohnst du?','Wo du wohnst?/Du wohnst wo?/Wohnst wo du?','Palavra interrogativa, depois o verbo, depois o sujeito.')])
page('negacao',[F('Das ist ___ mein Buch.  (este não é o meu livro)','nicht','kein/keine/nichts','Diante de possessivo («mein») usa-se «nicht», não «kein».'),
 F('Ich habe ___ Bruder.  (não tenho irmão)','keinen','kein/keine/nicht','«Bruder» é masculino e objeto: «einen», então «keinen».'),
 F('Ich sehe ___.  (não vejo nada)','nichts','nicht/kein/niemand','«Nichts» = nada. «Nicht» = não.'),
 F('___ ist zu Hause.  (ninguém está em casa)','Niemand','Nichts/Nicht/Keine','«Niemand» = ninguém. Não se põe outro «nicht»: uma negação basta.'),
 F('— Kommst du nicht mit? — ___, ich komme mit!  (vou, sim)','Doch','Ja/Nein/Nicht','«Doch» responde «sim» a uma pergunta feita na negativa.',s='Doch, ich komme mit!'),
 F('Das ist kein Tee, ___ Kaffee.  (não é chá, e sim café)','sondern','aber/oder/denn','«Sondern» = «e sim», depois de uma negação que se corrige.')])
# ---------- possessivos ----------
page('possessivos',[F('___ Bruder heißt Paul.  (meu)','Mein','Meine/Meinen/Dein','«Bruder» é masculino e é o sujeito: «mein», sem terminação.'),
 F('Das ist ___ Schwester.  (minha)','meine','mein/deine/meinen','«Schwester» é feminino: «meine».'),
 F('Wo ist ___ Auto?  (seu, de «du»)','dein','deine/mein/deinen','«Du» → «dein». «Auto» é neutro: sem terminação.'),
 F('Anna sucht ___ Hund.  (o cachorro dela)','ihren','sein/ihr/seinen','A dona é mulher: «ihr». «Hund» é masculino e objeto: «ihren».'),
 F('Paul liebt ___ Mutter.  (a mãe dele)','seine','ihre/sein/seinen','O possuidor é homem: «sein». «Mutter» é feminino: «seine».'),
 F('Das sind ___ Kinder.  (nossos)','unsere','unser/eure/unseren','«Wir» → «unser». No plural ganha «-e»: «unsere».')])
page('possessivos',[F('Ich liebe ___.  (ele)','ihn','er/ihm/ihr','«Er» vira «ihn» quando é objeto direto.'),
 F('Kannst du ___ helfen?  (me)','mir','mich/ich/mein','«Helfen» (ajudar) pede o dativo: «mir», não «mich».'),
 F('Ich rufe ___ morgen an.  (você)','dich','du/dir/dein','Objeto direto de «du»: «dich».'),
 F('Er gibt ___ das Buch.  (a ela)','ihr','sie/ihn/ihm','A quem se dá: dativo. «Sie» (ela) → «ihr».'),
 F('Haben ___ einen Tisch frei?  (o senhor, a senhora)','Sie','du/ihr/Ihnen','«Sie», com maiúscula, é o tratamento formal, com o verbo na mesma forma de «eles».'),
 F('Ist das ___ Koffer, Herr Weber?  (seu, formal)','Ihr','dein/euer/ihre','«Sie» (formal) → «Ihr», sempre com maiúscula. «Koffer» é masculino: sem terminação.')])
# ---------- falsos ----------
def fa(w,ok,wr,ex):return mk('O que significa «%s» em alemão?'%w,ok,wr.split('/'),ex,s=w,k=w)
page('falsos',[fa('Rat','conselho','rato/raiva/roda','«Rato» é «Maus» ou «Ratte». (A palavra parece «rato», mas não é.)'),fa('leer','vazio','ler/leve/leal','«Ler» é «lesen». (A palavra parece «ler», mas não é.)'),
 fa('bald','em breve','balde/careca (cabeça)/baldio','«Balde» é «Eimer». (A palavra parece «balde», mas não é.)'),fa('Gymnasium','escola de ensino médio','academia de ginástica/ginásio de esportes/estádio','A escola que leva à universidade. «Academia» é «Fitnessstudio».'),
 fa('Auge','olho','auge, ponto alto/água/alga','«Auge» em português é «Höhepunkt» em alemão.'),fa('Dom','catedral','dom, talento/domingo/dono','«Dom», no sentido de talento, é «Begabung».')])
page('falsos',[fa('brav','bem-comportado','bravo, zangado/corajoso e forte/bruto','Diz-se de crianças e cachorros. «Zangado» é «böse» ou «wütend».'),fa('Rente','aposentadoria','rente, bem perto/renda (tecido)/aluguel','«Aluguel» é «Miete».'),
 fa('Lokal','bar ou restaurante','local, lugar/localidade/loja','«Lugar» é «Ort».'),fa('Bürger','cidadão','hambúrguer/burguês rico/burro','«Hambúrguer» é «Burger», sem trema.'),
 fa('also','então, portanto','também/sozinho/alto','Parece o «also» do inglês, mas «também» é «auch».'),fa('bekommen','receber','tornar-se/vir/comer','Parece o «become» do inglês, mas «tornar-se» é «werden».')])
# ---------- prep ----------
page('prep',[F('Ich fahre ___ Berlin.','nach','zu/in/bei','Para ir a cidades e a países sem artigo: «nach».'),F('Ich wohne ___ Berlin.','in','nach/zu/auf','Para dizer onde se está, em cidade ou país: «in».'),
 F('Wir gehen ___ Bahnhof.  (para a estação)','zum','im/nach/am','«Zu» + «dem» = «zum». Para edifícios e lugares usa-se «zu».'),F('Das Geschenk ist ___ dich.  (para você)','für','zu/mit/von','«Für» = para (destinatário) e pede o acusativo: für dich.'),
 F('Ich trinke Tee ___ Zucker.  (sem)','ohne','mit/aus/gegen','«Ohne» = sem. «Mit» = com.'),F('Er kommt ___ Brasilien.  (do Brasil)','aus','von/in/bei','Origem (país, cidade): «aus».')])
page('prep',[F('Das Buch liegt auf ___ Tisch.  (está na mesa)','dem','den/der/das','Está parado num lugar: dativo. «Der Tisch» → «auf dem Tisch».'),F('Ich lege das Buch auf ___ Tisch.  (ponho na mesa)','den','dem/der/das','Movimento para um lugar: acusativo. «Der Tisch» → «auf den Tisch».'),
 F('Wir gehen heute ___ Kino.  (ao cinema)','ins','im/zum/am','«In» + «das» = «ins», com movimento para dentro do lugar.'),F('Wir sind ___ Kino.  (no cinema)','im','ins/nach/zum','«In» + «dem» = «im»: já estamos lá, sem movimento.'),
 F('___ Montag habe ich frei.  (na segunda-feira)','Am','Im/Um/In','Dias da semana levam «am».'),F('Der Film beginnt ___ acht Uhr.  (às oito horas)','um','am/im/an','Hora exata leva «um».')])
# ---------- reflexivos ----------
RX=['mich','dich','sich','uns','euch','sich']
def rx(i,q,w):
    ok=RX[i];return mk(q,ok,[x for x in ['mich','dich','sich','uns','euch'] if x!=ok][:3],w)
page('reflexivos',[rx(0,'Ich wasche ___.  (sich waschen)','«Ich» combina com «mich»: ich wasche mich · du wäschst dich · er wäscht sich · wir waschen uns · ihr wascht euch · sie waschen sich.'),
 rx(1,'Freust du ___?  (sich freuen, ficar contente)','«Du» combina com «dich».'),rx(2,'Er setzt ___.  (sich setzen, sentar-se)','«Er», «sie» e «es» combinam com «sich».'),
 rx(3,'Wir treffen ___ um acht.  (sich treffen, encontrar-se)','«Wir» combina com «uns».'),rx(4,'Beeilt ___!  (sich beeilen, apressar-se; falando com vocês)','«Ihr» combina com «euch».'),rx(5,'Bitte setzen Sie ___!  (sich setzen, formal)','«Sie» (formal) combina com «sich», com letra minúscula.')])
page('reflexivos',[F('Ich putze ___ die Zähne.  (escovo os dentes)','mir','mich/sich/meine','Já há outro objeto («die Zähne»), então o pronome vai para o dativo: «mir».'),
 F('Wasch ___ die Hände!  (lave as mãos)','dir','dich/sich/deine','Com parte do corpo como objeto, o pronome é dativo: «dir».'),
 C('Eu me lembro de você.','Ich erinnere mich an dich.','Ich erinnere an dich./Ich mich erinnere an dich./Ich erinnere mir an dich.','«Sich erinnern an» = lembrar-se de. O pronome vem logo depois do verbo.'),
 C('Ela se interessa por música.','Sie interessiert sich für Musik.','Sie sich interessiert für Musik./Sie interessiert für Musik./Sie interessiert ihr für Musik.','«Sich interessieren für» = interessar-se por.'),
 C('Eu não me sinto bem.','Ich fühle mich nicht gut.','Ich mich fühle nicht gut./Ich fühle nicht mich gut./Ich nicht fühle mich gut.','O pronome fica junto do verbo; «nicht» vem antes de «gut».'),
 C('Ele se levantou da cadeira e se sentou no sofá.','Er stand vom Stuhl auf und setzte sich aufs Sofa.','Er stand sich vom Stuhl auf und setzte aufs Sofa./Er stand sich vom Stuhl auf und setzte sich aufs Sofa./Er stand vom Stuhl auf und setzte aufs Sofa.','«Aufstehen» (levantar-se) não é reflexivo em alemão; «sich setzen» (sentar-se) é.')])
# ---------- ordem ----------
page('ordem',[C('Hoje eu vou ao cinema.','Heute gehe ich ins Kino.','Heute ich gehe ins Kino./Heute ins Kino ich gehe./Ich heute gehe ins Kino.','O verbo é sempre a segunda parte da frase. Se «heute» abre a frase, o sujeito vai para depois do verbo.'),
 C('Eu quero aprender alemão.','Ich möchte Deutsch lernen.','Ich möchte lernen Deutsch./Ich lernen möchte Deutsch./Möchte ich lernen Deutsch.','Com verbo modal, o infinitivo vai para o fim da frase.'),
 C('Eu me levanto às sete horas.','Ich stehe um sieben Uhr auf.','Ich aufstehe um sieben Uhr./Ich stehe auf um sieben Uhr./Ich um sieben Uhr stehe auf.','«Aufstehen» é separável: «auf» vai para o fim da frase.'),
 C('Eu comi uma maçã.','Ich habe einen Apfel gegessen.','Ich habe gegessen einen Apfel./Ich gegessen habe einen Apfel./Habe ich gegessen einen Apfel.','No Perfekt, o particípio vai para o fim da frase.'),
 C('Nós vamos amanhã de trem para Berlim.','Wir fahren morgen mit dem Zug nach Berlin.','Wir fahren nach Berlin mit dem Zug morgen./Wir morgen fahren nach Berlin mit dem Zug./Wir fahren mit dem Zug nach Berlin morgen.','Ordem comum: tempo (morgen), modo (mit dem Zug), lugar (nach Berlin).'),
 C('Eu fico em casa porque estou doente.','Ich bleibe zu Hause, weil ich krank bin.','Ich bleibe zu Hause, weil ich bin krank./Ich bleibe zu Hause, weil bin ich krank./Ich bleibe zu Hause, weil krank ich bin.','Depois de «weil», o verbo vai para o fim.')])
page('ordem',[C('Eu sei que ela mora aqui.','Ich weiß, dass sie hier wohnt.','Ich weiß, dass sie wohnt hier./Ich weiß, dass wohnt sie hier./Ich weiß, dass hier wohnt sie.','Depois de «dass» (que), o verbo vai para o fim.'),
 C('Quando chove, eu leio um livro.','Wenn es regnet, lese ich ein Buch.','Wenn es regnet, ich lese ein Buch./Wenn regnet es, lese ich ein Buch./Wenn es regnet, ein Buch ich lese.','A frase com «wenn» ocupa a primeira posição; por isso o verbo seguinte vem logo depois da vírgula.'),
 C('A que horas começa o filme?','Um wie viel Uhr beginnt der Film?','Um wie viel Uhr der Film beginnt?/Wie viel Uhr um beginnt der Film?/Beginnt um wie viel Uhr der Film?','Palavra interrogativa, verbo, sujeito.'),
 C('Ela me liga à noite.','Sie ruft mich am Abend an.','Sie anruft mich am Abend./Sie ruft an mich am Abend./Sie mich ruft am Abend an.','«Anrufen» (ligar) é separável: «an» vai para o fim.'),
 C('Você pode me ajudar?','Kannst du mir helfen?','Du kannst helfen mir?/Kannst du helfen mir?/Kannst mir du helfen?','O modal vem primeiro na pergunta e o infinitivo fica no fim.'),
 C('Eu dou o livro ao homem.','Ich gebe dem Mann das Buch.','Ich gebe das Mann dem Buch./Ich dem Mann gebe das Buch./Ich gebe der Mann das Buch.','Quem recebe vai para o dativo (dem Mann) e em geral vem antes da coisa (das Buch).')])
# ---------- adverbios ----------
page('adverbios',[F('Ich trinke ___ Kaffee.  (gosto de tomar)','gern','gut/viele/schön','Verbo + «gern» = gostar de fazer algo.'),F('Er kommt ___ zu spät.  (sempre)','immer','nie/oft/selten','Frequência, do mais ao menos: immer, oft, manchmal, selten, nie.'),
 F('Der Film ist ___ gut.  (muito)','sehr','viel/viele/mehr','«Sehr» reforça adjetivos e advérbios. «Viel» indica quantidade.'),F('Sie arbeitet ___.  (muito, bastante tempo)','viel','sehr/viele/lang','Quantidade de uma ação: «viel». «Sehr» aqui soaria estranho.'),
 F('Ich habe ___ gegessen.  (já)','schon','noch/nie/bald','«Schon» = já. «Noch» = ainda.'),F('Wir haben ___ Zeit.  (ainda)','noch','schon/nie/gleich','«Noch» = ainda.')])
page('adverbios',[F('Sie singt ___.  (bem)','gut','gern/schönes/gute','Em alemão o advérbio tem a mesma forma do adjetivo, sem terminação: gut = bom e bem.'),F('Ich trinke ___ Tee als Kaffee.  (prefiro)','lieber','gern/mehr gern/besser','O comparativo de «gern» é «lieber»: lieber … als = prefiro … a.'),
 F('Fahren Sie bitte ___!  (devagar)','langsam','langsames/langsame/langsamen','Advérbio não leva terminação.'),F('Die Kinder spielen ___.  (lá fora)','draußen','drinnen/oben/unten','«Draußen» = lá fora; «drinnen» = lá dentro.'),
 F('Ich komme ___.  (já vou, num instante)','gleich','gestern/damals/früher','«Gleich» = daqui a pouquinho. «Gestern» = ontem.'),F('___ regnet es.  (às vezes)','Manchmal','Immer/Nie/Sofort','«Manchmal» = às vezes. O verbo vem logo depois.')])
# ---------- passado ----------
def perf(v,i,rest,pt,wr,w):
    a=V[v]['aux'];ax=V[a]['pres'][i]
    sj=PN[i].capitalize()
    return mk('%s %s %s ___.  (%s; %s)'%(sj,ax,rest,v,pt),V[v]['p2'],wr.split('/'),w)
page('passado',[perf('machen',0,'die Hausaufgabe','fiz o dever','gemachen/macht/machte','Verbo regular: ge- + raiz + -t: gemacht.'),
 mk('Gestern ___ ich Pizza gegessen.  (comi)','habe',['bin','war','werde'],'A maioria dos verbos forma o Perfekt com «haben».'),
 mk('Wir ___ nach München gefahren.  (viajamos)','sind',['haben','werden','hatten'],'Verbos de movimento de um lugar a outro usam «sein».'),
 perf('trinken',2,'ein Bier','ele bebeu','getrinkt/trank/getrinken','Irregular: trinken → getrunken.'),
 mk('Sie ___ um acht Uhr gekommen.  (ela chegou)','ist',['hat','sind','wird'],'«Kommen» indica movimento: usa «sein».'),
 mk('Ich habe ein Buch ___.  (kaufen; comprei)','gekauft',['gekaufen','kaufte','gekaufte'],'Regular: ge- + kauf + -t.')])
page('passado',[conj('sein',0,'pret',['bin','warst','waren']),conj('haben',2,'pret',['hat','hattest','hatten']),conj('können',3,'pret',['können','könnten','konnte']),conj('gehen',2,'pret',['geht','gehte','gingen']),conj('machen',0,'pret',['mache','machtest','gemacht']),
 mk('Als ich klein ___, wohnte ich in Köln.  (era)','war',['bin','wäre','gewesen'],'Para «sein», o Präteritum («war») é o passado mais usado, também na fala.')])
# ---------- futuro ----------
page('futuro',[mk('Ich ___ morgen arbeiten.  (vou trabalhar)','werde',['wirst','wird','würde'],'Futuro: «werden» no presente + infinitivo no fim: ich werde … arbeiten.'),
 mk('Du ___ das verstehen.  (vai entender)','wirst',['werde','wird','werdet'],'«Werden»: '+tab('werden','pres')+'.'),mk('Es ___ morgen regnen.  (vai chover)','wird',['wirst','werden','würde'],'«Es» leva «wird».'),
 mk('Wir ___ nach Wien fahren.  (vamos viajar)','werden',['werdet','wird','wurden'],'«Wir» leva «werden».'),mk('___ ihr zur Party kommen?  (vocês vão vir)','Werdet',['Werden','Wirst','Wird'],'«Ihr» leva «werdet». Na pergunta o verbo vem primeiro.'),
 mk('Er wird ein Haus ___.  (vai comprar)','kaufen',['gekauft','kauft','kaufte'],'Depois de «werden» no futuro vem o infinitivo, no fim da frase.')])
page('futuro',[C('Amanhã eu vou a Berlim. (jeito mais comum na fala)','Morgen fahre ich nach Berlin.','Morgen ich fahre nach Berlin./Morgen fuhr ich nach Berlin./Morgen bin ich nach Berlin gefahren.','Com uma palavra de tempo («morgen»), o presente já indica o futuro.'),
 C('Vai nevar amanhã.','Morgen wird es schneien.','Morgen es wird schneien./Morgen wird schneien es./Morgen wird es geschneit.','«Morgen» abre a frase, o verbo «wird» vem em segundo e o infinitivo fica no fim.'),
 C('Eu nunca vou esquecer isso.','Ich werde das nie vergessen.','Ich werde vergessen das nie./Ich werde das vergessen nie./Ich das werde nie vergessen.','O infinitivo fecha a frase; «nie» vem antes dele.'),
 C('O que você vai fazer?','Was wirst du machen?','Was du wirst machen?/Was wirst machen du?/Was machen wirst du?','Palavra interrogativa, «wirst», sujeito, infinitivo no fim.'),
 mk('Sie ___ wohl müde sein.  (ela deve estar cansada)','wird',['werden','wirst','würde'],'«Werden» + «wohl» também indica suposição: «deve estar».'),
 mk('Nächstes Jahr ___ ich Deutsch lernen.  (vou aprender)','werde',['wird','bin','habe'],'Futuro com «werden»: ich werde … lernen.')])
# ---------- condicional ----------
page('condicional',[mk('Ich ___ gern einen Kaffee.  (gostaria de; haben)','hätte',['habe','hatte','würde'],'«Ich hätte gern …» é o pedido educado de quem compra ou pede algo.'),mk('___ Sie mir helfen?  (poderia; können)','Könnten',['Könnte','Konnten','Kannst'],'«Könnten Sie …?» é mais educado que «Können Sie …?».'),
 mk('Das ___ schön.  (seria; sein)','wäre',['war','würde','ist'],'«Wäre» = seria. Sem trema, «war» = era.'),mk('Ich ___ gern nach Italien fahren.  (iria)','würde',['werde','wurde','wäre'],'«Würde» + infinitivo = condicional. «Werde» = futuro.'),
 mk('Was ___ du an meiner Stelle tun?  (faria)','würdest',['wirst','wurdest','würde'],'«Du» leva «würdest». «An meiner Stelle» = no meu lugar.'),mk('Wir ___ gern ein Zimmer.  (gostaríamos de)','hätten',['hatten','haben','wären'],'«Wir hätten gern …» = gostaríamos de.')])
page('condicional',[mk('Wenn ich Zeit ___, würde ich kommen.  (tivesse)','hätte',['habe','hatte','würde'],'Condição irreal: «wenn … hätte», e o resultado com «würde» + infinitivo.'),mk('Wenn ich reich wäre, ___ ich viel reisen.  (viajaria)','würde',['werde','wäre','wurde'],'O resultado vem com «würde» + infinitivo.'),
 mk('Wenn das Wetter schön ist, ___ wir in den Park.  (vamos)','gehen',['gingen','gegangen','geht'],'Condição real: os dois verbos ficam no presente.'),C('Se eu fosse você, ficaria em casa.','Wenn ich du wäre, würde ich zu Hause bleiben.','Wenn ich du war, ich würde zu Hause bleiben./Wenn ich wäre du, würde ich bleiben zu Hause./Wenn ich du wäre, ich würde bleiben zu Hause.','«Wäre» no fim da primeira parte; depois da vírgula, o verbo vem logo.'),
 C('Se chover, ficaremos aqui.','Wenn es regnet, bleiben wir hier.','Wenn es regnet, wir bleiben hier./Wenn regnet es, bleiben wir hier./Wenn es regnet, hier wir bleiben.','Condição possível: presente. A frase com «wenn» vale como primeira posição.'),
 mk('Ich wäre früher gekommen, wenn ich das ___ hätte.  (tivesse sabido)','gewusst',['wissen','wusste','gewissen'],'Condição no passado: «hätte» ou «wäre» + particípio.')])
# ---------- subjuntivo ----------
page('subjuntivo',[mk('Wenn ich nur mehr Geld ___!  (se eu tivesse)','hätte',['habe','hatte','haben'],'Desejo irreal: «wenn … nur» + Konjunktiv II.'),conj('sein',0,'k2',['war','bin','wären']),conj('können',2,'k2',['kann','konnte','könnten']),
 mk('Ich wünschte, du ___ hier.  (estivesse)','wärst',['bist','warst','wäre'],'Depois de «ich wünschte» (quem me dera) vem o Konjunktiv II.'),conj('haben',3,'k2',['haben','hatten','hätte']),
 mk('Du ___ mehr schlafen.  (deveria)','solltest',['sollst','sollte','wolltest'],'«Du solltest» dá um conselho: você deveria.')])
page('subjuntivo',[mk('Er sagt, er ___ krank.  (que está; fala dos outros)','sei',['bist','seid','sein'],'Fala relatada, na escrita formal: Konjunktiv I. De «sein»: er sei.'),mk('Sie sagt, sie ___ keine Zeit.  (que não tem)','habe',['habt','hast','gehabt'],'Konjunktiv I de «haben» na 3ª pessoa: «sie habe». É comum em jornais.'),
 mk('Er tut so, als ob er alles ___.  (como se soubesse)','wüsste',['gewusst','weißt','wissen'],'Depois de «als ob» (como se) vem o Konjunktiv, com o verbo no fim.'),
 C('Eu queria que fosse verão.','Ich wünschte, es wäre Sommer.','Ich wünschte, es war Sommer./Ich wünschte, dass Sommer es wäre./Ich wünsche, es ist Sommer.','«Ich wünschte» + Konjunktiv II («wäre»).'),
 C('Você poderia abrir a janela?','Könntest du das Fenster öffnen?','Konntest du öffnen das Fenster?/Kannst du geöffnet das Fenster?/Könntest öffnen du das Fenster?','«Könntest» (com trema) = poderia. «Konntest» = pôde, conseguiu.'),
 mk('Es ___ besser, wenn du bleibst.  (seria)','wäre',['war','sei','würde'],'«Es wäre besser» = seria melhor.')])
# ---------- conjuncoes ----------
page('conjuncoes',[mk('Ich komme nicht, ___ ich krank bin.  (porque)','weil',['denn','aber','dass'],'«Weil» leva o verbo («bin») para o fim. «Denn» não: denn ich bin krank.'),mk('Er ist müde, ___ er arbeitet weiter.  (mas)','aber',['obwohl','weil','dass'],'«Aber» = mas. O verbo continua na segunda posição.'),
 mk('Möchtest du Tee ___ Kaffee?  (ou)','oder',['und','aber','denn'],'«Oder» = ou.'),mk('Ich glaube, ___ er recht hat.  (que)','dass',['das','was','ob'],'«Dass», com dois s, é a conjunção «que». «Das» é artigo ou pronome.'),
 mk('Ich weiß nicht, ___ sie kommt.  (se)','ob',['wenn','dass','als'],'Dúvida com resposta sim ou não: «ob».'),mk('Ruf mich an, ___ du Zeit hast.  (se, quando)','wenn',['ob','als','denn'],'Condição ou algo que se repete: «wenn».')])
page('conjuncoes',[mk('___ ich ein Kind war, hatte ich einen Hund.  (quando)','Als',['Wenn','Wann','Ob'],'Um período ou fato único no passado: «als».'),mk('___ beginnt der Kurs?  (quando?)','Wann',['Als','Wenn','Ob'],'Na pergunta, «quando» é «wann».'),
 mk('___ es regnet, gehen wir spazieren.  (embora)','Obwohl',['Weil','Denn','Damit'],'«Obwohl» = embora. O verbo vai para o fim dessa parte.'),mk('Ich lerne Deutsch, ___ ich in Berlin arbeiten kann.  (para que)','damit',['weil','obwohl','denn'],'«Damit» = para que. O verbo vai para o fim.'),
 mk('___ ich schlafe, lese ich ein bisschen.  (antes de)','Bevor',['Nachdem','Während','Bis'],'«Bevor» = antes de. «Nachdem» = depois de.'),mk('Warte hier, ___ ich komme.  (até que)','bis',['bevor','seitdem','ob'],'«Bis» = até, até que.')])
# ---------- sinonimos ----------
def an(w,ok,wr):return mk('Contrário de «%s»:'%w,ok,wr.split('/'),'«%s» é o contrário de «%s».'%(ok,w),s=ok,k=w)
def sy(w,ok,wr,x):return mk('Sinônimo de «%s»:'%w,ok,wr.split('/'),'«%s» é sinônimo de «%s». %s'%(ok,w,x),s=ok,k=w)
page('sinonimos',[an('groß','klein','schön/alt/müde'),an('schnell','langsam','stark/neu/weit'),an('billig','teuer','gratis/klein/leer'),an('kalt','heiß','nass/hell/kühl'),an('immer','nie','oft/manchmal/heute'),an('hell','dunkel','bunt/weiß/klar')])
page('sinonimos',[sy('schwierig','schwer','leicht/schnell/klein','Cuidado: «leicht» é o contrário. «Schwer» também quer dizer «pesado».'),sy('Geschäft','Laden','Straße/Preis/Kunde','Os dois querem dizer «loja»: das Geschäft, der Laden.'),sy('Samstag','Sonnabend','Sonntag/Feiertag/Montag','«Sonnabend» é mais usado no norte e no leste da Alemanha.'),
 sy('oft','häufig','selten/nie/bald','Cuidado: «selten» é o contrário.'),sy('sofort','gleich','später/gestern/früher','«Sofort» é mais imediato; «gleich» é «daqui a pouquinho».'),sy('sprechen','reden','hören/schweigen/lesen','«Schweigen» (ficar calado) é o contrário.')])

# ---------- cartões ----------
UM='Universidade de Michigan (resources.german.lsa.umich.edu/grammatik)';GG='Grimm Grammar, Universidade do Texas (coerll.utexas.edu/gg)'
OP='abertas em 28/12/2026';FR=' Frases, traduções e explicações escritas por Claude, sem fonte conferida.'
CJ=' Formas dos verbos conferidas em german-verbs-dict (dados do LanguageTool) e no Wikcionário em alemão.'
RU={}
def rule(t,ti,p,ex,src):RU[t]={'t':ti,'p':p,'ex':ex,'src':src}
rule('classes','Classes de palavras',['Substantivo dá nome (Hund, Haus) e em alemão tem sempre letra maiúscula. Isso ajuda muito a achá-lo na frase.','Verbo diz a ação ou o estado (trinkt, ist). Adjetivo descreve o substantivo (klein, rot). Advérbio diz quando, onde ou como (heute, dort, langsam).','Pronome substitui o substantivo (er, es). Preposição liga e indica lugar ou companhia (in, mit). Conjunção une partes (und, weil). Interjeição é reação (Ach! Aua!).'],[['Die kleine Katze schläft dort.','A gatinha dorme ali. (Katze: substantivo; kleine: adjetivo; dort: advérbio)']],'Escrito por Claude, sem fonte conferida.')
rule('plural','Plural dos substantivos',['O artigo do plural é «die» para os três gêneros. O fim da palavra muda de cinco jeitos: nada, «-e», «-er», «-n/-en» ou «-s», às vezes com trema.','A maioria dos femininos: «-n» ou «-en» (Blume, Blumen). Masculinos e neutros em «-er, -el, -en» e as palavras em «-chen» e «-lein»: em geral não mudam. Palavras emprestadas: «-s» (Autos).','Não há regra que resolva tudo. Aprenda a palavra com artigo e plural: der Baum, die Bäume.'],[['der Tag, die Tage','o dia, os dias'],['das Kind, die Kinder','a criança, as crianças'],['die Tochter, die Töchter','a filha, as filhas']],'Conferido: '+GG+', «Noun plurals», e Wikipédia em inglês, «German nouns», páginas '+OP+'. Plurais conferidos no Wikcionário em alemão (german-nouns).'+FR)
rule('presente','Verbos no presente',['Tire o «-en» do verbo e ponha a terminação: ich «-e», du «-st», er/sie/es «-t», wir «-en», ihr «-t», sie «-en». Ex.: machen → ich mache, du machst, er macht.','Alguns verbos mudam a vogal só em «du» e «er»: sprechen → du sprichst; fahren → er fährt; lesen → sie liest.','Nos modais (können, müssen, wollen…), «ich» e «er» são iguais e sem terminação: ich kann, er kann. «Sein» e «haben» são irregulares.'],[['ich bin, du bist, er ist','eu sou, você é, ele é'],['Du sprichst gut Deutsch.','Você fala bem alemão.'],['Er kann schwimmen.','Ele sabe nadar.']],'Conferido: Wikipédia em inglês, «German conjugation» (terminações e troca de vogal), página '+'aberta em 28/12/2026.'+CJ+' A regra dos modais e as frases: Claude, sem fonte conferida.')
rule('negacao','Negação e perguntas',['«Kein» nega um substantivo que teria «ein» ou nenhum artigo: Ich habe kein Auto. Ele leva as terminações de «ein»: kein, keine, keinen.','«Nicht» nega o resto: verbo, adjetivo, ou substantivo com «der» ou «mein». Vai antes da palavra negada; se nega a frase toda, em geral vai para o fim.','Pergunta de sim ou não: o verbo vem primeiro (Wohnst du hier?). Com palavra interrogativa: ela, depois o verbo (Wo wohnst du?). «Doch» responde «sim» a uma pergunta negativa.'],[['Ich habe keine Zeit.','Não tenho tempo.'],['Er kommt heute nicht.','Ele não vem hoje.'],['Das ist nicht mein Buch.','Este não é o meu livro.']],'Conferido: '+UM+', «nicht», e '+GG+', «Negation», páginas '+OP+'.'+FR)
rule('possessivos','Possessivos e pronomes',['O possessivo depende do dono: ich → mein, du → dein, er/es → sein, sie (ela) → ihr, wir → unser, ihr → euer, sie (eles) → ihr, Sie → Ihr.','A terminação depende da coisa: nada para masculino e neutro, «-e» para feminino e plural (mein Hund, meine Katze). Masculino como objeto ganha «-en»: ich suche meinen Hund.','Pronomes mudam de forma: objeto direto (acusativo) mich, dich, ihn, sie, es, uns, euch; a quem (dativo) mir, dir, ihm, ihr, uns, euch, ihnen.'],[['Das ist mein Bruder.','Este é o meu irmão.'],['Anna sucht ihren Hund.','Anna procura o cachorro dela.'],['Kannst du mir helfen?','Você pode me ajudar?']],'Conferido: '+GG+', «Possessive determiners» (donos e terminações do sujeito), página aberta em 28/12/2026. A tabela de «ele, a ele» e as frases: Claude, sem fonte conferida.')
rule('falsos','Falsos amigos',['São palavras parecidas com o português (ou com o inglês), mas com outro sentido.','Desconfie quando a palavra parece fácil demais e confira na frase.'],[['Rat = conselho (rato é «Maus»)',''],['leer = vazio (ler é «lesen»)',''],['bald = em breve (balde é «Eimer»)','']],'Conferido: Infopédia, «10 falsos amigos em alemão» (quais palavras enganam; a página não dá o sentido), página aberta em 28/12/2026. Os sentidos, «also», «bekommen» e as explicações: Claude, sem fonte conferida.')
rule('prep','Preposições',['Algumas pedem sempre o acusativo: durch, für, gegen, ohne, um. Outras, sempre o dativo: aus, bei, mit, nach, seit, von, zu.','Nove servem para lugar e mudam: an, auf, hinter, in, neben, über, unter, vor, zwischen. Movimento para o lugar = acusativo (auf den Tisch). Já está no lugar = dativo (auf dem Tisch).','Junções comuns: in + dem = im, in + das = ins, an + dem = am, zu + dem = zum, zu + der = zur. Para cidades: nach Berlin (ir), in Berlin (estar). Dia: am Montag. Hora: um acht Uhr.'],[['Ich gehe ins Kino.','Vou ao cinema.'],['Ich bin im Kino.','Estou no cinema.'],['Er kommt aus Brasilien.','Ele vem do Brasil.']],'Conferido: '+UM+', «prepositions» (listas, movimento e lugar, junções, nach e in), página aberta em 28/12/2026. O uso com dias e horas e as frases: Claude, sem fonte conferida.')
rule('reflexivos','Verbos e pronomes reflexivos',['O pronome combina com a pessoa: ich … mich, du … dich, er/sie/es … sich, wir … uns, ihr … euch, sie/Sie … sich.','Se há outro objeto, quase sempre uma parte do corpo, «mich» vira «mir» e «dich» vira «dir»: ich wasche mich; ich wasche mir die Hände.','Nem todo verbo reflexivo do português é reflexivo em alemão: levantar-se é «aufstehen», sem pronome. E no passado o reflexivo usa sempre «haben».'],[['Ich freue mich.','Fico contente.'],['Ich putze mir die Zähne.','Escovo os dentes.'],['Er setzt sich.','Ele se senta.']],'Conferido: '+GG+', «Reflexive verbs», página aberta em 28/12/2026.'+FR)
rule('ordem','Ordem da frase',['O verbo conjugado é sempre a segunda parte da frase. Se outra coisa abre a frase, o sujeito vai para depois do verbo: Heute gehe ich ins Kino.','O que completa o verbo vai para o fim: infinitivo (Ich möchte Deutsch lernen), particípio (Ich habe gegessen) e o prefixo dos verbos separáveis (Ich stehe um sieben auf).','Depois de «weil», «dass», «wenn» e «ob», o verbo conjugado vai para o fim: …, weil ich krank bin.'],[['Morgen fahre ich nach Berlin.','Amanhã vou a Berlim.'],['Ich weiß, dass sie hier wohnt.','Sei que ela mora aqui.']],'Conferido: Wikipédia em inglês, «German sentence structure», e '+GG+', «Subordinating conjunctions», páginas '+OP+'.'+FR)
rule('adverbios','Advérbios',['O advérbio não muda de forma. Muitos são iguais ao adjetivo: gut = bom e bem; langsam = lento e devagar.','«Gern» depois do verbo = gostar de fazer: Ich lese gern. Para preferir: «lieber».','«Sehr» reforça (sehr gut = muito bom). «Viel» é quantidade (viel arbeiten = trabalhar muito). Ordem comum: tempo, modo, lugar.'],[['Ich trinke gern Tee.','Gosto de tomar chá.'],['Sie spricht sehr langsam.','Ela fala muito devagar.']],'Conferido: '+GG+', «Adverbs» (tempo, frequência, modo e lugar), páginas '+OP+'. «Lieber», «sehr» e «viel» e as frases: Claude, sem fonte conferida.')
rule('passado','Passado: Perfekt e Präteritum',['Na conversa usa-se o Perfekt: «haben» ou «sein» no presente + particípio no fim. Ich habe gegessen. Particípio regular: ge- + raiz + -t (gemacht). Muitos irregulares terminam em -en (getrunken).','Com «sein»: verbos de movimento ou mudança, como gehen, kommen, fahren: Ich bin gegangen.','O Präteritum é o passado de uma palavra só, comum em textos: machte, ging. Na fala, ele aparece muito com sein, haben e os modais: war, hatte, konnte.'],[['Ich habe ein Buch gekauft.','Comprei um livro.'],['Wir sind nach Berlin gefahren.','Viajamos para Berlim.'],['Ich war müde.','Eu estava cansado.']],'Conferido: Wikipédia em inglês, «German conjugation», página aberta em 28/12/2026.'+CJ+' O uso na fala e na escrita e as frases: Claude, sem fonte conferida.')
rule('futuro','Futuro',['Futuro: «werden» no presente + infinitivo no fim: Ich werde morgen arbeiten.','«Werden»: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.','Com uma palavra de tempo, o presente basta e é muito comum na fala: Morgen fahre ich nach Berlin.'],[['Es wird regnen.','Vai chover.'],['Morgen kaufe ich ein Fahrrad.','Amanhã compro uma bicicleta.']],'Conferido: Wikipédia em inglês, «German conjugation» (werden + infinitivo), página aberta em 28/12/2026.'+CJ+' O presente com sentido de futuro e as frases: Claude, sem fonte conferida.')
rule('condicional','Condicional e frases com «wenn»',['«Würde» + infinitivo no fim = condicional: Ich würde kommen (eu viria). Com sein, haben e os modais usa-se uma palavra só: wäre, hätte, könnte.','Condição irreal: Wenn ich Zeit hätte, würde ich kommen. Condição possível: os dois verbos no presente: Wenn es regnet, bleiben wir hier.','Serve também para pedir com educação: Ich hätte gern …, Könnten Sie …?'],[['Ich hätte gern einen Tee.','Eu gostaria de um chá.'],['Wenn ich reich wäre, würde ich reisen.','Se eu fosse rico, viajaria.']],'Conferido: '+UM+', «Konjunktiv II», página aberta em 28/12/2026.'+FR)
rule('subjuntivo','Konjunktiv: desejo, conselho e fala relatada',['O alemão não tem um subjuntivo igual ao nosso. Onde dizemos «quero que você venha», ele usa o presente comum: Ich will, dass du kommst.','Konjunktiv II: o que não é real, desejo e conselho: Wenn ich nur Zeit hätte! Du solltest schlafen. Ich wünschte, du wärst hier.','Konjunktiv I: contar o que outra pessoa disse, sobretudo em jornais: Er sagt, er sei krank. Na fala, muita gente usa a forma comum.'],[['Ich wünschte, es wäre Sommer.','Queria que fosse verão.'],['Sie sagt, sie habe keine Zeit.','Ela diz que não tem tempo.']],'Conferido: '+UM+', «Konjunktiv I» e «Konjunktiv II», páginas '+OP+'.'+CJ+' A comparação com o português e as frases: Claude, sem fonte conferida.')
rule('conjuncoes','Conjunções',['Não mudam a ordem: und (e), oder (ou), aber (mas), denn (pois), sondern (e sim).','Levam o verbo para o fim: weil (porque), dass (que), ob (se, na dúvida), wenn (se, quando), obwohl (embora), damit (para que), bevor (antes de), bis (até).','«Quando» tem três formas: als (uma vez no passado), wenn (repetido, futuro ou condição), wann (pergunta).'],[['Ich bleibe hier, weil es regnet.','Fico aqui porque está chovendo.'],['Als ich klein war, …','Quando eu era pequeno, …']],'Conferido: '+GG+', «Subordinating conjunctions», e Wikipédia em inglês, «German sentence structure», páginas '+OP+'.'+FR)
rule('sinonimos','Sinônimos e antônimos',['Sinônimos têm sentido parecido (oft, häufig). Antônimos têm sentido contrário (groß, klein).','Aprender em pares ajuda a lembrar. Mas sinônimo quase nunca é igual em toda frase.'],[['groß ↔ klein','grande ↔ pequeno'],['oft = häufig','frequentemente']],'Escrito por Claude, sem fonte conferida.')

# ---------- treino de conjugação ----------
PD=['ich ','du ','er ','wir ','ihr ','sie ']
DV="sein haben werden gehen kommen machen sprechen essen fahren sehen lesen nehmen geben schlafen arbeiten wohnen lernen trinken schreiben finden können müssen wollen kaufen".split()
bank={'presente':[],'Präteritum':[],'Perfekt':[],'futuro':[],'Konjunktiv II':[]}
for v in DV:
    x=V[v];bank['presente'].append([v,PD,x['pres']]);bank['Präteritum'].append([v,PD,x['pret']])
    if v not in('können','müssen','wollen'):bank['Perfekt'].append([v,PD,[a+' '+x['p2'] for a in V[x['aux']]['pres']]])
    bank['futuro'].append([v,PD,[a+' '+v for a in V['werden']['pres']]])
    bank['Konjunktiv II'].append([v,PD,x['k2'] if v in('sein','haben','werden','können','müssen','wollen') else [a+' '+v for a in V['werden']['k2']]])
labels={'presente':'Präsens (presente)','Präteritum':'Präteritum (passado, uma palavra)','Perfekt':'Perfekt (passado da conversa)','futuro':'Futur I (futuro)','Konjunktiv II':'Konjunktiv II (condicional)'}
# ---------- conferências ----------
if len(sys.argv)>1:
    P=collections.defaultdict(set)
    for r in csv.DictReader(open(sys.argv[1],encoding='utf8')):
        for k,v in r.items():
            if k and k.startswith('nominativ plural') and v:P[r['lemma']].add(v)
    for pg in PLU:
        for a,b,w,e in pg:
            l=a.split()[1];assert b in P[l],(a,b,P[l]);assert not set(w)&P[l],(a,w,P[l])
ks=collections.Counter(x['k'] for t in IT for pg in IT[t] for x in pg)
print({t:len(p) for t,p in IT.items()},[k for k,n in ks.items() if n>1])
assert set(IT)==set(RU)|{'artigos'}
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
js='/* Gerado por tools/de/gram_de.py: gramática do alemão (v1.105) e conjugações do Treino. */\n(function(){const I='+J(IT)+';\nfor(const t in I)GRAM.items.de[t]=(GRAM.items.de[t]||[]).concat(I[t]);\nObject.assign(GRAM.rules.de,'+J(RU)+');\nDRILL.bank.de='+J(bank)+';\nDRILL.labels.de='+J(labels)+';})();\n'
open(H+'/../../alemao_gram.js','w',encoding='utf8').write(js)
