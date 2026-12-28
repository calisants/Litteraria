/* ===== Alemão: 4º idioma =====
   Começou como piloto (v1.101, 27/12/2026: 3 Cenas, a página «artigos-1» e um conto dos Grimm). Ela aprovou a construção completa em 28/12/2026.
   v1.105 (etapa 1): 23 temas, frases, diálogos (alemao_voc.js, gerado por tools/de/mk_de.py) e gramática com verbos (alemao_gram.js, gerado por tools/de/gram_de.py).
   Este arquivo traz a 1ª página de «Artigos» e os objetos do idioma. Faltam: mais Cenas (etapa 2) e mais contos (etapa 3).
   Fontes abertas em 27/12/2026: Wikipédia em inglês «German articles» e «Grammatical gender in German». */
VOCAB.de={};
/* letras que preenchem o caça-palavras (só letras sem trema, como nos outros idiomas) */
POOL.de="EEEEEEENNNNNIIISSSRRRAAATTTDDHHUULLCCGGMMOOBBWWFFKKZPV";
GRAM.items.de={artigos:[[
  {"q":"___ Tisch   (mesa)","o":["die","der","das"],"a":1,"w":"«Tisch» é masculino em alemão: «der». O gênero nem sempre é o mesmo do português (a mesa).","s":"der Tisch","k":"der"},
  {"q":"___ Rechnung   (conta)","o":["der","das","die"],"a":2,"w":"«Rechnung» é feminino: «die». Substantivos feitos de um verbo com a terminação «-ung» são femininos (rechnen, calcular → die Rechnung).","s":"die Rechnung","k":"die"},
  {"q":"___ Mädchen   (menina)","o":["das","die","der"],"a":0,"w":"«Mädchen» termina em «-chen», e as palavras em «-chen» são neutras: «das», mesmo falando de uma menina.","s":"das Mädchen","k":"das"},
  {"q":"Ich nehme ___ Kuchen.   (Vou querer o bolo.)","o":["der","das","den","die"],"a":2,"w":"«Kuchen» é masculino (der). Aqui o bolo é a coisa pedida (objeto), então «der» vira «den».","s":"Ich nehme den Kuchen.","k":"den"},
  {"q":"Ich nehme ___ Brot.   (Vou querer o pão.)","o":["das","den","der","die"],"a":0,"w":"«Brot» é neutro (das). O neutro não muda quando é o objeto: continua «das».","s":"Ich nehme das Brot.","k":"das"},
  {"q":"Ich möchte ___ Kaffee.   (Eu gostaria de um café.)","o":["eine","ein","einen"],"a":2,"w":"«Kaffee» é masculino. Como objeto, «ein» vira «einen».","s":"Ich möchte einen Kaffee.","k":"einen"}
]]};
GRAM.rules.de={artigos:{t:"Artigos: der, die, das",
  p:["O alemão tem três gêneros. O artigo definido (o, a) mostra qual é: «der» (masculino), «die» (feminino), «das» (neutro). No plural é «die» para todos.",
    "Indefinido (um, uma): «ein» (masculino e neutro) e «eine» (feminino).",
    "Quando o masculino é o objeto da frase (a coisa que se pede, compra ou vê), ele muda: «der» vira «den» e «ein» vira «einen». Feminino e neutro ficam iguais.",
    "Pistas pela terminação: «-ung» (vindo de verbo), «-heit», «-keit» e «-in» (pessoas) são femininas; «-chen» e «-lein» são neutras. Para as outras palavras, aprenda junto com o artigo."],
  ex:[["der Tisch, die Tasse, das Glas","a mesa, a xícara, o copo"],["Der Kuchen ist gut.","O bolo é bom. (sujeito: der)"],["Ich nehme den Kuchen.","Vou querer o bolo. (objeto: den)"],["Ich nehme die Milch und das Wasser.","Vou querer o leite e a água. (não mudam)"]],
  src:"Conferido: Wikipédia em inglês, «German articles» (formas) e «Grammatical gender in German» (terminações), páginas abertas em 27/12/2026. Gênero das palavras conferido no Wikcionário em alemão (pacote german-nouns). As frases e as traduções foram escritas por Claude, sem fonte conferida."}};
