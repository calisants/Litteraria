/* ===== Volume 1 · Pronúncia em alemão (v1.104, pedido dela em 27/12/2026) =====
   Mesmos formatos de content2.js e sons.js. No ALFA, o 5º campo é o nome da letra mostrado na tela, quando o texto enviado à voz é outro
   (ex.: «Zeh» tem o mesmo som do nome do C e a voz do aparelho não erra).
   IPA: ipa-dict (dados do Wikcionário em alemão), comparado com o WikiPron; tools/chk_pron_de.py confere palavra por palavra.
   Nomes das letras e regras: Wikipédia em inglês «German orthography» e «Standard German phonology», abertas em 27/12/2026. */
LEGENDA.de=["ü = lábios de «u», língua de «i»","ö = lábios de «ô», língua de «ê»","hj = o «ich» alemão: um sopro, com a língua na posição do «i»","rr = som de garganta, como em «carro» no Rio","ch = como em «chave»","aa, ii, êê = vogal longa; h no começo = soprado; MAIÚSCULAS = sílaba forte"];
const LEGFONTE={de:"Conferido: o IPA (a escrita dos sons, entre barras) no Wikcionário em alemão, pelos dados do ipa-dict; os nomes das letras na Wikipédia em inglês, «German orthography». O «como fala», em verde, é uma aproximação para quem fala português. Ele e as traduções foram escritos por Claude, sem fonte conferida."};
ALFA.de=[
 "A|A|aː|aa","B|B|beː|bêê|Be","C|Zeh|t͡seː|tsêê|Ce","D|D|deː|dêê|De","E|E|eː|êê","F|F|ɛf|éf|Ef","G|geh|ɡeː|guêê|Ge","H|H|haː|haa (h soprado)|Ha","I|I|iː|ii","J|Jott|jɔt|iót","K|K|kaː|kaa|Ka","L|L|ɛl|él|El","M|M|ɛm|ém|Em","N|N|ɛn|én|En","O|O|oː|ôô",
 "P|P|peː|pêê|Pe","Q|Kuh|kuː|kuu|Qu","R|R|ɛʁ|ér (r de garganta)|Er","S|es|ɛs|és|Es","T|Tee|teː|têê|Te","U|U|uː|uu","V|Vau|faʊ̯|fáu","W|Weh|veː|vêê|We","X|X|ɪks|iks|Ix","Y|Ypsilon|ˈʏpsilɔn|ÜP-si-lon","Z|Zett|t͡sɛt|tsét","Ä|Ä|ɛː|éé","Ö|Ö|øː|öö","Ü|Ü|yː|üü","ß|Eszett|ɛsˈt͡sɛt|és-TSÉT (som de «ss»)"];
SONS.de=[
[
"schon|ʃoːn|choon|já||schön|ʃøːn|chöön (ö)|bonito",
"drucken|ˈdʁʊkn̩|DRU-ken (u normal)|imprimir||drücken|ˈdʁʏkn̩|DRÜ-ken (ü)|apertar",
"Bett|bɛt|bét (curto)|cama||Beet|beːt|bêêt (longo)|canteiro",
"Stadt|ʃtat|chtat (a curto)|cidade||Staat|ʃtaːt|chtaat (a longo)|Estado, país"
],
[
"Kirche|ˈkɪʁçə|KIR-hje (hj: sopro)|igreja||Kirsche|ˈkɪʁʃə|KIR-che (ch de «chave»)|cereja",
"Nacht|naxt|narrt (rr: garganta)|noite||nackt|nakt|nakt (k)|nu",
"vier|fiːɐ̯|fíia (v com som de «f»)|quatro||wir|viːɐ̯|víia (w com som de «v»)|nós",
"Wald|valt|valt (o d final soa «t»)|floresta||bald|balt|balt (b)|logo, em breve"
],
[
"für|fyːɐ̯|füüa (ü)|para||vier|fiːɐ̯|fíia (i)|quatro",
"Kuchen|ˈkuːxn̩|KUU-rren (u longo; rr: garganta)|bolo||Küchen|ˈkʏçn̩|KÜ-hjen (ü curto; hj: sopro)|cozinhas",
"lesen|ˈleːzn̩|LÊÊ-zen (ê)|ler||lösen|ˈløːzn̩|LÖÖ-zen (ö)|resolver; soltar",
"Kissen|ˈkɪsn̩|KI-ssen (i)|almofada, travesseiro||küssen|ˈkʏsn̩|KÜ-ssen (ü)|beijar"
],
[
"Zeit|t͡saɪ̯t|tsait (z = «ts»)|tempo||seit|zaɪ̯t|zait (s = «z»)|desde",
"Tasse|ˈtasə|TA-sse (ss)|xícara||Tasche|ˈtaʃə|TA-che (ch de «chave»)|bolsa; bolso",
"reisen|ˈʁaɪ̯zn̩|RAI-zen (z)|viajar||reißen|ˈʁaɪ̯sn̩|RAI-ssen (ß = «ss»)|rasgar",
"Schal|ʃaːl|chaal (ch de «chave»)|cachecol||Saal|zaːl|zaal (s = «z»)|salão"
],
[
"Ofen|ˈoːfn̩|ÔÔ-fen (o longo)|forno||offen|ˈɔfn̩|Ó-fen (o curto e aberto)|aberto",
"Miete|ˈmiːtə|MII-te (i longo)|aluguel||Mitte|ˈmɪtə|MI-te (i curto)|meio, centro",
"Höhle|ˈhøːlə|HÖÖ-le (ö longo)|caverna||Hölle|ˈhœlə|HÖ-le (ö curto e aberto)|inferno",
"fühlen|ˈfyːlən|FÜÜ-len (ü longo)|sentir||füllen|ˈfʏlən|FÜ-len (ü curto)|encher"
],
[
"Wein|vaɪ̯n|vain (ei = «ai»)|vinho||Wien|viːn|viin (ie = «i» longo)|Viena",
"Eis|aɪ̯s|ais (sem h)|gelo; sorvete||heiß|haɪ̯s|hais (h soprado)|quente",
"Rose|ˈʁoːzə|RÔÔ-ze (r de garganta)|rosa (flor)||Hose|ˈhoːzə|HÔÔ-ze (h soprado)|calça",
"Feier|ˈfaɪ̯ɐ|FAI-a (ei = «ai»)|festa||Feuer|ˈfɔɪ̯ɐ|FÓI-a (eu = «ói»)|fogo"
]];
FALA.de=[[
 "hallo|ˈhalo|HA-lo (h soprado)|oi, olá","danke|ˈdaŋkə|DAN-ke|obrigado","bitte|ˈbɪtə|BI-te|por favor; de nada","tschüss|t͡ʃʏs|tchüs|tchau","ja|jaː|iaa|sim","nein|naɪ̯n|nain|não","Wasser|ˈvasɐ|VA-ssa|água","Brot|bʁoːt|brôôt|pão","Milch|mɪlç|milhj (hj: sopro)|leite","Apfel|ˈap͡fl̩|A-pfel (p e f juntos)|maçã","Freund|fʁɔɪ̯nt|fróint (o d final soa «t»)|amigo","Haus|haʊ̯s|haus (h soprado)|casa"],[
 "sprechen|ˈʃpʁɛçn̩|CHPRÉ-hjen (sp = «chp»)|falar","Straße|ˈʃtʁaːsə|CHTRAA-sse (st = «cht»)|rua","zwei|t͡svaɪ̯|tsvai|dois","fünf|fʏnf|fünf|cinco","acht|axt|arrt (rr: garganta)|oito","Buch|buːx|buurr (rr: garganta)|livro","Mädchen|ˈmɛːtçən|MÉÉT-hjen|menina","Frühstück|ˈfʁyːˌʃtʏk|FRÜÜ-chtük|café da manhã","Österreich|ˈøːstəʁaɪ̯ç|ÖÖS-te-raihj|Áustria","Geburtstag|ɡəˈbuːɐ̯t͡sˌtaːk|gue-BUUATS-taak (o g final soa «k»)|aniversário","Schmetterling|ˈʃmɛtɐlɪŋ|CHMÉ-ta-ling|borboleta","Eichhörnchen|ˈaɪ̯çˌhœʁnçən|AIHJ-hörn-hjen|esquilo"]];
