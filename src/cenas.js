/* ===== Cenas do dia a dia (v1.78) =====
   Pedido dela (05/12/2026), a partir de um post sobre estudar idiomas com IA: uma situação real com ilustração, palavras,
   frases úteis, diálogo, cuidados e exercícios sem tradução à vista. Fica em Volume 5 · Conversação. Desde a v1.82 as cenas abrem a trilha «Hoje»/«Próximo» e registram as palavras do vocabulário (revisão e Jardim).
   Primeira cena: francês, «Au café». Para acrescentar outra cena ou idioma, crie uma entrada em CENAS[idioma] com os mesmos campos
   (words, phrases, dlg, care, cult, ex) e, se quiser, desenhos novos em ND.
   Rótulos honestos: fatos conferidos trazem a fonte e a data em que a página foi aberta; o resto é «escrito por Claude, sem fonte conferida». */
(function(){
  const K=window.__K,D=window.__D||{};
  const H=K.H,L=H.L,dot=H.dot,spark=H.spark,PP=K.P,E=K.E,R=K.R,WH=K.col.WH,SK=K.col.SK,PK=K.col.PK,BR=K.col.BR,WD=K.col.WD,GR=K.col.GR,LI=K.col.LI,PE=K.col.PE;

  /* ---------- desenhos novos dos cartões (64x64, linha fina; objetos genéricos) ---------- */
  const ND={
    croissant:PP("#f2c27e","M6 44Q10 16 32 14Q54 16 58 44Q46 32 32 34Q18 32 6 44Z")+L("M18 24L21 37M32 17V33M46 24L43 37")+spark(54,10)+dot(8,20),
    tasse:E(WH,30,50,25,6)+PP(WH,"M14 24H46V36Q46 50 30 50Q14 50 14 36Z")+E("#c79a6b",30,24,16,3.4)+L("M46 28H50Q58 28 56 36Q54 42 47 40")+L("M23 15Q19 10 23 5M33 15Q29 10 33 5")+spark(54,12)+dot(8,52),
    carafe:PP(SK,"M26 8H38V18Q50 24 50 38V52Q50 56 46 56H18Q14 56 14 52V38Q14 24 26 18Z")+L("M14 38Q23 35 32 38T50 38")+L("M25 8H39")+spark(54,10)+dot(8,22),
    addition:PP(WH,"M14 6H50V58L44 54L38 58L32 54L26 58L20 54L14 58Z")+L("M21 16H43M21 24H43M21 32H33M21 42H43")+'<text x="40" y="36" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)" stroke="none">€</text>'+spark(56,10)+dot(8,40),
    comptoir:R(BR,4,24,56,7,3)+R(WD,8,31,48,22)+L("M20 31V53M32 31V53M44 31V53")+PP(WH,"M24 12H36V18Q36 24 30 24Q24 24 24 18Z")+L("M36 14H39Q42 14 41 18Q40 21 36 20")+L("M28 9Q26 6 28 3")+L("M4 57H60")+spark(54,12)+dot(10,12),
    terrasse:PP(PK,"M6 28Q32 0 58 28Q51 24 45 28Q38.5 24 32 28Q25.5 24 19 28Q13 24 6 28Z")+L("M32 6V54")+E(WH,32,46,22,5)+L("M32 51V60M25 60H39")+spark(54,10)+dot(8,40)
  };
  const CD=()=>({cafe:D.coffee,the:(typeof DRAW!=="undefined"&&DRAW.en&&DRAW.en.tea)||"",lait:D.milk,sucre:D.sugar,croissant:ND.croissant,gateau:D.cake,tasse:ND.tasse,verre:D.glass,carafe:ND.carafe,carte:D.menu,addition:ND.addition,monnaie:D.coin,comptoir:ND.comptoir,terrasse:ND.terrasse});
  /* palavras do café que já têm aquarela (img/d) */
  const IMGK={croissant:"croissant",comptoir:"counter",terrasse:"terrace",tasse:"teacup",the:"teacup",cafe:"coffee",lait:"milk",sucre:"sugar",gateau:"cake",verre:"glass",carafe:"pitcher",carte:"menu",addition:"receipt",monnaie:"coin"};
  const dsvg=k=>{if(IMGK[k])k="img:"+IMGK[k];if(k&&k.indexOf("img:")===0)return '<img class="wdraw-img" src="img/d/'+k.slice(4)+'.webp" alt="" loading="lazy" decoding="async">';const d=CD()[k];return d?'<svg viewBox="0 0 64 64" role="img" aria-label="Desenho">'+d+"</svg>":"";};

  /* (v1.89) a ilustração vetorial antiga do café saiu: todas as cenas têm imagem em aquarela (img/cenas) */


  /* ---------- conteúdo ---------- */
  const SRC_CM="Conferido: Connexion France, «Grand crème, café crème, au lait: how to order coffee in France?» (connexionfrance.com), página aberta em 05/12/2026.";
  const SRC_AD="Conferido: Wikcionário, «addition» (fr.wiktionary.org), página aberta em 05/12/2026.";
  const SRC_CA="Conferido: Wikcionário, «carte» (fr.wiktionary.org), página aberta em 05/12/2026.";
  const SRC_AG="Conferido: Service-Public (service-public.gouv.fr, ficha F22387), página aberta em 05/12/2026.";
  const SRC_NT="Conferido: Service-Public (service-public.gouv.fr, ficha F34287), página aberta em 05/12/2026.";
  const SRC_ET="Conferido: Connexion France, «French etiquette guide: greetings, gifts and when to use 'vous'» (connexionfrance.com), página aberta em 05/12/2026.";
  const SRC_BS="Conferido: Connexion France, «Learning French: When do we say bonjour, bonsoir and adieu?» (connexionfrance.com), página aberta em 05/12/2026.";
  const SRC_LT="Conferido: LibreTexts, «Passo dopo passo: Italiano 1», seção «Una pausa al bar» (human.libretexts.org), página aberta em 05/12/2026.";
  const SRC_TL="Conferido: The Local Italy, guia de bares e cafés na Itália (thelocal.it, 03/07/2023), página aberta em 05/12/2026.";
  const SRC_LS="Conferido: LibreTexts, «Passo dopo passo: Italiano 1», seção «Saluti iniziali» (human.libretexts.org), página aberta em 05/12/2026.";
  const SRC_CAI="Conferido: The Cultural Atlas, «Italian Culture: Greetings» (theculturalatlas.org), página aberta em 05/12/2026.";
  const SRC_CAB="Conferido: The Cultural Atlas, «British Culture: Greetings» (theculturalatlas.org), página aberta em 05/12/2026.";
  const SRC_UCL="Conferido: UCL (University College London), «British life» (ucl.ac.uk), página aberta em 05/12/2026.";
  const SRC_TA="Conferido: Wiktionary em inglês, «takeaway» (en.wiktionary.org), página aberta em 05/12/2026.";
  const SRC_BG="Conferido: Connexion France, «Learn from the French: how to order the perfect baguette» (connexionfrance.com), página aberta em 06/12/2026.";
  const SRC_CH="Conferido: Connexion France, «Pain au chocolat or chocolatine? The definitive map» (connexionfrance.com, 02/05/2024; dados do linguista Mathieu Avanzi), página aberta em 06/12/2026.";
  const SRC_WB="Conferido: Wikipédia em francês, «Baguette de pain» (fr.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_F52="Conferido: Food52, «Inside an Italian bakery and how to navigate one like a local» (food52.com), página aberta em 06/12/2026.";
  const SRC_WTU="Conferido: Wikipédia em inglês, «Tuscan bread» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_WGR="Conferido: Wikipédia em italiano, «Grissino» (it.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_WFO="Conferido: Wikipédia em italiano, «Focaccia» (it.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_BRL="Conferido: Wikipédia em inglês, «Bread roll» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_WML="Conferido: Wikipédia em inglês, «Whole wheat bread» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_CWB="Conferido: Wikipédia em inglês, «Chorleywood bread process» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_HCB="Conferido: Wikipédia em inglês, «Hot cross bun» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_LF="Conferido: Lawless French, «Meals and Menus» (lawlessfrench.com), página aberta em 06/12/2026.";
  const SRC_STK="Conferido: FrenchEntrée, «How to Order a Steak in France: Essential French Phrases» (frenchentree.com, atualizado em 01/04/2024), página aberta em 06/12/2026.";
  const SRC_NT2="Conferido: Service-Public (service-public.gouv.fr, ficha F34287, atualizada em 18/02/2025), página aberta em 06/12/2026.";
  const SRC_TLC="Conferido: The Local Italy, «Explained: The etiquette around paying your restaurant bill in Italy» (thelocal.it, 12/06/2024), página aberta em 06/12/2026.";
  const SRC_IHB="Conferido: Italy Handbook, «Restaurant Etiquette in Italy: Coperto, Courses, and the Bill» (italyhandbook.com, 2026), página aberta em 06/12/2026.";
  const SRC_FTW="Conferido: Freeths, «Free tap water – obligations for pubs and restaurants» (freeths.co.uk, 19/06/2024), página aberta em 06/12/2026.";
  const SRC_CF5="Conferido: Connexion France, «Five things they do not tell you about… shopping in France» (connexionfrance.com, 23/09/2024), página aberta em 06/12/2026.";
  const SRC_PSP="Conferido: Prefeitura de Paris, «La fin des sacs plastiques sur les marchés parisiens» (paris.fr, atualizada em 19/12/2016), página aberta em 06/12/2026.";
  const SRC_LIV="Conferido: Wikcionário, «livre» (fr.wiktionary.org), página aberta em 06/12/2026.";
  const SRC_FEM="Conferido: FrenchEntrée, «How to get the most from markets in France» (frenchentree.com), página aberta em 06/12/2026.";
  const SRC_ILG="Conferido: Italylogue, «Italian Food Markets: Rules, Vocabulary, & Market Days in Italy» (italylogue.com, atualizado em 09/2026), página aberta em 06/12/2026.";
  const SRC_WIR="Conferido: Wanted in Rome, «Shopping etiquette Italian style» (wantedinrome.com, 30/04/2002: texto antigo), página aberta em 06/12/2026.";
  const SRC_GWM="Conferido: GOV.UK, «Weights and measures: the law – Units of measurement» (gov.uk), página aberta em 06/12/2026.";
  const SRC_BAG="Conferido: GOV.UK, «10p plastic bag charge introduced in England» (gov.uk, 21/05/2021), página aberta em 06/12/2026.";
  const SRC_DTF="Conferido: Wikipédia em inglês, «Date and time notation in France» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_QCH="Conferido: UFC-Que Choisir, «SNCF : ce qui change avec la disparition des bornes de compostage» (quechoisir.org, 07/02/2023), página aberta em 06/12/2026.";
  const SRC_DTI="Conferido: Wikipédia em inglês, «Date and time notation in Italy» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_TRN="Conferido: Trenitalia, «Viaggiare con il Regionale» (trenitalia.com), página aberta em 06/12/2026.";
  const SRC_BAL="Conferido: Balarm, «Sali sul treno e non convalidi il biglietto: le novità» (balarm.it, 16/09/2024), página aberta em 06/12/2026.";
  const SRC_DTU="Conferido: Wikipédia em inglês, «Date and time notation in the United Kingdom» (en.wikipedia.org), página aberta em 06/12/2026.";
  const SRC_SOL="Conferido: Service-Public, «Soldes : règles à respecter» (service-public.gouv.fr, ficha F24037), página aberta em 06/12/2026.";
  const SRC_INC="Conferido: Institut national de la consommation, «Puis-je exiger le remboursement d'un produit acheté dans un magasin ?» (inc-conso.fr), página aberta em 06/12/2026.";
  const SRC_ALC="Conferido: Altroconsumo, guia sobre troca de roupas compradas em loja (altroconsumo.it, «negozi-cambio-vestiti»), página aberta em 06/12/2026.";
  const SRC_LOM="Conferido: Regione Lombardia, «Date e regole dei saldi» (regione.lombardia.it), página aberta em 06/12/2026.";
  const SRC_WPA="Conferido: Wiktionary em inglês, «pants» (en.wiktionary.org), página aberta em 06/12/2026.";
  const SRC_WJU="Conferido: Wiktionary em inglês, «jumper» (en.wiktionary.org), página aberta em 06/12/2026.";
  const SRC_CAD="Conferido: Citizens Advice, «Changing your mind about something you've bought» (citizensadvice.org.uk), página aberta em 06/12/2026.";
  const SRC_PRI="Conferido: Primark, tabela de tamanhos de vestidos femininos (primark.com/en-gb), página aberta em 06/12/2026.";
  const SRC_RAT="Conferido: RATP, «Ticketing revolution 2025 – Simplified fare structures» (ratp.fr), página aberta em 07/12/2026.";
  const SRC_SPT="Conferido: Service-Public, notícia A17851 sobre os bilhetes de transporte na Île-de-France desde 1º/01/2025 (service-public.gouv.fr), página aberta em 07/12/2026.";
  const SRC_WPM="Conferido: Wikipédia em inglês, «Paris Métro» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_ATB="Conferido: ATAC Roma, «BIT» (atac.roma.it, bilhetes e passes), página aberta em 07/12/2026.";
  const SRC_ATS="Conferido: ATAC Roma, «Sales channels» (atac.roma.it), página aberta em 07/12/2026.";
  const SRC_WRM="Conferido: Wikipédia em inglês, «Rome Metro» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_TFV="Conferido: Transport for London, «Best ways for visitors to pay» (tfl.gov.uk), página aberta em 07/12/2026.";
  const SRC_WLU="Conferido: Wikipédia em inglês, «London Underground» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_WST="Conferido: Wikipédia em inglês, «Storey» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_TXS="Conferido: Service-Public, «Taxe de séjour» (service-public.gouv.fr, ficha F2048), página aberta em 07/12/2026.";
  const SRC_CLH="Conferido: Service-Public, classificação dos hotéis de turismo (service-public.gouv.fr, ficha F2050), página aberta em 07/12/2026.";
  const SRC_WBB="Conferido: Wikipédia em inglês, «Bed and breakfast» (lida pelo espelho wikiwand.com), página aberta em 07/12/2026.";
  const SRC_WFB="Conferido: Wikipédia em inglês, «Full breakfast» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_PIE="Conferido: Prefeitura de Paris, «Piétons : nos conseils pour circuler en toute sécurité» (paris.fr), página aberta em 07/12/2026.";
  const SRC_ARR="Conferido: Wikipédia em inglês, «Arrondissements of Paris» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_WAL="Conferido: Wikipédia em inglês, «Wallace fountain» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_NAS="Conferido: Turismo Roma (prefeitura de Roma), «The Nasoni, the fountains of Rome» (turismoroma.it), página aberta em 07/12/2026.";
  const SRC_C190="Conferido: ACI, Codice della strada, art. 190 «Comportamento dei pedoni» (aci.gov.it), página aberta em 07/12/2026.";
  const SRC_C191="Conferido: ACI, Codice della strada, art. 191 «Comportamento dei conducenti nei confronti dei pedoni» (aci.gov.it), página aberta em 07/12/2026.";
  const SRC_LRT="Conferido: Wikipédia em inglês, «Left- and right-hand traffic» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_HC22="Conferido: GOV.UK, «The Highway Code: 8 changes you need to know from 29 January 2022» (gov.uk), página aberta em 07/12/2026.";
  const SRC_HCP="Conferido: GOV.UK, The Highway Code, «Rules for pedestrians (1 to 35)», regra 7 (gov.uk), página aberta em 07/12/2026.";
  const SRC_ZEB="Conferido: Wikipédia em inglês, «Zebra crossing» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_ANS="Conferido: ANSM (agência francesa do medicamento), «Médicaments en accès direct : informations pour les patients» (ansm.sante.fr), página aberta em 07/12/2026.";
  const SRC_GLY="Conferido: Prefeitura de Lyon, «Pharmacies de garde» (lyon.fr), página aberta em 07/12/2026.";
  const SRC_AIF="Conferido: AIFA (agência italiana do medicamento), «Regime di fornitura dei farmaci» (aifa.gov.it), página aberta em 07/12/2026.";
  const SRC_MIF="Conferido: MilanoFree, «Farmacie a Milano: orari, farmacie di turno e H24» (milanofree.it), página aberta em 07/12/2026.";
  const SRC_MHR="Conferido: GOV.UK (MHRA), «Medicines: reclassify your product» (gov.uk), página aberta em 07/12/2026.";
  const SRC_PHF="Conferido: NHS England, «Pharmacy First» (england.nhs.uk), página aberta em 07/12/2026.";
  const SRC_111="Conferido: NHS, «When to use 111» (nhs.uk), página aberta em 07/12/2026.";
  const SRC_OCH="Conferido: Oxford Learner's Dictionaries, «chemist» (oxfordlearnersdictionaries.com), página aberta em 07/12/2026.";
  const SRC_LIQ="Conferido: Service-Public.fr, «Vol en avion : quels sont les objets interdits en cabine ?» (F16085), página aberta em 07/12/2026.";
  const SRC_EES="Conferido: Comissão Europeia (Migração e Assuntos Internos), «Entry/Exit System» (home-affairs.ec.europa.eu), página aberta em 07/12/2026.";
  const SRC_CDG="Conferido: Wikipédia em inglês, «Charles de Gaulle Airport» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_YEL="Conferido: Your Europe (União Europeia), «Restrictions applicables aux bagages» (europa.eu), página aberta em 07/12/2026.";
  const SRC_FCO="Conferido: Wikipédia em inglês, «Rome Fiumicino Airport» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_GHL="Conferido: GOV.UK, «Hand luggage restrictions at UK airports: liquids» (gov.uk), página aberta em 07/12/2026.";
  const SRC_ETA="Conferido: GOV.UK, «Check if you need a UK visa» (resposta para Brasil, turismo) (gov.uk), página aberta em 07/12/2026.";
  const SRC_LHR="Conferido: Wikipédia em inglês, «Heathrow Airport» (en.wikipedia.org), página aberta em 07/12/2026.";
  const SRC_INA="Conferido: Insee, «Le temps de l'alimentation en France» (insee.fr), página aberta em 07/12/2026.";
  const SRC_IST="Conferido: Istat, tabela «Persone di 3 anni e più per stile alimentare» (2024), publicada no anuário estatístico da Região do Vale de Aosta (regione.vda.it), página aberta em 07/12/2026.";
  const SRC_ONS="Conferido: Office for National Statistics (ONS), «Time use in the UK: 23 September to 1 October 2023» (ons.gov.uk), página aberta em 07/12/2026.";
  const SRC_ESC="Conferido: Service-Public, «Instruction obligatoire» (F1898, service-public.gouv.fr), página aberta em 07/12/2026.";
  const SRC_NOT="Conferido: Wikipédia em inglês, «Academic grading in France» (pelo wikiwand), página aberta em 07/12/2026.";
  const SRC_EUR="Conferido: Eurydice (Comissão Europeia), «Organizzazione e struttura del sistema educativo» da Itália (eurydice.eacea.ec.europa.eu), página aberta em 07/12/2026.";
  const SRC_VOT="Conferido: Wikipédia em inglês, «Academic grading in Italy» (pelo wikiwand), página aberta em 07/12/2026.";
  const SRC_LVS="Conferido: GOV.UK, «School leaving age» (gov.uk/know-when-you-can-leave-school), página aberta em 07/12/2026.";
  const SRC_GCS="Conferido: GOV.UK (Ofqual), «GCSE 9 to 1 grade scale explained», página aberta em 07/12/2026.";
  const SRC_LAV="Conferido: Wikipédia em inglês, «Antoine Lavoisier», página aberta em 07/12/2026.";
  const SRC_CUR="Conferido: Wikipédia em inglês, «Marie Curie», página aberta em 07/12/2026.";
  const SRC_AVO="Conferido: Wikipédia em inglês, «Amedeo Avogadro», página aberta em 07/12/2026.";
  const SRC_PLV="Conferido: Wikipédia em inglês, «The Periodic Table (short story collection)», página aberta em 07/12/2026.";
  const SRC_RIC="Conferido: Wikipédia em inglês, «Royal Institution Christmas Lectures», página aberta em 07/12/2026.";
  const SRC_UNR="Conferido: UNESCO, «Le repas gastronomique des Français» (ich.unesco.org), página aberta em 07/12/2026.";
  const SRC_IMS="Conferido: Wikipédia em inglês, «Italian meal structure», página aberta em 07/12/2026.";
  const SRC_PDA="Conferido: Wikipédia em inglês, «Pont des Arts», página aberta em 07/12/2026.";
  const SRC_BQN="Conferido: Prefeitura de Paris, «Les bouquinistes et Paris, histoire d'amour en capitale» (paris.fr), página aberta em 07/12/2026.";
  const SRC_BISE="Conferido: Lawless French, «Combien de bises ?», página aberta em 07/12/2026.";
  const SRC_JUL="Conferido: Região do Vêneto, «Juliet's Club» (venetoaroundme.regione.veneto.it), página aberta em 07/12/2026.";
  const SRC_CGI="Conferido: italia.it (site oficial de turismo da Itália), «Casa di Giulietta», página aberta em 07/12/2026.";
  const SRC_BACI="Conferido: Wikipédia em inglês, «Perugina» (pelo Wikiwand), página aberta em 07/12/2026.";
  const SRC_POF="Conferido: Wikipédia em inglês, «Parlement of Foules», página aberta em 07/12/2026.";
  const SRC_VAL="Conferido: Wikipédia em inglês, «Valentine's Day», página aberta em 07/12/2026.";
  const SRC_GDU="Conferido: Wikipédia em inglês, «Going Dutch», página aberta em 07/12/2026.";
  const SRC_SRO="Conferido: Wikipédia em inglês, «Sunday roast», página aberta em 07/12/2026.";
  const SRC_TNA="Conferido: Provincia autonoma di Trento, «Comunicare online le presenze degli ospiti a ISTAT e Pubblica Sicurezza» (provincia.tn.it), página aberta em 07/12/2026.";
  const SRC_FIT="Conferido: Comune di Firenze, perguntas frequentes sobre a imposta di soggiorno de 2023 (servizi.comune.fi.it, faq_2023.pdf), página aberta em 07/12/2026.";
  const SRC_SUK="Conferido: Startups.co.uk, «Service Charges in Hospitality: Everything You Need to Know» (startups.co.uk, atualizado em 26/08/2026), página aberta em 06/12/2026.";
  const SRC_DEG="Gênero dos substantivos conferido no Wikcionário em alemão, pelo pacote german-nouns 1.2.5, em 27/12/2026. As traduções são de Claude, sem fonte conferida.";
  const SRC_DEE="Conferido: deutschland.de, «A guide to German etiquette», página aberta em 27/12/2026.";
  const SRC_DEC="Conferido: The Cultural Atlas, «German Culture: Greetings» (culturalatlas), página aberta em 27/12/2026.";
  const SRC_DEP="Conferido: Preply, «Greetings in German» (preply.com), página aberta em 27/12/2026.";
  const SRC_DEL="Conferido: The Local Germany, «Everything you need to know about eating out in Germany» (thelocal.de, 23/01/2020), página aberta em 27/12/2026.";
  const SRC_DET="Conferido: berlin.de, «Tipping» (página oficial da cidade para visitantes), página aberta em 27/12/2026.";
  const SRC_DEK="Conferido: IamExpat, «Kaffee und Kuchen» (iamexpat.de), página aberta em 27/12/2026.";
  const SRC_DEU="Conferido: deutschland.de, «Deutsches Brot und Brotkultur», página aberta em 27/12/2026.";
  const SRC_DEB="Conferido: Wikipédia em inglês, «Berliner (doughnut)», página aberta em 27/12/2026.";
  const SRC_DES="Conferido: The German Way, texto sobre os nomes do pãozinho (german-way.com), página aberta em 27/12/2026.";
  const SRC_DEO="Conferido: Library of Congress (biblioteca do Congresso dos EUA), «Shop closing laws in Germany» (blogs.loc.gov, novembro de 2025), página aberta em 27/12/2026.";
  const CENAS={fr:[{
    id:"cafe",t:"Au café",pt:"No café",
    img:"cafe",alt:"Ilustração em aquarela: um café em Paris, com o balcão e a máquina de café, uma mesa redonda no terraço com xícara, croissant e jarra de água, e uma lousa na parede",pins:[[12,60],[42,33],[36,57],[56,62],[86,28],[51,43]],
    intro:"Você entra num café francês, pede algo para beber e para comer, escolhe onde ficar e pede a conta.",
    legend:[[1,"le comptoir","o balcão"],[2,"la terrasse","a área ao ar livre"],[3,"la tasse","a xícara"],[4,"le croissant","o croissant"],[5,"la carte","o cardápio"],[6,"la carafe d'eau","a jarra de água"]],
    words:[
      {a:"le",w:"café",pt:"café (na França, um expresso curto)",d:"cafe"},{a:"le",w:"thé",pt:"chá",d:"the"},{a:"le",w:"lait",pt:"leite",d:"lait"},{a:"le",w:"sucre",pt:"açúcar",d:"sucre"},
      {a:"le",w:"croissant",pt:"croissant",d:"croissant"},{a:"le",w:"gâteau",pt:"bolo",d:"gateau"},{a:"la",w:"tasse",pt:"xícara",d:"tasse"},{a:"le",w:"verre",pt:"copo",d:"verre"},
      {a:"la",w:"carafe",pt:"jarra (a «carafe d'eau» é a jarra de água)",d:"carafe"},{a:"la",w:"carte",pt:"cardápio (a lista do que há para pedir)",d:"carte"},{a:"l'",w:"addition",pt:"a conta (do que você consumiu)",d:"addition"},{a:"la",w:"monnaie",pt:"troco",d:"monnaie"},
      {a:"le",w:"comptoir",pt:"balcão",d:"comptoir"},{a:"la",w:"terrasse",pt:"terraço do café, a parte ao ar livre",d:"terrasse"}
    ],
    srcW:"Gênero conferido no Wikcionário (páginas abertas em 05/12/2026): tasse, croissant, thé, terrasse, carafe, carte e addition. Café, lait, sucre, gâteau, verre e monnaie já estão no vocabulário do app, com gênero conferido antes. «Comptoir»: a página não abriu, então o gênero é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour, je voudrais un café, s'il vous plaît.","Bom dia, eu gostaria de um café, por favor.","Para pedir uma bebida."],
      ["Un café crème et un croissant, s'il vous plaît.","Um café com leite (café crème) e um croissant, por favor.","Para pedir duas coisas de uma vez."],
      ["Qu'est-ce que vous avez comme gâteaux ?","Que bolos vocês têm?","Para saber o que há para comer."],
      ["Sur place, s'il vous plaît.","Para ficar aqui, por favor.","Quando você vai consumir ali mesmo."],
      ["À emporter, s'il vous plaît.","Para levar, por favor.","Quando você quer levar embora."],
      ["Une carafe d'eau, s'il vous plaît.","Uma jarra de água, por favor.","Para pedir água."],
      ["La carte, s'il vous plaît.","O cardápio, por favor.","Para ver o que pedir."],
      ["L'addition, s'il vous plaît.","A conta, por favor.","Quando quer pagar."],
      ["Est-ce que je peux payer par carte ?","Posso pagar com cartão?","Na hora de pagar."]
    ],
    dlg:[
      ["s","Bonjour ! Vous désirez ?","Bom dia! O que deseja?"],
      ["c","Bonjour. Je voudrais un café crème, s'il vous plaît.","Bom dia. Eu gostaria de um café crème, por favor."],
      ["s","Très bien. Autre chose ?","Muito bem. Mais alguma coisa?"],
      ["c","Oui, un croissant, s'il vous plaît.","Sim, um croissant, por favor."],
      ["s","Sur place ou à emporter ?","Para ficar ou para levar?"],
      ["c","Sur place, merci.","Para ficar, obrigado(a)."],
      ["s","Voilà. Bon appétit !","Aqui está. Bom apetite!"],
      ["c","Merci. L'addition, s'il vous plaît.","Obrigado(a). A conta, por favor."],
      ["s","Voilà. Ça fait cinq euros vingt.","Aqui está. Dá cinco euros e vinte."],
      ["c","Voilà. Merci, bonne journée !","Aqui. Obrigado(a), tenha um bom dia!"],
      ["s","Merci, à vous aussi !","Obrigado, igualmente!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Pedir «un café» não traz café com leite.",x:"Na França, «un café» costuma ser um café preto numa xícara pequena, tipo expresso. Para ter leite, peça «un café crème».",s:SRC_CM},
      {t:"«L'addition» é a conta.",x:"No café e no restaurante você pede «l'addition, s'il vous plaît». Em matemática, a mesma palavra é a «adição».",s:SRC_AD},
      {t:"«La carte» é o cardápio, não o cartão.",x:"O cartão do banco é «la carte bancaire». A mesma palavra «carte» serve para os dois.",s:SRC_CA}
    ],
    cult:[
      {t:"Água de graça",x:"Em bares e restaurantes, o estabelecimento deve avisar que é possível pedir água potável gratuita e deve servi-la fresca ou à temperatura ambiente. Quem quer água sem pagar costuma pedir «une carafe d'eau».",s:SRC_AG+" A expressão «une carafe d'eau» é de Claude, sem fonte conferida."},
      {t:"A conta já inclui o serviço",x:"Segundo a página, a conta (l'addition) deve ser entregue ao cliente e traz o preço de cada item com impostos e serviço incluídos, no mesmo valor afixado no local. Quando o serviço está incluído no preço, a casa deve escrever «prix service compris».",s:SRC_NT}
    ],
    ex:[
      {t:"ver",d:"croissant",o:["le croissant","la tasse","le sucre","la carte"],why:"É um croissant, a massa folhada em meia-lua.",fr:"le croissant",pt:"o croissant"},
      {t:"ver",d:"carafe",o:["la carafe","le verre","le thé","le comptoir"],why:"É a jarra em que vem a água: «une carafe d'eau».",fr:"la carafe",pt:"a jarra"},
      {t:"lacuna",s:"Je voudrais ___ café, s'il vous plaît.",o:["un","une","la","des"],why:"«Café» é masculino, então: «un café».",fr:"Je voudrais un café, s'il vous plaît.",pt:"Eu gostaria de um café, por favor."},
      {t:"situacao",q:"Você terminou e quer pagar. O que diz ao garçom?",o:["L'addition, s'il vous plaît.","La carte, s'il vous plaît.","Un café, s'il vous plaît.","Une carafe d'eau, s'il vous plaît."],why:"«L'addition» é a conta. «La carte» é o cardápio.",fr:"L'addition, s'il vous plaît.",pt:"A conta, por favor."},
      {t:"situacao",q:"Você quer só água, sem pagar. O que pede?",o:["Une carafe d'eau, s'il vous plaît.","Une bouteille d'eau minérale, s'il vous plaît.","Un thé, s'il vous plaît.","Un verre de vin, s'il vous plaît."],why:"A água potável da casa é gratuita (veja «Cuidado»). As outras opções são itens do cardápio.",fr:"Une carafe d'eau, s'il vous plaît.",pt:"Uma jarra de água, por favor.",src:SRC_AG},
      {t:"ordenar",s:"Un thé et un croissant, s'il vous plaît.",why:"Primeiro o pedido («un thé et un croissant»), depois «s'il vous plaît».",pt:"Um chá e um croissant, por favor."},
      {t:"situacao",q:"O garçom pergunta: «Sur place ou à emporter ?» Você vai tomar o café ali mesmo, sentado(a). O que responde?",o:["Sur place, merci.","À emporter, merci.","Oui, merci.","L'addition, merci."],why:"«Sur place» é consumir no local. «À emporter» é levar embora.",fr:"Sur place, merci.",pt:"Para ficar, obrigado(a)."},
      {t:"cultura",q:"Você pediu só «un café» e veio uma xícara pequena de café preto, forte. O que aconteceu?",o:["Está certo: na França, «un café» costuma ser um café preto, pequeno, tipo expresso.","O garçom errou: «un café» deveria vir com leite.","Faltou dizer «s'il vous plaît», por isso veio pequeno.","Veio errado: «un café» é sempre um café coado grande."],why:"Para ter leite, peça «un café crème».",src:SRC_CM}
    ]
  },{
    id:"bonjour",t:"Bonjour !",pt:"Cumprimentar e se despedir",who:"Vizinha",cultT:"O que muda na França",
    img:"bonjour",alt:"Ilustração em aquarela: uma esquina de Paris com um prédio de porta azul, uma senhora acenando na porta, duas amigas se cumprimentando com beijinho no rosto, dois homens apertando a mão e uma padaria",pins:[[30,12],[11,56],[33,45],[61,58],[85,40],[7,26]],
    intro:"Você acaba de se mudar para um prédio em Paris. Cumprimenta a vizinha, encontra uma amiga na rua e entra na padaria.",
    legend:[[1,"l'immeuble","o prédio"],[2,"la voisine","a vizinha"],[3,"la bise","o beijinho no rosto"],[4,"la poignée de main","o aperto de mão"],[5,"la boulangerie","a padaria"],[6,"la porte","a porta"]],
    words:[
      {a:"",w:"bonjour",pt:"bom dia, olá (de dia)",d:""},{a:"",w:"bonsoir",pt:"boa noite, ao chegar (fim da tarde e noite)",d:""},
      {a:"",w:"salut",pt:"oi, tchau (entre amigos)",d:""},{a:"",w:"au revoir",pt:"até logo, tchau",d:""},
      {a:"",w:"bonne journée",pt:"tenha um bom dia (ao se despedir)",d:""},{a:"",w:"bonne soirée",pt:"tenha uma boa noite (ao se despedir)",d:""},
      {a:"",w:"merci",pt:"obrigado, obrigada",d:""},{a:"",w:"s'il vous plaît",pt:"por favor",d:""},
      {a:"",w:"enchanté",pt:"muito prazer (enchantée, se quem fala é mulher)",d:""},{a:"",w:"monsieur",pt:"senhor",d:""},{a:"",w:"madame",pt:"senhora",d:""},
      {a:"le",w:"voisin",pt:"vizinho (la voisine: vizinha)",d:""},{a:"la",w:"bise",pt:"beijinho no rosto, para cumprimentar",d:""},{a:"la",w:"poignée de main",pt:"aperto de mão",d:""}
    ],
    srcW:"Gênero de «bise» conferido no Wikcionário (fr.wiktionary.org, página aberta em 05/12/2026). «Voisin» já está no vocabulário do app. «Poignée de main»: a página não abriu, então o gênero é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour madame.","Bom dia, senhora.","Ao entrar numa loja ou encontrar alguém durante o dia."],
      ["Bonsoir monsieur.","Boa noite, senhor.","Ao chegar, no fim da tarde ou à noite."],
      ["Salut ! Ça va ?","Oi! Tudo bem?","Com amigos e pessoas próximas."],
      ["Ça va bien, merci. Et vous ?","Tudo bem, obrigado(a). E o(a) senhor(a)?","Para responder e devolver a pergunta com educação."],
      ["Je m'appelle Ana. Enchantée.","Eu me chamo Ana. Muito prazer.","Para se apresentar."],
      ["Je suis votre nouvelle voisine.","Sou sua nova vizinha.","Para se apresentar no prédio."],
      ["Au revoir, bonne journée !","Tchau, tenha um bom dia!","Ao sair de uma loja ou se despedir de dia."],
      ["Bonne soirée !","Tenha uma boa noite!","Ao se despedir no fim do dia."],
      ["On peut se tutoyer ?","Podemos nos tratar por «tu»?","Para propor um trato mais próximo."]
    ],
    dlg:[
      ["s","Bonjour !","Bom dia!"],
      ["c","Bonjour madame. Je suis votre nouvelle voisine. Je m'appelle Ana.","Bom dia, senhora. Sou sua nova vizinha. Eu me chamo Ana."],
      ["s","Enchantée, Ana ! Moi, c'est Madame Martin. Vous habitez au troisième ?","Muito prazer, Ana! Eu sou a senhora Martin. Você mora no terceiro andar?"],
      ["c","Oui, depuis lundi.","Sim, desde segunda-feira."],
      ["s","Bienvenue dans l'immeuble ! Ça va, l'installation ?","Bem-vinda ao prédio! E a mudança, está indo bem?"],
      ["c","Ça va bien, merci. Et vous ?","Tudo bem, obrigada. E a senhora?"],
      ["s","Très bien, merci. Bonne journée, Ana !","Muito bem, obrigada. Tenha um bom dia, Ana!"],
      ["c","Merci, à vous aussi. Au revoir, madame !","Obrigada, a senhora também. Até logo, senhora!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Adieu» não é o tchau de todo dia.",x:"«Adieu» dá a ideia de que vocês nunca mais vão se ver. Para se despedir, use «au revoir».",s:SRC_BS},
      {t:"«Tu» cedo demais soa íntimo demais.",x:"Com quem você não conhece bem (vizinhos, colegas, pessoas mais velhas), o normal é «vous». A troca para «tu» costuma vir quando os dois combinam. Se escapar um «tu», um pedido de desculpas rápido costuma bastar.",s:SRC_ET},
      {t:"Quando trocar «bonjour» por «bonsoir»?",x:"Não há uma hora fixa: a troca acontece quando a tarde vai acabando. A dica da página é seguir o que a outra pessoa disser.",s:SRC_BS}
    ],
    cult:[
      {t:"Cumprimentar ao entrar numa loja",x:"Ao entrar numa loja, diz-se «bonjour monsieur» ou «bonjour madame»; pular o cumprimento pode parecer grosseiro. Ao sair, espera-se «au revoir» ou «bonne journée».",s:SRC_ET},
      {t:"La bise: quantos beijinhos?",x:"Entre amigos, a «bise» substitui o aperto de mão. O número muda com a região: dois na maior parte do norte, às vezes três ou quatro em outros lugares. Nunca um só, e nunca na boca.",s:SRC_ET+" O Wikcionário (verbete «bise», aberto em 05/12/2026) também diz: de um a quatro, conforme a região."},
      {t:"Aperto de mão",x:"Apertar a mão é comum também fora do trabalho, inclusive com prestadores de serviço e conhecidos. Não apertar pode parecer falta de educação.",s:SRC_ET}
    ],
    ex:[
      {t:"situacao",q:"Você entra numa padaria às 10 da manhã. O que diz primeiro?",o:["Bonjour madame.","Adieu madame.","Bonne soirée !","Salut, ça va ?"],why:"Ao entrar numa loja, cumprimente com «bonjour madame» ou «bonjour monsieur». «Salut» é para amigos.",fr:"Bonjour madame.",pt:"Bom dia, senhora."},
      {t:"situacao",q:"A vizinha (que você trata por «vous») pergunta: «Ça va ?». Como você responde e devolve a pergunta?",o:["Ça va bien, merci. Et vous ?","Ça va bien, merci. Et toi ?","Adieu, merci.","Bonsoir, merci."],why:"Com a vizinha que você ainda não conhece bem, o normal é «vous»: «Et vous ?».",fr:"Ça va bien, merci. Et vous ?",pt:"Tudo bem, obrigado(a). E o(a) senhor(a)?"},
      {t:"lacuna",s:"Je ___appelle Ana.",o:["m'","t'","s'","l'"],why:"Para dizer o próprio nome: «je m'appelle» (eu me chamo).",fr:"Je m'appelle Ana.",pt:"Eu me chamo Ana."},
      {t:"ordenar",s:"Bonjour madame, je suis votre voisine.",why:"Primeiro o cumprimento («bonjour madame»), depois a apresentação.",pt:"Bom dia, senhora, sou sua vizinha."},
      {t:"cultura",q:"Você vai se despedir do padeiro, que verá de novo amanhã. O que diz?",o:["Au revoir, bonne journée !","Adieu !","Bonsoir, enchanté !","Salut, bise !"],why:"«Adieu» dá a ideia de nunca mais se ver. Para o dia a dia: «au revoir» e, se quiser, «bonne journée».",fr:"Au revoir, bonne journée !",pt:"Tchau, tenha um bom dia!",src:SRC_BS},
      {t:"cultura",q:"Uma amiga francesa se aproxima para fazer «la bise». Quantos beijinhos?",o:["Depende da região: em geral dois no norte, às vezes três ou quatro em outros lugares.","Sempre um só, em qualquer lugar.","Sempre três, em toda a França.","Nenhum: na França ninguém faz a bise."],why:"O número muda com a região, e nunca é um só.",src:SRC_ET},
      {t:"situacao",q:"São 20h e você chega ao prédio e encontra o zelador. Como cumprimenta?",o:["Bonsoir monsieur.","Bonne nuit monsieur.","Adieu monsieur.","Bonne journée monsieur."],why:"À noite, ao chegar, diz-se «bonsoir». «Bonne nuit» é para quando alguém vai dormir; «bonne journée» é despedida de dia.",fr:"Bonsoir monsieur.",pt:"Boa noite, senhor."},
      {t:"lacuna",h:"De manhã, ao sair da loja, complete a despedida.",s:"Au revoir, bonne ___ !",o:["journée","nuit","soir","an"],why:"«Bonne journée» deseja um bom dia na despedida. «Bonne nuit» é para a hora de dormir.",fr:"Au revoir, bonne journée !",pt:"Tchau, tenha um bom dia!"}
    ]
  },{
    id:"boulangerie",t:"À la boulangerie",pt:"Na padaria",who:"Boulanger",
    img:"boulangerie",alt:"Ilustração em aquarela: uma padaria francesa com a vitrine cheia de croissants e pães de chocolate, baguetes num cesto na parede, o padeiro de avental atrás do balcão com um saquinho de papel e a caixa registradora, e uma cliente de costas",pins:[[17,64],[55,14],[40,32],[39,57],[51,72],[37,47]],
    intro:"Você entra numa padaria francesa de manhã, pede uma baguette do jeito que gosta, escolhe algo da vitrine e paga.",
    legend:[[1,"la vitrine","a vitrine"],[2,"la baguette","a baguete"],[3,"le boulanger","o padeiro"],[4,"le croissant","o croissant"],[5,"le pain au chocolat","o pão de chocolate"],[6,"le sachet","o saquinho"]],
    words:[
      {a:"la",w:"baguette",pt:"baguete, o pão comprido",d:""},{a:"le",w:"pain",pt:"pão",d:"img:bread"},{a:"le",w:"croissant",pt:"croissant",d:"croissant"},{a:"le",w:"pain au chocolat",pt:"pão de chocolate (massa de croissant com chocolate)",d:""},
      {a:"la",w:"tradition",pt:"a baguete «de tradição» (receita simples, sem aditivos)",d:""},{a:"la",w:"ficelle",pt:"baguete bem fina",d:""},{a:"la",w:"tarte",pt:"torta",d:""},{a:"le",w:"gâteau",pt:"bolo",d:"img:cake"},
      {a:"le",w:"beurre",pt:"manteiga",d:"img:butter"},{a:"le",w:"sachet",pt:"saquinho",d:"img:paperbag"},{a:"la",w:"vitrine",pt:"vitrine",d:""},{a:"la",w:"monnaie",pt:"troco",d:"img:coin"},
      {a:"le",w:"boulanger",pt:"padeiro (la boulangère: padeira)",d:""},{a:"",w:"bien cuite",pt:"bem assada (casca dourada e crocante)",d:""}
    ],
    srcW:"Gênero conferido no Wikcionário (páginas abertas em 06/12/2026): croissant, sachet, ficelle (também no sentido de «baguete bem fina») e tarte; boulanger/boulangère também. Gâteau e monnaie já estão no vocabulário do app. Baguette, pain, pain au chocolat, tradition, beurre e vitrine: gênero de Claude, sem fonte conferida (as páginas não abriram). As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour ! Une baguette, s'il vous plaît.","Bom dia! Uma baguete, por favor.","O pedido mais simples."],
      ["Une tradition, s'il vous plaît.","Uma baguete de tradição, por favor.","Para pedir a «baguette de tradition»."],
      ["Bien cuite, s'il vous plaît.","Bem assada, por favor.","Se você gosta da casca dourada e crocante."],
      ["Pas trop cuite, s'il vous plaît.","Não muito assada, por favor.","Se você gosta do pão mais claro e macio."],
      ["Deux croissants et un pain au chocolat.","Dois croissants e um pão de chocolate.","Para pedir da vitrine."],
      ["Non merci, c'est tout.","Não, obrigado(a), é só isso.","Quando perguntam se você quer mais alguma coisa."],
      ["C'est combien ?","Quanto é?","Para saber o preço."],
      ["Je peux payer par carte ?","Posso pagar com cartão?","Antes de pagar."],
      ["Pas besoin de sachet, merci.","Não precisa de saquinho, obrigado(a).","Se você trouxe sua sacola."]
    ],
    dlg:[
      ["s","Bonjour madame, qu'est-ce qu'il vous faut aujourd'hui ?","Bom dia, senhora, o que vai ser hoje?"],
      ["c","Bonjour ! Une tradition bien cuite, s'il vous plaît.","Bom dia! Uma baguete de tradição bem assada, por favor."],
      ["s","Voilà. Et avec ceci ?","Aqui está. E o que mais?"],
      ["c","Deux croissants, s'il vous plaît.","Dois croissants, por favor."],
      ["s","Je vous mets un petit sac ?","Quer um saquinho?"],
      ["c","Oui, merci. C'est combien ?","Sim, obrigada. Quanto é?"],
      ["s","Trois euros quarante, s'il vous plaît.","Três euros e quarenta, por favor."],
      ["c","Voilà cinq euros.","Aqui estão cinco euros."],
      ["s","Et un euro soixante qui font cinq. En vous remerciant, bonne journée !","E um euro e sessenta, que dá cinco. Obrigado, tenha um bom dia!"],
      ["c","Merci, au revoir !","Obrigada, até logo!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude. As falas do padeiro «Qu'est-ce qu'il vous faut aujourd'hui ?», «Et avec ceci ?», «Je vous mets un petit sac ?», o troco contado («qui font cinq») e «En vous remerciant» seguem o artigo da Connexion France sobre como pedir uma baguete (página aberta em 06/12/2026).",
    care:[
      {t:"«Pas trop cuite» pode confundir.",x:"Muita gente pede «pas trop cuite» (não muito assada). O padeiro chama esse ponto de «mi-cuite» e pode mostrar algumas baguetes para você escolher. «Blanche» é a baguete mole por fora e por dentro.",s:SRC_BG},
      {t:"Pain au chocolat ou chocolatine?",x:"Na maior parte da França se diz «pain au chocolat». No sudoeste (Toulouse, por exemplo) o mais comum é «chocolatine».",s:SRC_CH},
      {t:"Primeiro o «bonjour».",x:"Ao entrar numa loja, cumprimente com «bonjour madame» ou «bonjour monsieur» antes de pedir; pular o cumprimento pode parecer grosseiro.",s:SRC_ET}
    ],
    cult:[
      {t:"A baguete «de tradição»",x:"Um decreto de 13/09/1993 diz que o pão «de tradition française» só pode levar farinha de trigo, água, fermento (ou levain) e sal, mais três ingredientes em quantidades mínimas. Nenhum outro aditivo é permitido.",s:SRC_WB},
      {t:"Patrimônio da UNESCO",x:"Desde 30/11/2022, o saber fazer e a cultura da baguete estão na lista de Patrimônio Cultural Imaterial da UNESCO.",s:SRC_WB},
      {t:"O troco contado em voz alta",x:"Se você paga em dinheiro com uma nota grande, o padeiro pode contar o troco somando até o valor da nota, como em «et sept qui font vingt» (e sete, que dá vinte).",s:SRC_BG}
    ],
    ex:[
      {t:"ver",d:"croissant",o:["le croissant","la baguette","le sachet","la tarte"],why:"É um croissant, a massa folhada em meia-lua.",fr:"le croissant",pt:"o croissant"},
      {t:"ver",d:"img:paperbag",o:["le sachet","le pain","la monnaie","le beurre"],why:"É o saquinho de papel em que vai o pão.",fr:"le sachet",pt:"o saquinho"},
      {t:"situacao",q:"Você quer a baguete mais assada, com a casca dourada e crocante. O que pede?",o:["Une baguette bien cuite.","Une baguette blanche.","Une baguette pas trop cuite.","Une baguette froide."],why:"«Bien cuite» é a mais assada. «Blanche» é mole por fora e por dentro.",fr:"Une baguette bien cuite.",pt:"Uma baguete bem assada.",src:SRC_BG},
      {t:"lacuna",h:"O padeiro quer saber se você vai levar mais alguma coisa.",s:"Et avec ___ ?",o:["ceci","merci","aussi","voici"],why:"«Et avec ceci ?» quer dizer «e o que mais?».",fr:"Et avec ceci ?",pt:"E o que mais?"},
      {t:"ordenar",s:"Deux croissants, s'il vous plaît.",why:"Primeiro o número, depois o que você quer, e por fim «s'il vous plaît».",pt:"Dois croissants, por favor."},
      {t:"cultura",q:"Você está em Toulouse e quer um pão de chocolate. Que nome você mais vai ouvir lá?",o:["chocolatine","croissant","ficelle","tarte"],why:"No sudoeste da França, o mais comum é «chocolatine».",src:SRC_CH},
      {t:"cultura",q:"O que pode ir na massa da baguete «de tradition»?",o:["Farinha de trigo, água, fermento e sal (e quase nada além disso).","Qualquer aditivo que o padeiro quiser.","Leite, ovos e açúcar.","Só farinha e água."],why:"O decreto de 1993 limita a receita a esses ingredientes, mais três em quantidade mínima.",src:SRC_WB},
      {t:"situacao",q:"O padeiro pergunta «Je vous mets un petit sac ?», mas você trouxe sua sacola. O que diz?",o:["Pas besoin de sachet, merci.","Une baguette bien cuite.","Bonsoir madame.","Et avec ceci ?"],why:"Ela ofereceu um saquinho; você agradece e diz que não precisa.",fr:"Pas besoin de sachet, merci.",pt:"Não precisa de saquinho, obrigado(a)."}
    ]
  },{
    id:"restaurant",t:"Au restaurant",pt:"No restaurante",who:"Serveur",
    img:"restaurant",alt:"Ilustração em aquarela: um bistrô em Paris, com um garçom de colete e avental branco entregando o cardápio a uma cliente sentada, uma mesa com toalha xadrez, pratos, uma jarra de água e uma cesta de pão, um quadro-negro na parede e o balcão com garrafas e a máquina de café ao fundo",pins:[[61,40],[49,63],[14,25],[30,76],[43,78],[34,68]],
    intro:"Você chega a um bistrô francês na hora do almoço, pede uma mesa, escolhe entre o «menu» e a carta, diz como quer a carne e pede a conta.",
    legend:[[1,"le serveur","o garçom"],[2,"la carte","o cardápio (a lista completa)"],[3,"l'ardoise","o quadro-negro (com os pratos do dia)"],[4,"l'assiette","o prato (a louça)"],[5,"la corbeille à pain","a cesta de pão"],[6,"la carafe d'eau","a jarra de água"]],
    words:[
      {a:"le",w:"serveur",pt:"garçom (la serveuse: garçonete)",d:"img:waiter"},{a:"la",w:"table",pt:"mesa",d:"img:table"},{a:"la",w:"réservation",pt:"reserva",d:""},{a:"le",w:"menu",pt:"menu: refeição de preço fixo, com poucas opções",d:""},
      {a:"la",w:"formule",pt:"fórmula: outro nome do «menu» de preço fixo, muito comum no almoço",d:""},{a:"l'",w:"entrée",pt:"entrada (o primeiro prato, antes do principal)",d:"img:salad"},{a:"le",w:"plat",pt:"prato (a comida); «le plat principal» é o prato principal",d:"img:meal"},{a:"le",w:"dessert",pt:"sobremesa",d:"img:dessert"},
      {a:"l'",w:"assiette",pt:"prato (a louça)",d:"img:plate"},{a:"la",w:"fourchette",pt:"garfo",d:"img:fork"},{a:"le",w:"couteau",pt:"faca",d:"img:knife"},{a:"la",w:"viande",pt:"carne",d:"img:meat"},
      {a:"l'",w:"ardoise",pt:"quadro-negro (onde se escrevem os pratos do dia)",d:""},{a:"",w:"à point",pt:"ao ponto (para a carne; na França, ainda bem rosada)",d:""}
    ],
    srcW:"Serveur, assiette, fourchette, couteau, menu, dessert, réservation e viande já estão no vocabulário do app. O sentido de «menu», «formule», «entrée», «plat principal» e «ardoise» segue o Lawless French (página aberta em 06/12/2026). Gênero de table, formule, entrée, plat e ardoise: de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour, une table pour deux, s'il vous plaît.","Boa tarde, uma mesa para dois, por favor.","Ao chegar, para pedir uma mesa."],
      ["J'ai réservé au nom de Silva.","Fiz uma reserva no nome de Silva.","Quando você reservou antes."],
      ["Je vais prendre le menu à vingt euros.","Vou querer o menu de vinte euros.","Para escolher a refeição de preço fixo."],
      ["En entrée, la soupe, et en plat, le poulet.","De entrada, a sopa, e de prato principal, o frango.","Para pedir prato por prato."],
      ["Qu'est-ce que vous me conseillez ?","O que o senhor me recomenda?","Quando não sabe o que escolher."],
      ["À point, s'il vous plaît.","Ao ponto, por favor.","Quando perguntam como você quer a carne."],
      ["Bien cuit, s'il vous plaît.","Bem passado, por favor.","Se você não gosta de carne rosada."],
      ["Je suis allergique aux noix.","Sou alérgico(a) a nozes.","Para avisar de uma alergia."],
      ["C'était très bon, merci.","Estava muito bom, obrigado(a).","Quando o garçom pergunta se gostou."]
    ],
    dlg:[
      ["s","Bonjour madame, vous avez réservé ?","Boa tarde, senhora, tem reserva?"],
      ["c","Non. Une table pour une personne, s'il vous plaît.","Não. Uma mesa para uma pessoa, por favor."],
      ["s","Bien sûr, suivez-moi. Voici la carte. Le plat du jour est sur l'ardoise.","Claro, venha comigo. Aqui está o cardápio. O prato do dia está no quadro."],
      ["c","Merci. Je vais prendre la formule entrée-plat.","Obrigada. Vou querer a fórmula entrada e prato."],
      ["s","Très bien. En entrée ?","Muito bem. De entrada?"],
      ["c","La salade de chèvre, et en plat, le steak-frites.","A salada de queijo de cabra, e de prato principal, o bife com fritas."],
      ["s","Quelle cuisson pour le steak ?","Qual o ponto do bife?"],
      ["c","À point, s'il vous plaît. Et une carafe d'eau.","Ao ponto, por favor. E uma jarra de água."],
      ["s","Tout s'est bien passé ?","Correu tudo bem?"],
      ["c","Oui, c'était très bon, merci. L'addition, s'il vous plaît.","Sim, estava muito bom, obrigada. A conta, por favor."]
    ],
    srcP:"Frases e diálogo: escritos por Claude. A pergunta do garçom «Quelle cuisson… ?» segue o artigo da FrenchEntrée sobre como pedir um bife (página aberta em 06/12/2026).",
    care:[
      {t:"«Le menu» não é o cardápio.",x:"Em francês, «le menu» é uma refeição de preço fixo com poucas opções (entrada, prato e sobremesa, por exemplo). A lista completa dos pratos é «la carte»; pedir prato por prato é pedir «à la carte». «La formule» é outro nome para o menu de preço fixo, comum no almoço.",s:SRC_LF},
      {t:"A carne vem menos passada do que no Brasil.",x:"Os pontos são «bleu» (quase crua), «saignant» (malpassada), «à point» e «bien cuit». O «à point» francês ainda é bem rosado, e mesmo o «bien cuit» pode vir com um pouco de rosa no meio.",s:SRC_STK},
      {t:"«L'entrée» é a entrada.",x:"Em francês, «entrée» é o primeiro prato, antes do principal. Nos Estados Unidos a mesma palavra quer dizer o prato principal: em francês, não.",s:SRC_LF}
    ],
    cult:[
      {t:"O cardápio do lado de fora",x:"Enquanto o restaurante atende, os menus e o prato do dia devem ficar à vista do lado de fora, com preço. Assim você pode ver os preços antes de entrar.",s:SRC_NT2},
      {t:"Bebida incluída ou não",x:"Um menu de preço fixo deve dizer se a bebida está incluída («boisson comprise») ou não («boisson non comprise»).",s:SRC_NT2},
      {t:"O quadro-negro",x:"Em muitos lugares, as opções do dia ficam escritas num quadro, «l'ardoise», em vez de (ou além de) um cardápio de papel.",s:SRC_LF}
    ],
    ex:[
      {t:"ver",d:"img:fork",o:["la fourchette","le couteau","l'assiette","la carte"],why:"É um garfo: «la fourchette».",fr:"la fourchette",pt:"o garfo"},
      {t:"ver",d:"img:plate",o:["l'assiette","le plat","la table","l'ardoise"],why:"A louça é «l'assiette». «Le plat» é a comida que vem nela.",fr:"l'assiette",pt:"o prato (a louça)"},
      {t:"situacao",q:"Você quer ver a lista completa dos pratos, não a refeição de preço fixo. O que pede?",o:["La carte, s'il vous plaît.","Le menu, s'il vous plaît.","L'addition, s'il vous plaît.","L'ardoise, s'il vous plaît."],why:"A lista completa é «la carte». «Le menu» é a refeição de preço fixo.",fr:"La carte, s'il vous plaît.",pt:"O cardápio, por favor.",src:SRC_LF},
      {t:"lacuna",h:"O garçom quer saber o ponto da carne.",s:"Quelle ___ pour le steak ?",o:["cuisson","carte","table","entrée"],why:"«Quelle cuisson ?» pergunta como você quer a carne.",fr:"Quelle cuisson pour le steak ?",pt:"Qual o ponto do bife?"},
      {t:"ordenar",s:"Une table pour deux, s'il vous plaît.",why:"Primeiro o que você quer (uma mesa), depois para quantas pessoas, e por fim «s'il vous plaît».",pt:"Uma mesa para dois, por favor."},
      {t:"situacao",q:"No Brasil você gosta da carne ao ponto, ainda um pouco rosada, mas não sangrando. Na França, qual pedido chega mais perto?",o:["À point, s'il vous plaît.","Bleu, s'il vous plaît.","Saignant, s'il vous plaît.","Froid, s'il vous plaît."],why:"«Bleu» e «saignant» vêm bem crus por dentro. O «à point» francês já é rosado; se quiser menos rosa ainda, peça «bien cuit».",fr:"À point, s'il vous plaît.",pt:"Ao ponto, por favor.",src:SRC_STK},
      {t:"cultura",q:"O que é «l'entrée» num restaurante francês?",o:["O primeiro prato, antes do principal.","O prato principal.","A sobremesa.","A porta do restaurante."],why:"Em francês, «entrée» é a entrada, o prato antes do principal.",src:SRC_LF},
      {t:"cultura",q:"Você quer saber os preços antes de entrar no restaurante. Onde olha?",o:["No cardápio exposto do lado de fora.","Só dá para saber pedindo a conta.","No site do governo.","Em lugar nenhum: o preço é surpresa."],why:"Os menus e o prato do dia devem ficar à vista do lado de fora, com preço, durante o atendimento.",src:SRC_NT2}
    ]
  },{
    id:"marche",t:"Au marché",pt:"Na feira",who:"Marchand",
    img:"marche",alt:"Ilustração em aquarela: uma feira numa praça de cidadezinha francesa, com toldos listrados; o feirante de boné põe tomates num saco de papel, ao lado de uma balança antiga; caixotes de tomates, maçãs, morangos, alho-poró, cenouras e alfaces; uma cliente com cesta de vime e porta-moedas",pins:[[30,45],[42,51],[11,75],[22,74],[39,85],[67,81]],
    intro:"Sábado de manhã, você vai à feira da praça: cumprimenta o feirante, pede frutas e legumes por peso ou por unidade e paga.",
    legend:[[1,"le marchand","o feirante"],[2,"la balance","a balança"],[3,"les tomates","os tomates"],[4,"les pommes","as maçãs"],[5,"les carottes","as cenouras"],[6,"le panier","a cesta"]],
    words:[
      {a:"le",w:"marché",pt:"feira, mercado",d:"img:market"},{a:"le",w:"marchand",pt:"feirante, vendedor (la marchande: feirante mulher)",d:""},{a:"la",w:"tomate",pt:"tomate",d:"img:tomato"},{a:"la",w:"pomme",pt:"maçã",d:"img:apple"},
      {a:"la",w:"fraise",pt:"morango",d:"img:strawberry"},{a:"la",w:"carotte",pt:"cenoura",d:"img:carrot"},{a:"la",w:"salade",pt:"alface, salada",d:"img:lettuce"},{a:"le",w:"légume",pt:"legume",d:""},
      {a:"le",w:"fruit",pt:"fruta",d:"img:fruit"},{a:"le",w:"kilo",pt:"quilo",d:""},{a:"la",w:"livre",pt:"meio quilo (500 g, na fala do dia a dia)",d:""},{a:"le",w:"panier",pt:"cesta",d:"img:basket"},
      {a:"le",w:"prix",pt:"preço",d:"img:pricetag"},{a:"",w:"mûr",pt:"maduro (mûre, no feminino)",d:""}
    ],
    srcW:"Marché, pomme, fraise, salade, légume, fruit, panier, prix e monnaie já estão no vocabulário do app. «Livre» (meio quilo, feminino) conferido no Wikcionário em 06/12/2026. Gênero de marchand, tomate, carotte e kilo: de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour monsieur !","Bom dia, senhor!","Ao chegar à banca, antes de pedir."],
      ["Un kilo de tomates, s'il vous plaît.","Um quilo de tomates, por favor.","Para pedir por peso."],
      ["Une livre de fraises, s'il vous plaît.","Meio quilo de morangos, por favor.","«Une livre» é meio quilo."],
      ["Trois pommes, s'il vous plaît.","Três maçãs, por favor.","Para pedir por unidade."],
      ["Elles sont mûres ?","Estão maduras?","Para saber se as frutas estão boas para comer."],
      ["C'est combien le kilo ?","Quanto é o quilo?","Para saber o preço."],
      ["On regarde seulement, merci.","Só estamos olhando, obrigado(a).","Quando você ainda não quer comprar."],
      ["Ce sera tout, merci.","É só isso, obrigado(a).","Quando não quer mais nada."],
      ["J'ai mon panier, merci.","Tenho minha cesta, obrigado(a).","Quando não precisa de saco."]
    ],
    dlg:[
      ["c","Bonjour monsieur !","Bom dia, senhor!"],
      ["s","Bonjour madame ! Qu'est-ce qu'il vous faut ?","Bom dia, senhora! Do que a senhora precisa?"],
      ["c","Un kilo de tomates, s'il vous plaît.","Um quilo de tomates, por favor."],
      ["s","Voilà. Et avec ça ?","Aqui está. E o que mais?"],
      ["c","Une livre de fraises. Elles sont bonnes ?","Meio quilo de morangos. Estão bons?"],
      ["s","Très bonnes, elles viennent de ce matin.","Muito bons, chegaram hoje de manhã."],
      ["c","Parfait. Et trois pommes, s'il vous plaît.","Perfeito. E três maçãs, por favor."],
      ["s","Ce sera tout ?","Só isso?"],
      ["c","Oui, ce sera tout. C'est combien ?","Sim, é só isso. Quanto é?"],
      ["s","Huit euros cinquante. Merci, bonne journée !","Oito euros e cinquenta. Obrigado, tenha um bom dia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude. «On regarde seulement» segue o artigo da Connexion France (página aberta em 06/12/2026).",
    care:[
      {t:"Não pegue as frutas sozinho(a).",x:"Na feira, quem escolhe e pega as frutas e os legumes costuma ser o feirante. Só pegue você mesmo(a) se os outros clientes estiverem escolhendo ou se houver cestinhas de plástico para isso.",s:SRC_CF5},
      {t:"«Une livre» não é um livro.",x:"No feminino, «une livre» é meio quilo (500 g), muito usado para comprar comida. «Un livre», no masculino, é um livro.",s:SRC_LIV},
      {t:"Ainda não sabe o que quer?",x:"Se chegou a sua vez e você ainda não decidiu, pode dar um passo atrás e deixar a próxima pessoa ser atendida. Para dizer que só está olhando: «On regarde seulement».",s:SRC_FEM+" «On regarde seulement»: "+SRC_CF5}
    ],
    cult:[
      {t:"Bonjour antes de tudo",x:"Nas lojas pequenas, o dono espera um «bonjour» ao entrar e um «au revoir» ao sair. Sem isso, o atendimento pode ser frio.",s:SRC_CF5},
      {t:"Sem saquinho de plástico",x:"Desde 1º de julho de 2016, os sacos plásticos finos de caixa são proibidos na França; desde 1º de janeiro de 2017, também os de frutas e legumes. Na feira, os sacos são de papel, de pano ou compostáveis, e muita gente leva a própria cesta.",s:SRC_PSP},
      {t:"Converse com o feirante",x:"A feira não é lugar de pressa: trocar umas palavras com o feirante faz parte da visita.",s:SRC_CF5}
    ],
    ex:[
      {t:"ver",d:"img:tomato",o:["la tomate","la pomme","la fraise","la carotte"],why:"É um tomate: «la tomate».",fr:"la tomate",pt:"o tomate"},
      {t:"ver",d:"img:basket",o:["le panier","le prix","le kilo","le marché"],why:"É uma cesta: «le panier».",fr:"le panier",pt:"a cesta"},
      {t:"situacao",q:"Você quer 500 gramas de morangos. O que pede?",o:["Une livre de fraises, s'il vous plaît.","Un livre de fraises, s'il vous plaît.","Un kilo de fraises, s'il vous plaît.","Deux kilos de fraises, s'il vous plaît."],why:"«Une livre» (feminino) é meio quilo. «Un livre» é um livro.",fr:"Une livre de fraises, s'il vous plaît.",pt:"Meio quilo de morangos, por favor.",src:SRC_LIV},
      {t:"lacuna",h:"O feirante pergunta se você quer mais alguma coisa, e você não quer.",s:"Ce sera ___, merci.",o:["tout","tous","rien","bien"],why:"«Ce sera tout» quer dizer «é só isso».",fr:"Ce sera tout, merci.",pt:"É só isso, obrigado(a)."},
      {t:"ordenar",s:"Un kilo de tomates, s'il vous plaît.",why:"Primeiro a quantidade, depois «de» e o que você quer, e por fim «s'il vous plaît».",pt:"Um quilo de tomates, por favor."},
      {t:"situacao",q:"Você está olhando a banca, mas ainda não quer comprar. O feirante olha para você. O que diz?",o:["On regarde seulement, merci.","Ce sera tout, merci.","Un kilo, s'il vous plaît.","Elles sont mûres ?"],why:"«On regarde seulement» é «só estamos olhando».",fr:"On regarde seulement, merci.",pt:"Só estamos olhando, obrigado(a).",src:SRC_CF5},
      {t:"cultura",q:"Na feira, quem costuma pegar e escolher as frutas?",o:["O feirante, a não ser que os clientes estejam escolhendo sozinhos ou haja cestinhas para isso.","Sempre o cliente.","Ninguém: as frutas já vêm em saquinhos fechados.","Um funcionário da prefeitura."],why:"O costume é deixar o feirante escolher, salvo se os outros clientes estiverem pegando sozinhos.",src:SRC_CF5},
      {t:"cultura",q:"Por que quase não se vê saquinho de plástico fino na feira na França?",o:["Porque são proibidos desde 2016 (caixa) e 2017 (frutas e legumes).","Porque são muito caros.","Porque o plástico estraga as frutas.","Porque é falta de educação usar."],why:"A lei proibiu os sacos plásticos finos de uso único.",src:SRC_PSP}
    ]
  },{
    id:"gare",t:"À la gare",pt:"Na estação de trem",who:"Agent",place:"a França",cultT:"O que muda na França",
    img:"gare",alt:"Ilustração em aquarela: o saguão de uma estação de trem francesa antiga, com teto de ferro e vidro; um grande relógio redondo sem números marca cinco para as dez; uma viajante de mochila e mala pergunta algo a um funcionário de uniforme azul-marinho, que aponta para a plataforma; ao lado, um banco de madeira, uma máquina amarela de validar bilhetes e um trem regional",pins:[[37,30],[57,70],[36,68],[83,57],[69,82],[79,74]],
    intro:"Você chega à estação de manhã cedo. Pergunta as horas, a que horas sai o seu trem e de qual linha, e descobre se precisa validar o bilhete.",
    legend:[[1,"l'horloge","o relógio (grande, de parede ou de estação)"],[2,"l'agent","o funcionário da estação"],[3,"la voyageuse","a viajante"],[4,"le train","o trem"],[5,"le banc","o banco"],[6,"le composteur","a máquina de validar o bilhete"]],
    words:[
      {a:"la",w:"gare",pt:"estação de trem",d:"img:station"},{a:"le",w:"train",pt:"trem",d:"img:train"},{a:"le",w:"billet",pt:"bilhete, passagem",d:"img:ticket"},{a:"la",w:"valise",pt:"mala",d:"img:suitcase"},
      {a:"la",w:"voie",pt:"linha (o trilho onde o trem para)",d:""},{a:"l'",w:"horloge",pt:"relógio (grande, de parede)",d:"img:clock"},{a:"l'",w:"heure",pt:"hora",d:""},{a:"la",w:"minute",pt:"minuto",d:""},
      {a:"le",w:"quart",pt:"quarto (15 minutos)",d:""},{a:"",w:"aujourd'hui",pt:"hoje",d:""},{a:"",w:"demain",pt:"amanhã",d:""},{a:"le",w:"matin",pt:"manhã",d:"img:sun"},
      {a:"le",w:"soir",pt:"noite (o começo da noite)",d:"img:moon"},{a:"la",w:"semaine",pt:"semana",d:""}
    ],
    srcW:"Gare, train, billet, valise, heure, aujourd'hui, demain, matin, soir e semaine já estão no vocabulário do app. Gênero e tradução de voie, horloge, minute e quart: de Claude, sem fonte conferida.",
    phrases:[
      ["Quelle heure est-il ?","Que horas são?","Para perguntar as horas."],
      ["Il est neuf heures.","São nove horas.","Hora certa: número + «heures»."],
      ["Il est neuf heures et quart.","São nove e quinze.","«Et quart» = e quinze."],
      ["Il est neuf heures et demie.","São nove e meia.","«Et demie» = e meia."],
      ["Il est dix heures moins cinq.","São cinco para as dez.","«Moins» = menos: dez horas menos cinco minutos."],
      ["Il est midi.","É meio-dia.","Ao meio-dia não se diz «douze heures» na conversa."],
      ["À quelle heure part le train pour Lyon ?","A que horas sai o trem para Lyon?","Para saber o horário de saída."],
      ["Le train part de quelle voie ?","O trem sai de qual linha?","Para saber onde embarcar."],
      ["On est quel jour aujourd'hui ?","Que dia é hoje?","Resposta: «On est lundi.» (É segunda.)"]
    ],
    dlg:[
      ["c","Pardon, monsieur. Quelle heure est-il ?","Com licença, senhor. Que horas são?"],
      ["s","Il est dix heures moins cinq.","São cinco para as dez."],
      ["c","Merci. À quelle heure part le train pour Lyon ?","Obrigada. A que horas sai o trem para Lyon?"],
      ["s","À dix heures et quart, voie trois.","Às dez e quinze, linha três."],
      ["c","Et il arrive à quelle heure ?","E ele chega a que horas?"],
      ["s","À midi et demi.","Ao meio-dia e meia."],
      ["c","Je dois composter mon billet ?","Preciso validar meu bilhete?"],
      ["s","Non, ce n'est plus nécessaire.","Não, não é mais necessário."],
      ["c","Merci beaucoup, bonne journée !","Muito obrigada, bom dia!"],
      ["s","Bonne journée, et bon voyage !","Bom dia, e boa viagem!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"No papel, as horas vão até 24.",x:"Na escrita, a França usa o relógio de 24 horas, com um «h» minúsculo: 14 h 30 (ou 14h30) são duas e meia da tarde.",s:SRC_DTF},
      {t:"Na conversa, de manhã ou de noite.",x:"Falando, às vezes se usa o relógio de 12 horas, só em situações informais, e se explica com «du matin» (da manhã) ou «du soir» (da noite): «neuf heures du soir» são 21 h.",s:SRC_DTF},
      {t:"A máquina amarela está sumindo.",x:"Nos trens regionais (TER), validar o bilhete deixou de ser obrigatório em 1º/01/2022 na maior parte das regiões, porque o bilhete vale só para um dia. Em algumas linhas a regra continuou; as máquinas estão sendo retiradas desde 2023.",s:SRC_QCH}
    ],
    cult:[
      {t:"A semana começa na segunda",x:"Na França, o primeiro dia da semana é a segunda-feira (lundi), não o domingo.",s:SRC_DTF},
      {t:"Dia antes do mês",x:"As datas vêm na ordem dia/mês/ano, como no Brasil: 31/12/1992.",s:SRC_DTF},
      {t:"Quase tudo é digital",x:"Segundo a SNCF, de 96% a 99% dos bilhetes já são digitais, dependendo da linha; por isso as máquinas de validar estão saindo das estações.",s:SRC_QCH}
    ],
    ex:[
      {t:"ver",d:"img:clock",o:["l'horloge","le billet","le train","la valise"],why:"É um relógio grande: «l'horloge».",fr:"l'horloge",pt:"o relógio"},
      {t:"ver",d:"img:train",o:["le train","la gare","la voie","le banc"],why:"É um trem: «le train».",fr:"le train",pt:"o trem"},
      {t:"situacao",q:"O relógio marca 9h30. Como você diz?",o:["Il est neuf heures et demie.","Il est neuf heures et quart.","Il est dix heures moins le quart.","Il est trois heures."],why:"«Et demie» é «e meia»; «et quart» seria 9h15.",fr:"Il est neuf heures et demie.",pt:"São nove e meia."},
      {t:"lacuna",h:"O relógio marca 9h55.",s:"Il est dix heures ___ cinq.",o:["moins","et","quart","demie"],why:"Em francês se diz «dez horas menos cinco»: «dix heures moins cinq».",fr:"Il est dix heures moins cinq.",pt:"São cinco para as dez."},
      {t:"ordenar",s:"À quelle heure part le train ?",why:"Começa com «À quelle heure» (a que horas), depois o verbo e o trem.",pt:"A que horas sai o trem?"},
      {t:"situacao",q:"Você quer saber que dia da semana é hoje. O que pergunta?",o:["On est quel jour aujourd'hui ?","Quelle heure est-il ?","À quelle heure part le train ?","Le train part de quelle voie ?"],why:"«Quel jour» é «que dia».",fr:"On est quel jour aujourd'hui ?",pt:"Que dia é hoje?"},
      {t:"cultura",q:"No painel da estação está escrito «Départ 14 h 30». Que horas são essas?",o:["Duas e meia da tarde.","Duas e meia da madrugada.","Quatro e meia da tarde.","Quatorze minutos depois das três."],why:"Na escrita a França usa o relógio de 24 horas: 14 h 30 = 14h30.",src:SRC_DTF},
      {t:"cultura",q:"Na França, qual é o primeiro dia da semana?",o:["A segunda-feira (lundi).","O domingo (dimanche).","O sábado (samedi).","Depende do mês."],why:"Na França a semana começa na segunda-feira.",src:SRC_DTF}
    ]
  },{
    id:"vetements",t:"Dans une boutique",pt:"Na loja de roupas",who:"Vendeuse",place:"a França",cultT:"O que muda na França",
    img:"vetements",alt:"Ilustração em aquarela: uma pequena loja de roupas em Paris, com piso de madeira e janela para prédios antigos; uma cliente segura um suéter listrado diante de um espelho de moldura dourada enquanto a vendedora, com uma fita métrica no pescoço, mostra um cachecol vermelho; ao fundo, uma arara de casacos e vestidos, um cabideiro com boina e chapéu de palha, botas e tênis no chão, uma prateleira de roupas dobradas, o provador com cortina e o balcão com a maquininha de cartão",pins:[[43,60],[62,57],[50,27],[9,36],[85,30],[9,80]],
    intro:"Você entra numa lojinha de roupas em Paris. Cumprimenta a vendedora, diz o que procura e o seu tamanho, experimenta no provador e paga.",
    legend:[[1,"le pull","o suéter"],[2,"l'écharpe","o cachecol"],[3,"le miroir","o espelho"],[4,"le manteau","o casaco"],[5,"la cabine d'essayage","o provador"],[6,"les bottes","as botas"]],
    words:[
      {a:"le",w:"pull",pt:"suéter, blusa de lã",d:"img:sweater"},{a:"l'",w:"écharpe",pt:"cachecol",d:"img:scarf"},{a:"le",w:"manteau",pt:"casaco",d:"img:coat"},{a:"la",w:"robe",pt:"vestido",d:"img:dress"},
      {a:"la",w:"chemise",pt:"camisa",d:"img:shirt"},{a:"le",w:"jean",pt:"calça jeans",d:"img:trousers"},{a:"la",w:"jupe",pt:"saia",d:"img:skirt"},{a:"le",w:"chapeau",pt:"chapéu",d:"img:hat"},
      {a:"le",w:"béret",pt:"boina",d:"img:beret"},{a:"la",w:"botte",pt:"bota",d:"img:boots"},{a:"la",w:"chaussure",pt:"sapato",d:"img:shoe"},{a:"le",w:"miroir",pt:"espelho",d:"img:mirror"},
      {a:"la",w:"taille",pt:"tamanho (de roupa)",d:""},{a:"le",w:"ticket de caisse",pt:"cupom do caixa, recibo",d:"img:receipt"}
    ],
    srcW:"Chemise, robe, jupe, manteau, chapeau e chaussure já estão no vocabulário do app. Gênero e tradução de pull, écharpe, jean, béret, botte, miroir, taille e ticket de caisse: de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour, je peux vous aider ?","Bom dia, posso ajudar?","O que a vendedora costuma dizer quando você entra."],
      ["On regarde seulement, merci.","Só estamos olhando, obrigado(a).","Quando ainda não quer comprar nada."],
      ["Je cherche un pull.","Estou procurando um suéter.","Para dizer o que você quer."],
      ["Vous l'avez en bleu ?","Vocês têm em azul?","Para pedir outra cor."],
      ["Vous faites quelle taille ?","Que tamanho você veste?","A vendedora pergunta o seu tamanho."],
      ["Je fais du 38.","Eu visto 38.","Para dizer o seu tamanho: «je fais du» + número."],
      ["Je peux l'essayer ?","Posso experimentar?","Para ir ao provador."],
      ["C'est un peu grand.","Está um pouco grande.","Ou «un peu petit»: um pouco pequeno."],
      ["Je le prends.","Vou levar.","Quando decide comprar (com «la» se a peça for feminina: «je la prends»)."]
    ],
    dlg:[
      ["s","Bonjour, je peux vous aider ?","Bom dia, posso ajudar?"],
      ["c","Bonjour ! Je cherche un pull.","Bom dia! Estou procurando um suéter."],
      ["s","Vous faites quelle taille ?","Que tamanho você veste?"],
      ["c","Je fais du 38. Je peux l'essayer ?","Visto 38. Posso experimentar?"],
      ["s","Bien sûr, la cabine est là-bas.","Claro, o provador é ali."],
      ["c","Il est un peu grand. Vous l'avez en 36 ?","Está um pouco grande. Vocês têm no 36?"],
      ["s","Oui, voilà. Et avec cette écharpe rouge ?","Sim, aqui está. E com este cachecol vermelho?"],
      ["c","Elle est jolie ! Je prends les deux.","É bonito! Vou levar os dois."],
      ["s","Très bien. Vous payez par carte ?","Muito bem. Vai pagar com cartão?"],
      ["c","Oui. Merci, au revoir !","Sim. Obrigada, tchau!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Bonjour ao entrar, au revoir ao sair.",x:"Nas lojinhas, quem atende muitas vezes é o próprio dono, e espera um «bonjour» quando você entra e um «au revoir» quando sai. Sem isso, o atendimento pode ficar frio.",s:SRC_CF5},
      {t:"Só olhando? Diga.",x:"Se você só quer olhar, é educado dizer «On regarde seulement». Algumas lojas tradicionais têm na porta «Entrée libre»: pode entrar sem obrigação de comprar.",s:SRC_CF5},
      {t:"Troca não é obrigatória.",x:"Na loja física, se a peça não tem defeito e só não serviu ou não agradou, a loja não é obrigada a trocar nem a devolver o dinheiro. Se aceitar, ela decide as condições. Guarde o «ticket de caisse».",s:SRC_INC}
    ],
    cult:[
      {t:"Liquidação com data marcada",x:"As «soldes» acontecem duas vezes por ano, no inverno e no verão, em datas fixadas pelas regras do governo, e cada período dura 4 semanas.",s:SRC_SOL},
      {t:"Começam numa quarta, às 8 h",x:"As de inverno começam na 2ª quarta-feira de janeiro e as de verão na última quarta-feira de junho, às 8 da manhã (há ajustes de data e algumas regiões têm datas próprias).",s:SRC_SOL},
      {t:"Abaixo do custo, só nas soldes",x:"Durante as soldes a loja pode vender com prejuízo («revente à perte»), o que é proibido numa promoção comum, salvo exceções.",s:SRC_SOL}
    ],
    ex:[
      {t:"ver",d:"img:scarf",o:["l'écharpe","le pull","la robe","le béret"],why:"É um cachecol: «l'écharpe».",fr:"l'écharpe",pt:"o cachecol"},
      {t:"ver",d:"img:coat",o:["le manteau","la chemise","la jupe","la botte"],why:"É um casaco: «le manteau».",fr:"le manteau",pt:"o casaco"},
      {t:"situacao",q:"Você gostou de um suéter e quer vesti-lo antes de comprar. O que diz?",o:["Je peux l'essayer ?","Je le prends.","On regarde seulement, merci.","Vous payez par carte ?"],why:"«Essayer» é experimentar.",fr:"Je peux l'essayer ?",pt:"Posso experimentar?"},
      {t:"lacuna",h:"A vendedora quer saber o seu tamanho.",s:"Vous faites quelle ___ ?",o:["taille","heure","carte","voie"],why:"«Taille» é o tamanho da roupa.",fr:"Vous faites quelle taille ?",pt:"Que tamanho você veste?"},
      {t:"ordenar",s:"Vous l'avez en bleu ?",why:"«Vous l'avez» (vocês o têm) e depois «en» + a cor.",pt:"Vocês têm em azul?"},
      {t:"situacao",q:"Você entrou só para dar uma olhada. A vendedora pergunta se pode ajudar. O que responde?",o:["On regarde seulement, merci.","Je fais du 38.","Je le prends.","C'est un peu grand."],why:"«On regarde seulement» é «só estamos olhando».",fr:"On regarde seulement, merci.",pt:"Só estamos olhando, obrigado(a).",src:SRC_CF5},
      {t:"cultura",q:"Quando começam as «soldes» de inverno na França?",o:["Na 2ª quarta-feira de janeiro, às 8 da manhã (salvo ajustes e algumas regiões).","Sempre no dia 1º de janeiro.","Quando cada loja quiser.","Na Black Friday."],why:"As datas são fixadas pelas regras: inverno na 2ª quarta de janeiro, verão na última quarta de junho.",src:SRC_SOL},
      {t:"cultura",q:"O suéter não tem defeito, mas não ficou bom. A loja é obrigada a trocar?",o:["Não: a troca é um gesto da loja, que decide as condições.","Sim, em até 30 dias.","Sim, mas só nas soldes.","Só se você pagou em dinheiro."],why:"Sem defeito, troca e reembolso não são obrigação da loja física.",src:SRC_INC}
    ]
  },{
    id:"metro",t:"Dans le métro",pt:"No metrô",who:"Monsieur",place:"a França",cultT:"O que muda na França",
    img:"metro",alt:"Ilustração em aquarela: a plataforma de uma estação antiga do metrô de Paris, com abóbada de azulejos brancos, ferro verde e luminárias redondas; uma jovem de mochila olha um mapa das linhas na parede e um senhor de boina aponta para o trem verde que chega com as portas abertas; ao lado, uma máquina de bilhetes, um banco de madeira, catracas, um relógio pendurado, a escada que sobe para a rua e um músico com acordeão",pins:[[47,31],[24,53],[64,63],[85,40],[11,41],[71,88]],
    intro:"Você está na estação Bastille, em Paris, e quer ir ao Louvre. Pergunta a um senhor qual linha pegar, para que lado, onde descer e se precisa trocar de linha.",
    legend:[[1,"le plan","o mapa (das linhas)"],[2,"le distributeur","a máquina de bilhetes"],[3,"le tourniquet","a catraca"],[4,"la rame","o trem do metrô"],[5,"l'escalier","a escada"],[6,"le quai","a plataforma"]],
    words:[
      {a:"le",w:"métro",pt:"metrô",d:"img:subway"},{a:"la",w:"station",pt:"estação (de metrô)",d:"img:station"},{a:"le",w:"ticket",pt:"bilhete (de metrô, ônibus)",d:"img:ticket"},{a:"le",w:"plan",pt:"mapa",d:"img:map"},
      {a:"la",w:"ligne",pt:"linha",d:""},{a:"le",w:"quai",pt:"plataforma",d:""},{a:"la",w:"direction",pt:"sentido, direção",d:"img:arrow"},{a:"la",w:"correspondance",pt:"baldeação, troca de linha",d:""},
      {a:"l'",w:"arrêt",pt:"parada",d:""},{a:"la",w:"sortie",pt:"saída",d:"img:door"},{a:"l'",w:"escalier",pt:"escada",d:"img:stairs"},{a:"le",w:"bus",pt:"ônibus",d:"img:bus"},
      {a:"le",w:"banc",pt:"banco (de sentar)",d:"img:bench"},{a:"l'",w:"horloge",pt:"relógio (grande)",d:"img:clock"}
    ],
    srcW:"Métro, plan e bus já estão no vocabulário do app. Gênero e tradução de station, ticket, ligne, quai, direction, correspondance, arrêt, sortie, escalier, banc e horloge: de Claude, sem fonte conferida.",
    phrases:[
      ["Pardon, pour aller au Louvre, s'il vous plaît ?","Com licença, para ir ao Louvre, por favor?","Para pedir o caminho."],
      ["Prenez la ligne 1.","Pegue a linha 1.","As linhas do metrô de Paris têm número."],
      ["Direction La Défense.","Sentido La Défense.","O sentido do trem é dado pelo nome da última estação."],
      ["Descendez à Palais-Royal.","Desça em Palais-Royal.","«Descendre» = descer do trem."],
      ["Il faut changer à Châtelet.","É preciso trocar de linha em Châtelet.","Quando há baldeação."],
      ["C'est direct.","É direto.","Quando não precisa trocar de linha."],
      ["C'est combien d'arrêts ?","São quantas paradas?","Para saber se é perto."],
      ["Où est la sortie ?","Onde é a saída?","Para sair da estação."],
      ["Ce métro va à Châtelet ?","Este metrô vai a Châtelet?","Para confirmar antes de entrar."]
    ],
    dlg:[
      ["c","Pardon, monsieur. Pour aller au Louvre, s'il vous plaît ?","Com licença, senhor. Para ir ao Louvre, por favor?"],
      ["s","Prenez la ligne 1, direction La Défense.","Pegue a linha 1, sentido La Défense."],
      ["c","C'est combien d'arrêts ?","São quantas paradas?"],
      ["s","Cinq arrêts. Descendez à Palais-Royal – Musée du Louvre.","Cinco paradas. Desça em Palais-Royal – Musée du Louvre."],
      ["c","Il faut changer ?","Preciso trocar de linha?"],
      ["s","Non, c'est direct.","Não, é direto."],
      ["c","Et le ticket, je l'achète où ?","E o bilhete, eu compro onde?"],
      ["s","Au distributeur, là-bas, à côté du banc.","Na máquina, ali, do lado do banco."],
      ["c","Merci beaucoup, monsieur !","Muito obrigada, senhor!"],
      ["s","Je vous en prie. Bonne visite !","De nada. Bom passeio!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Metrô e ônibus: bilhetes diferentes.",x:"Desde 1º/01/2025, na região de Paris há um bilhete para metrô, trem e RER e outro para ônibus e bonde. Para ir do metrô para o ônibus, são dois bilhetes, um de cada.",s:SRC_RAT},
      {t:"Quanto tempo o bilhete vale.",x:"O bilhete de metrô, trem e RER vale até 2 horas depois da primeira validação; o de ônibus e bonde, até 1h30.",s:SRC_SPT},
      {t:"Aeroporto é à parte.",x:"O bilhete comum de metrô, trem e RER não vale nas estações dos aeroportos (Orly e Roissy-Charles de Gaulle): para eles existe um bilhete próprio.",s:SRC_RAT}
    ],
    cult:[
      {t:"Desde 1900",x:"A primeira linha do metrô de Paris abriu em 19 de julho de 1900, durante a Exposição Universal, sem cerimônia.",s:SRC_WPM},
      {t:"16 linhas",x:"São 16 linhas, numeradas de 1 a 14, mais a 3bis e a 7bis.",s:SRC_WPM},
      {t:"Entradas Art Nouveau",x:"As entradas das estações em estilo Art Nouveau, com ferro verde e formas de planta, foram desenhadas por Hector Guimard.",s:SRC_WPM}
    ],
    ex:[
      {t:"ver",d:"img:subway",o:["le métro","le bus","le plan","le quai"],why:"É o metrô: «le métro».",fr:"le métro",pt:"o metrô"},
      {t:"ver",d:"img:map",o:["le plan","le ticket","la sortie","le banc"],why:"É um mapa: «le plan».",fr:"le plan",pt:"o mapa"},
      {t:"situacao",q:"Você desceu do trem e quer sair da estação. O que pergunta?",o:["Où est la sortie ?","C'est direct ?","Prenez la ligne 1.","Direction La Défense."],why:"«La sortie» é a saída.",fr:"Où est la sortie ?",pt:"Onde é a saída?"},
      {t:"lacuna",h:"O senhor diz qual linha você deve pegar.",s:"Prenez la ___ 1.",o:["ligne","sortie","station","direction"],why:"«La ligne» é a linha.",fr:"Prenez la ligne 1.",pt:"Pegue a linha 1."},
      {t:"ordenar",s:"Il faut changer à Châtelet.",why:"«Il faut» (é preciso) + «changer» (trocar) + «à» + o nome da estação.",pt:"É preciso trocar de linha em Châtelet."},
      {t:"situacao",q:"Você quer saber se a viagem é longa. O que pergunta?",o:["C'est combien d'arrêts ?","Où est la sortie ?","Il faut changer à Châtelet.","Bonne visite !"],why:"«Combien d'arrêts» = quantas paradas.",fr:"C'est combien d'arrêts ?",pt:"São quantas paradas?"},
      {t:"cultura",q:"Você vai do metrô para o ônibus em Paris. Quantos bilhetes simples precisa?",o:["Dois: um de metrô e um de ônibus.","Um só, que vale para tudo.","Nenhum: a baldeação é grátis para todos.","Três."],why:"Desde 2025 são bilhetes diferentes; a troca entre metrô e ônibus pede um de cada.",src:SRC_RAT},
      {t:"cultura",q:"Quando abriu a primeira linha do metrô de Paris?",o:["Em 1900, durante a Exposição Universal.","Em 1789.","Em 1950.","Em 2000."],why:"A primeira linha abriu em 19/07/1900.",src:SRC_WPM}
    ]
  },{
    id:"hotel",t:"À l'hôtel",pt:"No hotel",who:"Réceptionniste",place:"a França",cultT:"O que muda na França",
    img:"hotel",alt:"Ilustração em aquarela: a recepção de um pequeno hotel de família em Paris, com balcão de madeira, campainha de metal, livro de registro aberto, quadro de chaves antigas, escada em caracol, elevador antigo de grade dourada e uma janela com sacada; uma hóspede de capa verde, com o passaporte na mão e uma mala rosa, recebe do recepcionista uma chave com pingente; à esquerda, uma poltrona azul e uma mesinha com café e croissants",pins:[[65,72],[56,50],[60,30],[45,28],[71,53],[9,74]],
    intro:"Você chega a um hotelzinho em Paris. Diz que tem uma reserva, mostra o passaporte, pergunta sobre o café da manhã e em que andar fica o quarto.",
    legend:[[1,"la réception","a recepção"],[2,"la clé","a chave"],[3,"l'ascenseur","o elevador"],[4,"l'escalier","a escada"],[5,"la sonnette","a campainha"],[6,"le petit-déjeuner","o café da manhã"]],
    words:[
      {a:"l'",w:"hôtel",pt:"hotel",d:"img:hotel"},{a:"la",w:"chambre",pt:"quarto",d:"img:bedroom"},{a:"la",w:"clé",pt:"chave",d:"img:key"},{a:"la",w:"réservation",pt:"reserva",d:""},
      {a:"la",w:"nuit",pt:"noite",d:"img:moon"},{a:"le",w:"lit",pt:"cama",d:"img:bed"},{a:"l'",w:"escalier",pt:"escada",d:"img:stairs"},{a:"l'",w:"ascenseur",pt:"elevador",d:""},
      {a:"l'",w:"étage",pt:"andar",d:""},{a:"la",w:"valise",pt:"mala",d:"img:suitcase"},{a:"le",w:"passeport",pt:"passaporte",d:"img:passport"},{a:"le",w:"petit-déjeuner",pt:"café da manhã",d:"img:coffee"},
      {a:"la",w:"douche",pt:"chuveiro",d:""},{a:"la",w:"sonnette",pt:"campainha",d:"img:bell"}
    ],
    srcW:"Hôtel, chambre, clé, réservation, nuit, lit, escalier, valise e passeport já estão no vocabulário do app. Gênero e tradução de ascenseur, étage, petit-déjeuner, douche e sonnette: de Claude, sem fonte conferida.",
    phrases:[
      ["J'ai une réservation au nom de Martin.","Tenho uma reserva em nome de Martin.","Para fazer o check-in."],
      ["Pour combien de nuits ?","Para quantas noites?","O recepcionista pergunta."],
      ["Pour trois nuits.","Para três noites.","«Nuit» é feminino: une nuit, trois nuits."],
      ["Je voudrais une chambre pour deux personnes.","Eu gostaria de um quarto para duas pessoas.","Quando não tem reserva."],
      ["Le petit-déjeuner est compris ?","O café da manhã está incluído?","«Compris» = incluído."],
      ["À quelle heure est le petit-déjeuner ?","A que horas é o café da manhã?","Para saber o horário."],
      ["La chambre est à quel étage ?","O quarto fica em que andar?","Para saber onde é o quarto."],
      ["Au troisième étage.","No terceiro andar.","Os andares se contam como no Brasil: o térreo não conta."],
      ["Il n'y a pas d'eau chaude.","Não tem água quente.","Para reclamar de um problema no quarto."]
    ],
    dlg:[
      ["c","Bonsoir ! J'ai une réservation au nom de Martin.","Boa noite! Tenho uma reserva em nome de Martin."],
      ["s","Bonsoir, madame. Pour combien de nuits ?","Boa noite, senhora. Para quantas noites?"],
      ["c","Pour trois nuits.","Para três noites."],
      ["s","Très bien. Votre passeport, s'il vous plaît.","Muito bem. Seu passaporte, por favor."],
      ["c","Voilà. Le petit-déjeuner est compris ?","Aqui está. O café da manhã está incluído?"],
      ["s","Non, il est en supplément.","Não, é cobrado à parte."],
      ["c","D'accord. Et la chambre est à quel étage ?","Certo. E o quarto fica em que andar?"],
      ["s","Au troisième étage. L'ascenseur est là, à droite.","No terceiro andar. O elevador é ali, à direita."],
      ["c","Merci beaucoup !","Muito obrigada!"],
      ["s","Voici votre clé. Bon séjour !","Aqui está a sua chave. Boa estadia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. «Martin» é um sobrenome comum na França, usado como exemplo.",
    care:[
      {t:"Andares como no Brasil.",x:"Em boa parte da Europa, o andar logo acima do térreo é o «primeiro andar» (premier étage), como no Brasil. Nos Estados Unidos, o térreo já é o «first floor».",s:SRC_WST},
      {t:"Taxa de turismo à parte.",x:"Na França, o hóspede paga a «taxe de séjour», cobrada por pessoa e por noite. Quem tem menos de 18 anos não paga. O valor varia conforme o tipo de hospedagem e deve aparecer na conta.",s:SRC_TXS},
      {t:"Estrelas são pedidas pelo hotel.",x:"A classificação de 1 a 5 estrelas é voluntária: o próprio hotel pede, e ela vale 5 anos. O hotel classificado tem de mostrar a placa de forma visível da rua.",s:SRC_CLH}
    ],
    cult:[
      {t:"Acima do 5 estrelas: Palace",x:"Só hotéis de 5 estrelas podem pedir a distinção «Palace», que é revista a cada 3 anos com critérios mais rígidos.",s:SRC_CLH},
      {t:"A taxa vai para a cidade",x:"A «taxe de séjour» é paga ao hotel (ou ao site de reserva), que depois a repassa ao município.",s:SRC_TXS},
      {t:"Hotel sem estrelas",x:"Como a classificação é voluntária, um hotel pode funcionar sem estrelas: só não pediu a avaliação.",s:SRC_CLH}
    ],
    ex:[
      {t:"ver",d:"img:key",o:["la clé","la valise","la chambre","le lit"],why:"É uma chave: «la clé».",fr:"la clé",pt:"a chave"},
      {t:"ver",d:"img:bed",o:["le lit","la nuit","l'étage","la douche"],why:"É uma cama: «le lit».",fr:"le lit",pt:"a cama"},
      {t:"situacao",q:"Você chega ao hotel e já tem reserva. O que diz?",o:["J'ai une réservation au nom de Martin.","Pour combien de nuits ?","Il n'y a pas d'eau chaude.","Bon séjour !"],why:"«J'ai une réservation» = tenho uma reserva.",fr:"J'ai une réservation au nom de Martin.",pt:"Tenho uma reserva em nome de Martin."},
      {t:"lacuna",h:"Você quer saber se o café da manhã está incluído.",s:"Le petit-déjeuner est ___ ?",o:["compris","chaud","troisième","combien"],why:"«Compris» = incluído.",fr:"Le petit-déjeuner est compris ?",pt:"O café da manhã está incluído?"},
      {t:"ordenar",s:"La chambre est à quel étage ?",why:"«La chambre est» (o quarto fica) + «à quel étage» (em que andar).",pt:"O quarto fica em que andar?"},
      {t:"situacao",q:"No quarto, o chuveiro só sai frio. O que diz na recepção?",o:["Il n'y a pas d'eau chaude.","Le petit-déjeuner est compris ?","Pour trois nuits.","Au troisième étage."],why:"«Eau chaude» = água quente; «il n'y a pas de…» = não tem…",fr:"Il n'y a pas d'eau chaude.",pt:"Não tem água quente."},
      {t:"cultura",q:"Você viaja com uma amiga de 15 anos. Quem paga a «taxe de séjour»?",o:["Só você: menores de 18 anos não pagam.","As duas, igual.","Ninguém: a taxa é só para empresas.","Só ela."],why:"Menores de 18 anos são isentos da taxa.",src:SRC_TXS},
      {t:"cultura",q:"Na França, como um hotel ganha estrelas?",o:["Ele mesmo pede a classificação, que vale 5 anos.","A prefeitura dá automaticamente.","Os hóspedes votam pela internet.","Todo hotel nasce com 3 estrelas."],why:"A classificação é voluntária e vale 5 anos.",src:SRC_CLH}
    ]
  },{
    id:"chemin",t:"Demander son chemin",pt:"Pedir informação na rua",who:"Passant",place:"a França",cultT:"O que muda na França",
    img:"chemin",alt:"Ilustração em aquarela: uma esquina de Paris numa manhã de sol; uma turista de casaco verde e mochila segura um mapa aberto enquanto um senhor de boina e colete, com uma baguete debaixo do braço, aponta o caminho; atrás, uma padaria com toldo listrado e pães na vitrine, prédios de pedra creme com sacadas de ferro, uma fonte verde de ferro fundido, uma coluna de cartazes verde, um semáforo, a faixa de pedestres, a rua de paralelepípedos com plátanos e, lá no fim, a Torre Eiffel",pins:[[37,71],[45,40],[75,38],[88,62],[70,92],[20,30]],
    intro:"Você está numa esquina de Paris com um mapa na mão e não acha o museu. Para alguém na rua, pede licença, pergunta o caminho e entende a resposta: à esquerda, à direita, em frente.",
    legend:[[1,"le plan","o mapa"],[2,"la fontaine","a fonte (de água potável)"],[3,"le feu","o semáforo"],[4,"la rue","a rua"],[5,"le passage piéton","a faixa de pedestres"],[6,"la boulangerie","a padaria"]],
    words:[
      {a:"la",w:"rue",pt:"rua",d:"img:street"},{a:"le",w:"plan",pt:"mapa (da cidade)",d:"img:map"},{a:"",w:"à gauche",pt:"à esquerda",d:""},{a:"",w:"à droite",pt:"à direita",d:""},
      {a:"",w:"tout droit",pt:"em frente, reto",d:"img:arrow"},{a:"le",w:"coin",pt:"esquina",d:""},{a:"le",w:"feu",pt:"semáforo (também: fogo)",d:""},{a:"le",w:"passage piéton",pt:"faixa de pedestres",d:""},
      {a:"la",w:"place",pt:"praça",d:""},{a:"le",w:"pont",pt:"ponte",d:"img:bridge"},{a:"l'",w:"église",pt:"igreja",d:"img:church"},{a:"le",w:"musée",pt:"museu",d:"img:museum"},
      {a:"",w:"loin",pt:"longe",d:""},{a:"",w:"près",pt:"perto",d:""}
    ],
    srcW:"Rue, plan, gauche, droite, coin, place, pont, église, musée, loin e près já estão no vocabulário do app. Gênero e tradução de «tout droit», «feu» (semáforo) e «passage piéton»: de Claude, sem fonte conferida.",
    phrases:[
      ["Excusez-moi, monsieur.","Com licença, senhor.","Para chamar a atenção de alguém na rua, antes de perguntar."],
      ["Je cherche le musée d'Orsay.","Estou procurando o Museu d'Orsay.","«Je cherche…» = estou procurando…"],
      ["C'est loin d'ici ?","É longe daqui?","«Loin de» = longe de; «d'ici» = daqui."],
      ["Allez tout droit.","Siga em frente.","«Allez» é o imperativo de «aller» com «vous»."],
      ["Tournez à gauche au feu.","Vire à esquerda no semáforo.","«Au» = à + le."],
      ["Prenez la deuxième rue à droite.","Pegue a segunda rua à direita.","«Prenez» = pegue (imperativo de «prendre»)."],
      ["C'est à dix minutes à pied.","Fica a dez minutos a pé.","«À pied» = a pé."],
      ["Vous pouvez me montrer sur le plan ?","O senhor pode me mostrar no mapa?","Quando a explicação ficou difícil."],
      ["Merci beaucoup, bonne journée !","Muito obrigado, bom dia!","Para se despedir."]
    ],
    dlg:[
      ["c","Excusez-moi, monsieur. Je cherche le musée d'Orsay.","Com licença, senhor. Estou procurando o Museu d'Orsay."],
      ["s","Le musée d'Orsay ? Ce n'est pas loin.","O Museu d'Orsay? Não é longe."],
      ["c","C'est loin d'ici à pied ?","É longe daqui a pé?"],
      ["s","Non, c'est à dix minutes. Allez tout droit jusqu'au feu.","Não, fica a dez minutos. Siga em frente até o semáforo."],
      ["c","Jusqu'au feu, d'accord.","Até o semáforo, certo."],
      ["s","Au feu, tournez à gauche et traversez le pont.","No semáforo, vire à esquerda e atravesse a ponte."],
      ["c","Vous pouvez me montrer sur le plan ?","O senhor pode me mostrar no mapa?"],
      ["s","Bien sûr. Nous sommes ici. Le musée est là, après le pont, à droite.","Claro. Nós estamos aqui. O museu fica ali, depois da ponte, à direita."],
      ["c","Merci beaucoup, bonne journée !","Muito obrigada, bom dia!"],
      ["s","Je vous en prie. Bonne visite !","Não há de quê. Boa visita!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O caminho do diálogo é um exemplo, não um trajeto real.",
    care:[
      {t:"Primeiro «bonjour», depois a pergunta.",x:"Na França, começar a falar com alguém sem um «bonjour» (ou «excusez-moi») soa rude. Cumprimente primeiro e só depois pergunte o caminho.",s:SRC_ET},
      {t:"Atravesse na faixa e com o boneco verde.",x:"Em Paris, o pedestre deve atravessar na faixa e só quando o semáforo de pedestres está verde. Quem já está atravessando tem sempre a preferência sobre os carros.",s:SRC_PIE},
      {t:"«Feu» também é fogo.",x:"Na rua, «le feu» é o semáforo («feu rouge», «feu vert»). Em outros contextos, a mesma palavra quer dizer fogo.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Os 20 «arrondissements»",x:"Paris é dividida em 20 «arrondissements», numerados em espiral no sentido horário a partir do centro. O código postal mostra o número: 75006 é o 6º. Na fala, diz-se «le sixième».",s:SRC_ARR},
      {t:"As fontes verdes",x:"As «fontaines Wallace», verde-escuras, dão água potável de graça desde 1872. Pagas em boa parte pelo inglês Richard Wallace, funcionam de 15 de março a 15 de novembro.",s:SRC_WAL},
      {t:"Uma cidade a pé",x:"Em Paris, mais de 4 milhões de trajetos por dia são feitos a pé, cerca da metade de todos os deslocamentos.",s:SRC_PIE}
    ],
    ex:[
      {t:"ver",d:"img:bridge",o:["le pont","la rue","la place","le coin"],why:"É uma ponte: «le pont».",fr:"le pont",pt:"a ponte"},
      {t:"ver",d:"img:map",o:["le plan","le feu","le musée","l'église"],why:"É um mapa da cidade: «le plan».",fr:"le plan",pt:"o mapa"},
      {t:"situacao",q:"Você quer perguntar o caminho a alguém na rua. Como começa?",o:["Excusez-moi, monsieur.","Allez tout droit.","Bonne visite !","C'est à dix minutes."],why:"Primeiro se pede licença: «Excusez-moi».",fr:"Excusez-moi, monsieur.",pt:"Com licença, senhor."},
      {t:"lacuna",h:"A pessoa diz para você virar à esquerda no semáforo.",s:"Tournez à ___ au feu.",o:["gauche","droite","loin","pied"],why:"«À gauche» = à esquerda.",fr:"Tournez à gauche au feu.",pt:"Vire à esquerda no semáforo."},
      {t:"ordenar",s:"Prenez la deuxième rue à droite.",why:"«Prenez» (pegue) + «la deuxième rue» (a segunda rua) + «à droite» (à direita).",pt:"Pegue a segunda rua à direita."},
      {t:"situacao",q:"A explicação ficou difícil. O que você pede?",o:["Vous pouvez me montrer sur le plan ?","C'est loin d'ici ?","Tournez à gauche au feu.","Je vous en prie."],why:"«Vous pouvez me montrer…?» = pode me mostrar…?",fr:"Vous pouvez me montrer sur le plan ?",pt:"O senhor pode me mostrar no mapa?"},
      {t:"cultura",q:"Um endereço em Paris tem o código postal 75011. Em que «arrondissement» fica?",o:["No 11º.","No 75º.","No 1º.","Fora de Paris."],why:"Os dois últimos números do código postal dão o «arrondissement».",src:SRC_ARR},
      {t:"cultura",q:"O semáforo de pedestres ficou vermelho, mas você já está no meio da faixa. E agora?",o:["Os carros têm de esperar: quem já está atravessando tem a preferência.","Você tem de voltar correndo para a calçada.","Você leva multa.","Os carros podem passar."],why:"O motorista é obrigado a dar passagem ao pedestre que já está na rua, mesmo com o sinal de pedestres vermelho.",src:SRC_PIE}
    ]
  },{
    id:"pharmacie",t:"À la pharmacie",pt:"Na farmácia",who:"Pharmacienne",place:"a França",cultT:"O que muda na França",
    img:"pharmacie",alt:"Ilustração em aquarela: o interior de uma farmácia antiga de bairro em Paris; uma cliente de casaco verde-escuro e cachecol, com um lenço na mão e o nariz vermelho, conversa com uma farmacêutica sorridente de jaleco branco atrás de um balcão de madeira; no balcão, uma caixinha de remédio, um frasco de xarope âmbar, um termômetro, óculos e um livro; atrás, prateleiras com potes de vidro, uma balança dourada, um grande pote de vidro com tampa e uma cruz verde pendurada; pela janela, prédios de pedra de Paris",pins:[[24,12],[70,56],[53,83],[45,66],[90,33],[61,22]],
    intro:"Você pegou um resfriado em Paris. Entra numa farmácia do bairro, explica o que sente e pede um remédio sem receita. A farmacêutica faz perguntas e dá conselhos.",
    legend:[[1,"la croix verte","a cruz verde (o sinal das farmácias)"],[2,"le sirop","o xarope"],[3,"le thermomètre","o termômetro"],[4,"la boîte de comprimés","a caixa de comprimidos"],[5,"la balance","a balança"],[6,"la pharmacienne","a farmacêutica"]],
    words:[
      {a:"la",w:"pharmacie",pt:"farmácia",d:"img:pharmacy"},{a:"le",w:"pharmacien",pt:"farmacêutico (la pharmacienne: a farmacêutica)",d:""},{a:"le",w:"médicament",pt:"remédio",d:"img:medicine"},{a:"l'",w:"ordonnance",pt:"receita médica",d:""},
      {a:"le",w:"rhume",pt:"resfriado",d:""},{a:"la",w:"fièvre",pt:"febre",d:"img:thermometer"},{a:"la",w:"toux",pt:"tosse",d:""},{a:"la",w:"gorge",pt:"garganta",d:""},
      {a:"la",w:"tête",pt:"cabeça",d:"img:head"},{a:"la",w:"douleur",pt:"dor",d:""},{a:"le",w:"sirop",pt:"xarope",d:"img:bottle"},{a:"le",w:"comprimé",pt:"comprimido",d:""},
      {a:"le",w:"thermomètre",pt:"termômetro",d:"img:thermometer"},{a:"le",w:"médecin",pt:"médico",d:"img:doctor"}
    ],
    srcW:"Pharmacie, médicament, ordonnance, rhume, fièvre, toux, tête, douleur e médecin já estão no vocabulário do app. Gênero e tradução de pharmacien, gorge, sirop, comprimé e thermomètre: de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour, j'ai un rhume.","Bom dia, estou resfriada.","Em francês se diz «tenho um resfriado»."],
      ["J'ai mal à la gorge.","Estou com dor de garganta.","«Avoir mal à» + parte do corpo = ter dor em."],
      ["J'ai mal à la tête.","Estou com dor de cabeça.","«À la» porque «tête» é feminino."],
      ["Je tousse beaucoup.","Estou tossindo muito.","Verbo «tousser» = tossir."],
      ["Vous avez de la fièvre ?","A senhora está com febre?","A farmacêutica pergunta."],
      ["Depuis quand ?","Desde quando?","Para saber há quantos dias."],
      ["Depuis deux jours.","Há dois dias.","«Depuis» + tempo = há (e ainda continua)."],
      ["Il faut une ordonnance ?","Precisa de receita?","«Il faut» = é preciso."],
      ["Prenez un comprimé trois fois par jour.","Tome um comprimido três vezes ao dia.","«Prendre» também quer dizer tomar (remédio)."]
    ],
    dlg:[
      ["c","Bonjour, madame. J'ai un rhume et j'ai mal à la gorge.","Bom dia, senhora. Estou resfriada e com dor de garganta."],
      ["s","Bonjour. Depuis quand ?","Bom dia. Desde quando?"],
      ["c","Depuis deux jours. Et je tousse beaucoup.","Há dois dias. E estou tossindo muito."],
      ["s","Vous avez de la fièvre ?","A senhora está com febre?"],
      ["c","Non, je n'ai pas de fièvre.","Não, não estou com febre."],
      ["s","Vous prenez d'autres médicaments ?","Está tomando outros remédios?"],
      ["c","Non, aucun. Il faut une ordonnance ?","Não, nenhum. Precisa de receita?"],
      ["s","Non. Voici un sirop pour la toux et des pastilles pour la gorge.","Não. Aqui está um xarope para a tosse e pastilhas para a garganta."],
      ["c","Merci. Combien de fois par jour ?","Obrigada. Quantas vezes por dia?"],
      ["s","Trois fois par jour. Si ça ne va pas mieux dans trois jours, allez voir un médecin.","Três vezes ao dia. Se não melhorar em três dias, vá ao médico."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. Não é conselho médico: o remédio e a dose do diálogo são só um exemplo de conversa.",
    care:[
      {t:"Peça conselho ao farmacêutico.",x:"Na França há remédios sem receita para sintomas leves (dor, febre, resfriado, garganta), às vezes numa prateleira de acesso direto. A agência francesa do medicamento recomenda pedir ao farmacêutico que confirme a escolha, sobretudo para crianças ou na gravidez.",s:SRC_ANS},
      {t:"Não misture remédios por conta própria.",x:"A mesma agência lembra: leia a bula, não junte vários remédios sem conselho e procure o farmacêutico ou o médico se os sintomas continuarem ou piorarem.",s:SRC_ANS},
      {t:"Emergência é o 15.",x:"Para uma emergência médica na França, ligue 15 (SAMU).",s:SRC_GLY}
    ],
    cult:[
      {t:"Farmácia de plantão",x:"À noite, aos domingos e feriados, abre a «pharmacie de garde». A lista fica afixada na porta da farmácia mais próxima; também se pode ligar para o 32 37 (pago por minuto).",s:SRC_GLY},
      {t:"«J'ai mal à…»",x:"Para dizer onde dói, o francês usa «avoir mal à»: j'ai mal à la tête, au ventre, aux dents (à + le = au; à + les = aux).",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Prateleira de acesso direto",x:"Nem toda farmácia tem a prateleira de remédios de acesso direto: quem decide é o farmacêutico. Os remédios dela seguem as mesmas regras de qualidade dos outros.",s:SRC_ANS}
    ],
    ex:[
      {t:"ver",d:"img:thermometer",o:["le thermomètre","le sirop","le comprimé","l'ordonnance"],why:"É um termômetro: «le thermomètre».",fr:"le thermomètre",pt:"o termômetro"},
      {t:"ver",d:"img:pharmacy",o:["la pharmacie","la gorge","la toux","la tête"],why:"É uma farmácia: «la pharmacie».",fr:"la pharmacie",pt:"a farmácia"},
      {t:"situacao",q:"Sua garganta dói. O que você diz?",o:["J'ai mal à la gorge.","J'ai mal à la tête.","Je tousse beaucoup.","Depuis deux jours."],why:"«La gorge» = a garganta.",fr:"J'ai mal à la gorge.",pt:"Estou com dor de garganta."},
      {t:"lacuna",h:"A farmacêutica quer saber há quanto tempo você está doente.",s:"___ quand ?",o:["Depuis","Combien","Pour","Avec"],why:"«Depuis quand ?» = desde quando?",fr:"Depuis quand ?",pt:"Desde quando?"},
      {t:"ordenar",s:"Il faut une ordonnance ?",why:"«Il faut» (é preciso) + «une ordonnance» (uma receita).",pt:"Precisa de receita?"},
      {t:"situacao",q:"A farmacêutica pergunta se você tem febre. Você não tem. O que responde?",o:["Non, je n'ai pas de fièvre.","Oui, j'ai un rhume.","Trois fois par jour.","Il faut une ordonnance ?"],why:"«Je n'ai pas de fièvre» = não tenho febre.",fr:"Non, je n'ai pas de fièvre.",pt:"Não, não estou com febre."},
      {t:"cultura",q:"É domingo à noite e a farmácia do bairro está fechada. Onde você descobre qual está aberta?",o:["Na lista afixada na porta da farmácia mais próxima.","Em lugar nenhum: farmácias não abrem à noite.","Só no hospital.","No ponto de ônibus."],why:"A «pharmacie de garde» do momento aparece na porta da farmácia mais próxima (ou pelo 32 37).",src:SRC_GLY},
      {t:"cultura",q:"Qual é o número de emergência médica na França?",o:["15","190","911","32 37"],why:"O 15 chama o SAMU, para emergências médicas.",src:SRC_GLY}
    ]
  },{
    id:"aeroport",t:"À l'aéroport",pt:"No aeroporto",who:"Agente",place:"a França",cultT:"O que muda na França",
    img:"aeroport",alt:"Ilustração em aquarela: o saguão de check-in de um aeroporto de Paris em dia de chuva; uma jovem de casaco azul-marinho, cachecol vermelho e mochila verde, com uma mala de rodinhas, entrega o passaporte a uma agente sorridente de uniforme azul-marinho atrás de um balcão de madeira; ao lado, uma mala na esteira de bagagens; atrás, janelões com um avião parado e uma ponte de embarque, viajantes com carrinhos de malas e um grande relógio redondo na parede",pins:[[50,22],[54,44],[44,70],[84,22],[17,52],[78,95]],
    intro:"Você vai embarcar no aeroporto Charles de Gaulle, em Paris. No balcão da companhia aérea, faz o check-in, despacha a mala, escolhe o assento e pergunta onde fica o portão de embarque.",
    legend:[[1,"l'avion","o avião"],[2,"le passeport","o passaporte"],[3,"la valise","a mala"],[4,"l'horloge","o relógio"],[5,"le sac à dos","a mochila"],[6,"le tapis à bagages","a esteira de bagagens"]],
    words:[
      {a:"l'",w:"aéroport",pt:"aeroporto",d:"img:airport"},{a:"l'",w:"avion",pt:"avião",d:"img:plane"},{a:"le",w:"passeport",pt:"passaporte",d:"img:passport"},{a:"la",w:"valise",pt:"mala",d:"img:suitcase"},
      {a:"le",w:"billet",pt:"bilhete / passagem",d:"img:ticket"},{a:"la",w:"carte d'embarquement",pt:"cartão de embarque",d:""},{a:"la",w:"porte d'embarquement",pt:"portão de embarque",d:""},{a:"le",w:"vol",pt:"voo (também quer dizer roubo)",d:""},
      {a:"le",w:"bagage",pt:"bagagem (uma mala ou bolsa)",d:"img:bag"},{a:"l'",w:"enregistrement",pt:"check-in (despachar a bagagem)",d:""},{a:"le",w:"retard",pt:"atraso",d:"img:clock"},{a:"le",w:"hublot",pt:"janela do avião",d:"img:window"},
      {a:"le",w:"couloir",pt:"corredor",d:""},{a:"la",w:"douane",pt:"alfândega",d:""}
    ],
    srcW:"Aéroport, avion, passeport, valise, billet, vol, retard e douane já estão no vocabulário do app. Gênero e tradução de carte d'embarquement, porte d'embarquement, bagage, enregistrement, hublot e couloir: de Claude, sem fonte conferida.",
    phrases:[
      ["Bonjour, je voudrais enregistrer ma valise.","Bom dia, eu queria despachar a minha mala.","«Enregistrer» = fazer o check-in, despachar."],
      ["Votre passeport, s'il vous plaît.","Seu passaporte, por favor.","O que a agente pede primeiro."],
      ["Vous avez un bagage en cabine ?","Você tem bagagem de mão?","«En cabine» = dentro do avião, com você."],
      ["Je voudrais une place côté hublot.","Eu queria um lugar na janela.","«Côté couloir» = no corredor."],
      ["Voici votre carte d'embarquement.","Aqui está o seu cartão de embarque.","«Voici» = aqui está."],
      ["Le vol a du retard ?","O voo está atrasado?","«Avoir du retard» = estar atrasado."],
      ["L'embarquement commence à dix heures.","O embarque começa às dez horas.","Na França as horas vão de 0 a 23."],
      ["Où est la porte d'embarquement ?","Onde fica o portão de embarque?","Para achar o portão."],
      ["Bon voyage !","Boa viagem!","Despedida de quem fica."]
    ],
    dlg:[
      ["c","Bonjour, je voudrais enregistrer ma valise.","Bom dia, eu queria despachar a minha mala."],
      ["s","Bonjour. Votre passeport, s'il vous plaît.","Bom dia. Seu passaporte, por favor."],
      ["c","Voilà.","Aqui está."],
      ["s","Merci. Vous avez un bagage en cabine ?","Obrigada. Você tem bagagem de mão?"],
      ["c","Oui, ce sac à dos.","Sim, esta mochila."],
      ["s","Très bien. Vous préférez une place côté hublot ou côté couloir ?","Muito bem. Prefere um lugar na janela ou no corredor?"],
      ["c","Côté hublot, s'il vous plaît. Le vol a du retard ?","Na janela, por favor. O voo está atrasado?"],
      ["s","Non, il est à l'heure. Voici votre carte d'embarquement. L'embarquement commence à dix heures, porte K32.","Não, está no horário. Aqui está o seu cartão de embarque. O embarque começa às dez horas, portão K32."],
      ["c","Merci beaucoup. Où est la porte K32 ?","Muito obrigada. Onde fica o portão K32?"],
      ["s","Après le contrôle de sécurité, à droite. Bon voyage !","Depois do controle de segurança, à direita. Boa viagem!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O portão e o horário do diálogo são só um exemplo.",
    care:[
      {t:"Líquidos na bagagem de mão: até 100 ml.",x:"Na bagagem de mão, cada líquido ou aerossol vai num frasco de até 100 ml, todos juntos num saco plástico transparente que fecha, de no máximo 1 litro (cerca de 20 x 20 cm). Um saco por pessoa. A companhia pode ter regras mais rígidas.",s:SRC_LIQ},
      {t:"Remédio ou bebê: avise.",x:"Se você precisa levar líquidos fora dessas regras, por exemplo por causa de um bebê ou de uma receita médica, é preciso justificar no controle.",s:SRC_LIQ},
      {t:"Na fronteira: digitais e foto.",x:"Desde 12 de outubro de 2025 a Europa usa o EES: quem não é da União Europeia, como os brasileiros, registra o passaporte, as impressões digitais e uma foto do rosto ao entrar e sair. Desde 10 de abril de 2026 ele substitui o carimbo no passaporte.",s:SRC_EES}
    ],
    cult:[
      {t:"Roissy",x:"O aeroporto Charles de Gaulle fica em Roissy-en-France, a cerca de 23 km do centro de Paris, e por isso também é chamado de Roissy. O trem RER B liga o aeroporto a Paris.",s:SRC_CDG},
      {t:"Dois aeroportos grandes",x:"Paris tem outro aeroporto grande, Orly, ao sul da cidade. Confira no bilhete de qual deles o seu voo sai.",s:SRC_CDG},
      {t:"«Vol» tem dois sentidos",x:"Em francês, «le vol» é o voo e também o roubo, porque «voler» quer dizer voar e roubar. O contexto mostra qual é.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    ex:[
      {t:"ver",d:"img:passport",o:["le passeport","le billet","la valise","le hublot"],why:"É um passaporte: «le passeport».",fr:"le passeport",pt:"o passaporte"},
      {t:"ver",d:"img:suitcase",o:["la valise","l'avion","la douane","le couloir"],why:"É uma mala: «la valise».",fr:"la valise",pt:"a mala"},
      {t:"situacao",q:"Você quer sentar na janela. O que pede?",o:["Je voudrais une place côté hublot.","Je voudrais une place côté couloir.","Le vol a du retard ?","Bon voyage !"],why:"«Côté hublot» = do lado da janela do avião.",fr:"Je voudrais une place côté hublot.",pt:"Eu queria um lugar na janela."},
      {t:"lacuna",h:"Você chega ao balcão e quer despachar a mala.",s:"Bonjour, je voudrais ___ ma valise.",o:["enregistrer","voler","commencer","préférer"],why:"«Enregistrer» = despachar, fazer o check-in.",fr:"Bonjour, je voudrais enregistrer ma valise.",pt:"Bom dia, eu queria despachar a minha mala."},
      {t:"ordenar",s:"Où est la porte d'embarquement ?",why:"«Où est» (onde fica) + «la porte d'embarquement» (o portão de embarque).",pt:"Onde fica o portão de embarque?"},
      {t:"situacao",q:"A agente pergunta se você tem bagagem de mão. O que ela disse?",o:["Vous avez un bagage en cabine ?","Votre passeport, s'il vous plaît.","Voici votre carte d'embarquement.","Le vol a du retard ?"],why:"«Bagage en cabine» = bagagem de mão.",fr:"Vous avez un bagage en cabine ?",pt:"Você tem bagagem de mão?"},
      {t:"cultura",q:"Qual é o limite de cada líquido na bagagem de mão?",o:["100 ml por frasco, num saco transparente de até 1 litro.","500 ml por frasco.","Não há limite.","Líquidos são proibidos."],why:"Cada frasco tem até 100 ml, todos num saco transparente de no máximo 1 litro.",src:SRC_LIQ},
      {t:"cultura",q:"O que acontece na fronteira desde o EES?",o:["Registram o passaporte, as digitais e uma foto do rosto.","Ninguém olha o passaporte.","Só carimbam o passaporte, como antes.","É preciso mostrar a mala aberta."],why:"O EES registra os dados do passaporte, as impressões digitais e a imagem do rosto de quem não é da União Europeia.",src:SRC_EES}
    ]
  },{
    id:"routine",t:"Le matin",pt:"A rotina da manhã",who:"Colocataire",place:"a França",cultT:"O que muda na França",
    img:"routine",alt:"Ilustração em aquarela: o quarto de um pequeno apartamento em Paris de manhã cedo; uma jovem de pijama florido, com o cabelo despenteado, se espreguiça e boceja ao lado da cama desfeita; no criado-mudo, um abajur, livros e um despertador antigo; pela porta aberta, um banheirinho com pia, espelho, toalha pendurada e uma escova de dentes num copo; à direita, um cantinho de cozinha com uma cafeteira italiana soltando fumaça no fogão e uma xícara; pela janela com sacada de ferro, telhados de zinco e uma igreja de cúpula branca ao longe",pins:[[13,55],[10,80],[47,66],[55,26],[90,38],[74,15]],
    intro:"Você divide um apartamento em Paris com uma amiga francesa. São sete da manhã: você acorda, se levanta, vai ao banheiro e toma o café da manhã. Na cozinha, a sua colega de apartamento pergunta como foi a noite e o que você vai fazer hoje.",
    legend:[[1,"le réveil","o despertador"],[2,"le lit","a cama"],[3,"le lavabo","a pia do banheiro"],[4,"la serviette de bain","a toalha de banho"],[5,"la cafetière","a cafeteira"],[6,"la fenêtre","a janela"]],
    words:[
      {a:"",w:"se réveiller",pt:"acordar",d:"img:sun"},{a:"",w:"se lever",pt:"levantar-se",d:"img:bed"},{a:"",w:"se laver",pt:"lavar-se",d:""},{a:"",w:"s'habiller",pt:"vestir-se",d:""},
      {a:"le",w:"réveil",pt:"despertador",d:"img:clock"},{a:"le",w:"lit",pt:"cama",d:"img:bed"},{a:"la",w:"douche",pt:"chuveiro",d:""},{a:"la",w:"brosse à dents",pt:"escova de dentes",d:"img:tooth"},
      {a:"le",w:"pyjama",pt:"pijama",d:""},{a:"le",w:"lavabo",pt:"pia (do banheiro)",d:"img:mirror"},{a:"le",w:"petit-déjeuner",pt:"café da manhã",d:"img:bread"},{a:"la",w:"cafetière",pt:"cafeteira",d:"img:coffee"},
      {a:"le",w:"matin",pt:"manhã",d:"img:sunbeam"},{a:"",w:"tôt",pt:"cedo",d:""}
    ],
    srcW:"Lit, douche, petit-déjeuner, matin e tôt já estão no vocabulário do app. Tradução e gênero de se réveiller, se lever, se laver, s'habiller, réveil, brosse à dents, pyjama, lavabo e cafetière: de Claude, sem fonte conferida.",
    phrases:[
      ["Je me réveille à sept heures.","Eu acordo às sete horas.","«Se réveiller»: o «me» mostra que a ação volta para quem faz."],
      ["Je me lève tout de suite.","Eu me levanto logo.","«Tout de suite» = imediatamente."],
      ["Je prends une douche.","Eu tomo banho.","Literalmente: eu pego uma ducha."],
      ["Je me brosse les dents.","Eu escovo os dentes.","Em francês: «eu me escovo os dentes»."],
      ["Je m'habille.","Eu me visto.","«Me» vira «m'» antes de vogal ou h mudo."],
      ["Tu as bien dormi ?","Você dormiu bem?","Pergunta comum de manhã."],
      ["Tu veux un café ?","Você quer um café?","«Tu» entre amigos."],
      ["Je suis en retard !","Estou atrasada!","«En retard» = atrasado."],
      ["À ce soir !","Até a noite!","Despedida para quem você vai ver à noite."]
    ],
    dlg:[
      ["s","Salut ! Tu as bien dormi ?","Oi! Dormiu bem?"],
      ["c","Oui, très bien, merci. Je me suis réveillée tard !","Sim, muito bem, obrigada. Acordei tarde!"],
      ["s","Il est sept heures et demie. Tu veux un café ?","São sete e meia. Quer um café?"],
      ["c","Oui, avec plaisir. Je prends une douche et je m'habille.","Sim, com prazer. Vou tomar banho e me vestir."],
      ["s","D'accord. Il y a du pain et de la confiture pour le petit-déjeuner.","Tudo bem. Tem pão e geleia para o café da manhã."],
      ["c","Super ! Tu commences à quelle heure aujourd'hui ?","Ótimo! A que horas você começa hoje?"],
      ["s","À neuf heures. Et toi ?","Às nove. E você?"],
      ["c","J'ai cours à neuf heures aussi. Je suis en retard !","Tenho aula às nove também. Estou atrasada!"],
      ["s","Ne t'inquiète pas, on part ensemble.","Não se preocupe, a gente sai junto."],
      ["c","Merci ! Je me brosse les dents et j'arrive.","Obrigada! Vou escovar os dentes e já vou."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. No diálogo, «réveillée» leva «e» porque quem fala é uma mulher.",
    care:[
      {t:"Verbo com «me», «te», «se».",x:"Muitas ações da rotina em francês são verbos pronominais: «je me lève», «tu te lèves», «il se lève». O pronome muda com a pessoa.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"No passado, «être».",x:"No passado composto, os verbos pronominais usam «être»: «je me suis réveillée». Por isso o particípio concorda com quem fala (réveillé, réveillée).",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Prendre» para banho e café.",x:"Em francês se «pega» o banho e o café da manhã: «prendre une douche», «prendre le petit-déjeuner».",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Mais de duas horas à mesa",x:"Segundo o Insee, em 2010 os adultos na França passavam em média 2 h 22 por dia comendo, 13 minutos a mais do que em 1986.",s:SRC_INA},
      {t:"Almoço à uma da tarde",x:"Às 13 h, quase metade dos franceses está almoçando (48% em 2010).",s:SRC_INA},
      {t:"Jantar lá pelas oito",x:"O pico do jantar na França fica perto das 20 h 15 (dados de 2010), um pouco mais tarde do que antes.",s:SRC_INA}
    ],
    ex:[
      {t:"ver",d:"img:clock",o:["le réveil","le lit","le pyjama","la douche"],why:"É um despertador: «le réveil».",fr:"le réveil",pt:"o despertador"},
      {t:"ver",d:"img:bed",o:["le lit","le lavabo","la cafetière","le matin"],why:"É uma cama: «le lit».",fr:"le lit",pt:"a cama"},
      {t:"situacao",q:"Você quer dizer que acorda às sete. O que diz?",o:["Je me réveille à sept heures.","Je me brosse les dents.","Je m'habille.","Tu veux un café ?"],why:"«Je me réveille» = eu acordo.",fr:"Je me réveille à sept heures.",pt:"Eu acordo às sete horas."},
      {t:"lacuna",h:"Depois do banho, você se veste.",s:"Je ___ habille.",o:["m'","me","te","se"],why:"Antes de vogal ou h mudo, «me» vira «m'»: je m'habille.",fr:"Je m'habille.",pt:"Eu me visto."},
      {t:"ordenar",s:"Je me brosse les dents.",why:"«Je me brosse» (eu me escovo) + «les dents» (os dentes).",pt:"Eu escovo os dentes."},
      {t:"situacao",q:"Sua colega pergunta «Tu as bien dormi ?». O que ela quer saber?",o:["Se você dormiu bem.","Se você quer café.","A que horas você acorda.","Se você está atrasada."],why:"«Dormir bien» = dormir bem.",fr:"Tu as bien dormi ?",pt:"Você dormiu bem?"},
      {t:"cultura",q:"Por volta de que horas quase metade dos franceses está almoçando?",o:["Às 13 h.","Às 11 h.","Às 15 h.","Às 18 h."],why:"Às 13 h, 48% dos franceses estavam almoçando em 2010.",src:SRC_INA},
      {t:"cultura",q:"Quanto tempo por dia os adultos na França passavam comendo em 2010?",o:["Cerca de 2 h 20.","Cerca de 30 minutos.","Cerca de 1 hora.","Cerca de 4 horas."],why:"Eram 2 h 22 por dia, em média, segundo o Insee.",src:SRC_INA}
    ]
  },{
    id:"classe",t:"En cours de français",pt:"A sala de aula",who:"Professeure",place:"a França",cultT:"Como é a escola na França",
    img:"classe",alt:"Ilustração em aquarela: uma sala de aula antiga em Paris, com carteiras de madeira; uma professora sorridente, de cardigã e saia vinho, está diante de um quadro-negro verde e segura um giz; alunos adultos escrevem em cadernos abertos, e uma aluna levanta a mão; ao fundo, uma estante com livros e um globo terrestre; numa carteira, livros azuis e um estojo florido; pela janela grande, telhados de Paris e a basílica de Sacré-Cœur ao longe",pins:[[92,12],[85,37],[57,9],[25,65],[62,93],[8,15]],
    intro:"Você faz um curso de francês para estrangeiros em Paris. Chega à aula, percebe que esqueceu o caderno e precisa falar com a professora. Depois, ela explica a lição e passa a lição de casa.",
    legend:[[1,"le tableau","o quadro"],[2,"la craie","o giz"],[3,"le globe","o globo"],[4,"le cahier","o caderno"],[5,"la trousse","o estojo"],[6,"la fenêtre","a janela"]],
    words:[
      {a:"le",w:"cours",pt:"aula, curso",d:"img:school"},{a:"le",w:"professeur",pt:"professor",d:""},{a:"l'",w:"étudiant",pt:"estudante",d:""},{a:"le",w:"cahier",pt:"caderno",d:"img:paper"},
      {a:"le",w:"stylo",pt:"caneta",d:"img:pen"},{a:"le",w:"crayon",pt:"lápis",d:"img:pencil"},{a:"la",w:"gomme",pt:"borracha",d:""},{a:"la",w:"trousse",pt:"estojo",d:""},
      {a:"le",w:"tableau",pt:"quadro",d:""},{a:"la",w:"craie",pt:"giz",d:""},{a:"le",w:"dictionnaire",pt:"dicionário",d:"img:book"},{a:"la",w:"page",pt:"página",d:"img:paper"},
      {a:"les",w:"devoirs",pt:"lição de casa",d:""},{a:"la",w:"question",pt:"pergunta",d:""}
    ],
    srcW:"Professeur, étudiant, stylo, crayon, tableau e question já estão no vocabulário do app. Tradução e gênero de cours, cahier, gomme, trousse, craie, dictionnaire, page e devoirs: de Claude, sem fonte conferida.",
    phrases:[
      ["J'ai oublié mon cahier.","Esqueci o meu caderno.","«J'ai oublié»: passado composto de «oublier»."],
      ["Je peux emprunter un stylo ?","Posso pegar uma caneta emprestada?","«Emprunter» = pegar emprestado."],
      ["Je ne comprends pas.","Não entendo.","«Ne… pas» em volta do verbo."],
      ["Vous pouvez répéter, s'il vous plaît ?","Pode repetir, por favor?","Com a professora, use «vous»."],
      ["Comment on dit « borracha » en français ?","Como se diz «borracha» em francês?","Ótima frase para aprender palavras novas."],
      ["Ça s'écrit comment ?","Como se escreve?","Para pedir a grafia de uma palavra."],
      ["Ouvrez vos livres à la page dix.","Abram os livros na página dez.","Frase típica de quem dá aula."],
      ["J'ai une question.","Tenho uma pergunta.","Para começar uma dúvida."],
      ["Les devoirs sont pour lundi.","A lição de casa é para segunda.","«Les devoirs» fica no plural."]
    ],
    dlg:[
      ["s","Bonjour ! Asseyez-vous, on commence.","Bom dia! Sente-se, vamos começar."],
      ["c","Bonjour, madame. Excusez-moi, j'ai oublié mon cahier.","Bom dia, professora. Desculpe, esqueci o meu caderno."],
      ["s","Ce n'est pas grave. Voilà une feuille.","Não tem problema. Aqui está uma folha."],
      ["c","Merci. Je peux aussi emprunter un stylo ?","Obrigada. Posso pegar uma caneta emprestada também?"],
      ["s","Bien sûr. Ouvrez vos livres à la page dix.","Claro. Abram os livros na página dez."],
      ["c","Pardon, je ne comprends pas ce mot. Ça veut dire quoi ?","Desculpe, não entendo esta palavra. O que quer dizer?"],
      ["s","« Gomme », c'est pour effacer. Regardez, j'écris au tableau.","«Gomme» é para apagar. Olhe, eu escrevo no quadro."],
      ["c","Ah, d'accord ! Ça s'écrit comment ?","Ah, entendi! Como se escreve?"],
      ["s","G, O, deux M, E. Les devoirs sont pour lundi : l'exercice trois.","G, O, dois M, E. A lição de casa é para segunda: o exercício três."],
      ["c","Merci, madame. À lundi !","Obrigada, professora. Até segunda!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Madame», não o nome.",x:"Para chamar a professora com educação, um aluno costuma dizer «madame» (ou «monsieur», para um professor), sem o nome, e usa «vous».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Les devoirs», no plural.",x:"«Le devoir» sozinho é «o dever». A lição de casa é «les devoirs», quase sempre no plural: «faire ses devoirs».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Cours» termina em s.",x:"«Le cours» (a aula) tem s mesmo no singular: «un cours», «des cours». E o s final não se pronuncia.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Escola obrigatória dos 3 aos 16",x:"Na França a instrução é obrigatória dos 3 aos 16 anos. Dos 16 aos 18, o jovem tem a obrigação de continuar se formando.",s:SRC_ESC},
      {t:"Notas de 0 a 20",x:"As notas na França vão de 0 a 20. A escala é usada no baccalauréat (o exame do fim do ensino médio) desde 1890.",s:SRC_NOT},
      {t:"O 20 quase não existe",x:"Na universidade, um 20 quase nunca é dado. De 16 a 20 vale a «mention très bien» (muito bem), por exemplo no brevet, o exame do fim do ensino fundamental.",s:SRC_NOT}
    ],
    ex:[
      {t:"ver",d:"img:pencil",o:["le crayon","le stylo","la gomme","la craie"],why:"É um lápis: «le crayon».",fr:"le crayon",pt:"o lápis"},
      {t:"ver",d:"img:pen",o:["le stylo","le cahier","la trousse","le tableau"],why:"É uma caneta: «le stylo».",fr:"le stylo",pt:"a caneta"},
      {t:"situacao",q:"Você não entendeu o que a professora disse. O que você diz?",o:["Vous pouvez répéter, s'il vous plaît ?","Les devoirs sont pour lundi.","Ouvrez vos livres.","J'ai oublié mon cahier."],why:"«Vous pouvez répéter ?» = pode repetir?",fr:"Vous pouvez répéter, s'il vous plaît ?",pt:"Pode repetir, por favor?"},
      {t:"lacuna",h:"Você esqueceu o caderno em casa.",s:"J'ai ___ mon cahier.",o:["oublié","oublie","oublier","oubliez"],why:"No passado composto: «j'ai» + particípio «oublié».",fr:"J'ai oublié mon cahier.",pt:"Esqueci o meu caderno."},
      {t:"ordenar",s:"Ça s'écrit comment ?",why:"«Ça s'écrit» (isso se escreve) + «comment» (como).",pt:"Como se escreve?"},
      {t:"situacao",q:"A professora diz «Les devoirs sont pour lundi». O que ela quer dizer?",o:["Que a lição de casa é para segunda-feira.","Que a aula de segunda foi cancelada.","Que a prova é na segunda.","Que os livros chegam na segunda."],why:"«Les devoirs» = a lição de casa; «lundi» = segunda-feira.",fr:"Les devoirs sont pour lundi.",pt:"A lição de casa é para segunda."},
      {t:"cultura",q:"Na França, as notas da escola costumam ir de 0 a quanto?",o:["20","10","100","5"],why:"A escala francesa vai de 0 a 20.",src:SRC_NOT},
      {t:"cultura",q:"Até que idade a instrução é obrigatória na França?",o:["16 anos.","12 anos.","14 anos.","21 anos."],why:"A instrução é obrigatória dos 3 aos 16 anos.",src:SRC_ESC}
    ]
  },{
    id:"labo",t:"Au labo de chimie",pt:"O laboratório de química",who:"Professeure",place:"a França",cultT:"Química na França",
    img:"labo",alt:"Ilustração em aquarela: um laboratório de química de um liceu em Paris; uma professora de cabelo branco, de jaleco e óculos de proteção, despeja um líquido azul de um béquer num tubo de ensaio que uma aluna segura; três alunos de jaleco e óculos observam; na bancada de azulejos brancos, um bico de Bunsen com chama azul, um suporte com tubos de ensaio coloridos, um frasco Erlenmeyer com líquido azul, um par de luvas azuis e uma balança de precisão; ao fundo, armários de vidro cheios de frascos sem rótulo e uma janela com prédios de Paris",pins:[[61,44],[16,55],[47,80],[73,90],[92,93],[74,9]],
    intro:"Você faz um intercâmbio num liceu de Paris e hoje tem aula prática de química. Antes de começar, a professora explica as regras de segurança; depois, você mistura dois líquidos e observa o que acontece.",
    legend:[[1,"le bécher","o béquer"],[2,"les tubes à essai","os tubos de ensaio"],[3,"la flamme","a chama"],[4,"les gants","as luvas"],[5,"la balance","a balança"],[6,"les flacons","os frascos"]],
    words:[
      {a:"le",w:"laboratoire",pt:"laboratório",d:"img:laboratory"},{a:"la",w:"chimie",pt:"química",d:"img:flask"},{a:"l'",w:"expérience",pt:"experimento",d:"img:microscope"},{a:"la",w:"blouse",pt:"jaleco",d:""},
      {a:"les",w:"lunettes de protection",pt:"óculos de proteção",d:"img:glasses"},{a:"les",w:"gants",pt:"luvas",d:"img:glove"},{a:"le",w:"tube à essai",pt:"tubo de ensaio",d:""},{a:"le",w:"bécher",pt:"béquer",d:""},
      {a:"le",w:"flacon",pt:"frasco",d:"img:bottle"},{a:"le",w:"liquide",pt:"líquido",d:"img:drop"},{a:"la",w:"flamme",pt:"chama",d:"img:flame"},{a:"la",w:"balance",pt:"balança",d:""},
      {a:"le",w:"mélange",pt:"mistura",d:""},{a:"l'",w:"acide",pt:"ácido",d:""}
    ],
    srcW:"Laboratoire, chimie, expérience, mélange e acide já estão no vocabulário do app. Tradução e gênero de blouse, lunettes de protection, gants, tube à essai, bécher, flacon, liquide, flamme e balance: de Claude, sem fonte conferida.",
    phrases:[
      ["Mettez vos blouses et vos lunettes.","Vistam os jalecos e os óculos.","«Mettre» = pôr, vestir."],
      ["On va faire une expérience.","Vamos fazer um experimento.","«On va» + infinitivo: futuro próximo."],
      ["Qu'est-ce que je dois faire ?","O que eu devo fazer?","«Devoir» = dever, ter de."],
      ["Versez doucement.","Despeje devagar.","«Doucement» = devagar, com cuidado."],
      ["Attention, c'est chaud !","Cuidado, está quente!","«Attention» = cuidado."],
      ["Ne touchez pas !","Não toque!","Ordem negativa: ne + verbo + pas."],
      ["La couleur change !","A cor muda!","Para contar o que você observa."],
      ["Qu'est-ce qui se passe ?","O que está acontecendo?","Pergunta muito comum."],
      ["J'ai fini.","Terminei.","Passado composto de «finir»."]
    ],
    dlg:[
      ["s","Bonjour ! Aujourd'hui, on va faire une expérience. Mettez vos blouses et vos lunettes.","Bom dia! Hoje vamos fazer um experimento. Vistam os jalecos e os óculos."],
      ["c","Et les gants aussi ?","E as luvas também?"],
      ["s","Oui, les gants aussi. On ne touche jamais les produits avec les mains.","Sim, as luvas também. Nunca se toca nos produtos com as mãos."],
      ["c","D'accord. Qu'est-ce que je dois faire ?","Certo. O que eu devo fazer?"],
      ["s","Prenez le bécher et versez doucement le liquide dans le tube à essai.","Pegue o béquer e despeje devagar o líquido no tubo de ensaio."],
      ["c","Comme ça ?","Assim?"],
      ["s","Parfait. Maintenant, ajoutez trois gouttes avec la pipette.","Perfeito. Agora, acrescente três gotas com a pipeta."],
      ["c","Oh ! La couleur change ! Qu'est-ce qui se passe ?","Oh! A cor muda! O que está acontecendo?"],
      ["s","C'est une réaction chimique. Notez le résultat dans votre cahier.","É uma reação química. Anote o resultado no seu caderno."],
      ["c","J'ai fini. Je range le matériel ?","Terminei. Guardo o material?"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O experimento é só uma situação de conversa: não é uma receita para repetir em casa.",
    care:[
      {t:"«Expérience» é experimento.",x:"«Une expérience» é um experimento (e também uma experiência de vida). Para «experiência profissional» também se usa «expérience».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Blouse» não é blusa.",x:"No laboratório, «la blouse» é o jaleco (o avental comprido). A blusa de roupa costuma ser «le chemisier» ou «le haut».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Ordens com «vous».",x:"A professora dá ordens com a forma de «vous», sem o pronome: «mettez», «versez», «prenez». Na negativa: «ne touchez pas».",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"«Nada se perde…»",x:"Antoine Lavoisier, químico de Paris, mostrou com medidas precisas que a massa total não muda numa reação química. A ideia ficou conhecida como «nada se perde, nada se cria, tudo se transforma».",s:SRC_LAV},
      {t:"Quem deu nome ao oxigênio",x:"Lavoisier deu o nome ao oxigênio em 1778 e reconheceu o hidrogênio como elemento em 1783. Foi guilhotinado em Paris em 1794, durante o Terror.",s:SRC_LAV},
      {t:"Dois prêmios Nobel",x:"Marie Curie, que trabalhou em Paris, ganhou o Nobel de Física em 1903 e o de Química em 1911, pela descoberta do rádio e do polônio. Foi a primeira mulher a ganhar um Nobel.",s:SRC_CUR}
    ],
    ex:[
      {t:"ver",d:"img:flame",o:["la flamme","le flacon","la balance","le liquide"],why:"É uma chama: «la flamme».",fr:"la flamme",pt:"a chama"},
      {t:"ver",d:"img:glove",o:["les gants","la blouse","les lunettes de protection","le bécher"],why:"São luvas: «les gants».",fr:"les gants",pt:"as luvas"},
      {t:"situacao",q:"A professora vê um aluno perto do bico aceso. O que ela diz?",o:["Attention, c'est chaud !","J'ai fini.","La couleur change !","Comme ça ?"],why:"«Attention, c'est chaud !» = cuidado, está quente!",fr:"Attention, c'est chaud !",pt:"Cuidado, está quente!"},
      {t:"lacuna",h:"A professora anuncia o que a turma vai fazer.",s:"On ___ faire une expérience.",o:["va","vas","vais","allons"],why:"Com «on», o verbo aller fica «va»: on va faire.",fr:"On va faire une expérience.",pt:"Vamos fazer um experimento."},
      {t:"ordenar",s:"Qu'est-ce que je dois faire ?",why:"«Qu'est-ce que» (o que) + «je dois» (eu devo) + «faire» (fazer).",pt:"O que eu devo fazer?"},
      {t:"situacao",q:"No laboratório francês, alguém fala de «la blouse». O que é?",o:["O jaleco.","Uma blusa de roupa.","A balança.","O frasco."],why:"No laboratório, «la blouse» é o jaleco.",fr:"la blouse",pt:"o jaleco do laboratório"},
      {t:"cultura",q:"Que elemento Lavoisier batizou em 1778?",o:["O oxigênio.","O rádio.","O ferro.","O ouro."],why:"Lavoisier deu o nome ao oxigênio em 1778.",src:SRC_LAV},
      {t:"cultura",q:"Em que ano Marie Curie ganhou o Nobel de Química?",o:["1911","1903","1850","1945"],why:"Física em 1903 e Química em 1911.",src:SRC_CUR}
    ]
  },{
    id:"famille",t:"Le repas de famille",pt:"A reunião em família",who:"Grand-mère",place:"a França",cultT:"A mesa em família na França",
    img:"famille",alt:"Ilustração em aquarela: almoço de domingo em família no jardim de uma casa de pedra com venezianas azuis, no interior da França, sob uma parreira com cachos de uva; a avó, de cabelo branco e óculos, de pé, apresenta a família com a mão no ombro do avô, de bigode branco, sentado diante de um bolo de chocolate com velas acesas; à mesa, com toalha branca, um casal, uma tia, um rapaz e uma moça; na mesa, uma cesta de pães, uma saladeira, uma tábua de queijos, azeitonas, copos de vinho e uma garrafa sem rótulo",pins:[[37,38],[64,44],[60,56],[51,86],[38,67],[70,72]],
    intro:"Sua amiga Léa convidou você para o almoço de domingo na casa dos avós dela, no interior da França. A família inteira está à mesa: é o aniversário do avô. A avó apresenta todo mundo e conversa com você.",
    legend:[[1,"la grand-mère","a avó"],[2,"le grand-père","o avô"],[3,"le gâteau","o bolo"],[4,"le fromage","o queijo"],[5,"le pain","o pão"],[6,"la bouteille","a garrafa"]],
    words:[
      {a:"la",w:"famille",pt:"família",d:"img:house"},{a:"la",w:"grand-mère",pt:"avó",d:""},{a:"le",w:"grand-père",pt:"avô",d:""},{a:"les",w:"parents",pt:"pais",d:""},
      {a:"l'",w:"oncle",pt:"tio",d:""},{a:"la",w:"tante",pt:"tia",d:""},{a:"le",w:"cousin",pt:"primo",d:""},{a:"la",w:"cousine",pt:"prima",d:""},
      {a:"l'",w:"anniversaire",pt:"aniversário",d:"img:gift"},{a:"le",w:"gâteau",pt:"bolo",d:"img:cake"},{a:"la",w:"bougie",pt:"vela (de bolo)",d:"img:candle"},{a:"la",w:"nappe",pt:"toalha de mesa",d:"img:table"},
      {a:"l'",w:"apéritif",pt:"aperitivo",d:"img:glass"},{a:"le",w:"fromage",pt:"queijo",d:"img:cheese"}
    ],
    srcW:"Famille, grand-mère, grand-père, parents, oncle, tante, cousin, anniversaire, gâteau e fromage já estão no vocabulário do app. Tradução e gênero de cousine, bougie, nappe e apéritif: de Claude, sem fonte conferida.",
    phrases:[
      ["Je vous présente mon mari.","Apresento a você o meu marido.","«Présenter» = apresentar."],
      ["Voici ma fille et mes petits-enfants.","Aqui estão a minha filha e os meus netos.","«Mon, ma, mes» mudam com a palavra que vem depois."],
      ["Enchantée !","Muito prazer!","Com «e» no fim quando quem fala é mulher."],
      ["Joyeux anniversaire !","Feliz aniversário!","Também se diz «bon anniversaire»."],
      ["Vous avez une belle famille.","Vocês têm uma família bonita.","«Vous» para quem você acabou de conhecer."],
      ["C'est délicieux !","Está delicioso!","Elogio certo em qualquer refeição."],
      ["Je peux vous aider ?","Posso ajudar?","Gentileza de convidado."],
      ["À la vôtre !","Saúde! (ao brindar)","Literalmente: à sua (saúde)."],
      ["Merci pour l'invitation.","Obrigada pelo convite.","Para se despedir."]
    ],
    dlg:[
      ["s","Bienvenue ! Vous êtes l'amie de Léa ? Entrez, entrez !","Bem-vinda! Você é a amiga da Léa? Entre, entre!"],
      ["c","Bonjour, madame. Merci pour l'invitation.","Bom dia, senhora. Obrigada pelo convite."],
      ["s","Je vous présente mon mari, Henri. C'est son anniversaire aujourd'hui !","Apresento o meu marido, Henri. Hoje é o aniversário dele!"],
      ["c","Enchantée, monsieur. Joyeux anniversaire !","Muito prazer, senhor. Feliz aniversário!"],
      ["s","Et voici ma fille, mon gendre et mes petits-enfants.","E aqui estão a minha filha, o meu genro e os meus netos."],
      ["c","Vous avez une belle famille ! Je peux vous aider ?","Vocês têm uma família bonita! Posso ajudar?"],
      ["s","Non, non, asseyez-vous. On commence par l'apéritif.","Não, não, sente-se. Vamos começar pelo aperitivo."],
      ["c","Merci. Tout est délicieux !","Obrigada. Está tudo delicioso!"],
      ["s","Gardez de la place : après le fromage, il y a le gâteau !","Guarde espaço: depois do queijo, tem o bolo!"],
      ["c","Avec plaisir ! À la vôtre, monsieur !","Com prazer! Saúde, senhor!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. No diálogo, «enchantée» e «l'amie» levam «e» porque quem fala é uma mulher.",
    care:[
      {t:"Mon, ma, mes.",x:"O possessivo concorda com a coisa, não com o dono: «mon mari», «ma fille», «mes petits-enfants». Antes de vogal, até palavra feminina usa «mon»: «mon amie».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Parents» são os pais.",x:"Em francês, «les parents» são o pai e a mãe (e às vezes os parentes em geral). Cuidado: não é só «parentes».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Petits-enfants».",x:"Os netos são «les petits-enfants» (literalmente, pequenos filhos). Um neto é «le petit-fils»; uma neta, «la petite-fille».",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Patrimônio da humanidade",x:"Em 2010 a UNESCO inscreveu «o repas gastronomique des Français» na lista do patrimônio cultural imaterial: a refeição festiva que marca nascimentos, casamentos, aniversários e reencontros.",s:SRC_UNR},
      {t:"Do aperitivo ao digestivo",x:"Segundo a UNESCO, essa refeição começa com um aperitivo e termina com um digestivo; no meio, pelo menos quatro pratos: entrada, peixe ou carne com legumes, queijo e sobremesa.",s:SRC_UNR},
      {t:"Para unir a família",x:"A UNESCO descreve essa refeição como uma prática que reforça os laços da família e dos amigos à mesa.",s:SRC_UNR}
    ],
    ex:[
      {t:"ver",d:"img:cake",o:["le gâteau","le fromage","la nappe","la bougie"],why:"É um bolo: «le gâteau».",fr:"le gâteau",pt:"o bolo"},
      {t:"ver",d:"img:candle",o:["la bougie","le gâteau","l'apéritif","la famille"],why:"É uma vela: «la bougie».",fr:"la bougie",pt:"a vela"},
      {t:"situacao",q:"É o aniversário do avô. O que você diz a ele?",o:["Joyeux anniversaire !","Je peux vous aider ?","Merci pour l'invitation.","Enchantée !"],why:"«Joyeux anniversaire» = feliz aniversário.",fr:"Joyeux anniversaire !",pt:"Feliz aniversário!"},
      {t:"lacuna",h:"A avó apresenta a filha dela.",s:"Voici ___ fille.",o:["ma","mon","mes","me"],why:"«Fille» é feminina e singular: «ma fille».",fr:"Voici ma fille.",pt:"Aqui está a minha filha."},
      {t:"ordenar",s:"Vous avez une belle famille.",why:"«Vous avez» (vocês têm) + «une belle famille» (uma família bonita).",pt:"Vocês têm uma família bonita."},
      {t:"situacao",q:"Todos levantam a taça e dizem «À la vôtre !». O que é isso?",o:["Um brinde: «saúde!».","Um pedido de desculpas.","Uma despedida.","Um pedido de sobremesa."],why:"«À la vôtre» se diz ao brindar.",fr:"À la vôtre !",pt:"Saúde! (ao brindar)"},
      {t:"cultura",q:"Em que ano a UNESCO reconheceu a refeição festiva dos franceses?",o:["2010","1990","2022","1945"],why:"Foi inscrita em 2010.",src:SRC_UNR},
      {t:"cultura",q:"Segundo a UNESCO, como começa essa refeição festiva?",o:["Com um aperitivo.","Com a sobremesa.","Com o queijo.","Com o café."],why:"Começa com um aperitivo e termina com um digestivo.",src:SRC_UNR}
    ]
  },{
    id:"rendezvous",t:"Un rendez-vous à Paris",pt:"O encontro de casal",who:"Hugo",place:"a França",cultT:"Romance em Paris",
    img:"rendezvous",alt:"Aquarela: um casal num encontro ao entardecer, sentado a uma mesinha redonda no terraço de um café à beira do Sena. Ele entrega uma rosa a ela; na mesa, uma jarra de água, copos, um vasinho com flor e uma vela acesa. Ao fundo, uma ponte de pedra, postes de luz, as caixas verdes dos livreiros no cais e a Torre Eiffel ao longe.",pins:[[57,44],[51,79],[45,64],[20,38],[18,20],[91,25]],
    intro:"Você combinou um encontro com o Hugo, que conheceu num curso de francês. Ele escolheu um café no cais do Sena, ao pôr do sol. É a primeira vez que vocês saem juntos: receber um elogio, pedir uma bebida, falar da conta e combinar de se ver de novo.",
    legend:[[1,"la rose","a rosa"],[2,"la bougie","a vela"],[3,"la carafe d'eau","a jarra de água"],[4,"le pont","a ponte"],[5,"la tour Eiffel","a Torre Eiffel"],[6,"les bouquinistes","os livreiros do cais"]],
    words:[
      {a:"le",w:"rendez-vous",pt:"encontro (marcado)",d:""},{a:"la",w:"rose",pt:"rosa (flor)",d:"img:rose"},{a:"la",w:"bougie",pt:"vela",d:"img:candle"},{a:"la",w:"carafe",pt:"jarra",d:"img:pitcher"},
      {a:"le",w:"pont",pt:"ponte",d:"img:bridge"},{a:"le",w:"quai",pt:"cais",d:""},{a:"le",w:"coucher de soleil",pt:"pôr do sol",d:"img:sun"},{a:"le",w:"sourire",pt:"sorriso",d:""},
      {a:"le",w:"cœur",pt:"coração",d:"img:heart"},{a:"la",w:"promenade",pt:"passeio",d:"img:park"},{a:"le",w:"cinéma",pt:"cinema",d:""},{a:"le",w:"dessert",pt:"sobremesa",d:"img:dessert"},
      {a:"l'",w:"addition",pt:"conta (do restaurante)",d:"img:receipt"},{a:"la",w:"soirée",pt:"noite (o tempo que se passa à noite)",d:"img:moon"}
    ],
    srcW:"Tradução e gênero das palavras: de Claude, sem fonte conferida. As palavras que já estavam no vocabulário do app mantêm a tradução de lá.",
    phrases:[
      ["Merci, c'est gentil !","Obrigada, que gentil!","Para agradecer um elogio."],
      ["Quelle belle vue !","Que vista linda!","«Quel/quelle» + adjetivo + nome = que…!"],
      ["Je passe une très bonne soirée.","Estou tendo uma noite muito boa.","Um elogio à noite, sem pressionar a outra pessoa."],
      ["On partage l'addition ?","Vamos dividir a conta?","«Partager» = dividir."],
      ["C'est moi qui t'invite.","Hoje eu convido (eu pago).","«Inviter» também quer dizer pagar a conta de alguém."],
      ["Tu veux faire une promenade sur les quais ?","Quer dar um passeio pelo cais?","«Faire une promenade» = dar um passeio."],
      ["Ça te dirait d'aller au cinéma ?","Você toparia ir ao cinema?","«Ça te dirait de…» = você toparia…"],
      ["J'aimerais bien te revoir.","Eu gostaria muito de te ver de novo.","«J'aimerais» é o condicional de «aimer»: mais suave."],
      ["Avec plaisir !","Com prazer!","Para aceitar um convite."]
    ],
    dlg:[
      ["s","Salut ! Tu es très jolie ce soir.","Oi! Você está muito bonita esta noite."],
      ["c","Merci, c'est gentil ! Tu es élégant aussi.","Obrigada, que gentil! Você também está elegante."],
      ["s","Tiens, une rose pour toi.","Tome, uma rosa para você."],
      ["c","Oh, elle est magnifique ! Merci.","Ah, que linda! Obrigada."],
      ["s","Tu veux boire quelque chose ? Un verre de vin, un jus ?","Quer beber alguma coisa? Uma taça de vinho, um suco?"],
      ["c","Un jus d'orange, s'il te plaît. Quelle belle vue !","Um suco de laranja, por favor. Que vista linda!"],
      ["s","Oui, j'adore le coucher de soleil sur la Seine.","Sim, adoro o pôr do sol no Sena."],
      ["c","Je passe une très bonne soirée. On partage l'addition ?","Estou tendo uma noite muito boa. Vamos dividir a conta?"],
      ["s","Non, ce soir c'est moi qui t'invite. Ça te dirait d'aller au cinéma samedi ?","Não, hoje eu convido. Você toparia ir ao cinema no sábado?"],
      ["c","Avec plaisir ! J'aimerais bien te revoir.","Com prazer! Eu gostaria muito de te ver de novo."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Tu» ou «vous»?",x:"Num encontro entre pessoas jovens, o «tu» costuma vir logo. Com alguém mais velho ou num contexto formal, comece com «vous» e espere a outra pessoa propor o «tu» («on se tutoie ?»).",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Je t'aime bien» é mais fraco",x:"«Je t'aime» é «eu te amo». Com «bien» a frase fica MAIS fraca: «je t'aime bien» é «gosto de você» (como amigo). Para dizer que a pessoa te atrai: «tu me plais».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"A bise",x:"A «bise» (beijinho no rosto) é um cumprimento comum na França. O mais frequente são duas, uma em cada bochecha; na Provença, o costume é dar três.",s:SRC_BISE}
    ],
    cult:[
      {t:"Os cadeados do Pont des Arts",x:"A partir do fim de 2008, casais passaram a prender cadeados nas grades do Pont des Arts e a jogar a chave no Sena. Em junho de 2014 um pedaço do parapeito caiu com o peso; a partir de 1º de junho de 2015 a prefeitura retirou os cadeados, mais de um milhão.",s:SRC_PDA},
      {t:"Os livreiros do cais",x:"As caixas verdes nos cais do Sena são dos «bouquinistes», vendedores de livros usados: cerca de 3 km de livros, da Pont Marie à Pont Royal. Cada livreiro pode ter até quatro caixas, todas do mesmo verde.",s:SRC_BQN},
      {t:"Um ofício antigo",x:"O comércio dos bouquinistes vem do século XVI. Em 1891 a cidade passou a permitir que eles deixassem os livros nas caixas durante a noite.",s:SRC_BQN}
    ],
    ex:[
      {t:"ver",d:"img:rose",o:["la rose","la bougie","la carafe","le pont"],why:"É uma rosa: «la rose».",fr:"la rose",pt:"a rosa"},
      {t:"ver",d:"img:bridge",o:["le pont","le quai","le cinéma","le dessert"],why:"É uma ponte: «le pont».",fr:"le pont",pt:"a ponte"},
      {t:"situacao",q:"O Hugo diz que você está bonita. O que você responde?",o:["Merci, c'est gentil !","On partage l'addition ?","Ça te dirait d'aller au cinéma ?","Tiens, une rose pour toi."],why:"«Merci, c'est gentil» = obrigada, que gentil.",fr:"Merci, c'est gentil !",pt:"Obrigada, que gentil!"},
      {t:"lacuna",h:"Você quer ver o Hugo de novo e diz isso com delicadeza.",s:"J'___ bien te revoir.",o:["aimerais","aime","aimer","aimé"],why:"«J'aimerais» é o condicional: mais suave que «j'aime».",fr:"J'aimerais bien te revoir.",pt:"Eu gostaria muito de te ver de novo."},
      {t:"ordenar",s:"Je passe une très bonne soirée.",why:"«Je passe» (eu passo) + «une très bonne soirée» (uma noite muito boa).",pt:"Estou tendo uma noite muito boa."},
      {t:"situacao",q:"A conta chegou e você quer propor dividir. O que diz?",o:["On partage l'addition ?","C'est moi qui t'invite.","Quelle belle vue !","Avec plaisir !"],why:"«Partager l'addition» = dividir a conta.",fr:"On partage l'addition ?",pt:"Vamos dividir a conta?"},
      {t:"cultura",q:"O que a prefeitura de Paris fez com os cadeados do Pont des Arts em 2015?",o:["Retirou os cadeados.","Pintou os cadeados de verde.","Levou os cadeados para um museu.","Proibiu os casais na ponte."],why:"A partir de 1º de junho de 2015, os cadeados foram cortados e retirados.",src:SRC_PDA},
      {t:"cultura",q:"Quantas «bises» são o mais comum na França?",o:["Duas","Uma","Cinco","Nenhuma"],why:"Duas é o mais comum; na Provença, três.",src:SRC_BISE}
    ]
  }]
  ,it:[{
    id:"bar",t:"Al bar",
    img:"it-bar",alt:"Ilustração em aquarela: um bar italiano com balcão de mármore, máquina de café, barista, vitrine com cornetti, um cliente tomando café em pé, um caixa antigo e uma mesinha lá fora",pins:[[40,75],[27,27],[57,30],[22,62],[6,40],[92,50]],pt:"No bar (café italiano)",who:"Barista",cultT:"O que muda na Itália",place:"a Itália",
    intro:"Você entra num bar italiano (o café de lá), pede um café e algo para comer, escolhe se fica no balcão ou na mesa e paga.",
    legend:[[1,"il banco","o balcão"],[2,"il barista","o barista"],[3,"la tazzina","a xícara pequena (de café)"],[4,"il cornetto","o cornetto (doce parecido com o croissant)"],[5,"la cassa","o caixa"],[6,"il tavolo","a mesa"]],
    words:[
      {a:"il",w:"caffè",pt:"café (na Itália, um expresso)",d:"img:coffee"},{a:"il",w:"cappuccino",pt:"cappuccino",d:""},{a:"il",w:"latte",pt:"leite",d:"img:milk"},{a:"lo",w:"zucchero",pt:"açúcar",d:"img:sugar"},
      {a:"il",w:"cornetto",pt:"cornetto (doce de massa folhada, parecido com o croissant)",d:""},{a:"la",w:"torta",pt:"bolo, torta",d:"img:cake"},{a:"la",w:"tazzina",pt:"xícara pequena (de café)",d:""},{a:"il",w:"bicchiere",pt:"copo",d:"img:glass"},
      {a:"l'",w:"acqua",pt:"água",d:"img:water"},{a:"il",w:"banco",pt:"balcão (do bar)",d:""},{a:"il",w:"tavolo",pt:"mesa",d:"img:table"},{a:"la",w:"cassa",pt:"caixa (onde se paga)",d:""},
      {a:"lo",w:"scontrino",pt:"recibo, cupom do caixa",d:"img:receipt"},{a:"il",w:"resto",pt:"troco",d:"img:coin"}
    ],
    srcW:"Gênero de «banco» conferido no Wikcionário italiano (it.wiktionary.org, página aberta em 05/12/2026; o sentido de balcão de loja ou bar também está lá). Caffè, latte, zucchero, torta, bicchiere, acqua, tavolo, cassa, scontrino e resto já estão no vocabulário do app. Cappuccino, cornetto e tazzina: as páginas não abriram, então o gênero é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno, un caffè, per favore.","Bom dia, um café, por favor.","Para pedir um expresso."],
      ["Un cappuccino e un cornetto, per favore.","Um cappuccino e um cornetto, por favor.","Para pedir duas coisas de uma vez."],
      ["Avete dei cornetti?","Vocês têm cornetti?","Para saber o que há para comer."],
      ["Al banco, grazie.","No balcão, obrigado(a).","Quando vai tomar em pé, no balcão."],
      ["Un bicchiere d'acqua, per favore.","Um copo de água, por favor.","Para pedir água."],
      ["Quant'è?","Quanto é?","Para saber quanto vai pagar."],
      ["Pago alla cassa?","Pago no caixa?","Para saber onde pagar."],
      ["Posso pagare con la carta?","Posso pagar com cartão?","Na hora de pagar."],
      ["Il conto, per favore.","A conta, por favor.","Quando está sentado(a) à mesa e quer pagar."]
    ],
    dlg:[
      ["s","Buongiorno! Cosa prende?","Bom dia! O que vai querer?"],
      ["c","Buongiorno. Un caffè e un cornetto, per favore.","Bom dia. Um café e um cornetto, por favor."],
      ["s","Al banco o al tavolo?","No balcão ou na mesa?"],
      ["c","Al banco, grazie.","No balcão, obrigado(a)."],
      ["s","Ecco a Lei.","Aqui está (para o(a) senhor(a))."],
      ["c","Grazie. Quant'è?","Obrigado(a). Quanto é?"],
      ["s","Due euro e cinquanta.","Dois euros e cinquenta."],
      ["c","Ecco. Grazie, arrivederci!","Aqui está. Obrigado(a), até logo!"],
      ["s","Grazie a Lei, buona giornata!","Obrigado a você, tenha um bom dia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Un caffè» é um expresso.",x:"Na Itália, pedir «un caffè» traz um expresso. Para o café comprido, do jeito americano, o nome é «caffè americano».",s:SRC_LT},
      {t:"«Latte» é só leite.",x:"Quem pede «un latte» recebe um copo de leite. Para café com leite, peça «caffè latte».",s:SRC_TL},
      {t:"Em bar cheio, às vezes se paga antes.",x:"Em alguns bares você paga primeiro no caixa (la cassa), pega o recibo (lo scontrino) e mostra ao barista quando pede. Isso muda de um bar para outro: observe como os outros fazem.",s:SRC_TL+" "+SRC_LT}
    ],
    cult:[
      {t:"No balcão sai mais barato",x:"Tomar o café em pé, no balcão (al banco), custa menos do que sentado à mesa (al tavolo), onde há uma pequena taxa de serviço.",s:SRC_LT+" "+SRC_TL},
      {t:"Cappuccino é coisa da manhã",x:"Segundo a página, o cappuccino é visto como uma bebida só da manhã.",s:SRC_TL},
      {t:"Gorjeta",x:"A gorjeta (la mancia) é opcional e costuma ser uma moeda.",s:SRC_LT}
    ],
    ex:[
      {t:"ver",d:"img:coffee",o:["il caffè","il latte","lo zucchero","la torta"],why:"É o café, que na Itália é um expresso.",fr:"il caffè",pt:"o café"},
      {t:"ver",d:"img:sugar",o:["lo zucchero","il caffè","il bicchiere","il resto"],why:"É o açúcar: «lo zucchero».",fr:"lo zucchero",pt:"o açúcar"},
      {t:"lacuna",s:"Vorrei ___ cappuccino, per favore.",o:["un","una","uno","la"],why:"«Cappuccino» é masculino e começa com «c»: «un cappuccino». «Uno» vem antes de palavras com z ou s + consoante (uno zucchero, uno scontrino).",fr:"Vorrei un cappuccino, per favore.",pt:"Eu gostaria de um cappuccino, por favor."},
      {t:"situacao",q:"Você quer café com leite. O que pede?",o:["Un caffè latte, per favore.","Un latte, per favore.","Un caffè, per favore.","Uno scontrino, per favore."],why:"«Un latte» é só um copo de leite; «un caffè» é um expresso.",fr:"Un caffè latte, per favore.",pt:"Um café com leite, por favor.",src:SRC_TL},
      {t:"situacao",q:"O barista pergunta: «Al banco o al tavolo?» Você vai tomar em pé, no balcão. O que responde?",o:["Al banco, grazie.","Al tavolo, grazie.","Il conto, grazie.","Arrivederci, grazie."],why:"«Al banco» é no balcão; «al tavolo» é na mesa.",fr:"Al banco, grazie.",pt:"No balcão, obrigado(a)."},
      {t:"ordenar",s:"Un caffè e un cornetto, per favore.",why:"Primeiro o pedido («un caffè e un cornetto»), depois «per favore».",pt:"Um café e um cornetto, por favor."},
      {t:"cultura",q:"Onde o mesmo café costuma sair mais barato?",o:["Em pé, no balcão (al banco).","Sentado(a) à mesa (al tavolo).","É sempre o mesmo preço.","Só pedindo para levar."],why:"Na mesa há uma pequena taxa de serviço.",src:SRC_LT},
      {t:"cultura",q:"Num bar cheio, o barista pede o seu «scontrino». O que é?",o:["O recibo do que você já pagou no caixa: em alguns bares paga-se antes e mostra-se o recibo ao pedir.","O cardápio do dia.","Uma gorjeta obrigatória.","Uma mesa reservada."],why:"«Lo scontrino» é o recibo do caixa.",src:SRC_TL}
    ]
  },{
    id:"buongiorno",t:"Buongiorno!",
    img:"it-buongiorno",alt:"Ilustração em aquarela: uma rua italiana com um prédio de janelas verdes, uma senhora acenando na porta, duas amigas se cumprimentando com beijinho, dois homens apertando a mão e uma padaria",pins:[[38,13],[22,47],[32,36],[56,65],[80,47],[9,36]],pt:"Cumprimentar e se despedir",who:"Vizinha",cultT:"O que muda na Itália",place:"a Itália",
    intro:"Você acaba de se mudar para um prédio numa cidade italiana. Cumprimenta a vizinha, encontra uma amiga na rua e entra na padaria.",
    legend:[[1,"il palazzo","o prédio"],[2,"la vicina","a vizinha"],[3,"il bacio","o beijinho no rosto"],[4,"la stretta di mano","o aperto de mão"],[5,"il panificio","a padaria"],[6,"la porta","a porta"]],
    words:[
      {a:"",w:"buongiorno",pt:"bom dia, olá (de manhã até o começo da tarde)",d:""},{a:"",w:"buonasera",pt:"boa tarde, boa noite (do fim da tarde em diante)",d:""},
      {a:"",w:"ciao",pt:"oi, tchau (com amigos e família)",d:""},{a:"",w:"salve",pt:"olá (educado, serve para qualquer pessoa)",d:""},
      {a:"",w:"arrivederci",pt:"até logo, tchau (educado)",d:""},{a:"",w:"buona giornata",pt:"tenha um bom dia (ao se despedir)",d:""},
      {a:"",w:"grazie",pt:"obrigado, obrigada",d:""},{a:"",w:"per favore",pt:"por favor",d:""},
      {a:"",w:"piacere",pt:"muito prazer",d:""},{a:"",w:"signore",pt:"senhor",d:""},{a:"",w:"signora",pt:"senhora",d:""},
      {a:"il",w:"vicino",pt:"vizinho (la vicina: vizinha)",d:""},{a:"il",w:"bacio",pt:"beijo, beijinho",d:""},{a:"la",w:"stretta di mano",pt:"aperto de mão",d:""}
    ],
    srcW:"«Vicino» e «porta» já estão no vocabulário do app. Gênero de bacio, stretta di mano, palazzo e panificio: as páginas não foram abertas, então é de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida; os horários de buongiorno e buonasera vêm da fonte citada em «Cuidado».",
    phrases:[
      ["Buongiorno, signora.","Bom dia, senhora.","Ao entrar numa loja ou encontrar alguém de manhã."],
      ["Buonasera, signore.","Boa tarde / boa noite, senhor.","Do fim da tarde em diante."],
      ["Ciao! Come stai?","Oi! Como você está?","Com amigos e pessoas próximas."],
      ["Bene, grazie. E Lei?","Bem, obrigado(a). E o(a) senhor(a)?","Para responder e devolver a pergunta com educação."],
      ["Mi chiamo Ana. Piacere.","Eu me chamo Ana. Muito prazer.","Para se apresentar."],
      ["Sono la nuova vicina.","Sou a nova vizinha.","Para se apresentar no prédio."],
      ["Arrivederci, buona giornata!","Até logo, tenha um bom dia!","Ao sair de uma loja ou se despedir de dia."],
      ["Buona serata!","Tenha uma boa noite!","Ao se despedir no fim do dia."],
      ["Possiamo darci del tu?","Podemos nos tratar por «tu»?","Para propor um trato mais próximo."]
    ],
    dlg:[
      ["s","Buongiorno!","Bom dia!"],
      ["c","Buongiorno, signora. Sono la nuova vicina. Mi chiamo Ana.","Bom dia, senhora. Sou a nova vizinha. Eu me chamo Ana."],
      ["s","Piacere, Ana! Io sono la signora Rossi. Abita al terzo piano?","Muito prazer, Ana! Eu sou a senhora Rossi. Você mora no terceiro andar?"],
      ["c","Sì, da lunedì.","Sim, desde segunda-feira."],
      ["s","Benvenuta! Come va il trasloco?","Bem-vinda! Como vai a mudança?"],
      ["c","Bene, grazie. E Lei, come sta?","Bem, obrigada. E a senhora, como está?"],
      ["s","Molto bene, grazie. Buona giornata, Ana!","Muito bem, obrigada. Tenha um bom dia, Ana!"],
      ["c","Grazie, altrettanto. Arrivederci, signora!","Obrigada, igualmente. Até logo, senhora!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Ciao» é só para quem é próximo.",x:"«Ciao» serve para oi e tchau com amigos, colegas da mesma idade e família. Com desconhecidos, use «buongiorno», «buonasera» ou «salve».",s:SRC_LS},
      {t:"«Lei» é o «você» educado.",x:"Com desconhecidos, pessoas mais velhas e profissionais, use «Lei». O verbo fica como o de «ele/ela»: «Come si chiama?» (Como o(a) senhor(a) se chama?).",s:SRC_LS},
      {t:"Quando trocar «buongiorno» por «buonasera»?",x:"«Buongiorno» vai da manhã até o começo da tarde; «buonasera», do fim da tarde até a noite.",s:SRC_LS}
    ],
    cult:[
      {t:"Aperto de mão",x:"O cumprimento comum é o aperto de mão, olhando nos olhos e sorrindo.",s:SRC_CAI},
      {t:"Beijinhos no rosto",x:"Com quem se conhece bem, é comum um beijinho em cada lado do rosto. A página diz para começar pela bochecha esquerda.",s:SRC_CAI},
      {t:"Senhor e senhora",x:"Use o título e o sobrenome até a pessoa convidar a usar o primeiro nome. Pessoas mais velhas preferem o trato educado, com «Signore» e «Signora».",s:SRC_CAI}
    ],
    ex:[
      {t:"situacao",q:"Você entra na padaria às 9 da manhã. O que diz primeiro?",o:["Buongiorno, signora.","Ciao, bella!","Buonanotte!","Arrivederci."],why:"Com desconhecidos, de manhã: «buongiorno». «Ciao» é para quem é próximo.",fr:"Buongiorno, signora.",pt:"Bom dia, senhora.",src:SRC_LS},
      {t:"situacao",q:"A vizinha (que você trata por «Lei») pergunta: «Come sta?». Como você responde e devolve a pergunta?",o:["Bene, grazie. E Lei?","Bene, grazie. E tu?","Ciao, grazie.","Buonasera, grazie."],why:"Com quem você trata por «Lei», devolva com «E Lei?».",fr:"Bene, grazie. E Lei?",pt:"Bem, obrigado(a). E o(a) senhor(a)?"},
      {t:"lacuna",s:"Mi ___ Ana.",o:["chiamo","chiami","chiama","chiamano"],why:"«Mi chiamo» = eu me chamo.",fr:"Mi chiamo Ana.",pt:"Eu me chamo Ana."},
      {t:"ordenar",s:"Buongiorno signora, sono la nuova vicina.",why:"Primeiro o cumprimento, depois a apresentação.",pt:"Bom dia, senhora, sou a nova vizinha."},
      {t:"cultura",q:"Com quem se usa «ciao»?",o:["Com amigos, colegas da mesma idade e família.","Com qualquer desconhecido, sempre.","Só por escrito.","Só à noite."],why:"«Ciao» é informal.",src:SRC_LS},
      {t:"cultura",q:"Quando é comum o beijinho no rosto?",o:["Com quem você conhece bem, um em cada lado do rosto.","Com qualquer pessoa, já no primeiro encontro.","Só um beijo, na testa.","Nunca: na Itália ninguém faz isso."],why:"Com conhecidos, o comum é o aperto de mão; o beijinho é para quem é próximo.",src:SRC_CAI},
      {t:"situacao",q:"São 20h e você chega ao prédio e encontra o porteiro. Como cumprimenta?",o:["Buonasera.","Buongiorno.","Buonanotte.","Arrivederci."],why:"Do fim da tarde em diante: «buonasera». «Buonanotte» é para a hora de dormir.",fr:"Buonasera.",pt:"Boa noite.",src:SRC_LS},
      {t:"lacuna",h:"De manhã, ao sair da loja, complete a despedida.",s:"Arrivederci, buona ___!",o:["giornata","notte","sera","anno"],why:"«Buona giornata» deseja um bom dia na despedida.",fr:"Arrivederci, buona giornata!",pt:"Até logo, tenha um bom dia!"}
    ]
  },{
    id:"forno",t:"Al forno",pt:"Na padaria",who:"Fornaio",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-forno",alt:"Ilustração em aquarela: uma padaria italiana com focaccia e pizza em tabuleiros no balcão, o padeiro pesando uma fatia na balança, pães redondos nas prateleiras, grissinos num pote, um saquinho de papel e uma cliente esperando",pins:[[10,67],[37,57],[8,15],[60,42],[53,58],[30,33]],
    intro:"Você entra num forno (padaria) italiano, pega uma senha, pede pão por peso e um pedaço de focaccia, e paga.",
    legend:[[1,"la focaccia","a focaccia"],[2,"la bilancia","a balança"],[3,"la pagnotta","o pão redondo"],[4,"i grissini","os grissinos"],[5,"il sacchetto","o saquinho"],[6,"il fornaio","o padeiro"]],
    words:[
      {a:"il",w:"pane",pt:"pão",d:"img:bread"},{a:"la",w:"pagnotta",pt:"pão grande e redondo",d:""},{a:"la",w:"focaccia",pt:"focaccia, pão baixo e achatado",d:""},{a:"il",w:"grissino",pt:"grissino, palito de pão crocante",d:""},
      {a:"il",w:"cornetto",pt:"croissant italiano (cornetto)",d:"croissant"},{a:"la",w:"torta",pt:"torta, bolo",d:"img:cake"},{a:"la",w:"fetta",pt:"fatia",d:""},{a:"l'",w:"etto",pt:"100 gramas (un etto, due etti)",d:""},
      {a:"il",w:"chilo",pt:"quilo (mezzo chilo: meio quilo)",d:""},{a:"la",w:"bilancia",pt:"balança",d:""},{a:"il",w:"numero",pt:"número, a senha da fila",d:"img:ticket"},{a:"il",w:"sacchetto",pt:"saquinho",d:"img:paperbag"},
      {a:"lo",w:"scontrino",pt:"cupom fiscal, o comprovante da compra",d:"img:receipt"},{a:"il",w:"fornaio",pt:"padeiro (la fornaia: padeira)",d:""}
    ],
    srcW:"Gênero conferido na Wikipédia em italiano (páginas abertas em 06/12/2026): «il grissino», «la focaccia». Pane, torta e os outros: gênero de Claude, sem fonte conferida (as páginas do Wikcionário não abriram). As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno, vorrei del pane.","Bom dia, eu queria pão.","Para começar o pedido."],
      ["Mezzo chilo di pane, per favore.","Meio quilo de pão, por favor.","O pão é vendido por peso."],
      ["Mezza pagnotta, per favore.","Meia pagnotta, por favor.","Você não precisa levar o pão inteiro."],
      ["Due etti di focaccia.","Duzentos gramas de focaccia.","Um etto são 100 gramas."],
      ["Una fetta di focaccia, per favore.","Uma fatia de focaccia, por favor.","Para comer na hora."],
      ["Basta così, grazie.","Só isso, obrigado(a).","Quando perguntam se você quer mais alguma coisa."],
      ["Quant'è?","Quanto é?","Para saber o total."],
      ["Posso pagare con la carta?","Posso pagar com cartão?","Antes de pagar."],
      ["Il quarantadue? Sono io!","O quarenta e dois? Sou eu!","Quando chamam o número da sua senha."]
    ],
    dlg:[
      ["s","Il quarantadue!","O quarenta e dois!"],
      ["c","Sono io! Buongiorno.","Sou eu! Bom dia."],
      ["s","Buongiorno! Cosa le do?","Bom dia! O que vai ser?"],
      ["c","Mezzo chilo di pane, per favore.","Meio quilo de pão, por favor."],
      ["s","Questa pagnotta va bene? Pesa un po' di più.","Esta pagnotta serve? Pesa um pouco mais."],
      ["c","Sì, va bene. E due etti di focaccia.","Sim, serve. E duzentos gramas de focaccia."],
      ["s","Altro?","Mais alguma coisa?"],
      ["c","Basta così, grazie. Quant'è?","Só isso, obrigada. Quanto é?"],
      ["s","Quattro euro e venti. Ecco lo scontrino.","Quatro euros e vinte. Aqui está o cupom."],
      ["c","Grazie, buona giornata!","Obrigada, tenha um bom dia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Pegue a senha.",x:"Em muitas padarias há uma maquininha de senhas perto da porta. Pegue um número e espere: se você perder a sua vez, volta para o fim da fila.",s:SRC_F52},
      {t:"O pão é vendido por peso.",x:"Você não precisa levar o pão inteiro: pode pedir a metade ou um quarto. Uma fatia para comer na hora também é cortada e pesada.",s:SRC_F52},
      {t:"Vá cedo.",x:"De manhã todo mundo compra o pão do almoço. Muitas padarias fecham algumas horas antes do almoço, e o que é mais procurado pode acabar.",s:SRC_F52}
    ],
    cult:[
      {t:"Pão sem sal na Toscana",x:"O pão tradicional da Toscana (pane sciocco) é feito sem sal. Segundo uma lenda, os padeiros começaram a fazê-lo assim para fugir de um imposto sobre o sal.",s:SRC_WTU},
      {t:"O grissino vem de Turim",x:"O grissino é uma especialidade de Turim; a tradição põe o seu nascimento em 1679, nessa cidade.",s:SRC_WGR},
      {t:"A focaccia",x:"A focaccia é um pão baixo, de farinha, água, sal e fermento, assado no forno.",s:SRC_WFO}
    ],
    ex:[
      {t:"ver",d:"img:bread",o:["il pane","la torta","il sacchetto","lo scontrino"],why:"É o pão.",fr:"il pane",pt:"o pão"},
      {t:"ver",d:"img:receipt",o:["lo scontrino","il grissino","la fetta","la bilancia"],why:"É o comprovante que você recebe ao pagar.",fr:"lo scontrino",pt:"o cupom fiscal"},
      {t:"situacao",q:"Você quer 500 gramas de pão. O que pede?",o:["Mezzo chilo di pane, per favore.","Un etto di pane, per favore.","Due chili di pane, per favore.","Mezzo litro di pane, per favore."],why:"Mezzo chilo é meio quilo (500 g). Un etto são só 100 g.",fr:"Mezzo chilo di pane, per favore.",pt:"Meio quilo de pão, por favor."},
      {t:"lacuna",h:"O padeiro pergunta «Altro?» e você não quer mais nada.",s:"Basta ___, grazie.",o:["così","bene","poco","tanto"],why:"«Basta così» quer dizer «é só isso».",fr:"Basta così, grazie.",pt:"Só isso, obrigado(a)."},
      {t:"ordenar",s:"Due etti di focaccia, per favore.",why:"Primeiro a quantidade, depois o que você quer, e por fim «per favore».",pt:"Duzentos gramas de focaccia, por favor."},
      {t:"cultura",q:"Você entra numa padaria cheia e vê uma maquininha perto da porta. O que fazer?",o:["Pegar uma senha e esperar o número ser chamado.","Ir direto ao balcão e pedir.","Esperar o padeiro chamar pelo seu nome.","Escrever o pedido num papel."],why:"Pegue o número; se perder a vez, volta para o fim da fila.",src:SRC_F52},
      {t:"cultura",q:"O que é diferente no pão tradicional da Toscana?",o:["Não leva sal.","Leva muito açúcar.","É sempre preto.","Só é vendido à noite."],why:"O pane sciocco toscano é feito sem sal.",src:SRC_WTU},
      {t:"situacao",q:"Você quer só a metade de uma pagnotta. O que diz?",o:["Mezza pagnotta, per favore.","Una pagnotta e mezza, per favore.","Due pagnotte, per favore.","Basta così."],why:"«Mezza» é metade. O pão é vendido por peso, então dá para pedir só uma parte.",fr:"Mezza pagnotta, per favore.",pt:"Meia pagnotta, por favor."}
    ]
  },{
    id:"ristorante",t:"In trattoria",pt:"No restaurante",who:"Cameriere",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-ristorante",alt:"Ilustração em aquarela: uma trattoria em Roma, com paredes de pedra, vigas de madeira e réstias de alho; um garçom anota o pedido de um cliente que segura o cardápio; na mesa xadrez há um prato de espaguete, uma garrafa de água, azeite e uma cesta de pão; numa mesa vizinha, a conta num pratinho",pins:[[40,45],[25,62],[13,76],[29,83],[36,75],[63,65]],
    intro:"Você almoça numa trattoria em Roma: escolhe os pratos na ordem italiana, decide a água, toma o café no fim e pede a conta.",
    legend:[[1,"il cameriere","o garçom"],[2,"il menu","o cardápio"],[3,"l'acqua","a água (em garrafa)"],[4,"il primo","o primeiro prato (aqui, massa)"],[5,"il cestino del pane","a cestinha de pão"],[6,"il conto","a conta"]],
    words:[
      {a:"il",w:"cameriere",pt:"garçom (la cameriera: garçonete)",d:"img:waiter"},{a:"il",w:"tavolo",pt:"mesa",d:"img:table"},{a:"la",w:"prenotazione",pt:"reserva",d:""},{a:"il",w:"menu",pt:"cardápio",d:"img:menu"},
      {a:"l'",w:"antipasto",pt:"entrada (antes do primeiro prato)",d:""},{a:"il",w:"primo",pt:"primeiro prato: massa, risoto ou sopa",d:"img:pasta"},{a:"il",w:"secondo",pt:"segundo prato: carne ou peixe, sem acompanhamento",d:"img:meat"},{a:"il",w:"contorno",pt:"acompanhamento, pedido à parte (salada, legumes)",d:"img:salad"},
      {a:"il",w:"dolce",pt:"sobremesa (e também «doce»)",d:"img:dessert"},{a:"il",w:"piatto",pt:"prato",d:"img:plate"},{a:"la",w:"forchetta",pt:"garfo",d:"img:fork"},{a:"il",w:"coperto",pt:"taxa fixa por pessoa à mesa",d:""},
      {a:"il",w:"conto",pt:"conta",d:"img:receipt"},{a:"",w:"frizzante",pt:"com gás (a água); «naturale» é sem gás",d:"img:water"}
    ],
    srcW:"Cameriere, tavolo, prenotazione, menu, piatto, forchetta, conto e dolce já estão no vocabulário do app. O sentido de antipasto, primo, secondo, contorno e coperto segue o Italy Handbook e o The Local Italy (páginas abertas em 06/12/2026). Gênero de antipasto, primo, secondo, contorno e coperto: de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno, un tavolo per due, per favore.","Bom dia, uma mesa para dois, por favor.","Ao chegar, para pedir uma mesa."],
      ["Ho prenotato a nome Silva.","Fiz uma reserva no nome de Silva.","Quando você reservou antes."],
      ["Come primo, gli spaghetti al pomodoro.","De primeiro prato, o espaguete ao sugo.","Para pedir o primeiro prato."],
      ["Come secondo, il pollo, con un contorno di patate.","De segundo, o frango, com acompanhamento de batatas.","Para pedir o segundo prato e o acompanhamento."],
      ["Cosa mi consiglia?","O que o senhor me recomenda?","Quando não sabe o que escolher."],
      ["Acqua naturale, per favore.","Água sem gás, por favor.","Quando perguntam que água você quer."],
      ["Sono allergico alle noci.","Sou alérgico a nozes.","Para avisar de uma alergia (mulher diz «allergica»)."],
      ["Un caffè, per favore.","Um café, por favor.","Depois da sobremesa."],
      ["Possiamo avere il conto?","Pode nos trazer a conta?","Quando quiser pagar: em geral a conta só vem se você pedir."]
    ],
    dlg:[
      ["s","Buongiorno! Avete prenotato?","Bom dia! Vocês têm reserva?"],
      ["c","No. Un tavolo per uno, per favore.","Não. Uma mesa para um, por favor."],
      ["s","Prego, si accomodi. Ecco il menu. Acqua naturale o frizzante?","Por favor, sente-se. Aqui está o cardápio. Água sem gás ou com gás?"],
      ["c","Naturale, grazie.","Sem gás, obrigado."],
      ["s","Cosa le porto?","O que lhe trago?"],
      ["c","Come primo, gli spaghetti al pomodoro. Cosa mi consiglia come secondo?","De primeiro, o espaguete ao sugo. O que o senhor me recomenda de segundo?"],
      ["s","Oggi abbiamo il saltimbocca alla romana, molto buono.","Hoje temos saltimbocca à romana, muito bom."],
      ["c","Va bene, il saltimbocca, con un contorno di insalata.","Está bem, o saltimbocca, com um acompanhamento de salada."],
      ["s","Tutto bene? Un dolce, un caffè?","Tudo bem? Uma sobremesa, um café?"],
      ["c","Un caffè, grazie. E possiamo avere il conto?","Um café, obrigado. E pode trazer a conta?"]
    ],
    srcP:"Frases e diálogo: escritos por Claude. «Acqua naturale o frizzante?» segue o Italy Handbook e «Possiamo avere il conto?» segue o The Local Italy (páginas abertas em 06/12/2026).",
    care:[
      {t:"Primo e secondo não são entrada e prato principal.",x:"A ordem tradicional é antipasto (entrada), primo (massa, risoto ou sopa), secondo (carne ou peixe, que vem sozinho), contorno (acompanhamento pedido à parte) e dolce (sobremesa). Não é preciso pedir tudo: só um primo e um contorno no almoço é normal.",s:SRC_IHB},
      {t:"A conta não vem sozinha.",x:"Na maioria dos lugares, o garçom só traz a conta quando você pede, e ficar à mesa depois de comer é normal. Peça: «Possiamo avere il conto?».",s:SRC_TLC},
      {t:"Cappuccino é de manhã.",x:"Depois da refeição, o costume é um café expresso, servido depois da sobremesa. O cappuccino é visto como bebida do café da manhã; muitos lugares servem assim mesmo, mas ele marca você como turista.",s:SRC_IHB}
    ],
    cult:[
      {t:"O «coperto»",x:"Muitos restaurantes cobram o «coperto», uma taxa fixa por pessoa sentada à mesa (em geral de 2 a 4 euros). No Lazio, a região de Roma, uma lei regional de 2006 a proíbe, e ela às vezes aparece como cobrança de pão ou de serviço.",s:SRC_TLC},
      {t:"Gorjeta",x:"A gorjeta é opcional: os garçons recebem salário, e muitos italianos só dão gorjeta quando o serviço foi excelente. Se a conta não tem «servizio», deixar 1 ou 2 euros por pessoa é uma opção.",s:SRC_TLC},
      {t:"Água de garrafa",x:"O garçom costuma perguntar «naturale o frizzante?». A água vem em garrafa fechada e é cobrada; água da torneira em geral só vem se você pedir, e nem sempre.",s:SRC_IHB}
    ],
    ex:[
      {t:"ver",d:"img:pasta",o:["il primo","il secondo","il contorno","il conto"],why:"Massa é um «primo», o primeiro prato.",fr:"il primo",pt:"o primeiro prato"},
      {t:"ver",d:"img:receipt",o:["il conto","il menu","il coperto","il tavolo"],why:"É a conta.",fr:"il conto",pt:"a conta"},
      {t:"situacao",q:"O garçom pergunta «Acqua naturale o frizzante?». Você quer água sem gás. O que responde?",o:["Naturale, grazie.","Frizzante, grazie.","Il conto, grazie.","Un caffè, grazie."],why:"«Naturale» é sem gás; «frizzante» é com gás.",fr:"Naturale, grazie.",pt:"Sem gás, obrigado(a).",src:SRC_IHB},
      {t:"lacuna",h:"Você quer pedir a conta.",s:"Possiamo avere il ___?",o:["conto","coperto","contorno","cameriere"],why:"«Il conto» é a conta. «Coperto» é a taxa por pessoa.",fr:"Possiamo avere il conto?",pt:"Pode nos trazer a conta?"},
      {t:"ordenar",s:"Un tavolo per due, per favore.",why:"Primeiro o que você quer (uma mesa), depois para quantos, e por fim «per favore».",pt:"Uma mesa para dois, por favor."},
      {t:"situacao",q:"Você pediu bife (secondo) e quer batatas junto. O que pede?",o:["Un contorno di patate.","Un primo di patate.","Un coperto di patate.","Un antipasto di patate."],why:"O secondo vem sozinho; o acompanhamento é o «contorno», pedido à parte.",fr:"Un contorno di patate.",pt:"Um acompanhamento de batatas.",src:SRC_IHB},
      {t:"cultura",q:"Você terminou de comer há meia hora e a conta não chegou. O que isso quer dizer?",o:["Nada demais: na Itália a conta em geral só vem quando você pede.","Que esqueceram de você.","Que a refeição é de graça.","Que você precisa ir ao caixa sem falar nada."],why:"Ficar à mesa é normal; peça «Possiamo avere il conto?».",src:SRC_TLC},
      {t:"cultura",q:"O que é o «coperto»?",o:["Uma taxa fixa por pessoa sentada à mesa.","A gorjeta obrigatória.","O prato do dia.","A sobremesa da casa."],why:"É uma cobrança fixa por pessoa; no Lazio (Roma) é proibida por lei regional desde 2006.",src:SRC_TLC}
    ]
  },{
    id:"mercato",t:"Al mercato",pt:"Na feira",who:"Fruttivendola",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-mercato",alt:"Ilustração em aquarela: uma feira numa pracinha de Roma, com guarda-sóis brancos e prédios ocre de janelas verdes; a feirante põe laranjas num saco de papel ao lado de uma balança; caixotes de tomates, abobrinhas, laranjas, limões, alcachofras e manjericão; um cliente com sacola de pano",pins:[[31,52],[16,52],[13,74],[31,68],[40,77],[51,78]],
    intro:"De manhã, você vai à feira da praça: espera a sua vez, pede frutas e verduras por peso e paga, sem pegar nada com as mãos.",
    legend:[[1,"la fruttivendola","a feirante (de frutas e verduras)"],[2,"la bilancia","a balança"],[3,"i pomodori","os tomates"],[4,"le arance","as laranjas"],[5,"i limoni","os limões"],[6,"la borsa di stoffa","a sacola de pano"]],
    words:[
      {a:"il",w:"mercato",pt:"feira, mercado",d:"img:market"},{a:"il",w:"fruttivendolo",pt:"feirante de frutas e verduras (la fruttivendola, se é mulher)",d:""},{a:"il",w:"pomodoro",pt:"tomate",d:"img:tomato"},{a:"l'",w:"arancia",pt:"laranja",d:"img:orange"},
      {a:"il",w:"limone",pt:"limão (o siciliano, amarelo)",d:"img:lemon"},{a:"la",w:"zucchina",pt:"abobrinha",d:""},{a:"il",w:"carciofo",pt:"alcachofra",d:""},{a:"il",w:"basilico",pt:"manjericão",d:""},
      {a:"la",w:"frutta",pt:"fruta (as frutas, em geral)",d:"img:fruit"},{a:"la",w:"verdura",pt:"verdura, legumes",d:""},{a:"il",w:"chilo",pt:"quilo",d:""},{a:"l'",w:"etto",pt:"cem gramas",d:""},
      {a:"la",w:"borsa",pt:"sacola, bolsa",d:"img:bag"},{a:"",w:"maturo",pt:"maduro (matura, no feminino)",d:""}
    ],
    srcW:"Mercato, frutta, verdura e prezzo já estão no vocabulário do app. «Etto» (um décimo de quilo) segue o Italylogue (página aberta em 06/12/2026). Gênero de fruttivendolo, pomodoro, arancia, limone, zucchina, carciofo, basilico, chilo, etto e borsa: de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno!","Bom dia!","Ao chegar à banca."],
      ["Un chilo di pomodori, per favore.","Um quilo de tomates, por favor.","Para pedir por peso."],
      ["Mezzo chilo di arance, per favore.","Meio quilo de laranjas, por favor.","Meio quilo são 500 gramas."],
      ["Due etti di olive, per favore.","Duzentos gramas de azeitonas, por favor.","Um «etto» são 100 gramas."],
      ["Tre limoni, per favore.","Três limões, por favor.","Para pedir por unidade."],
      ["Quanto costano i carciofi?","Quanto custam as alcachofras?","Para saber o preço."],
      ["Sono maturi?","Estão maduros?","Para saber se estão bons para comer."],
      ["Basta così, grazie.","É só isso, obrigado(a).","Quando não quer mais nada."],
      ["Ho la mia borsa, grazie.","Tenho minha sacola, obrigado(a).","Quando não precisa de saco."]
    ],
    dlg:[
      ["c","Buongiorno!","Bom dia!"],
      ["s","Buongiorno! Cosa le do?","Bom dia! O que vai ser?"],
      ["c","Un chilo di pomodori, per favore.","Um quilo de tomates, por favor."],
      ["s","Ecco. Altro?","Aqui estão. Mais alguma coisa?"],
      ["c","Mezzo chilo di arance. Sono dolci?","Meio quilo de laranjas. Estão doces?"],
      ["s","Dolcissime, vengono dalla Sicilia.","Docíssimas, vêm da Sicília."],
      ["c","Benissimo. E tre limoni, per favore.","Ótimo. E três limões, por favor."],
      ["s","Altro?","Mais alguma coisa?"],
      ["c","No, basta così, grazie. Quant'è?","Não, é só isso, obrigado. Quanto é?"],
      ["s","Sei euro e venti. Grazie, buona giornata!","Seis euros e vinte. Obrigada, tenha um bom dia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Não toque nas frutas.",x:"Na feira, diga à feirante o que você quer: em geral é ela quem escolhe e pega. Pegar as frutas antes de pagar é malvisto.",s:SRC_ILG+" "+SRC_WIR},
      {t:"«Un etto» são 100 gramas.",x:"Um «etto» é um décimo de quilo, ou seja, 100 g. «Due etti» são 200 g. É muito usado para azeitonas, queijos e frios.",s:SRC_ILG},
      {t:"Não pechinche a comida.",x:"Na banca de comida, pague o preço marcado; o feirante pode arredondar a conta. Pechinchar é mais aceito nas bancas de roupas.",s:SRC_ILG}
    ],
    cult:[
      {t:"Dia de feira",x:"As cidades pequenas costumam ter feira uma vez por semana; as grandes têm vários dias de feira, em bairros diferentes.",s:SRC_ILG},
      {t:"Fila comprida, boa banca",x:"Uma fila longa numa banca costuma ser sinal de que ali estão os melhores produtos.",s:SRC_ILG},
      {t:"Leve sua sacola",x:"Vale levar uma sacola de pano ou uma mochila. Os saquinhos de papel ou de plástico para cada produto são dados de graça pelos feirantes.",s:SRC_ILG}
    ],
    ex:[
      {t:"ver",d:"img:lemon",o:["il limone","l'arancia","il pomodoro","il carciofo"],why:"É um limão: «il limone».",fr:"il limone",pt:"o limão"},
      {t:"ver",d:"img:orange",o:["l'arancia","il limone","la zucchina","il basilico"],why:"É uma laranja: «l'arancia».",fr:"l'arancia",pt:"a laranja"},
      {t:"situacao",q:"Você quer 200 gramas de azeitonas. O que pede?",o:["Due etti di olive, per favore.","Due chili di olive, per favore.","Un etto di olive, per favore.","Mezzo chilo di olive, per favore."],why:"Um «etto» são 100 g; então 200 g são «due etti».",fr:"Due etti di olive, per favore.",pt:"Duzentos gramas de azeitonas, por favor.",src:SRC_ILG},
      {t:"lacuna",h:"A feirante pergunta «Altro?» e você não quer mais nada.",s:"No, basta ___, grazie.",o:["così","bene","tutto","poco"],why:"«Basta così» quer dizer «é só isso».",fr:"No, basta così, grazie.",pt:"Não, é só isso, obrigado(a)."},
      {t:"ordenar",s:"Un chilo di pomodori, per favore.",why:"Primeiro a quantidade, depois «di» e o que você quer, e por fim «per favore».",pt:"Um quilo de tomates, por favor."},
      {t:"situacao",q:"Você quer saber se os tomates estão bons para comer hoje. O que pergunta?",o:["Sono maturi?","Quant'è?","Basta così.","Ho la mia borsa."],why:"«Maturo» é maduro: «Sono maturi?» = «Estão maduros?».",fr:"Sono maturi?",pt:"Estão maduros?"},
      {t:"cultura",q:"Na banca de frutas, você vê os pêssegos que quer. O que faz?",o:["Pede à feirante, que escolhe e põe no saco.","Pega você mesmo(a) e aperta para ver se estão maduros.","Leva e paga depois.","Pede desconto antes."],why:"Na feira, quem pega as frutas é o feirante; tocar antes de pagar é malvisto.",src:SRC_ILG},
      {t:"cultura",q:"Na feira, a conta das frutas deu 6,20 euros. Você deve pechinchar?",o:["Não: na comida se paga o preço marcado.","Sim, sempre pela metade.","Sim, é falta de educação não pechinchar.","Só se pagar com cartão."],why:"Pechinchar é mais aceito em bancas de roupas, não nas de comida.",src:SRC_ILG}
    ]
  },{
    id:"stazione",t:"In stazione",pt:"Na estação de trem",who:"Ferroviere",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-stazione",alt:"Ilustração em aquarela: a plataforma de uma estação de trem italiana antiga, com arcos, paredes ocre e teto de ferro e vidro; um relógio redondo preso à parede; uma viajante de mochila e mala de rodinhas, com uma prótese na perna, conversa com um ferroviário de uniforme azul-escuro e quepe, que aponta para a plataforma; à esquerda, um banco de madeira e uma oliveira num vaso; à direita, um trem regional vermelho e branco e uma máquina verde de validar bilhetes",pins:[[35,22],[43,62],[33,72],[88,50],[22,72],[82,66]],
    intro:"Você está numa estação de trem italiana de manhã. Pergunta as horas, a que horas sai o trem para Florença e de qual plataforma, e aprende a dizer os dias.",
    legend:[[1,"l'orologio","o relógio"],[2,"il ferroviere","o ferroviário (funcionário da estação)"],[3,"la viaggiatrice","a viajante"],[4,"il treno","o trem"],[5,"la panchina","o banco"],[6,"l'obliteratrice","a máquina de validar o bilhete"]],
    words:[
      {a:"la",w:"stazione",pt:"estação",d:"img:station"},{a:"il",w:"treno",pt:"trem",d:"img:train"},{a:"il",w:"biglietto",pt:"bilhete, passagem",d:"img:ticket"},{a:"la",w:"valigia",pt:"mala",d:"img:suitcase"},
      {a:"il",w:"binario",pt:"plataforma, linha (onde o trem para)",d:""},{a:"l'",w:"orologio",pt:"relógio",d:"img:clock"},{a:"l'",w:"ora",pt:"hora",d:""},{a:"il",w:"minuto",pt:"minuto",d:""},
      {a:"il",w:"quarto",pt:"quarto (15 minutos)",d:""},{a:"",w:"oggi",pt:"hoje",d:""},{a:"",w:"domani",pt:"amanhã",d:""},{a:"la",w:"mattina",pt:"manhã",d:"img:sun"},
      {a:"la",w:"sera",pt:"noite (o começo da noite)",d:"img:moon"},{a:"la",w:"settimana",pt:"semana",d:""}
    ],
    srcW:"Stazione, treno, biglietto, valigia, ora, oggi, domani, mattina, sera e settimana já estão no vocabulário do app. Gênero e tradução de binario, orologio, minuto e quarto: de Claude, sem fonte conferida.",
    phrases:[
      ["Che ore sono?","Que horas são?","Para perguntar as horas."],
      ["Sono le nove.","São nove horas.","Com o artigo «le» antes do número."],
      ["Sono le nove e un quarto.","São nove e quinze.","«Un quarto» = quinze minutos."],
      ["Sono le nove e mezza.","São nove e meia.","«Mezza» = meia."],
      ["Sono le dieci meno cinque.","São cinco para as dez.","«Meno» = menos: dez menos cinco."],
      ["È l'una.","É uma hora.","Com uma hora o verbo fica no singular: «è»."],
      ["A che ora parte il treno per Firenze?","A que horas sai o trem para Florença?","Para saber o horário de saída."],
      ["Da quale binario parte?","De qual plataforma ele sai?","Para saber onde embarcar."],
      ["Che giorno è oggi?","Que dia é hoje?","Resposta: «Oggi è lunedì.» (Hoje é segunda.)"]
    ],
    dlg:[
      ["c","Scusi, che ore sono?","Com licença, que horas são?"],
      ["s","Sono le dieci meno cinque.","São cinco para as dez."],
      ["c","Grazie. A che ora parte il treno per Firenze?","Obrigada. A que horas sai o trem para Florença?"],
      ["s","Alle dieci e un quarto.","Às dez e quinze."],
      ["c","Da quale binario?","De qual plataforma?"],
      ["s","Dal binario tre.","Da plataforma três."],
      ["c","E a che ora arriva a Firenze?","E a que horas chega a Florença?"],
      ["s","A mezzogiorno e mezzo.","Ao meio-dia e meia."],
      ["c","Perfetto, grazie mille!","Perfeito, muito obrigada!"],
      ["s","Prego. Buon viaggio!","De nada. Boa viagem!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"No papel, as horas vão até 24.",x:"O horário oficial é sempre escrito no relógio de 24 horas, com ponto ou dois-pontos: 14.05 ou 14:05. A vírgula (14,05) é comum, mas considerada errada.",s:SRC_DTI},
      {t:"Na conversa, «le tre», sem a.m./p.m.",x:"Falando, o mais comum é o relógio de 12 horas, porque o de 24 soa muito formal. A hora vem com o artigo: «le tre e diciotto» (três e dezoito). Nunca se usa a.m. ou p.m.",s:SRC_DTI},
      {t:"Guarde o bilhete até sair.",x:"A Trenitalia pede que você tenha um bilhete válido e o guarde até sair da estação de chegada.",s:SRC_TRN}
    ],
    cult:[
      {t:"A semana começa na segunda",x:"Na Itália, o primeiro dia da semana é a segunda-feira (lunedì); para a Igreja, é o domingo.",s:SRC_DTI},
      {t:"Dias com letra minúscula",x:"Os dias da semana e os meses são escritos com letra minúscula, porque não são nomes próprios: «martedì 2 giugno».",s:SRC_DTI},
      {t:"Bilhete digital sem check-in",x:"Desde 21/09/2024, o bilhete regional digital da Trenitalia (site ou app) é validado sozinho no horário de partida; o bilhete de papel continua existindo.",s:SRC_BAL}
    ],
    ex:[
      {t:"ver",d:"img:clock",o:["l'orologio","il biglietto","il treno","la valigia"],why:"É um relógio: «l'orologio».",fr:"l'orologio",pt:"o relógio"},
      {t:"ver",d:"img:ticket",o:["il biglietto","il binario","la stazione","l'ora"],why:"É um bilhete: «il biglietto».",fr:"il biglietto",pt:"o bilhete"},
      {t:"situacao",q:"O relógio marca 9h30. Como você diz?",o:["Sono le nove e mezza.","Sono le nove e un quarto.","Sono le dieci meno un quarto.","È l'una."],why:"«E mezza» é «e meia»; «e un quarto» seria 9h15.",fr:"Sono le nove e mezza.",pt:"São nove e meia."},
      {t:"lacuna",h:"O relógio marca 9h55.",s:"Sono le dieci ___ cinque.",o:["meno","e","quarto","mezza"],why:"Em italiano se diz «dez menos cinco»: «le dieci meno cinque».",fr:"Sono le dieci meno cinque.",pt:"São cinco para as dez."},
      {t:"ordenar",s:"A che ora parte il treno?",why:"Começa com «A che ora» (a que horas), depois o verbo e o trem.",pt:"A que horas sai o trem?"},
      {t:"situacao",q:"Você quer saber de onde sai o trem. O que pergunta?",o:["Da quale binario parte?","Che ore sono?","Che giorno è oggi?","Quanto costa?"],why:"«Binario» é a plataforma onde o trem para.",fr:"Da quale binario parte?",pt:"De qual plataforma ele sai?"},
      {t:"cultura",q:"Como um italiano escreve o horário de duas e cinco da tarde num documento?",o:["14.05 ou 14:05","2.05 p.m.","2,05 pm","14h05m"],why:"O horário oficial usa o relógio de 24 horas, com ponto ou dois-pontos; a.m. e p.m. não são usados.",src:SRC_DTI},
      {t:"cultura",q:"Como se escreve «terça-feira» numa data em italiano?",o:["martedì, com minúscula","Martedì, sempre com maiúscula","MARTEDÌ","Mar."],why:"Dias e meses vão em minúscula: não são nomes próprios.",src:SRC_DTI}
    ]
  },{
    id:"negozio",t:"In negozio",pt:"Na loja de roupas",who:"Commessa",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-negozio",alt:"Ilustração em aquarela: uma loja de roupas elegante em Milão, com teto abobadado, piso de terracota e uma janela em arco para uma rua de prédios amarelos; um rapaz experimenta um paletó azul-marinho diante de um espelho alto enquanto a vendedora mostra uma camisa branca; ao redor, uma arara de casacos, prateleiras com suéteres e jeans dobrados, uma mesa com gravatas e cintos, sapatos e botas num banco baixo, o provador com cortina e o balcão com a maquininha de cartão e uma sacola de papel",pins:[[47,47],[56,58],[34,30],[25,78],[44,90],[85,30]],
    intro:"Você entra numa loja de roupas em Milão. A vendedora oferece ajuda, você diz o que procura e o seu tamanho, experimenta no provador e paga.",
    legend:[[1,"la giacca","o paletó"],[2,"la camicia","a camisa"],[3,"lo specchio","o espelho"],[4,"la cravatta","a gravata"],[5,"le scarpe","os sapatos"],[6,"il camerino","o provador"]],
    words:[
      {a:"la",w:"giacca",pt:"paletó, jaqueta",d:""},{a:"la",w:"camicia",pt:"camisa",d:"img:shirt"},{a:"il",w:"cappotto",pt:"casaco",d:"img:coat"},{a:"il",w:"vestito",pt:"vestido",d:"img:dress"},
      {a:"la",w:"gonna",pt:"saia",d:"img:skirt"},{a:"i",w:"pantaloni",pt:"calça",d:"img:trousers"},{a:"la",w:"cravatta",pt:"gravata",d:"img:tie"},{a:"la",w:"cintura",pt:"cinto",d:"img:belt"},
      {a:"la",w:"scarpa",pt:"sapato",d:"img:shoe"},{a:"lo",w:"stivale",pt:"bota",d:"img:boots"},{a:"lo",w:"specchio",pt:"espelho",d:"img:mirror"},{a:"il",w:"camerino",pt:"provador",d:""},
      {a:"la",w:"taglia",pt:"tamanho (de roupa)",d:""},{a:"lo",w:"scontrino",pt:"recibo, cupom do caixa",d:"img:receipt"}
    ],
    srcW:"Giacca, camicia, cappotto, vestito, gonna, pantaloni, scarpa e scontrino já estão no vocabulário do app. Gênero e tradução de cravatta, cintura, stivale, specchio, camerino e taglia: de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno, posso aiutarla?","Bom dia, posso ajudar?","O que a vendedora diz quando você entra (com «Lei», o tratamento formal)."],
      ["Sto solo guardando, grazie.","Só estou olhando, obrigado(a).","Quando ainda não quer comprar nada."],
      ["Cerco una giacca.","Estou procurando um paletó.","Para dizer o que você quer."],
      ["Ce l'ha in blu?","Tem em azul?","Para pedir outra cor."],
      ["Che taglia porta?","Que tamanho você usa?","A vendedora pergunta o seu tamanho."],
      ["Porto la 48.","Uso 48.","Para dizer o seu tamanho: «porto la» + número."],
      ["Posso provarla?","Posso experimentar?","«-la» porque «giacca» é feminino; para «cappotto», «posso provarlo?»."],
      ["È un po' stretta.","Está um pouco apertada.","Ou «un po' larga»: um pouco larga."],
      ["La prendo.","Vou levar.","Quando decide comprar («lo prendo» para palavra masculina)."]
    ],
    dlg:[
      ["s","Buongiorno, posso aiutarla?","Bom dia, posso ajudar?"],
      ["c","Buongiorno! Cerco una giacca blu.","Bom dia! Estou procurando um paletó azul."],
      ["s","Che taglia porta?","Que tamanho você usa?"],
      ["c","La 48, credo. Posso provarla?","O 48, acho. Posso experimentar?"],
      ["s","Certo, il camerino è lì.","Claro, o provador é ali."],
      ["c","È un po' stretta. Ce l'ha nella 50?","Está um pouco apertado. Tem no 50?"],
      ["s","Sì, eccola. E con questa camicia bianca?","Sim, aqui está. E com esta camisa branca?"],
      ["c","Sta bene! Prendo tutte e due.","Fica bem! Vou levar as duas."],
      ["s","Perfetto. Paga con la carta?","Perfeito. Vai pagar com cartão?"],
      ["c","Sì. Grazie, arrivederci!","Sim. Obrigado, até logo!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Troca não é obrigatória.",x:"Se a peça não tem defeito e só não serviu, não existe lei que obrigue a loja a aceitar a devolução: depende da política de cada loja.",s:SRC_ALC},
      {t:"Mas o que a loja promete vale.",x:"Se a loja anuncia a troca (num cartaz ou no recibo), ela tem de cumprir. Nos saldi, algumas lojas não trocam peças com desconto.",s:SRC_ALC},
      {t:"Com defeito, a garantia vale sempre.",x:"Se a peça tem defeito, a garantia legal vale mesmo na liquidação: conserto, troca ou, em alguns casos, reembolso. Guarde o «scontrino».",s:SRC_ALC}
    ],
    cult:[
      {t:"Liquidação marcada pela região",x:"Na Lombardia (a região de Milão), os «saldi» de inverno começam no primeiro dia útil antes da Epifania (em 2027, terça, 5 de janeiro) e duram no máximo 60 dias; os de verão começam no primeiro sábado de julho.",s:SRC_LOM},
      {t:"Nada de promoção antes",x:"Na Lombardia, nos 30 dias antes dos saldi de inverno a loja não pode fazer vendas promocionais.",s:SRC_LOM},
      {t:"A etiqueta mostra o desconto",x:"Nos saldi, ao lado da peça é obrigatório mostrar o preço inicial e a porcentagem de desconto; mostrar o preço final é opcional.",s:SRC_LOM}
    ],
    ex:[
      {t:"ver",d:"img:tie",o:["la cravatta","la cintura","la camicia","la gonna"],why:"É uma gravata: «la cravatta».",fr:"la cravatta",pt:"a gravata"},
      {t:"ver",d:"img:mirror",o:["lo specchio","lo stivale","il camerino","lo scontrino"],why:"É um espelho: «lo specchio».",fr:"lo specchio",pt:"o espelho"},
      {t:"situacao",q:"Você quer vestir o paletó antes de comprar. O que diz?",o:["Posso provarla?","La prendo.","Sto solo guardando, grazie.","Paga con la carta?"],why:"«Provare» é experimentar; «-la» se refere a «la giacca».",fr:"Posso provarla?",pt:"Posso experimentar?"},
      {t:"lacuna",h:"A vendedora quer saber o seu tamanho.",s:"Che ___ porta?",o:["taglia","ora","carta","stazione"],why:"«Taglia» é o tamanho da roupa.",fr:"Che taglia porta?",pt:"Que tamanho você usa?"},
      {t:"ordenar",s:"Ce l'ha in blu?",why:"«Ce l'ha» (tem) e depois «in» + a cor.",pt:"Tem em azul?"},
      {t:"situacao",q:"Você entrou só para dar uma olhada. A vendedora pergunta se pode ajudar. O que responde?",o:["Sto solo guardando, grazie.","Porto la 48.","La prendo.","È un po' stretta."],why:"«Sto solo guardando» é «só estou olhando».",fr:"Sto solo guardando, grazie.",pt:"Só estou olhando, obrigado(a)."},
      {t:"cultura",q:"O paletó não tem defeito, mas não ficou bom. A loja é obrigada a trocar?",o:["Não: depende da política da loja (mas, se ela anunciou a troca, tem de cumprir).","Sim, sempre em até 14 dias.","Sim, mas só nos saldi.","Só se você pagou com cartão."],why:"Sem defeito, não há lei que obrigue a loja física a aceitar a devolução.",src:SRC_ALC},
      {t:"cultura",q:"Nos saldi da Lombardia, o que a etiqueta precisa mostrar?",o:["O preço inicial e a porcentagem de desconto.","Só o preço final.","Nada: a etiqueta é opcional.","O preço em liras."],why:"É obrigatório mostrar o preço inicial e a porcentagem; o preço final é opcional.",src:SRC_LOM}
    ]
  },{
    id:"metro",t:"In metro",pt:"No metrô",who:"Signora",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-metro",alt:"Ilustração em aquarela: a plataforma de uma estação do metrô de Roma, com paredes cor de travertino; um trem vermelho e prateado está parado com as portas abertas; um rapaz de mochila, com um mapa dobrado na mão, pede informação a uma senhora de óculos escuros na cabeça, que aponta para o caminho; ao fundo, um mapa com três linhas na parede, uma máquina de bilhetes, uma banca de revistas, um relógio pendurado, a escada rolante e um senhor lendo jornal num banco",pins:[[16,32],[66,22],[74,60],[84,36],[95,25],[95,73]],
    intro:"Você está na estação Termini, em Roma, e quer ir aos Museus do Vaticano. Pergunta a uma senhora qual linha pegar, onde descer e onde comprar o bilhete.",
    legend:[[1,"la metro","o metrô"],[2,"la mappa","o mapa (das linhas)"],[3,"la macchinetta","a máquina de bilhetes"],[4,"l'edicola","a banca de jornais"],[5,"la scala mobile","a escada rolante"],[6,"la panchina","o banco"]],
    words:[
      {a:"la",w:"metro",pt:"metrô",d:"img:subway"},{a:"la",w:"stazione",pt:"estação",d:"img:station"},{a:"il",w:"biglietto",pt:"bilhete",d:"img:ticket"},{a:"la",w:"mappa",pt:"mapa",d:"img:map"},
      {a:"la",w:"linea",pt:"linha",d:""},{a:"la",w:"banchina",pt:"plataforma",d:""},{a:"la",w:"direzione",pt:"sentido, direção",d:"img:arrow"},{a:"la",w:"fermata",pt:"parada",d:""},
      {a:"l'",w:"uscita",pt:"saída",d:"img:door"},{a:"la",w:"scala",pt:"escada",d:"img:stairs"},{a:"l'",w:"edicola",pt:"banca de jornais",d:"img:newspaper"},{a:"la",w:"panchina",pt:"banco (de sentar)",d:"img:bench"},
      {a:"l'",w:"orologio",pt:"relógio",d:"img:clock"},{a:"il",w:"treno",pt:"trem",d:"img:train"}
    ],
    srcW:"Metro, stazione, biglietto, mappa e treno já estão no vocabulário do app. Gênero e tradução de linea, banchina, direzione, fermata, uscita, scala, edicola, panchina e orologio: de Claude, sem fonte conferida.",
    phrases:[
      ["Scusi, per andare ai Musei Vaticani?","Com licença, para ir aos Museus do Vaticano?","Para pedir o caminho («scusi» é o formal)."],
      ["Prenda la linea A.","Pegue a linha A.","As linhas do metrô de Roma têm letras."],
      ["Direzione Battistini.","Sentido Battistini.","O sentido é dado pelo nome da última estação."],
      ["Scenda a Ottaviano.","Desça em Ottaviano.","«Scendere» = descer do trem."],
      ["Deve cambiare a Termini.","Precisa trocar de linha em Termini.","Termini é onde as linhas A e B se cruzam."],
      ["È diretta.","É direto.","Quando não precisa trocar de linha."],
      ["Quante fermate sono?","São quantas paradas?","Para saber se é perto."],
      ["Dov'è l'uscita?","Onde é a saída?","Para sair da estação."],
      ["Dove compro il biglietto?","Onde compro o bilhete?","Antes de passar pela catraca."]
    ],
    dlg:[
      ["c","Scusi, signora. Per andare ai Musei Vaticani?","Com licença, senhora. Para ir aos Museus do Vaticano?"],
      ["s","Prenda la linea A, direzione Battistini.","Pegue a linha A, sentido Battistini."],
      ["c","Quante fermate sono?","São quantas paradas?"],
      ["s","Sei fermate. Scenda a Ottaviano.","Seis paradas. Desça em Ottaviano."],
      ["c","Devo cambiare?","Preciso trocar de linha?"],
      ["s","No, è diretta. Ha già il biglietto?","Não, é direto. Você já tem o bilhete?"],
      ["c","No. Dove lo compro?","Não. Onde eu compro?"],
      ["s","Alla macchinetta, lì, o in tabaccheria.","Na máquina, ali, ou na tabacaria."],
      ["c","Grazie mille, signora!","Muito obrigado, senhora!"],
      ["s","Prego. Buona visita!","De nada. Boa visita!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"100 minutos, mas uma viagem de metrô.",x:"O bilhete simples de Roma (BIT) vale 100 minutos depois da primeira validação, em ônibus, bonde e metrô; no metrô, vale para uma única viagem (pode trocar de linha nela).",s:SRC_ATB},
      {t:"Valide e guarde.",x:"Valide o bilhete no começo e de novo ao trocar de veículo ou entrar no metrô. Guarde-o até o fim da viagem: na fiscalização, mostra-se com um documento.",s:SRC_ATB},
      {t:"Onde comprar.",x:"Em tabacarias e bancas autorizadas, nas máquinas das estações, nos guichês da ATAC ou pelo celular. Também dá para passar o cartão de crédito ou débito por aproximação direto na catraca do metrô.",s:SRC_ATS}
    ],
    cult:[
      {t:"O mais antigo da Itália",x:"O metrô de Roma começou a funcionar em 1955, com a linha que hoje se chama B: é o mais antigo do país. As letras A e B só vieram quando a segunda linha abriu.",s:SRC_WRM},
      {t:"Três linhas e uma ramificação",x:"A (laranja), B (azul, com a ramificação B1) e C (verde).",s:SRC_WRM},
      {t:"Ruínas no caminho",x:"Construir metrô em Roma é lento porque as obras encontram achados arqueológicos com frequência.",s:SRC_WRM}
    ],
    ex:[
      {t:"ver",d:"img:subway",o:["la metro","la panchina","la mappa","l'edicola"],why:"É o metrô: «la metro» (de «metropolitana»).",fr:"la metro",pt:"o metrô"},
      {t:"ver",d:"img:bench",o:["la panchina","la banchina","la fermata","l'uscita"],why:"É um banco de sentar: «la panchina». Cuidado: «la banchina» é a plataforma.",fr:"la panchina",pt:"o banco"},
      {t:"situacao",q:"Você desceu do trem e quer sair da estação. O que pergunta?",o:["Dov'è l'uscita?","È diretta?","Prenda la linea A.","Direzione Battistini."],why:"«L'uscita» é a saída.",fr:"Dov'è l'uscita?",pt:"Onde é a saída?"},
      {t:"lacuna",h:"A senhora diz em que estação você deve descer.",s:"___ a Ottaviano.",o:["Scenda","Prenda","Compri","Cambi"],why:"«Scenda» (desça) é o imperativo formal de «scendere».",fr:"Scenda a Ottaviano.",pt:"Desça em Ottaviano."},
      {t:"ordenar",s:"Deve cambiare a Termini.",why:"«Deve» (precisa) + «cambiare» (trocar) + «a» + o nome da estação.",pt:"Precisa trocar de linha em Termini."},
      {t:"situacao",q:"Você quer saber se a viagem é longa. O que pergunta?",o:["Quante fermate sono?","Dov'è l'uscita?","Deve cambiare a Termini.","Buona visita!"],why:"«Quante fermate» = quantas paradas.",fr:"Quante fermate sono?",pt:"São quantas paradas?"},
      {t:"cultura",q:"Com um bilhete BIT de 100 minutos, quantas viagens de metrô você pode fazer em Roma?",o:["Uma (trocando de linha nela, se precisar).","Quantas quiser em 100 minutos.","Nenhuma: ele só vale no ônibus.","Duas."],why:"No metrô, o BIT vale para uma única viagem.",src:SRC_ATB},
      {t:"cultura",q:"Por que o metrô de Roma demora tanto para crescer?",o:["Porque as obras encontram muitos achados arqueológicos.","Porque é proibido cavar em Roma.","Porque ninguém usa metrô em Roma.","Porque só funciona no verão."],why:"Os achados arqueológicos frequentes atrasam as obras.",src:SRC_WRM}
    ]
  },{
    id:"albergo",t:"In albergo",pt:"No hotel",who:"Receptionist",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-albergo",alt:"Ilustração em aquarela: a recepção de uma pensão de família em Florença; um jovem de mochila e casaco mostarda entrega o passaporte a uma recepcionista de cabelos grisalhos e cardigã verde, que lhe dá a chave do quarto; atrás dela, um armário de madeira com as chaves penduradas; no balcão, uma campainha de metal e um livro de registro; à esquerda, uma escada de pedra em caracol e um limoeiro num vaso; no chão, uma bolsa de viagem; pela janela em arco, os telhados vermelhos e a cúpula da catedral; num canto, uma mesinha com cappuccino e croissant",pins:[[13,12],[49,6],[40,39],[47,53],[18,70],[82,62]],
    intro:"Você chega a uma pensão de família em Florença. Diz que tem uma reserva, entrega o passaporte, pergunta sobre o café da manhã e em que andar fica o quarto.",
    legend:[[1,"la scala","a escada"],[2,"le chiavi","as chaves"],[3,"il passaporto","o passaporte"],[4,"il campanello","a campainha"],[5,"la borsa da viaggio","a bolsa de viagem"],[6,"la colazione","o café da manhã"]],
    words:[
      {a:"l'",w:"albergo",pt:"hotel",d:"img:hotel"},{a:"la",w:"camera",pt:"quarto",d:"img:bedroom"},{a:"la",w:"chiave",pt:"chave",d:"img:key"},{a:"la",w:"prenotazione",pt:"reserva",d:""},
      {a:"la",w:"notte",pt:"noite",d:"img:moon"},{a:"il",w:"letto",pt:"cama",d:"img:bed"},{a:"la",w:"scala",pt:"escada",d:"img:stairs"},{a:"l'",w:"ascensore",pt:"elevador",d:""},
      {a:"il",w:"piano",pt:"andar",d:""},{a:"la",w:"valigia",pt:"mala",d:"img:suitcase"},{a:"il",w:"passaporto",pt:"passaporte",d:"img:passport"},{a:"la",w:"colazione",pt:"café da manhã",d:"img:coffee"},
      {a:"la",w:"doccia",pt:"chuveiro",d:""},{a:"il",w:"campanello",pt:"campainha",d:"img:bell"}
    ],
    srcW:"Albergo, camera, chiave, prenotazione, notte, letto, scala, valigia e passaporto já estão no vocabulário do app. Gênero e tradução de ascensore, piano, colazione, doccia e campanello: de Claude, sem fonte conferida.",
    phrases:[
      ["Ho una prenotazione a nome Rossi.","Tenho uma reserva em nome de Rossi.","Para fazer o check-in."],
      ["Per quante notti?","Para quantas noites?","A recepcionista pergunta."],
      ["Per due notti.","Para duas noites.","«Notte» é feminino: una notte, due notti."],
      ["Avete una camera doppia?","Vocês têm um quarto duplo?","Quando não tem reserva."],
      ["La colazione è compresa?","O café da manhã está incluído?","«Compresa» = incluída."],
      ["A che ora è la colazione?","A que horas é o café da manhã?","Para saber o horário."],
      ["A che piano è la camera?","Em que andar fica o quarto?","Para saber onde é o quarto."],
      ["Al secondo piano.","No segundo andar.","O térreo é o «piano terra»; os andares se contam acima dele."],
      ["Non c'è acqua calda.","Não tem água quente.","Para reclamar de um problema no quarto."]
    ],
    dlg:[
      ["c","Buonasera! Ho una prenotazione a nome Rossi.","Boa noite! Tenho uma reserva em nome de Rossi."],
      ["s","Buonasera! Per quante notti?","Boa noite! Para quantas noites?"],
      ["c","Per due notti.","Para duas noites."],
      ["s","Perfetto. Mi serve un documento, per favore.","Perfeito. Preciso de um documento, por favor."],
      ["c","Ecco il passaporto. La colazione è compresa?","Aqui está o passaporte. O café da manhã está incluído?"],
      ["s","Sì, è compresa. Dalle sette alle dieci.","Sim, está incluído. Das sete às dez."],
      ["c","A che piano è la camera?","Em que andar fica o quarto?"],
      ["s","Al secondo piano. Mi dispiace, l'ascensore non c'è.","No segundo andar. Sinto muito, não tem elevador."],
      ["c","Non fa niente. Grazie!","Não tem problema. Obrigado!"],
      ["s","Ecco la chiave. Buon soggiorno!","Aqui está a chave. Boa estadia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. «Rossi» é um sobrenome comum na Itália, usado como exemplo.",
    care:[
      {t:"Sem documento, sem quarto.",x:"Na Itália, toda hospedagem precisa enviar os dados dos hóspedes à polícia, pela internet, em até 24 horas depois da chegada, qualquer que seja o tempo de estadia. Por isso o hotel pede o documento no check-in.",s:SRC_TNA},
      {t:"Taxa de turismo à parte.",x:"Em Florença, a «imposta di soggiorno» é cobrada por pessoa e por noite, até 7 noites seguidas; menores de 12 anos não pagam. (perguntas frequentes da prefeitura, de 2023).",s:SRC_FIT},
      {t:"Andares como no Brasil.",x:"O térreo é o «piano terra»; o «primo piano» é o andar logo acima, como no Brasil (nos Estados Unidos o térreo já é o «first floor»).",s:SRC_WST}
    ],
    cult:[
      {t:"O andar nobre",x:"Nos palácios antigos da Itália, o primeiro andar se chama «piano nobile»: era o andar onde moravam os donos nobres.",s:SRC_WST},
      {t:"Reserva por aplicativo",x:"Em Florença, quem reserva pelo Airbnb paga a taxa de turismo já no momento da reserva, pelo próprio site.",s:SRC_FIT},
      {t:"Vale para qualquer hospedagem",x:"O envio dos dados à polícia vale para todo tipo de hospedagem, mesmo para uma noite só.",s:SRC_TNA}
    ],
    ex:[
      {t:"ver",d:"img:key",o:["la chiave","la valigia","la camera","il letto"],why:"É uma chave: «la chiave».",fr:"la chiave",pt:"a chave"},
      {t:"ver",d:"img:bed",o:["il letto","la notte","il piano","la doccia"],why:"É uma cama: «il letto».",fr:"il letto",pt:"a cama"},
      {t:"situacao",q:"Você chega ao hotel e já tem reserva. O que diz?",o:["Ho una prenotazione a nome Rossi.","Per quante notti?","Non c'è acqua calda.","Buon soggiorno!"],why:"«Ho una prenotazione» = tenho uma reserva.",fr:"Ho una prenotazione a nome Rossi.",pt:"Tenho uma reserva em nome de Rossi."},
      {t:"lacuna",h:"Você quer saber se o café da manhã está incluído.",s:"La colazione è ___?",o:["compresa","calda","seconda","quante"],why:"«Compresa» = incluída (feminino, como «colazione»).",fr:"La colazione è compresa?",pt:"O café da manhã está incluído?"},
      {t:"ordenar",s:"A che piano è la camera?",why:"«A che piano» (em que andar) + «è la camera» (fica o quarto).",pt:"Em que andar fica o quarto?"},
      {t:"situacao",q:"No quarto, o chuveiro só sai frio. O que diz na recepção?",o:["Non c'è acqua calda.","La colazione è compresa?","Per due notti.","Al secondo piano."],why:"«Acqua calda» = água quente (cuidado: «caldo» é quente, não frio!).",fr:"Non c'è acqua calda.",pt:"Não tem água quente."},
      {t:"cultura",q:"Por que o hotel italiano pede o seu passaporte no check-in?",o:["Porque precisa enviar os dados dos hóspedes à polícia em até 24 horas.","Para guardar como garantia até você pagar.","Só por costume, não é obrigatório.","Para tirar uma foto para as redes sociais."],why:"A lei obriga as hospedagens a enviar os dados à polícia em até 24 horas da chegada.",src:SRC_TNA},
      {t:"cultura",q:"Em Florença, uma família fica 10 noites num hotel. Por quantas noites paga a taxa de turismo?",o:["Por até 7 noites seguidas.","Pelas 10 noites.","Só pela primeira noite.","Por nenhuma."],why:"A taxa vale até um máximo de 7 noites seguidas.",src:SRC_FIT}
    ]
  },{
    id:"strada",t:"Chiedere la strada",pt:"Pedir informação na rua",who:"Passante",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-strada",alt:"Ilustração em aquarela: uma pracinha de Roma numa tarde de sol; um turista de camisa clara e câmera no ombro segura um mapa aberto enquanto uma senhora de vestido florido e sacola de compras aponta o caminho; em volta, uma fonte redonda de pedra com um jato de água, um café com toldo e mesinhas de palha, prédios ocre e cor de terracota com janelas verdes, vasos de gerânios e hera, a fachada de uma igreja com campanário, um arco que leva a uma ruela e uma lambreta verde estacionada",pins:[[21,47],[38,8],[63,62],[79,76],[78,56],[12,58]],
    intro:"Você está numa pracinha de Roma com o mapa na mão e quer chegar ao Panteão. Para alguém na rua, pede licença, pergunta o caminho e entende a resposta: à esquerda, à direita, sempre em frente.",
    legend:[[1,"la mappa","o mapa"],[2,"la chiesa","a igreja"],[3,"la piazza","a praça"],[4,"la fontana","a fonte"],[5,"la strada","a rua (aqui, uma ruela)"],[6,"il bar","o café (com mesinhas na rua)"]],
    words:[
      {a:"la",w:"strada",pt:"rua, caminho",d:"img:street"},{a:"la",w:"mappa",pt:"mapa",d:"img:map"},{a:"",w:"a sinistra",pt:"à esquerda",d:""},{a:"",w:"a destra",pt:"à direita",d:""},
      {a:"",w:"dritto",pt:"em frente, reto",d:"img:arrow"},{a:"l'",w:"angolo",pt:"esquina",d:""},{a:"il",w:"semaforo",pt:"semáforo",d:""},{a:"l'",w:"incrocio",pt:"cruzamento",d:""},
      {a:"la",w:"piazza",pt:"praça",d:""},{a:"la",w:"chiesa",pt:"igreja",d:"img:church"},{a:"la",w:"fontana",pt:"fonte, chafariz",d:"img:fountain"},{a:"il",w:"museo",pt:"museu",d:"img:museum"},
      {a:"il",w:"ponte",pt:"ponte",d:"img:bridge"},{a:"",w:"lontano",pt:"longe",d:""}
    ],
    srcW:"Strada, mappa, sinistra, destra, angolo, piazza, chiesa, museo, ponte e lontano já estão no vocabulário do app. Gênero e tradução de dritto, semaforo, incrocio e fontana: de Claude, sem fonte conferida.",
    phrases:[
      ["Scusi, signora.","Com licença, senhora.","Para chamar a atenção de alguém que você não conhece («scusi» é a forma educada, com «Lei»)."],
      ["Per andare al Pantheon?","Para ir ao Panteão?","Jeito curto e comum de perguntar o caminho."],
      ["È lontano da qui?","É longe daqui?","«Da qui» = daqui."],
      ["Vada sempre dritto.","Siga sempre em frente.","«Vada» = vá (forma educada, com «Lei»)."],
      ["Giri a destra al semaforo.","Vire à direita no semáforo.","«Al» = a + il."],
      ["Prenda la seconda strada a sinistra.","Pegue a segunda rua à esquerda.","«Prenda» = pegue (forma educada)."],
      ["Sono cinque minuti a piedi.","São cinco minutos a pé.","«A piedi» = a pé."],
      ["Me lo può far vedere sulla mappa?","Pode me mostrar no mapa?","Quando a explicação ficou difícil."],
      ["Grazie mille, buona giornata!","Muito obrigado, bom dia!","Para se despedir."]
    ],
    dlg:[
      ["c","Scusi, signora. Per andare al Pantheon?","Com licença, senhora. Para ir ao Panteão?"],
      ["s","Il Pantheon? È qui vicino.","O Panteão? É aqui perto."],
      ["c","È lontano a piedi?","É longe a pé?"],
      ["s","No, sono cinque minuti. Vada sempre dritto fino alla chiesa.","Não, são cinco minutos. Siga sempre em frente até a igreja."],
      ["c","Fino alla chiesa, va bene.","Até a igreja, tudo bem."],
      ["s","Alla chiesa giri a destra e poi prenda la seconda strada a sinistra.","Na igreja vire à direita e depois pegue a segunda rua à esquerda."],
      ["c","Me lo può far vedere sulla mappa?","Pode me mostrar no mapa?"],
      ["s","Certo. Noi siamo qui, in questa piazza. Il Pantheon è qui.","Claro. Nós estamos aqui, nesta praça. O Panteão é aqui."],
      ["c","Grazie mille, buona giornata!","Muito obrigado, bom dia!"],
      ["s","Prego, buona passeggiata!","De nada, bom passeio!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O caminho do diálogo é um exemplo, não um trajeto real.",
    care:[
      {t:"«Scusi» com desconhecidos.",x:"Com quem você não conhece, use a forma educada: «scusi» (e não «scusa», que é para amigos). Pelo mesmo motivo as instruções vêm em «vada», «giri», «prenda».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Na faixa, o carro tem de parar.",x:"Na Itália, onde não há semáforo nem guarda, o motorista deve dar a preferência a quem está atravessando na faixa, ou prestes a atravessar, diminuindo e parando.",s:SRC_C191},
      {t:"Faixa a mais de 100 metros.",x:"O pedestre deve atravessar na faixa, na passagem subterrânea ou na passarela. Só se a mais próxima estiver a mais de 100 metros pode atravessar fora dela, em linha reta, dando a preferência aos carros.",s:SRC_C190}
    ],
    cult:[
      {t:"Os «nasoni»",x:"Roma tem quase 2.500 bebedouros de rua com água potável grátis, os «nasoni» («narigões», pela forma da bica). Existem desde 1874.",s:SRC_NAS},
      {t:"Como beber num «nasone»",x:"Tape a saída de baixo com o dedo: a água sobe por um furinho no alto da bica e você bebe sem encostar a boca.",s:SRC_NAS},
      {t:"Mais de 200 no centro",x:"Só no centro histórico de Roma há mais de 200 «nasoni». A água corre sem parar, por isso fica sempre fresca.",s:SRC_NAS}
    ],
    ex:[
      {t:"ver",d:"img:church",o:["la chiesa","la piazza","la strada","il museo"],why:"É uma igreja: «la chiesa».",fr:"la chiesa",pt:"a igreja"},
      {t:"ver",d:"img:fountain",o:["la fontana","il ponte","il semaforo","la mappa"],why:"É uma fonte: «la fontana».",fr:"la fontana",pt:"a fonte"},
      {t:"situacao",q:"Você quer perguntar o caminho a uma senhora que não conhece. Como começa?",o:["Scusi, signora.","Vada sempre dritto.","Buona passeggiata!","Sono cinque minuti."],why:"Com desconhecidos: «scusi», a forma educada.",fr:"Scusi, signora.",pt:"Com licença, senhora."},
      {t:"lacuna",h:"A pessoa diz para você virar à direita no semáforo.",s:"Giri a ___ al semaforo.",o:["destra","sinistra","piedi","lontano"],why:"«A destra» = à direita.",fr:"Giri a destra al semaforo.",pt:"Vire à direita no semáforo."},
      {t:"ordenar",s:"Prenda la seconda strada a sinistra.",why:"«Prenda» (pegue) + «la seconda strada» (a segunda rua) + «a sinistra» (à esquerda).",pt:"Pegue a segunda rua à esquerda."},
      {t:"situacao",q:"A explicação ficou difícil. O que você pede?",o:["Me lo può far vedere sulla mappa?","È lontano da qui?","Giri a destra al semaforo.","Prego."],why:"«Me lo può far vedere?» = pode me mostrar?",fr:"Me lo può far vedere sulla mappa?",pt:"Pode me mostrar no mapa?"},
      {t:"cultura",q:"Como se bebe água num «nasone» de Roma?",o:["Tapando a saída de baixo com o dedo: a água sobe por um furinho.","Comprando uma ficha na banca de jornal.","Só com copo: é proibido beber direto.","A água não é potável, serve só para lavar as mãos."],why:"Tapando a saída com o dedo, a água sai para cima por um furinho na bica.",src:SRC_NAS},
      {t:"cultura",q:"Num cruzamento sem semáforo, você já está na faixa de pedestres. O que o carro deve fazer?",o:["Diminuir e parar para você passar.","Buzinar e seguir.","Passar se estiver com pressa.","Nada: a faixa só vale com semáforo."],why:"O motorista deve dar a preferência a quem está na faixa, diminuindo e parando.",src:SRC_C191}
    ]
  },{
    id:"farmacia",t:"In farmacia",pt:"Na farmácia",who:"Farmacista",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-farmacia",alt:"Ilustração em aquarela: o interior de uma farmácia antiga italiana; um homem de sobretudo marrom e cachecol cinza, com a mão na garganta, conversa com um farmacêutico jovem de jaleco branco atrás de um balcão de madeira; no balcão, uma caixinha, um frasco de xarope âmbar e um termômetro; atrás, prateleiras com potes de cerâmica branca e azul e uma balança dourada; pela janela, uma praça com arcos e uma torre de tijolos",pins:[[57,55],[84,68],[86,84],[66,76],[80,52],[87,8]],
    intro:"Você está em Milão e acordou com dor de garganta. Entra numa farmácia antiga, explica o que sente e pede um remédio sem receita. O farmacêutico faz perguntas e dá conselhos.",
    legend:[[1,"la bilancia","a balança"],[2,"lo sciroppo","o xarope"],[3,"il termometro","o termômetro"],[4,"la scatola","a caixinha"],[5,"il farmacista","o farmacêutico"],[6,"il vaso","o pote"]],
    words:[
      {a:"la",w:"farmacia",pt:"farmácia",d:"img:pharmacy"},{a:"il",w:"farmacista",pt:"farmacêutico (la farmacista: a farmacêutica)",d:""},{a:"la",w:"medicina",pt:"remédio",d:"img:medicine"},{a:"la",w:"ricetta",pt:"receita médica",d:""},
      {a:"il",w:"raffreddore",pt:"resfriado",d:""},{a:"la",w:"febbre",pt:"febre",d:"img:thermometer"},{a:"la",w:"tosse",pt:"tosse",d:""},{a:"la",w:"gola",pt:"garganta",d:""},
      {a:"la",w:"testa",pt:"cabeça",d:"img:head"},{a:"il",w:"dolore",pt:"dor",d:""},{a:"lo",w:"sciroppo",pt:"xarope",d:"img:bottle"},{a:"la",w:"compressa",pt:"comprimido",d:""},
      {a:"il",w:"termometro",pt:"termômetro",d:"img:thermometer"},{a:"il",w:"medico",pt:"médico",d:"img:doctor"}
    ],
    srcW:"Farmacia, medicina, ricetta, raffreddore, febbre, tosse, testa, dolore e medico já estão no vocabulário do app. Gênero e tradução de farmacista, gola, sciroppo, compressa e termometro: de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno, ho il raffreddore.","Bom dia, estou resfriado.","Em italiano se diz «tenho o resfriado»."],
      ["Ho mal di gola.","Estou com dor de garganta.","«Avere mal di» + parte do corpo = ter dor em."],
      ["Ho mal di testa.","Estou com dor de cabeça.","Sem artigo: «mal di testa»."],
      ["Ho la tosse.","Estou com tosse.","Com artigo: «la tosse»."],
      ["Ha la febbre?","O senhor está com febre?","O farmacêutico pergunta (com «Lei», forma educada)."],
      ["Da quanto tempo?","Há quanto tempo?","Para saber há quantos dias."],
      ["Da due giorni.","Há dois dias.","«Da» + tempo = há (e ainda continua)."],
      ["Ci vuole la ricetta?","Precisa de receita?","«Ci vuole» = é preciso."],
      ["Prenda una compressa tre volte al giorno.","Tome um comprimido três vezes ao dia.","«Prenda» = tome (forma educada de «prendere»)."]
    ],
    dlg:[
      ["c","Buongiorno. Ho il raffreddore e ho mal di gola.","Bom dia. Estou resfriado e com dor de garganta."],
      ["s","Buongiorno. Da quanto tempo?","Bom dia. Há quanto tempo?"],
      ["c","Da due giorni. E ho anche la tosse.","Há dois dias. E também estou com tosse."],
      ["s","Ha la febbre?","O senhor está com febre?"],
      ["c","No, non ho la febbre.","Não, não estou com febre."],
      ["s","Prende altre medicine?","Está tomando outros remédios?"],
      ["c","No, nessuna. Ci vuole la ricetta?","Não, nenhum. Precisa de receita?"],
      ["s","No. Le do uno sciroppo per la tosse e delle pastiglie per la gola.","Não. Vou lhe dar um xarope para a tosse e pastilhas para a garganta."],
      ["c","Grazie. Quante volte al giorno?","Obrigado. Quantas vezes por dia?"],
      ["s","Tre volte al giorno. Se fra tre giorni non va meglio, vada dal medico.","Três vezes ao dia. Se em três dias não melhorar, vá ao médico."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. Não é conselho médico: o remédio e a dose do diálogo são só um exemplo de conversa.",
    care:[
      {t:"Remédio sem receita: «da banco» e «SOP».",x:"Na Itália há duas categorias de remédios que não pedem receita: os «da banco» (OTC), que podem ter propaganda, e os «SOP» (senza obbligo di prescrizione), que não podem. Os dois são vendidos sem receita.",s:SRC_AIF},
      {t:"Farmácia de plantão à noite.",x:"Em Milão, as «farmacie di turno» atendem das 20h às 8h30 nos dias úteis. Muitas vezes a porta fica fechada: você toca a campainha e o farmacêutico atende por uma janelinha. O serviço noturno cobra uma taxa extra.",s:SRC_MIF},
      {t:"Emergência é o 112.",x:"Para emergências na Itália, ligue 112. Para cuidados que não são urgentes à noite ou nos feriados, existe o 116117.",s:SRC_MIF}
    ],
    cult:[
      {t:"Achar a farmácia de plantão",x:"Em Milão, o «Pronto Farmacia» (800 801 185, grátis, 24 horas) diz qual é a farmácia de plantão mais perto do seu endereço.",s:SRC_MIF},
      {t:"«Ho mal di…»",x:"Para dizer onde dói, o italiano usa «avere mal di», sem artigo: ho mal di testa, di gola, di pancia (barriga), di denti.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Receita eletrônica",x:"Para um remédio com receita, leve o número da receita eletrônica (NRE) e o seu «codice fiscale», o número de contribuinte italiano.",s:SRC_MIF}
    ],
    ex:[
      {t:"ver",d:"img:thermometer",o:["il termometro","lo sciroppo","la compressa","la ricetta"],why:"É um termômetro: «il termometro».",fr:"il termometro",pt:"o termômetro"},
      {t:"ver",d:"img:pharmacy",o:["la farmacia","la gola","la tosse","la testa"],why:"É uma farmácia: «la farmacia».",fr:"la farmacia",pt:"a farmácia"},
      {t:"situacao",q:"Sua garganta dói. O que você diz?",o:["Ho mal di gola.","Ho mal di testa.","Ho la tosse.","Da due giorni."],why:"«La gola» = a garganta.",fr:"Ho mal di gola.",pt:"Estou com dor de garganta."},
      {t:"lacuna",h:"O farmacêutico quer saber há quanto tempo você está doente.",s:"Da quanto ___?",o:["tempo","volte","giorno","febbre"],why:"«Da quanto tempo?» = há quanto tempo?",fr:"Da quanto tempo?",pt:"Há quanto tempo?"},
      {t:"ordenar",s:"Ci vuole la ricetta?",why:"«Ci vuole» (é preciso) + «la ricetta» (a receita).",pt:"Precisa de receita?"},
      {t:"situacao",q:"O farmacêutico pergunta se você tem febre. Você não tem. O que responde?",o:["No, non ho la febbre.","Sì, ho il raffreddore.","Tre volte al giorno.","Ci vuole la ricetta?"],why:"«Non ho la febbre» = não tenho febre.",fr:"No, non ho la febbre.",pt:"Não, não estou com febre."},
      {t:"cultura",q:"À noite em Milão, a farmácia de plantão está de porta fechada. O que fazer?",o:["Tocar a campainha: o farmacêutico atende por uma janelinha.","Voltar só de manhã: à noite não há atendimento.","Ligar para a polícia.","Entrar pela porta dos fundos."],why:"No plantão noturno muitas vezes se atende de porta fechada, pela janelinha, depois de tocar a campainha.",src:SRC_MIF},
      {t:"cultura",q:"Qual é o número de emergência na Itália?",o:["112","190","192","116117"],why:"O 112 é o número de emergência; o 116117 é para cuidados não urgentes.",src:SRC_MIF}
    ]
  },{
    id:"aeroporto",t:"All'aeroporto",pt:"No aeroporto",who:"Addetta",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-aeroporto",alt:"Ilustração em aquarela: a sala de embarque de um aeroporto de Roma; um rapaz de cabelo cacheado, jaqueta verde-oliva, cachecol e mochila, com uma mala azul de rodinhas, entrega o cartão de embarque a uma agente sorridente de uniforme verde atrás de um balcão de madeira; à esquerda, passageiros esperam sentados em fileiras de cadeiras, uma moça lendo um livro; pelos janelões, um avião ligado à ponte de embarque, pinheiros-mansos e, ao longe, a cidade",pins:[[62,25],[52,52],[42,90],[25,27],[6,72],[80,52]],
    intro:"Você está no aeroporto de Fiumicino, em Roma, esperando o seu voo. No portão de embarque, mostra o cartão de embarque, pergunta se o voo está atrasado e pede para trocar de lugar.",
    legend:[[1,"l'aereo","o avião"],[2,"la carta d'imbarco","o cartão de embarque"],[3,"la valigia","a mala"],[4,"lo zaino","a mochila"],[5,"le sedie","as cadeiras"],[6,"l'addetta","a funcionária (do aeroporto)"]],
    words:[
      {a:"l'",w:"aeroporto",pt:"aeroporto",d:"img:airport"},{a:"l'",w:"aereo",pt:"avião",d:"img:plane"},{a:"il",w:"passaporto",pt:"passaporte",d:"img:passport"},{a:"la",w:"valigia",pt:"mala",d:"img:suitcase"},
      {a:"il",w:"biglietto",pt:"bilhete / passagem",d:"img:ticket"},{a:"la",w:"carta d'imbarco",pt:"cartão de embarque",d:""},{a:"il",w:"volo",pt:"voo",d:""},{a:"il",w:"bagaglio a mano",pt:"bagagem de mão",d:"img:bag"},
      {a:"il",w:"ritardo",pt:"atraso",d:"img:clock"},{a:"l'",w:"imbarco",pt:"embarque",d:""},{a:"il",w:"posto",pt:"lugar, assento",d:""},{a:"il",w:"finestrino",pt:"janela (de avião, trem ou carro)",d:"img:window"},
      {a:"il",w:"corridoio",pt:"corredor",d:""},{a:"la",w:"dogana",pt:"alfândega",d:""}
    ],
    srcW:"Aeroporto, aereo, passaporto, valigia e biglietto já estão no vocabulário do app. Gênero e tradução de carta d'imbarco, volo, bagaglio a mano, ritardo, imbarco, posto, finestrino, corridoio e dogana: de Claude, sem fonte conferida.",
    phrases:[
      ["Buongiorno, è questo il gate per Lisbona?","Bom dia, é este o portão para Lisboa?","Nos aeroportos italianos se diz «gate», em inglês."],
      ["Ecco la mia carta d'imbarco.","Aqui está o meu cartão de embarque.","«Ecco» = aqui está."],
      ["Il volo è in ritardo?","O voo está atrasado?","«Essere in ritardo» = estar atrasado."],
      ["Di quanto?","Quanto tempo?","Literalmente: de quanto? (o atraso)."],
      ["A che ora comincia l'imbarco?","A que horas começa o embarque?","«A che ora» = a que horas."],
      ["Posso cambiare posto?","Posso trocar de lugar?","«Cambiare posto» = trocar de lugar."],
      ["Vorrei un posto vicino al finestrino.","Eu queria um lugar perto da janela.","No corredor: «sul corridoio»."],
      ["Il bagaglio a mano va sopra.","A bagagem de mão vai em cima.","No compartimento acima dos assentos."],
      ["Buon viaggio!","Boa viagem!","Despedida de quem fica."]
    ],
    dlg:[
      ["c","Buongiorno, è questo il gate per Lisbona?","Bom dia, é este o portão para Lisboa?"],
      ["s","Sì, è questo. Mi fa vedere la carta d'imbarco e il passaporto?","Sim, é este. Pode me mostrar o cartão de embarque e o passaporte?"],
      ["c","Ecco. Il volo è in ritardo?","Aqui estão. O voo está atrasado?"],
      ["s","Sì, purtroppo, di venti minuti.","Sim, infelizmente, vinte minutos."],
      ["c","A che ora comincia l'imbarco, allora?","Então a que horas começa o embarque?"],
      ["s","Alle undici e mezza.","Às onze e meia."],
      ["c","Posso cambiare posto? Vorrei un posto vicino al finestrino.","Posso trocar de lugar? Eu queria um lugar perto da janela."],
      ["s","Vediamo… sì, c'è il 14A. Ecco la nuova carta d'imbarco.","Vamos ver… sim, tem o 14A. Aqui está o novo cartão de embarque."],
      ["c","Grazie mille!","Muito obrigado!"],
      ["s","Prego. Buon viaggio!","De nada. Boa viagem!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O destino, o assento e os horários do diálogo são só um exemplo.",
    care:[
      {t:"Líquidos na bagagem de mão: até 100 ml.",x:"Nos voos que saem da União Europeia, cada líquido, gel ou creme vai num frasco de até 100 ml, todos juntos num saco plástico transparente de no máximo 1 litro. Frascos maiores vão na mala despachada. O limite não vale para remédios e comida de bebê.",s:SRC_YEL},
      {t:"Comprou no free shop?",x:"Líquidos comprados no free shop do aeroporto podem ir no avião dentro de um saco lacrado, com o recibo. Não abra o saco antes do destino final.",s:SRC_YEL},
      {t:"Na fronteira: digitais e foto.",x:"Desde 12 de outubro de 2025 a Europa usa o EES: quem não é da União Europeia, como os brasileiros, registra o passaporte, as impressões digitais e uma foto do rosto ao entrar e sair. Desde 10 de abril de 2026 ele substitui o carimbo no passaporte.",s:SRC_EES}
    ],
    cult:[
      {t:"Fiumicino, ou «Leonardo da Vinci»",x:"O nome oficial do maior aeroporto da Itália é Aeroporto «Leonardo da Vinci», mas todo mundo diz Fiumicino, a cidade onde fica, a cerca de 30 km de Roma.",s:SRC_FCO},
      {t:"Trem até Termini",x:"O «Leonardo Express» vai sem paradas do aeroporto até a estação Termini, no centro de Roma, em cerca de 30 minutos.",s:SRC_FCO},
      {t:"Outro aeroporto",x:"Roma tem também o aeroporto de Ciampino, usado por algumas companhias de baixo custo. Confira de qual sai o seu voo.",s:SRC_FCO}
    ],
    ex:[
      {t:"ver",d:"img:plane",o:["l'aereo","la valigia","il passaporto","il biglietto"],why:"É um avião: «l'aereo».",fr:"l'aereo",pt:"o avião"},
      {t:"ver",d:"img:passport",o:["il passaporto","il ritardo","il corridoio","la dogana"],why:"É um passaporte: «il passaporto».",fr:"il passaporto",pt:"o passaporte"},
      {t:"situacao",q:"Você quer saber se o voo está atrasado. O que pergunta?",o:["Il volo è in ritardo?","Posso cambiare posto?","Buon viaggio!","Ecco la mia carta d'imbarco."],why:"«In ritardo» = atrasado.",fr:"Il volo è in ritardo?",pt:"O voo está atrasado?"},
      {t:"lacuna",h:"Você quer sentar perto da janela.",s:"Vorrei un posto vicino al ___.",o:["finestrino","corridoio","gate","ritardo"],why:"«Il finestrino» = a janela do avião.",fr:"Vorrei un posto vicino al finestrino.",pt:"Eu queria um lugar perto da janela."},
      {t:"ordenar",s:"A che ora comincia l'imbarco?",why:"«A che ora» (a que horas) + «comincia» (começa) + «l'imbarco» (o embarque).",pt:"A que horas começa o embarque?"},
      {t:"situacao",q:"A agente diz «Mi fa vedere la carta d'imbarco?». O que você responde?",o:["Ecco.","Di quanto?","Alle undici e mezza.","Sul corridoio."],why:"«Ecco» = aqui está, ao entregar algo.",fr:"Ecco.",pt:"Aqui está."},
      {t:"cultura",q:"Como se chega rápido do aeroporto de Fiumicino ao centro de Roma?",o:["Com o trem «Leonardo Express», até a estação Termini.","Só de táxi.","De metrô, em 5 minutos.","Não há transporte."],why:"O «Leonardo Express» vai sem paradas até Termini em cerca de 30 minutos.",src:SRC_FCO},
      {t:"cultura",q:"Você comprou um perfume no free shop. Como ele vai no avião?",o:["Num saco lacrado, com o recibo.","Aberto, na mão.","Não pode ir no avião.","Só na mala despachada."],why:"Líquidos do free shop vão num saco lacrado com o recibo, sem abrir até o destino final.",src:SRC_YEL}
    ]
  },{
    id:"mattina",t:"La mattina",pt:"A rotina da manhã",who:"Signora Rita",place:"a Itália",cultT:"O que muda na Itália",
    img:"it-mattina",alt:"Ilustração em aquarela: a cozinha de um apartamento em Bolonha de manhã; um rapaz de cabelo molhado, com uma toalha no pescoço, come um cornetto e toma café numa xícara pequena; uma senhora de cabelos grisalhos e cardigã vermelho serve café com uma moka; na mesa de toalha xadrez, um prato de biscoitos e um pote de geleia; na parede, um relógio redondo e prateleiras com xícaras; uma mochila pendurada na porta; pela janela, telhados vermelhos e duas torres altas de tijolo",pins:[[49,73],[33,47],[48,22],[74,86],[40,90],[88,30]],
    intro:"Você está fazendo intercâmbio em Bolonha e aluga um quarto na casa da signora Rita. De manhã, já de banho tomado, você toma o café da manhã na cozinha e ela pergunta como foi a noite e o que você vai fazer hoje.",
    legend:[[1,"la moka","a cafeteira italiana"],[2,"la tazzina","a xícara pequena"],[3,"il cornetto","o cornetto"],[4,"la marmellata","a geleia"],[5,"i biscotti","os biscoitos"],[6,"lo zaino","a mochila"]],
    words:[
      {a:"",w:"svegliarsi",pt:"acordar",d:"img:sun"},{a:"",w:"alzarsi",pt:"levantar-se",d:"img:bed"},{a:"",w:"lavarsi",pt:"lavar-se",d:""},{a:"",w:"vestirsi",pt:"vestir-se",d:""},
      {a:"la",w:"sveglia",pt:"despertador",d:"img:clock"},{a:"il",w:"letto",pt:"cama",d:"img:bed"},{a:"la",w:"doccia",pt:"chuveiro",d:""},{a:"lo",w:"spazzolino",pt:"escova de dentes",d:"img:tooth"},
      {a:"la",w:"colazione",pt:"café da manhã",d:"img:bread"},{a:"la",w:"moka",pt:"cafeteira italiana",d:"img:coffee"},{a:"la",w:"marmellata",pt:"geleia",d:""},{a:"i",w:"biscotti",pt:"biscoitos",d:""},
      {a:"la",w:"mattina",pt:"manhã",d:"img:sunbeam"},{a:"",w:"presto",pt:"cedo",d:""}
    ],
    srcW:"Letto, doccia, colazione e mattina já estão no vocabulário do app. Tradução e gênero de svegliarsi, alzarsi, lavarsi, vestirsi, sveglia, spazzolino, moka, marmellata, biscotti e presto: de Claude, sem fonte conferida.",
    phrases:[
      ["Mi sveglio alle sette.","Eu acordo às sete.","«Svegliarsi»: o «mi» mostra que a ação volta para quem faz."],
      ["Mi alzo subito.","Eu me levanto logo.","«Subito» = imediatamente."],
      ["Faccio la doccia.","Eu tomo banho.","Literalmente: eu faço a ducha."],
      ["Mi lavo i denti.","Eu escovo os dentes.","Em italiano: «eu me lavo os dentes»."],
      ["Mi vesto.","Eu me visto.","De «vestirsi»."],
      ["Hai dormito bene?","Você dormiu bem?","Pergunta comum de manhã."],
      ["Vuoi un caffè?","Você quer um café?","Na Itália, «un caffè» é um espresso."],
      ["Sono in ritardo!","Estou atrasado!","«In ritardo» = atrasado."],
      ["A stasera!","Até a noite!","Despedida para quem você vai ver à noite."]
    ],
    dlg:[
      ["s","Buongiorno! Hai dormito bene?","Bom dia! Dormiu bem?"],
      ["c","Sì, benissimo, grazie. Mi sono svegliato presto.","Sim, muito bem, obrigado. Acordei cedo."],
      ["s","Bravo! Vuoi un caffè? La moka è pronta.","Muito bem! Quer um café? A moka está pronta."],
      ["c","Sì, grazie. Ho già fatto la doccia.","Sim, obrigado. Já tomei banho."],
      ["s","Ci sono anche biscotti e marmellata per la colazione.","Tem também biscoitos e geleia para o café da manhã."],
      ["c","Perfetto. A che ora pranza lei, signora?","Perfeito. A que horas a senhora almoça?"],
      ["s","All'una, come sempre. E tu, cosa fai oggi?","À uma, como sempre. E você, o que vai fazer hoje?"],
      ["c","Ho lezione all'università alle nove. Mi lavo i denti e vado.","Tenho aula na universidade às nove. Vou escovar os dentes e já vou."],
      ["s","Prendi l'ombrello, oggi piove!","Leve o guarda-chuva, hoje vai chover!"],
      ["c","Grazie! A stasera!","Obrigado! Até a noite!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. No diálogo, «svegliato» termina em «o» porque quem fala é um rapaz (uma moça diria «svegliata»).",
    care:[
      {t:"Verbo com «mi», «ti», «si».",x:"Muitas ações da rotina em italiano são verbos reflexivos: «mi alzo», «ti alzi», «si alza». O pronome muda com a pessoa e vem antes do verbo.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"No passado, «essere».",x:"No passado composto, os verbos reflexivos usam «essere»: «mi sono svegliato». O particípio concorda com quem fala (svegliato, svegliata).",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Lei» com quem é mais velho.",x:"Com a dona da casa, o rapaz usa «lei» (forma educada: «A che ora pranza lei?»), e ela responde com «tu».",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Quase todos tomam café da manhã",x:"Segundo o Istat, em 2024 80,7% das pessoas na Itália (de 3 anos ou mais) faziam uma «colazione adeguata», com leite e/ou algo para comer.",s:SRC_IST},
      {t:"O almoço é a refeição principal",x:"Para 63,3% das pessoas na Itália, o almoço é a refeição principal do dia (Istat, 2024).",s:SRC_IST},
      {t:"«Un caffè» é um espresso",x:"Quando um italiano oferece «un caffè», é aquele café curto, na xícara pequena; café coado e grande não é o costume.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    ex:[
      {t:"ver",d:"img:clock",o:["la sveglia","il letto","la moka","la doccia"],why:"É um despertador: «la sveglia».",fr:"la sveglia",pt:"o despertador"},
      {t:"ver",d:"img:coffee",o:["la moka","la marmellata","lo spazzolino","la mattina"],why:"É a cafeteira italiana: «la moka».",fr:"la moka",pt:"a cafeteira italiana"},
      {t:"situacao",q:"Você quer dizer que acorda às sete. O que diz?",o:["Mi sveglio alle sette.","Mi lavo i denti.","Mi vesto.","Vuoi un caffè?"],why:"«Mi sveglio» = eu acordo.",fr:"Mi sveglio alle sette.",pt:"Eu acordo às sete."},
      {t:"lacuna",h:"Depois do café, você vai escovar os dentes.",s:"Mi ___ i denti.",o:["lavo","alzo","vesto","sveglio"],why:"Em italiano se diz «lavarsi i denti».",fr:"Mi lavo i denti.",pt:"Eu escovo os dentes."},
      {t:"ordenar",s:"Hai dormito bene?",why:"«Hai dormito» (você dormiu) + «bene» (bem).",pt:"Você dormiu bem?"},
      {t:"situacao",q:"A signora diz «Prendi l'ombrello, oggi piove!». O que ela quer?",o:["Que você leve o guarda-chuva.","Que você tome café.","Que você volte cedo.","Que você feche a janela."],why:"«Prendi l'ombrello» = leve o guarda-chuva.",fr:"Prendi l'ombrello, oggi piove!",pt:"Leve o guarda-chuva, hoje vai chover!"},
      {t:"cultura",q:"Para a maioria das pessoas na Itália, qual é a refeição principal?",o:["O almoço.","O café da manhã.","O jantar.","O lanche da tarde."],why:"Para 63,3% o almoço é a refeição principal (Istat, 2024).",src:SRC_IST},
      {t:"cultura",q:"Na Itália, quantas pessoas tomam um café da manhã adequado?",o:["Cerca de 8 em cada 10.","Cerca de 2 em cada 10.","Metade.","Quase ninguém."],why:"Eram 80,7% em 2024, segundo o Istat.",src:SRC_IST}
    ]
  },{
    id:"lezione",t:"A lezione d'italiano",pt:"A sala de aula",who:"Professore",place:"a Itália",cultT:"Como é a escola na Itália",
    img:"it-lezione",alt:"Ilustração em aquarela: uma sala de aula de um curso de italiano em Bolonha; um professor de cabelo grisalho e colete aponta com uma vareta para um mapa físico da Itália pendurado na parede, ao lado de uma lousa branca; alunos adultos de várias origens estão sentados em mesas claras com cadernos abertos, livros grossos, uma borracha e réguas; um aluno de costas em primeiro plano; pela janela com persianas verdes abertas, os pórticos e as torres de Bolonha",pins:[[52,8],[88,12],[30,75],[20,94],[96,86],[14,8]],
    intro:"Você faz um curso de italiano para estrangeiros em Bolonha. Chega à aula sem o caderno e precisa falar com o professor. Depois, ele explica a lição e passa a lição de casa.",
    legend:[[1,"la cartina","o mapa"],[2,"la lavagna","a lousa"],[3,"il dizionario","o dicionário"],[4,"la gomma","a borracha"],[5,"il righello","a régua"],[6,"la finestra","a janela"]],
    words:[
      {a:"la",w:"lezione",pt:"lição, aula",d:"img:school"},{a:"il",w:"professore",pt:"professor",d:""},{a:"lo",w:"studente",pt:"estudante",d:""},{a:"il",w:"quaderno",pt:"caderno",d:"img:paper"},
      {a:"la",w:"penna",pt:"caneta",d:"img:pen"},{a:"la",w:"matita",pt:"lápis",d:"img:pencil"},{a:"la",w:"gomma",pt:"borracha",d:""},{a:"il",w:"righello",pt:"régua",d:""},
      {a:"la",w:"lavagna",pt:"quadro, lousa",d:""},{a:"il",w:"dizionario",pt:"dicionário",d:"img:book"},{a:"la",w:"pagina",pt:"página",d:"img:paper"},{a:"i",w:"compiti",pt:"lição de casa",d:""},
      {a:"la",w:"domanda",pt:"pergunta",d:""},{a:"la",w:"cartina",pt:"mapa (de um país)",d:"img:map"}
    ],
    srcW:"Lezione, professore, studente, quaderno e penna já estão no vocabulário do app. Tradução e gênero de matita, gomma, righello, lavagna, dizionario, pagina, compiti, domanda e cartina: de Claude, sem fonte conferida.",
    phrases:[
      ["Ho dimenticato il quaderno.","Esqueci o caderno.","«Ho dimenticato»: passado próximo de «dimenticare»."],
      ["Mi presta una penna?","O senhor me empresta uma caneta?","«Mi presta» com «Lei», a forma educada."],
      ["Non ho capito.","Não entendi.","Muito mais comum que «non capisco» numa aula."],
      ["Può ripetere, per favore?","Pode repetir, por favor?","«Può» = o senhor pode."],
      ["Come si dice « borracha » in italiano?","Como se diz «borracha» em italiano?","Ótima frase para aprender palavras novas."],
      ["Come si scrive?","Como se escreve?","Para pedir a grafia de uma palavra."],
      ["Aprite il libro a pagina dieci.","Abram o livro na página dez.","Frase típica de quem dá aula."],
      ["Ho una domanda.","Tenho uma pergunta.","Para começar uma dúvida."],
      ["I compiti sono per lunedì.","A lição de casa é para segunda.","«I compiti» fica no plural."]
    ],
    dlg:[
      ["s","Buongiorno a tutti! Cominciamo.","Bom dia a todos! Vamos começar."],
      ["c","Buongiorno, professore. Scusi, ho dimenticato il quaderno.","Bom dia, professor. Desculpe, esqueci o caderno."],
      ["s","Non importa. Ecco un foglio.","Não tem problema. Aqui está uma folha."],
      ["c","Grazie. Mi presta anche una penna?","Obrigada. O senhor me empresta uma caneta também?"],
      ["s","Certo. Aprite il libro a pagina dieci.","Claro. Abram o livro na página dez."],
      ["c","Scusi, non ho capito questa parola. Che cosa vuol dire?","Desculpe, não entendi esta palavra. O que quer dizer?"],
      ["s","« Gomma »: serve per cancellare. Guardi, la scrivo alla lavagna.","«Gomma»: serve para apagar. Olhe, eu escrevo na lousa."],
      ["c","Ah, ho capito! Come si scrive?","Ah, entendi! Como se escreve?"],
      ["s","G, O, due M, A. I compiti sono per lunedì: l'esercizio tre.","G, O, dois M, A. A lição de casa é para segunda: o exercício três."],
      ["c","Grazie, professore. A lunedì!","Obrigada, professor. Até segunda!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Professore», sem o nome.",x:"Na Itália, para chamar o professor, um aluno costuma dizer só «professore» (ou «professoressa», para uma professora) e usa «Lei», a forma educada.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«I compiti», no plural.",x:"A lição de casa é «i compiti» (ou «i compiti a casa»), quase sempre no plural: «fare i compiti».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Non ho capito».",x:"Na aula, para dizer que não entendeu algo, os italianos usam muito o passado: «non ho capito». «Non capisco» também está certo, mas soa mais geral.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Escola obrigatória dos 6 aos 16",x:"Na Itália a instrução é obrigatória por 10 anos, dos 6 aos 16. Depois, todo jovem tem o «direito-dever» de seguir se formando: pelo menos 12 anos de estudo ou uma qualificação profissional até os 18.",s:SRC_EUR},
      {t:"Notas de 1 a 10",x:"Na escola italiana, as notas vão de 1 a 10. O 6 é a nota mínima para passar; abaixo de 4 é considerado muito insuficiente.",s:SRC_VOT},
      {t:"Na faculdade, de 18 a 30",x:"Nas provas da universidade a escala vai até 30: 18 é a nota mínima para passar, e um resultado excelente ganha «30 e lode» (com louvor).",s:SRC_VOT}
    ],
    ex:[
      {t:"ver",d:"img:pencil",o:["la matita","la penna","la gomma","il righello"],why:"É um lápis: «la matita».",fr:"la matita",pt:"o lápis"},
      {t:"ver",d:"img:pen",o:["la penna","il quaderno","la lavagna","la cartina"],why:"É uma caneta: «la penna».",fr:"la penna",pt:"a caneta"},
      {t:"situacao",q:"Você não entendeu o que o professor disse. O que você diz?",o:["Può ripetere, per favore?","I compiti sono per lunedì.","Aprite il libro.","Ho dimenticato il quaderno."],why:"«Può ripetere?» = pode repetir?",fr:"Può ripetere, per favore?",pt:"Pode repetir, por favor?"},
      {t:"lacuna",h:"Você esqueceu o caderno em casa.",s:"Ho ___ il quaderno.",o:["dimenticato","dimentico","dimenticare","dimenticate"],why:"No passado próximo: «ho» + particípio «dimenticato».",fr:"Ho dimenticato il quaderno.",pt:"Esqueci o caderno."},
      {t:"ordenar",s:"Come si scrive?",why:"«Come» (como) + «si scrive» (se escreve).",pt:"Como se escreve?"},
      {t:"situacao",q:"O professor diz «I compiti sono per lunedì». O que ele quer dizer?",o:["Que a lição de casa é para segunda-feira.","Que a aula de segunda foi cancelada.","Que a prova é na segunda.","Que os livros chegam na segunda."],why:"«I compiti» = a lição de casa; «lunedì» = segunda-feira.",fr:"I compiti sono per lunedì.",pt:"A lição de casa é para segunda."},
      {t:"cultura",q:"Na escola italiana, qual é a nota mínima para passar?",o:["6","5","7","10"],why:"As notas vão de 1 a 10, e o 6 é o mínimo para passar.",src:SRC_VOT},
      {t:"cultura",q:"Por quantos anos a instrução é obrigatória na Itália?",o:["10 anos (dos 6 aos 16).","8 anos (dos 6 aos 14).","12 anos (dos 6 aos 18).","5 anos (dos 6 aos 11)."],why:"São 10 anos, dos 6 aos 16.",src:SRC_EUR}
    ]
  },{
    id:"chimica",t:"In laboratorio di chimica",pt:"O laboratório de química",who:"Professoressa",place:"a Itália",cultT:"Química na Itália",
    img:"it-chimica",alt:"Ilustração em aquarela: o laboratório de química de um liceo antigo em Turim, com teto abobadado e paredes cor de ocre; uma professora de cabelo preto curto, de jaleco e óculos de proteção, segura um béquer com líquido verde; uma aluna de luvas levanta um tubo de ensaio cor-de-rosa e um aluno de cabelo cacheado observa ao lado de um microscópio antigo de latão; na bancada de mármore, frascos Erlenmeyer, um almofariz, uma pipeta e um bico de Bunsen; ao fundo, armário com frascos âmbar sem rótulo e uma janela em arco com a cúpula de uma igreja",pins:[[40,63],[51,25],[80,48],[38,90],[18,96],[14,8]],
    intro:"Você faz um intercâmbio num liceo de Turim e hoje tem aula prática de química. Antes de começar, a professora explica as regras de segurança; depois, você mistura dois líquidos e observa o que acontece.",
    legend:[[1,"il becher","o béquer"],[2,"la provetta","o tubo de ensaio"],[3,"il microscopio","o microscópio"],[4,"il mortaio","o almofariz"],[5,"la beuta","o frasco Erlenmeyer"],[6,"la finestra","a janela"]],
    words:[
      {a:"il",w:"laboratorio",pt:"laboratório",d:"img:laboratory"},{a:"la",w:"chimica",pt:"química",d:"img:flask"},{a:"l'",w:"esperimento",pt:"experimento",d:"img:microscope"},{a:"il",w:"camice",pt:"jaleco",d:""},
      {a:"gli",w:"occhiali protettivi",pt:"óculos de proteção",d:"img:glasses"},{a:"i",w:"guanti",pt:"luvas",d:"img:glove"},{a:"la",w:"provetta",pt:"tubo de ensaio",d:""},{a:"il",w:"becher",pt:"béquer",d:""},
      {a:"la",w:"boccetta",pt:"frasquinho",d:"img:bottle"},{a:"il",w:"liquido",pt:"líquido",d:"img:drop"},{a:"la",w:"fiamma",pt:"chama",d:"img:flame"},{a:"la",w:"bilancia",pt:"balança",d:""},
      {a:"la",w:"miscela",pt:"mistura",d:""},{a:"l'",w:"acido",pt:"ácido",d:""}
    ],
    srcW:"Laboratorio, chimica, esperimento, boccetta, fiamma, bilancia, miscela e acido já estão no vocabulário do app. Tradução e gênero de camice, occhiali protettivi, guanti, provetta, becher e liquido: de Claude, sem fonte conferida.",
    phrases:[
      ["Mettete il camice e gli occhiali.","Vistam o jaleco e os óculos.","«Mettere» = pôr, vestir."],
      ["Oggi facciamo un esperimento.","Hoje vamos fazer um experimento.","Em italiano o presente serve para o futuro próximo."],
      ["Che cosa devo fare?","O que eu devo fazer?","«Dovere» = dever, ter de."],
      ["Versa piano.","Despeje devagar.","«Piano» = devagar, com cuidado."],
      ["Attenzione, scotta!","Cuidado, está muito quente!","«Scottare» = queimar, estar pelando."],
      ["Non toccare!","Não toque!","Com «tu», a ordem negativa usa o infinitivo."],
      ["Il colore cambia!","A cor muda!","Para contar o que você observa."],
      ["Che cosa succede?","O que está acontecendo?","Pergunta muito comum."],
      ["Ho finito.","Terminei.","Passado próximo de «finire»."]
    ],
    dlg:[
      ["s","Buongiorno! Oggi facciamo un esperimento. Mettete il camice e gli occhiali.","Bom dia! Hoje vamos fazer um experimento. Vistam o jaleco e os óculos."],
      ["c","Anche i guanti?","As luvas também?"],
      ["s","Sì, anche i guanti. Non si toccano mai i prodotti con le mani.","Sim, as luvas também. Nunca se tocam os produtos com as mãos."],
      ["c","Va bene. Che cosa devo fare?","Está bem. O que eu devo fazer?"],
      ["s","Prendi il becher e versa piano il liquido nella provetta.","Pegue o béquer e despeje devagar o líquido no tubo de ensaio."],
      ["c","Così?","Assim?"],
      ["s","Perfetto. Adesso aggiungi tre gocce con la pipetta.","Perfeito. Agora acrescente três gotas com a pipeta."],
      ["c","Oh! Il colore cambia! Che cosa succede?","Oh! A cor muda! O que está acontecendo?"],
      ["s","È una reazione chimica. Scrivi il risultato sul quaderno.","É uma reação química. Escreva o resultado no caderno."],
      ["c","Ho finito. Metto a posto il materiale?","Terminei. Guardo o material?"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O experimento é só uma situação de conversa: não é uma receita para repetir em casa. Na Itália o professor costuma tratar os alunos por «tu».",
    care:[
      {t:"«Scotta!»",x:"Para algo que está quente a ponto de queimar, o italiano diz «scotta!». «È caldo» é só «está quente».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Non toccare!»",x:"Com «tu», a ordem negativa usa «non» + infinitivo: «non toccare», «non versare». Com «voi»: «non toccate».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Esperimento», não «esperienza».",x:"O experimento de laboratório é «l'esperimento». «L'esperienza» é a experiência de vida.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Avogadro, de Turim",x:"Amedeo Avogadro nasceu em Turim em 1776 e publicou em 1811 a hipótese que hoje se chama lei de Avogadro. Foi professor de física na Universidade de Turim.",s:SRC_AVO},
      {t:"A constante de Avogadro",x:"A constante de Avogadro, usada em toda aula de química para contar moléculas, recebeu esse nome em homenagem a ele.",s:SRC_AVO},
      {t:"Um livro de química e de vida",x:"O químico e escritor Primo Levi, de Turim, publicou em 1975 «Il sistema periodico»: 21 contos, cada um com o nome de um elemento químico. Em 2006 a Royal Institution o chamou de melhor livro de ciência já escrito.",s:SRC_PLV}
    ],
    ex:[
      {t:"ver",d:"img:flame",o:["la fiamma","la boccetta","la bilancia","il liquido"],why:"É uma chama: «la fiamma».",fr:"la fiamma",pt:"a chama"},
      {t:"ver",d:"img:glove",o:["i guanti","il camice","gli occhiali protettivi","il becher"],why:"São luvas: «i guanti».",fr:"i guanti",pt:"as luvas"},
      {t:"situacao",q:"A professora vê um aluno perto do bico aceso. O que ela diz?",o:["Attenzione, scotta!","Ho finito.","Il colore cambia!","Così?"],why:"«Attenzione, scotta!» = cuidado, está pelando!",fr:"Attenzione, scotta!",pt:"Cuidado, está muito quente!"},
      {t:"lacuna",h:"Você terminou o experimento.",s:"Ho ___.",o:["finito","finisco","finire","finita"],why:"Passado próximo: «ho» + particípio «finito».",fr:"Ho finito.",pt:"Terminei."},
      {t:"ordenar",s:"Che cosa devo fare?",why:"«Che cosa» (o que) + «devo» (devo) + «fare» (fazer).",pt:"O que eu devo fazer?"},
      {t:"situacao",q:"A professora diz «Non toccare!». O que ela quer?",o:["Que você não toque em nada.","Que você toque o sino.","Que você lave as mãos.","Que você comece agora."],why:"«Non toccare» = não toque.",fr:"Non toccare!",pt:"Não toque!"},
      {t:"cultura",q:"Em que cidade nasceu Amedeo Avogadro?",o:["Turim.","Roma.","Nápoles.","Veneza."],why:"Avogadro nasceu em Turim, em 1776.",src:SRC_AVO},
      {t:"cultura",q:"Quantos contos tem «Il sistema periodico», de Primo Levi?",o:["21, um para cada elemento do título.","118, um por elemento da tabela.","7, um por dia da semana.","3."],why:"São 21 contos, cada um com o nome de um elemento químico.",src:SRC_PLV}
    ]
  },{
    id:"famiglia",t:"Il pranzo in famiglia",pt:"A reunião em família",who:"Nonna",place:"a Itália",cultT:"A mesa em família na Itália",
    img:"it-famiglia",alt:"Aquarela: almoço de domingo ao ar livre, sob uma pérgola de glicínias, no campo da Toscana. A avó está sentada diante de um bolo com velinhas, o avô serve macarrão, um casal e duas crianças estão à mesa com pão, azeite e vinho; ao fundo, colinas com ciprestes e uma casa de pedra.",pins:[[41,52],[68,41],[57,64],[36,87],[24,74],[83,67]],
    intro:"Seu amigo Marco convidou você para o almoço de domingo na casa dos avós dele, perto de Florença. A família inteira está à mesa: é o aniversário da avó. Ela apresenta todo mundo e faz questão de que você coma mais.",
    legend:[[1,"la nonna","a avó"],[2,"il nonno","o avô"],[3,"la torta","o bolo"],[4,"il pane","o pão"],[5,"l'olio d'oliva","o azeite"],[6,"i nipoti","os netos"]],
    words:[
      {a:"la",w:"famiglia",pt:"família",d:"img:house"},{a:"la",w:"nonna",pt:"avó",d:""},{a:"il",w:"nonno",pt:"avô",d:""},{a:"i",w:"genitori",pt:"pais",d:""},
      {a:"lo",w:"zio",pt:"tio",d:""},{a:"la",w:"zia",pt:"tia",d:""},{a:"il",w:"cugino",pt:"primo",d:""},{a:"la",w:"cugina",pt:"prima",d:""},
      {a:"il",w:"compleanno",pt:"aniversário",d:"img:gift"},{a:"la",w:"torta",pt:"bolo",d:"img:cake"},{a:"la",w:"candelina",pt:"velinha (de bolo)",d:"img:candle"},{a:"la",w:"tovaglia",pt:"toalha de mesa",d:"img:table"},
      {a:"l'",w:"antipasto",pt:"entrada",d:"img:ham"},{a:"il",w:"formaggio",pt:"queijo",d:"img:cheese"}
    ],
    srcW:"Famiglia, nonna, nonno, genitori, zio, zia, cugino, torta, antipasto e formaggio já estão no vocabulário do app. Tradução e gênero de cugina, compleanno, candelina e tovaglia: de Claude, sem fonte conferida.",
    phrases:[
      ["Ti presento mio marito.","Apresento a você o meu marido.","Com parente no singular, sem artigo: «mio marito»."],
      ["Questa è mia figlia, e questi sono i miei nipoti.","Esta é a minha filha, e estes são os meus netos.","No plural o artigo volta: «i miei nipoti»."],
      ["Piacere!","Muito prazer!","A resposta mais comum ao ser apresentado."],
      ["Buon compleanno!","Feliz aniversário!","Também se diz «tanti auguri»."],
      ["Che bella famiglia!","Que família bonita!","«Che» + adjetivo = que…!"],
      ["È buonissimo!","Está delicioso!","«-issimo» = muito."],
      ["Posso aiutare?","Posso ajudar?","Gentileza de convidado."],
      ["Cin cin!","Saúde! (ao brindar)","O brinde mais comum."],
      ["Grazie dell'invito.","Obrigada pelo convite.","Para se despedir."]
    ],
    dlg:[
      ["s","Benvenuta! Tu sei l'amica di Marco? Entra, entra!","Bem-vinda! Você é a amiga do Marco? Entre, entre!"],
      ["c","Buongiorno, signora. Grazie dell'invito.","Bom dia, senhora. Obrigada pelo convite."],
      ["s","Ti presento mio marito, Giorgio. E questa è mia figlia, la mamma di Marco.","Apresento o meu marido, Giorgio. E esta é a minha filha, a mãe do Marco."],
      ["c","Piacere! E oggi è il suo compleanno, vero? Buon compleanno, signora!","Muito prazer! E hoje é o aniversário da senhora, não é? Feliz aniversário!"],
      ["s","Grazie, cara! Siediti. Cominciamo con l'antipasto.","Obrigada, querida! Sente-se. Vamos começar com a entrada."],
      ["c","Che bella famiglia! Posso aiutare?","Que família bonita! Posso ajudar?"],
      ["s","No, no, sei ospite. Mangia, mangia! Vuoi ancora un po' di pasta?","Não, não, você é visita. Coma, coma! Quer mais um pouco de macarrão?"],
      ["c","È buonissima, ma sono piena! Grazie.","Está delicioso, mas estou cheia! Obrigada."],
      ["s","Lascia un po' di posto: dopo c'è la torta!","Deixe um espacinho: depois tem o bolo!"],
      ["c","Volentieri! Cin cin, tanti auguri!","Com prazer! Saúde, parabéns!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Mio marito», sem artigo.",x:"Com um parente no singular e sem adjetivo, o possessivo vem sem artigo: «mio marito», «mia figlia». No plural, o artigo volta: «i miei nipoti». E «la mia mamma» também se ouve muito.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Nipote» vale dois.",x:"Em italiano, «nipote» é ao mesmo tempo neto/neta e sobrinho/sobrinha. O contexto diz qual é.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Sono piena».",x:"Para recusar mais comida com educação: «sono pieno» (homem) ou «sono piena» (mulher) = estou cheio/cheia. Elogiar antes ajuda: «buonissimo, ma…».",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Muitos pratos, nas festas",x:"A refeição italiana completa tem aperitivo, antipasto, primo, secondo, contorno, queijos e frutas, sobremesa, café e digestivo. Ela costuma aparecer nas festas; no dia a dia, come-se bem menos.",s:SRC_IMS},
      {t:"Primo e secondo",x:"O «primo» é o primeiro prato (massa, risoto ou sopa) e o «secondo», o segundo (carne ou peixe), servido com um acompanhamento, o «contorno».",s:SRC_IMS},
      {t:"Fim de semana em família",x:"As refeições de fim de semana costumam ser um momento para estar com a família e os amigos.",s:SRC_IMS}
    ],
    ex:[
      {t:"ver",d:"img:cake",o:["la torta","il formaggio","la tovaglia","la candelina"],why:"É um bolo: «la torta».",fr:"la torta",pt:"o bolo"},
      {t:"ver",d:"img:candle",o:["la candelina","la torta","l'antipasto","la famiglia"],why:"É uma velinha: «la candelina».",fr:"la candelina",pt:"a velinha"},
      {t:"situacao",q:"É o aniversário da avó. O que você diz a ela?",o:["Buon compleanno!","Posso aiutare?","Grazie dell'invito.","Piacere!"],why:"«Buon compleanno» = feliz aniversário.",fr:"Buon compleanno!",pt:"Feliz aniversário!"},
      {t:"lacuna",h:"A avó apresenta o marido dela.",s:"Ti presento ___ marito.",o:["mio","il mio","mia","miei"],why:"Parente no singular, sem adjetivo: «mio marito», sem artigo.",fr:"Ti presento mio marito.",pt:"Apresento a você o meu marido."},
      {t:"ordenar",s:"Che bella famiglia!",why:"«Che» (que) + «bella» (bonita) + «famiglia» (família).",pt:"Que família bonita!"},
      {t:"situacao",q:"Você já comeu demais e a avó oferece mais macarrão. O que diz?",o:["È buonissima, ma sono piena!","Cin cin!","Buon compleanno!","Ti presento mio marito."],why:"Elogie e diga que está cheia: «sono piena».",fr:"È buonissima, ma sono piena!",pt:"Está delicioso, mas estou cheia!"},
      {t:"cultura",q:"Na refeição italiana, o que é o «secondo»?",o:["O prato de carne ou peixe.","A sobremesa.","A massa.","O café."],why:"O primo é massa, risoto ou sopa; o secondo, carne ou peixe.",src:SRC_IMS},
      {t:"cultura",q:"Quando costuma aparecer a refeição italiana completa, com todos os pratos?",o:["Nas festas e ocasiões especiais.","Todo dia no almoço.","Só no café da manhã.","Nunca, é só uma lenda."],why:"A estrutura completa é usada sobretudo em festas.",src:SRC_IMS}
    ]
  },{
    id:"appuntamento",t:"Un appuntamento a Roma",pt:"O encontro de casal",who:"Luca",place:"a Itália",cultT:"Romance na Itália",
    img:"it-appuntamento",alt:"Aquarela: um casal passeia de braços dados por uma pracinha de pedra de Trastevere, em Roma, no começo da noite, cada um com uma casquinha de sorvete. Ao redor, casas cor de ocre com hera e janelas verdes, varais de luzinhas acesas, vasos de flores, uma lambreta estacionada e uma pequena fonte de pedra.",pins:[[27,56],[87,62],[59,75],[55,36],[7,64],[92,24]],
    intro:"Você saiu com o Luca, um amigo de um amigo, para um passeio à noite no bairro de Trastevere, em Roma. Vocês tomam um sorvete e caminham pelas pracinhas: receber um elogio, escolher o sabor, decidir quem paga e combinar o próximo encontro.",
    legend:[[1,"il gelato","o sorvete"],[2,"la fontana","a fonte"],[3,"il motorino","a lambreta"],[4,"le lucine","as luzinhas"],[5,"il portone","o portão do prédio"],[6,"i fiori","as flores"]],
    words:[
      {a:"l'",w:"appuntamento",pt:"encontro (marcado)",d:""},{a:"il",w:"gelato",pt:"sorvete",d:""},{a:"il",w:"cono",pt:"casquinha",d:""},{a:"il",w:"gusto",pt:"sabor",d:""},
      {a:"la",w:"fragola",pt:"morango",d:"img:strawberry"},{a:"il",w:"pistacchio",pt:"pistache",d:""},{a:"la",w:"fontana",pt:"fonte",d:"img:fountain"},{a:"la",w:"piazza",pt:"praça",d:""},
      {a:"la",w:"passeggiata",pt:"passeio, volta a pé",d:"img:street"},{a:"il",w:"motorino",pt:"lambreta, moto pequena",d:""},{a:"la",w:"sera",pt:"noite (começo da noite)",d:"img:moon"},{a:"il",w:"sorriso",pt:"sorriso",d:""},
      {a:"il",w:"cuore",pt:"coração",d:"img:heart"},{a:"il",w:"fiore",pt:"flor",d:"img:flower"}
    ],
    srcW:"Tradução e gênero das palavras: de Claude, sem fonte conferida. As palavras que já estavam no vocabulário do app mantêm a tradução de lá.",
    phrases:[
      ["Grazie, sei gentile!","Obrigada, que gentil!","Para agradecer um elogio."],
      ["Ti va un gelato?","Topa um sorvete?","«Ti va…?» = você topa…? (informal)."],
      ["Volentieri!","Com prazer!","Para aceitar um convite."],
      ["Che gusto mi consigli?","Que sabor você me recomenda?","«Consigliare» = recomendar."],
      ["Offro io!","Eu pago! (eu convido)","«Offrire» = oferecer, pagar para alguém."],
      ["Facciamo una passeggiata?","Vamos dar uma volta?","«Fare una passeggiata» = dar um passeio a pé."],
      ["Mi piace tanto questa piazza.","Gosto muito desta praça.","«Mi piace» = eu gosto (literalmente, me agrada)."],
      ["Mi piacerebbe rivederti.","Eu gostaria de te ver de novo.","Condicional de «piacere»: mais delicado."],
      ["Ti andrebbe di uscire sabato?","Você toparia sair no sábado?","Condicional de «ti va»: convite mais suave."]
    ],
    dlg:[
      ["s","Ciao! Che bello vederti. Sei bellissima stasera.","Oi! Que bom te ver. Você está linda esta noite."],
      ["c","Grazie, sei gentile! Anche tu stai benissimo.","Obrigada, que gentil! Você também está ótimo."],
      ["s","Ti va un gelato? Qui vicino c'è una gelateria buonissima.","Topa um sorvete? Aqui perto tem uma sorveteria ótima."],
      ["c","Volentieri! Che gusto mi consigli?","Com prazer! Que sabor você me recomenda?"],
      ["s","Il pistacchio è il mio preferito. E per te?","O de pistache é o meu preferido. E para você?"],
      ["c","Per me fragola e cioccolato. Offro io!","Para mim, morango e chocolate. Eu pago!"],
      ["s","No, dai, offro io. Facciamo una passeggiata fino alla fontana?","Não, que isso, eu pago. Vamos dar uma volta até a fonte?"],
      ["c","Sì! Mi piace tanto questa piazza.","Sim! Gosto muito desta praça."],
      ["s","Mi piacerebbe rivederti. Ti andrebbe di uscire sabato?","Eu gostaria de te ver de novo. Você toparia sair no sábado?"],
      ["c","Mi farebbe molto piacere! A sabato, allora.","Eu ia adorar! Até sábado, então."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Ti amo» e «ti voglio bene»",x:"«Ti amo» é o amor romântico, forte. «Ti voglio bene» é carinho: diz-se à família, aos amigos e também ao namorado. Num primeiro encontro, nenhum dos dois: prefira «mi piaci» (gosto de você) ou «sto bene con te» (me sinto bem com você).",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Sei bella» ou «stai bene»?",x:"«Sei bella» elogia a pessoa; «stai bene» elogia como ela está hoje (a roupa, o jeito). Os dois são educados. Atenção ao gênero: «sei bello» para um homem, «sei bella» para uma mulher.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Quem paga?",x:"Quem convida costuma dizer «offro io». Se quiser dividir, diga «facciamo a metà» (vamos dividir ao meio).",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"As cartas para Julieta",x:"Em Verona, a cidade de «Romeu e Julieta», o Club di Giulietta existe desde 1972: um grupo de voluntários lê e responde, em nome de Julieta, as milhares de cartas de amor que chegam do mundo todo.",s:SRC_JUL},
      {t:"A casa de Julieta",x:"A «Casa di Giulietta», em Verona, é do século XIII e tem o famoso balcão. A estátua de Julieta no pátio é a cópia de uma obra de 1969, e a tradição diz que tocá-la dá sorte.",s:SRC_CGI},
      {t:"Os «Baci»",x:"Os Baci («beijos») da Perugina, chocolates lançados em 1922, vêm embrulhados com um bilhetinho de amor escrito em vários idiomas.",s:SRC_BACI}
    ],
    ex:[
      {t:"ver",d:"img:fountain",o:["la fontana","la piazza","il gelato","il cono"],why:"É uma fonte: «la fontana».",fr:"la fontana",pt:"a fonte"},
      {t:"ver",d:"img:strawberry",o:["la fragola","il pistacchio","il cuore","la sera"],why:"É um morango: «la fragola».",fr:"la fragola",pt:"o morango"},
      {t:"situacao",q:"O Luca pergunta se você topa um sorvete. Você aceita. O que diz?",o:["Volentieri!","Offro io!","A sabato!","Mi piace tanto questa piazza."],why:"«Volentieri» = com prazer.",fr:"Volentieri!",pt:"Com prazer!"},
      {t:"lacuna",h:"O Luca diz, com delicadeza, que quer te ver de novo.",s:"Mi ___ rivederti.",o:["piacerebbe","piace","piaceva","piacere"],why:"«Mi piacerebbe» é o condicional: mais delicado que «mi piace».",fr:"Mi piacerebbe rivederti.",pt:"Eu gostaria de te ver de novo."},
      {t:"ordenar",s:"Facciamo una passeggiata?",why:"«Facciamo» (vamos fazer) + «una passeggiata» (um passeio).",pt:"Vamos dar uma volta?"},
      {t:"situacao",q:"Você quer pagar o sorvete dos dois. O que diz?",o:["Offro io!","Ti va un gelato?","Che gusto mi consigli?","Grazie, sei gentile!"],why:"«Offro io» = eu pago, eu convido.",fr:"Offro io!",pt:"Eu pago!"},
      {t:"cultura",q:"O que fazem os voluntários do Club di Giulietta, em Verona?",o:["Respondem às cartas enviadas a Julieta.","Vendem chocolates.","Guiam passeios de lambreta.","Organizam casamentos."],why:"Eles leem e respondem às cartas em nome de Julieta.",src:SRC_JUL},
      {t:"cultura",q:"O que vem junto de cada chocolate Bacio Perugina?",o:["Um bilhetinho de amor.","Uma rosa.","Um cadeado.","Uma moeda."],why:"Cada Bacio vem com um bilhetinho de amor em vários idiomas.",src:SRC_BACI}
    ]
  }]
  ,en:[{
    id:"cafe",t:"At the café",
    img:"en-cafe",alt:"Ilustração em aquarela: um café em Londres com balcão, barista, três pessoas na fila, mesa com bule, chá e bolo, e uma janela com um ônibus vermelho na chuva",pins:[[70,57],[87,31],[47,62],[8,57],[86,63],[22,42]],pt:"No café",who:"Barista",cultT:"O que muda no Reino Unido",place:"o Reino Unido",
    intro:"Você entra num café em Londres, espera na fila, pede algo para beber e comer, diz se vai comer ali ou levar e paga.",
    legend:[[1,"the counter","o balcão"],[2,"the barista","o barista"],[3,"the queue","a fila"],[4,"the teapot","o bule"],[5,"the cake","o bolo"],[6,"the window","a janela"]],
    words:[
      {a:"",w:"coffee",pt:"café",d:"img:coffee"},{a:"",w:"tea",pt:"chá",d:"img:teapot"},{a:"",w:"milk",pt:"leite",d:"img:milk"},{a:"",w:"sugar",pt:"açúcar",d:"img:sugar"},
      {a:"",w:"cake",pt:"bolo",d:"img:cake"},{a:"",w:"muffin",pt:"muffin (bolinho)",d:""},{a:"",w:"cup",pt:"xícara",d:""},{a:"",w:"glass",pt:"copo",d:"img:glass"},
      {a:"",w:"water",pt:"água",d:"img:water"},{a:"",w:"counter",pt:"balcão",d:""},{a:"",w:"table",pt:"mesa",d:"img:table"},{a:"",w:"queue",pt:"fila (inglês britânico)",d:""},
      {a:"",w:"bill",pt:"conta (do restaurante, no inglês britânico)",d:"img:receipt"},{a:"",w:"change",pt:"troco",d:"img:coin"}
    ],
    srcW:"Coffee, milk, sugar, cake, glass, water, table, bill e change já estão no vocabulário do app. Tea, muffin, cup, counter e queue: traduções de Claude, sem fonte conferida.",
    phrases:[
      ["Hi, can I have a coffee, please?","Oi, pode me ver um café, por favor?","Para pedir uma bebida."],
      ["A cup of tea and a muffin, please.","Uma xícara de chá e um muffin, por favor.","Para pedir duas coisas de uma vez."],
      ["Eat in, please.","Para comer aqui, por favor.","Quando vai ficar no café."],
      ["Take away, please.","Para levar, por favor.","Quando vai levar embora (inglês britânico)."],
      ["Can I have some water, please?","Pode me dar um pouco de água, por favor?","Para pedir água."],
      ["How much is it?","Quanto é?","Para saber quanto vai pagar."],
      ["Can I pay by card?","Posso pagar com cartão?","Na hora de pagar."],
      ["Could we have the bill, please?","Pode nos trazer a conta, por favor?","Quando está sentado(a) à mesa e quer pagar."],
      ["Sorry, is anyone sitting here?","Com licença, tem alguém sentado aqui?","Para pedir um lugar na mesa."]
    ],
    dlg:[
      ["s","Hi there! What can I get you?","Oi! O que vai querer?"],
      ["c","Hi. Can I have a cup of tea and a muffin, please?","Oi. Pode me ver uma xícara de chá e um muffin, por favor?"],
      ["s","Sure. Eat in or take away?","Claro. Para comer aqui ou para levar?"],
      ["c","Eat in, please.","Para comer aqui, por favor."],
      ["s","Anything else?","Mais alguma coisa?"],
      ["c","No, thanks. How much is it?","Não, obrigado(a). Quanto é?"],
      ["s","That's four pounds fifty.","São quatro libras e cinquenta."],
      ["c","Can I pay by card?","Posso pagar com cartão?"],
      ["s","Of course. Here you are.","Claro. Aqui está."],
      ["c","Thanks! Bye.","Obrigado(a)! Tchau."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Takeaway» é britânico.",x:"No Reino Unido e na Irlanda, comida para levar é «takeaway». Na América do Norte, o mais comum é «takeout».",s:SRC_TA},
      {t:"Nunca fure a fila.",x:"A fila (queue) é levada a sério: em nenhuma situação se deve passar na frente ou tentar escapar dela.",s:SRC_UCL},
      {t:"«Sorry» por tudo.",x:"Os britânicos pedem desculpas quase por reflexo, até quando não precisa. Se alguém esbarra em você, o normal é os dois dizerem «sorry».",s:SRC_UCL}
    ],
    cult:[
      {t:"Gorjeta",x:"Em restaurantes, muitos já cobram 10% a 15% de serviço; nesse caso não é preciso deixar mais, a não ser que você queira. Procure «service included» na conta.",s:SRC_UCL}
    ],
    ex:[
      {t:"ver",d:"img:teapot",o:["tea","coffee","milk","sugar"],why:"É um bule de chá: «tea».",fr:"tea",pt:"chá"},
      {t:"ver",d:"img:coin",o:["change","bill","cake","queue"],why:"As moedas que voltam depois de pagar são o troco: «change».",fr:"change",pt:"troco"},
      {t:"lacuna",s:"Can I ___ a coffee, please?",o:["have","has","having","to have"],why:"Depois de «can», o verbo fica na forma básica: «can I have».",fr:"Can I have a coffee, please?",pt:"Pode me ver um café, por favor?"},
      {t:"situacao",q:"O barista pergunta: «Eat in or take away?» Você vai sentar e tomar ali. O que responde?",o:["Eat in, please.","Take away, please.","The bill, please.","Bye!"],why:"«Eat in» é comer no local; «take away» é levar.",fr:"Eat in, please.",pt:"Para comer aqui, por favor."},
      {t:"situacao",q:"Você terminou na mesa e quer pagar. O que diz?",o:["Could we have the bill, please?","Could we have the queue, please?","Could we have the change, please?","Could we have the counter, please?"],why:"«The bill» é a conta.",fr:"Could we have the bill, please?",pt:"Pode nos trazer a conta, por favor?"},
      {t:"ordenar",s:"A cup of tea and a muffin, please.",why:"Primeiro o pedido, depois «please».",pt:"Uma xícara de chá e um muffin, por favor."},
      {t:"cultura",q:"Tem uma fila no balcão e você está com pressa. O que fazer?",o:["Entrar no fim da fila e esperar a vez.","Ir direto ao balcão, pela lateral.","Pedir para a pessoa da frente deixar você passar sem explicar.","Chamar o barista de longe."],why:"Furar a fila é muito malvisto.",src:SRC_UCL},
      {t:"cultura",q:"Nos Estados Unidos, alguém diz «takeout». O que é?",o:["Comida para levar: é o que os britânicos chamam de «takeaway».","Comida para comer no local.","A conta do restaurante.","O troco."],why:"«Takeout» (América do Norte) = «takeaway» (Reino Unido).",src:SRC_TA}
    ]
  },{
    id:"hello",t:"Hello!",
    img:"en-hello",alt:"Ilustração em aquarela: uma rua de Londres com uma casa de tijolos e porta azul, uma senhora acenando, duas amigas se abraçando, dois homens apertando a mão e uma padaria",pins:[[22,10],[19,40],[36,31],[61,57],[85,42],[4,22]],pt:"Cumprimentar e se despedir",who:"Vizinha",cultT:"O que muda no Reino Unido",place:"o Reino Unido",
    intro:"Você acaba de se mudar para uma rua em Londres. Cumprimenta a vizinha, encontra uma amiga e passa na padaria.",
    legend:[[1,"the house","a casa"],[2,"the neighbour","a vizinha"],[3,"the hug","o abraço"],[4,"the handshake","o aperto de mão"],[5,"the bakery","a padaria"],[6,"the door","a porta"]],
    words:[
      {a:"",w:"hello",pt:"olá",d:""},{a:"",w:"hi",pt:"oi",d:""},
      {a:"",w:"good morning",pt:"bom dia",d:""},{a:"",w:"good evening",pt:"boa noite (ao chegar)",d:""},
      {a:"",w:"goodbye",pt:"tchau, adeus (no dia a dia, só «tchau»)",d:""},{a:"",w:"see you later",pt:"até mais",d:""},
      {a:"",w:"thank you",pt:"obrigado, obrigada",d:""},{a:"",w:"please",pt:"por favor",d:""},
      {a:"",w:"nice to meet you",pt:"muito prazer",d:""},{a:"",w:"sorry",pt:"desculpe",d:""},{a:"",w:"Mrs",pt:"senhora (antes do sobrenome)",d:""},
      {a:"",w:"neighbour",pt:"vizinho, vizinha (inglês britânico; nos EUA, neighbor)",d:""},{a:"",w:"handshake",pt:"aperto de mão",d:""},{a:"",w:"hug",pt:"abraço",d:""}
    ],
    srcW:"«Neighbour» já está no vocabulário do app. As outras traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Good morning!","Bom dia!","Ao encontrar alguém de manhã."],
      ["Hi! How are you?","Oi! Como vai?","Com amigos e conhecidos."],
      ["I'm fine, thanks. And you?","Estou bem, obrigado(a). E você?","Para responder e devolver a pergunta."],
      ["My name is Ana. Nice to meet you.","Meu nome é Ana. Muito prazer.","Para se apresentar."],
      ["I'm your new neighbour.","Sou sua nova vizinha.","Para se apresentar na rua ou no prédio."],
      ["Good evening, Mrs Smith.","Boa noite, senhora Smith.","Ao chegar, à noite, com alguém que você trata com mais formalidade."],
      ["See you later!","Até mais!","Para se despedir de alguém que vai ver de novo."],
      ["Have a nice day!","Tenha um bom dia!","Ao se despedir de dia."],
      ["Sorry!","Desculpe!","Quando esbarra em alguém."]
    ],
    dlg:[
      ["s","Hello!","Olá!"],
      ["c","Hello! I'm your new neighbour. My name is Ana.","Olá! Sou sua nova vizinha. Meu nome é Ana."],
      ["s","Nice to meet you, Ana! I'm Mary. Are you at number twelve?","Muito prazer, Ana! Eu sou a Mary. Você está no número doze?"],
      ["c","Yes, since Monday.","Sim, desde segunda-feira."],
      ["s","Welcome to the street! How's the move going?","Bem-vinda à rua! Como vai a mudança?"],
      ["c","Fine, thanks. And how are you?","Bem, obrigada. E você, como vai?"],
      ["s","Very well, thanks. Have a nice day, Ana!","Muito bem, obrigada. Tenha um bom dia, Ana!"],
      ["c","Thank you, you too. See you later!","Obrigada, você também. Até mais!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Na dúvida, aperto de mão.",x:"Nem os britânicos têm uma regra clara de cumprimento. Num primeiro encontro, o aperto de mão é a escolha mais segura; em entrevista ou reunião de trabalho, um aperto de mão firme.",s:SRC_UCL},
      {t:"Entusiasmo demais pode soar estranho.",x:"Calor exagerado ou muitos elogios a quem você acabou de conhecer podem parecer íntimos demais, principalmente em situações formais.",s:SRC_CAB},
      {t:"«Sorry» é quase automático.",x:"Os britânicos pedem desculpas por reflexo. Se alguém esbarra em você, o normal é os dois dizerem «sorry».",s:SRC_UCL}
    ],
    cult:[
      {t:"Abraço e beijo, só com amigos próximos",x:"Amigos próximos podem se cumprimentar com um abraço ou um beijo no rosto. Com conhecidos, às vezes basta um aceno de cabeça ou um cumprimento falado.",s:SRC_CAB},
      {t:"Primeiro nome logo cedo",x:"Em situações do dia a dia as pessoas se apresentam pelo primeiro nome e passam a usá-lo rápido, até em ambientes formais. Num primeiro encontro formal, use título e sobrenome e uma frase como «It's a pleasure to meet you».",s:SRC_CAB}
    ],
    ex:[
      {t:"situacao",q:"Você conhece a nova chefe numa reunião formal. O que diz?",o:["It's a pleasure to meet you.","Hiya, mate!","Good night!","See you later!"],why:"Num primeiro encontro formal, uma frase educada como «It's a pleasure to meet you».",fr:"It's a pleasure to meet you.",pt:"É um prazer conhecer você.",src:SRC_CAB},
      {t:"cultura",q:"Primeiro encontro: você não sabe se aperta a mão ou dá um beijo. O que fazer?",o:["Apertar a mão: é a escolha mais segura.","Dar dois beijinhos no rosto.","Dar um abraço apertado.","Só acenar de longe."],why:"Na dúvida, aperto de mão.",src:SRC_UCL},
      {t:"lacuna",s:"Nice to ___ you.",o:["meet","know","make","do"],why:"A expressão fixa é «nice to meet you».",fr:"Nice to meet you.",pt:"Muito prazer."},
      {t:"ordenar",s:"Hello, I'm your new neighbour.",why:"Primeiro o cumprimento, depois a apresentação.",pt:"Olá, sou sua nova vizinha."},
      {t:"situacao",q:"São 20h e você chega em casa e encontra a vizinha. Como cumprimenta?",o:["Good evening!","Good night!","Good morning!","Goodbye!"],why:"Ao chegar, à noite: «good evening». «Good night» se diz ao se despedir ou ir dormir.",fr:"Good evening!",pt:"Boa noite!"},
      {t:"cultura",q:"Como os britânicos costumam usar o primeiro nome?",o:["Passam a usá-lo rápido, até em situações formais.","Só depois de anos de amizade.","Nunca: sempre usam o sobrenome.","Só por escrito."],why:"O primeiro nome é usado bem cedo.",src:SRC_CAB},
      {t:"lacuna",s:"Thank you very ___.",o:["much","many","more","lot"],why:"A expressão é «thank you very much».",fr:"Thank you very much.",pt:"Muito obrigado(a)."},
      {t:"cultura",q:"Na fila do café, alguém esbarra em você sem querer. O que é comum?",o:["Os dois dizerem «sorry».","Só a pessoa que esbarrou falar.","Ninguém dizer nada.","Pedir para chamar o gerente."],why:"Pedir desculpas é quase automático, dos dois lados.",src:SRC_UCL}
    ]
  },{
    id:"bakery",t:"At the bakery",pt:"Na padaria",who:"Baker",place:"o Reino Unido",cultT:"O que muda no Reino Unido",
    img:"en-bakery",alt:"Ilustração em aquarela: uma padaria britânica com pães de forma nas prateleiras, uma cesta de pãezinhos, scones, pãezinhos doces e um bolo na vitrine, o padeiro fatiando um pão, a maquininha de cartão e uma cliente esperando",pins:[[77,40],[35,49],[55,65],[63,32],[17,60],[62,91]],
    intro:"Você entra numa padaria no Reino Unido, pede um pão inteiro fatiado, alguns pãezinhos e scones, e paga com cartão.",
    legend:[[1,"the loaf","o pão (inteiro)"],[2,"the rolls","os pãezinhos"],[3,"the scones","os scones"],[4,"the baker","o padeiro"],[5,"the customer","a cliente"],[6,"the cake","o bolo"]],
    words:[
      {a:"",w:"bread",pt:"pão",d:"img:bread"},{a:"",w:"loaf",pt:"pão inteiro (a loaf of bread)",d:""},{a:"",w:"roll",pt:"pãozinho (bread roll)",d:""},{a:"",w:"bun",pt:"pãozinho doce",d:""},
      {a:"",w:"scone",pt:"scone, bolinho britânico para o chá",d:""},{a:"",w:"cake",pt:"bolo",d:"img:cake"},{a:"",w:"slice",pt:"fatia",d:""},{a:"",w:"sliced",pt:"fatiado",d:""},
      {a:"",w:"wholemeal",pt:"integral (inglês britânico)",d:"img:wheat"},{a:"",w:"baker",pt:"padeiro",d:""},{a:"",w:"paper bag",pt:"saco de papel",d:"img:paperbag"},{a:"",w:"receipt",pt:"recibo, comprovante",d:"img:receipt"},
      {a:"",w:"change",pt:"troco",d:"img:coin"},{a:"",w:"card",pt:"cartão",d:"img:card"}
    ],
    srcW:"Bread, loaf, bun, roll, baker, cake e change já estão no vocabulário do app. «Wholemeal» como termo britânico para integral: conferido na Wikipédia em inglês, «Whole wheat bread» (página aberta em 06/12/2026). As outras traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Can I have a white loaf, please?","Pode me ver um pão branco, por favor?","Para pedir um pão inteiro."],
      ["Sliced, please.","Fatiado, por favor.","Quando perguntam se é para fatiar."],
      ["Four bread rolls, please.","Quatro pãezinhos, por favor.","Para pedir pãezinhos."],
      ["Is this wholemeal?","Este é integral?","Para perguntar sobre o pão."],
      ["Have you got any scones left?","Ainda tem scones?","Quando a vitrine está quase vazia."],
      ["No, that's all, thanks.","Não, é só isso, obrigado(a).","Quando perguntam «Anything else?»."],
      ["How much is that?","Quanto é?","Para saber o total."],
      ["Can I pay by card?","Posso pagar com cartão?","Antes de pagar."],
      ["I don't need a bag, thanks.","Não preciso de saco, obrigado(a).","Se você trouxe sua sacola."]
    ],
    dlg:[
      ["s","Morning! What can I get you?","Bom dia! O que vai ser?"],
      ["c","Hi! A wholemeal loaf, please.","Oi! Um pão integral, por favor."],
      ["s","Sliced or unsliced?","Fatiado ou inteiro?"],
      ["c","Sliced, please.","Fatiado, por favor."],
      ["s","Anything else?","Mais alguma coisa?"],
      ["c","Yes, four bread rolls and two scones.","Sim, quatro pãezinhos e dois scones."],
      ["s","Lovely. That's five pounds twenty.","Ótimo. São cinco libras e vinte."],
      ["c","Can I pay by card?","Posso pagar com cartão?"],
      ["s","Of course. Just tap it here.","Claro. É só aproximar aqui."],
      ["c","Thanks. Bye!","Obrigada. Tchau!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Um pãozinho, muitos nomes.",x:"O pãozinho (bread roll) tem vários nomes regionais no Reino Unido: roll, bap, barm cake, batch, breadcake, bun, cob, teacake e até muffin. Se não entender, aponte e pergunte.",s:SRC_BRL},
      {t:"«Wholemeal» é o integral britânico.",x:"No Reino Unido, o pão integral costuma se chamar «wholemeal»; «whole wheat» também é entendido e é usado nos Estados Unidos e no Canadá.",s:SRC_WML},
      {t:"Nunca fure a fila.",x:"A fila (queue) é levada a sério: em nenhuma situação se deve passar na frente.",s:SRC_UCL}
    ],
    cult:[
      {t:"O pão de forma fatiado",x:"Em 2011, cerca de 80% do pão do Reino Unido era feito pelo processo Chorleywood, criado em 1961 e ligado ao pão branco fatiado. Hoje as padarias artesanais estão crescendo.",s:SRC_CWB},
      {t:"Hot cross buns",x:"O «hot cross bun», pãozinho doce com uma cruz em cima, é tradicionalmente comido na Sexta-feira Santa; hoje é vendido o ano todo.",s:SRC_HCB}
    ],
    ex:[
      {t:"ver",d:"img:bread",o:["bread","cake","change","receipt"],why:"É pão.",fr:"bread",pt:"pão"},
      {t:"ver",d:"img:paperbag",o:["paper bag","loaf","slice","card"],why:"É o saco de papel em que vai o pão.",fr:"paper bag",pt:"saco de papel"},
      {t:"situacao",q:"O padeiro pergunta «Sliced or unsliced?» e você quer o pão em fatias. O que diz?",o:["Sliced, please.","Unsliced, please.","Wholemeal, please.","No, that's all."],why:"«Sliced» é fatiado; «unsliced» é inteiro.",fr:"Sliced, please.",pt:"Fatiado, por favor."},
      {t:"lacuna",h:"O padeiro pergunta «Anything else?» e você não quer mais nada.",s:"No, that's ___, thanks.",o:["all","every","much","enough"],why:"«That's all» quer dizer «é só isso».",fr:"No, that's all, thanks.",pt:"Não, é só isso, obrigado(a)."},
      {t:"ordenar",s:"Can I pay by card?",why:"Pergunta com «can»: primeiro «can», depois «I», depois o verbo.",pt:"Posso pagar com cartão?"},
      {t:"cultura",q:"Em Manchester alguém fala em «barm cake». O que é?",o:["Um pãozinho (bread roll), com nome regional.","Um bolo de aniversário.","Uma torta salgada.","Um biscoito de chocolate."],why:"«Barm cake» é um dos nomes regionais do pãozinho.",src:SRC_BRL},
      {t:"cultura",q:"Quando o «hot cross bun» é tradicionalmente comido?",o:["Na Sexta-feira Santa.","No Natal.","No aniversário da rainha.","Em todo café da manhã."],why:"A tradição é a Sexta-feira Santa, mas hoje se vende o ano todo.",src:SRC_HCB},
      {t:"situacao",q:"Você quer saber se ainda há scones. O que pergunta?",o:["Have you got any scones left?","Can I have a white loaf?","Sliced or unsliced?","How much is that?"],why:"«Have you got any … left?» pergunta se ainda sobrou.",fr:"Have you got any scones left?",pt:"Ainda tem scones?"}
    ]
  },{
    id:"restaurant",t:"At the restaurant",pt:"No restaurante",who:"Waitress",place:"o Reino Unido",cultT:"O que muda no Reino Unido",
    img:"en-restaurant",alt:"Ilustração em aquarela: um restaurante aconchegante em Londres à noite, com lareira, painéis de madeira e chuva na janela; uma garçonete segura a maquininha de cartão ao lado de dois clientes; na mesa, peixe com fritas, uma torta, uma jarra de água da torneira e guardanapos; lá fora, um táxi preto",pins:[[76,48],[64,54],[49,71],[55,81],[15,72],[21,55]],
    intro:"Você janta num restaurante em Londres: pede uma mesa, escolhe entrada e prato principal, pede água da torneira e paga a conta, olhando a taxa de serviço.",
    legend:[[1,"the waitress","a garçonete"],[2,"the card machine","a maquininha de cartão"],[3,"a pie","uma torta (aqui, salgada)"],[4,"fish and chips","peixe empanado com batata frita"],[5,"tap water","água da torneira"],[6,"the fireplace","a lareira"]],
    words:[
      {a:"the",w:"waiter",pt:"garçom (waitress: garçonete)",d:"img:waiter"},{a:"a",w:"table",pt:"mesa",d:"img:table"},{a:"a",w:"reservation",pt:"reserva (também se diz «booking»)",d:""},{a:"the",w:"menu",pt:"cardápio",d:"img:menu"},
      {a:"a",w:"starter",pt:"entrada (o primeiro prato)",d:"img:salad"},{a:"the",w:"main course",pt:"prato principal (ou só «main»)",d:"img:meal"},{a:"a",w:"dessert",pt:"sobremesa (no Reino Unido também «pudding»)",d:"img:dessert"},{a:"a",w:"plate",pt:"prato",d:"img:plate"},
      {a:"a",w:"fork",pt:"garfo",d:"img:fork"},{a:"a",w:"knife",pt:"faca",d:"img:knife"},{a:"a",w:"napkin",pt:"guardanapo",d:"img:napkin"},{a:"",w:"tap water",pt:"água da torneira",d:"img:water"},
      {a:"the",w:"bill",pt:"conta (nos Estados Unidos, «check»)",d:"img:receipt"},{a:"a",w:"tip",pt:"gorjeta",d:"img:coin"}
    ],
    srcW:"Waiter, table, reservation, menu, dessert, plate, fork, knife, napkin, bill e tip já estão no vocabulário do app. Starter, main course, pudding, tap water e o uso de «check» nos Estados Unidos: de Claude, sem fonte conferida. As traduções são de Claude, sem fonte conferida.",
    phrases:[
      ["Hi, a table for two, please.","Oi, uma mesa para dois, por favor.","Ao chegar, para pedir uma mesa."],
      ["I've got a reservation under Silva.","Tenho uma reserva no nome de Silva.","Quando você reservou antes."],
      ["Could we see the menu, please?","Podemos ver o cardápio, por favor?","Para pedir o cardápio."],
      ["I'll have the soup to start, and the fish for my main.","Vou querer a sopa de entrada e o peixe de prato principal.","Para pedir prato por prato."],
      ["What would you recommend?","O que você recomenda?","Quando não sabe o que escolher."],
      ["Could we have some tap water, please?","Pode nos trazer água da torneira, por favor?","Para pedir água de graça."],
      ["I'm allergic to nuts.","Sou alérgico(a) a nozes.","Para avisar de uma alergia."],
      ["Could we have the bill, please?","Pode trazer a conta, por favor?","Quando quiser pagar."],
      ["Can I pay by card?","Posso pagar com cartão?","Na hora de pagar."]
    ],
    dlg:[
      ["s","Good evening! Have you booked?","Boa noite! Vocês reservaram?"],
      ["c","No, sorry. Have you got a table for two?","Não, desculpe. Tem uma mesa para dois?"],
      ["s","Yes, of course. Follow me. Here are your menus. Can I get you any drinks?","Sim, claro. Venham comigo. Aqui estão os cardápios. Querem algo para beber?"],
      ["c","Could we have some tap water, please?","Pode nos trazer água da torneira, por favor?"],
      ["s","Sure. Are you ready to order?","Claro. Já querem pedir?"],
      ["c","Yes. I'll have the fish and chips, please.","Sim. Vou querer o fish and chips, por favor."],
      ["s","Lovely. Would you like a starter?","Ótimo. Querem uma entrada?"],
      ["c","No, thanks. Just the main.","Não, obrigado. Só o prato principal."],
      ["s","How was everything?","Estava tudo bem?"],
      ["c","Delicious, thanks. Could we have the bill, please?","Delicioso, obrigado. Pode trazer a conta, por favor?"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Bill» é a conta.",x:"No Reino Unido se pede «the bill». «Check» é a palavra dos Estados Unidos. E «bill» também é a nota de dinheiro nos Estados Unidos, mas não no Reino Unido.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Entrée» não é entrada em inglês americano.",x:"Nos Estados Unidos, «entree» quer dizer o prato principal. No Reino Unido, a entrada é «starter» e o prato principal é «main» ou «main course».",s:SRC_LF+" (sentido americano de «entree»). «Starter» e «main»: Claude, sem fonte conferida."},
      {t:"Olhe a taxa de serviço antes de dar gorjeta.",x:"Muitos restaurantes já põem na conta uma taxa de serviço, em geral de 10% a 20%. Se ela está lá, não é preciso deixar outra gorjeta.",s:SRC_SUK+" A frase «não é preciso deixar outra gorjeta» é de Claude."}
    ],
    cult:[
      {t:"Água da torneira de graça",x:"Na Inglaterra e no País de Gales, os lugares com licença para vender bebida alcoólica devem dar água da torneira de graça a quem pedir, quando houver como servir.",s:SRC_FTW},
      {t:"Taxa de serviço opcional",x:"Se a conta diz que a taxa de serviço é «discretionary» (opcional), você pode pedir para tirá-la antes de pagar, mesmo que o atendimento tenha sido bom.",s:SRC_SUK},
      {t:"A gorjeta vai para quem atende",x:"Desde outubro de 2024, uma lei (Employment (Allocation of Tips) Act 2023) exige que gorjetas e taxas de serviço vão inteiras para os funcionários, só com desconto de impostos.",s:SRC_SUK}
    ],
    ex:[
      {t:"ver",d:"img:receipt",o:["the bill","the menu","the tip","the starter"],why:"É a conta: «the bill».",fr:"the bill",pt:"a conta"},
      {t:"ver",d:"img:napkin",o:["a napkin","a knife","a plate","a fork"],why:"É um guardanapo.",fr:"a napkin",pt:"um guardanapo"},
      {t:"situacao",q:"Você quer água, mas não quer pagar por água em garrafa. O que pede?",o:["Could we have some tap water, please?","Could we have the bill, please?","A table for two, please.","I'll have the starter."],why:"«Tap water» é a água da torneira, que deve ser servida de graça em lugares que vendem bebida alcoólica.",fr:"Could we have some tap water, please?",pt:"Pode nos trazer água da torneira, por favor?",src:SRC_FTW},
      {t:"lacuna",h:"Você quer pagar.",s:"Could we have the ___, please?",o:["bill","menu","starter","table"],why:"«The bill» é a conta.",fr:"Could we have the bill, please?",pt:"Pode trazer a conta, por favor?"},
      {t:"ordenar",s:"A table for two, please.",why:"Primeiro o que você quer (uma mesa), depois para quantos, e por fim «please».",pt:"Uma mesa para dois, por favor."},
      {t:"situacao",q:"A garçonete pergunta «Would you like a starter?» e você só quer o prato principal. O que responde?",o:["No, thanks. Just the main.","Yes, the bill, please.","Tap water, please.","A table for two."],why:"«Starter» é a entrada; «just the main» é «só o prato principal».",fr:"No, thanks. Just the main.",pt:"Não, obrigado(a). Só o prato principal."},
      {t:"cultura",q:"A conta tem «12.5% discretionary service charge». O que isso quer dizer?",o:["É uma taxa de serviço opcional: você pode pedir para tirar.","É um imposto obrigatório do governo.","É o preço da água.","É uma multa por atraso."],why:"«Discretionary» quer dizer opcional; dá para pedir que seja retirada antes de pagar.",src:SRC_SUK},
      {t:"cultura",q:"Para onde vai a gorjeta num restaurante inglês?",o:["Para os funcionários: a lei exige isso desde 2024.","Para o dono do restaurante.","Para o governo.","Para a cozinha só."],why:"Desde outubro de 2024, gorjetas e taxas de serviço devem ir para os funcionários.",src:SRC_SUK}
    ]
  },{
    id:"market",t:"At the market",pt:"Na feira",who:"Stallholder",place:"o Reino Unido",cultT:"O que muda no Reino Unido",
    img:"en-market",alt:"Ilustração em aquarela: uma feira de rua em Londres, com toldos verdes e casas de tijolo; o feirante, de gorro, entrega um saco de papel com maçãs a uma cliente que paga com o celular na maquininha; na banca, balança e tigelas de maçãs, peras, bananas e ameixas; caixotes de batatas, repolhos e cenouras",pins:[[37,52],[25,76],[34,70],[48,72],[16,90],[70,74]],
    intro:"Num sábado de manhã, você passeia por uma feira de rua em Londres: pede frutas e legumes ao feirante, por quilo ou por unidade, e paga em dinheiro ou com cartão.",
    legend:[[1,"the stallholder","o feirante"],[2,"the scales","a balança"],[3,"the apples","as maçãs"],[4,"the bananas","as bananas"],[5,"the potatoes","as batatas"],[6,"the tote bag","a sacola de pano"]],
    words:[
      {a:"the",w:"market",pt:"feira, mercado",d:"img:market"},{a:"a",w:"stall",pt:"banca, barraca",d:""},{a:"the",w:"stallholder",pt:"feirante (dono da banca)",d:""},{a:"an",w:"apple",pt:"maçã",d:"img:apple"},
      {a:"a",w:"banana",pt:"banana",d:"img:banana"},{a:"a",w:"pear",pt:"pera",d:""},{a:"a",w:"potato",pt:"batata",d:"img:potato"},{a:"a",w:"carrot",pt:"cenoura",d:"img:carrot"},
      {a:"a",w:"cabbage",pt:"repolho",d:"img:cabbage"},{a:"a",w:"kilo",pt:"quilo",d:""},{a:"the",w:"price",pt:"preço",d:""},{a:"",w:"ripe",pt:"maduro",d:""},
      {a:"a",w:"bag",pt:"saco, sacola",d:"img:bag"},{a:"",w:"cash",pt:"dinheiro vivo",d:"img:money"}
    ],
    srcW:"Market, apple, price, bag e cash já estão no vocabulário do app. Stall, stallholder, banana, pear, potato, carrot, cabbage, kilo e ripe: traduções de Claude, sem fonte conferida.",
    phrases:[
      ["Morning!","Bom dia!","Cumprimento curto e comum, de manhã."],
      ["Can I have a kilo of apples, please?","Pode me ver um quilo de maçãs, por favor?","Para pedir por peso."],
      ["Half a kilo of carrots, please.","Meio quilo de cenouras, por favor.","Meio quilo são 500 gramas."],
      ["Four bananas, please.","Quatro bananas, por favor.","Para pedir por unidade."],
      ["How much are the pears?","Quanto custam as peras?","Para saber o preço."],
      ["Are they ripe?","Estão maduras?","Para saber se estão boas para comer."],
      ["That's all, thanks.","É só isso, obrigado(a).","Quando não quer mais nada."],
      ["Can I pay by card?","Posso pagar com cartão?","Para perguntar se aceita cartão."],
      ["I've got my own bag, thanks.","Tenho minha sacola, obrigado(a).","Quando não precisa de saco."]
    ],
    dlg:[
      ["c","Morning!","Bom dia!"],
      ["s","Morning! What can I get you?","Bom dia! O que vai ser?"],
      ["c","Can I have a kilo of apples, please?","Pode me ver um quilo de maçãs, por favor?"],
      ["s","There you go. Anything else?","Aqui está. Mais alguma coisa?"],
      ["c","How much are the pears?","Quanto custam as peras?"],
      ["s","Two pounds a kilo. They're lovely and ripe.","Duas libras o quilo. Estão bem maduras."],
      ["c","Half a kilo, then. And four bananas, please.","Então meio quilo. E quatro bananas, por favor."],
      ["s","Anything else?","Mais alguma coisa?"],
      ["c","No, that's all, thanks. Can I pay by card?","Não, é só isso, obrigado(a). Posso pagar com cartão?"],
      ["s","Course you can. That's four fifty, please. Cheers!","Claro que pode. São quatro e cinquenta, por favor. Valeu!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. «Pounds» no diálogo é a moeda (a libra esterlina), não o peso.",
    care:[
      {t:"O peso é em quilos.",x:"Na Inglaterra, na Escócia e no País de Gales, o que é vendido a granel tem de ser pesado em gramas e quilos. A placa pode mostrar libras-peso ao lado, mas nunca em destaque maior que o quilo.",s:SRC_GWM},
      {t:"«Pound» tem dois sentidos.",x:"«Pound» é a moeda (£, libra esterlina) e também uma medida de peso antiga (cerca de 450 g). Em «two pounds a kilo», é a moeda: duas libras por quilo.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Pint só em alguns casos.",x:"As únicas coisas que podem ser vendidas em medidas antigas são cerveja e sidra de barril e leite em garrafa retornável (por pint) e metais preciosos (por onça troy).",s:SRC_GWM}
    ],
    cult:[
      {t:"Sacola de plástico custa",x:"Desde 21/05/2021, toda loja na Inglaterra cobra no mínimo 10 pence por sacola plástica descartável (antes eram 5 pence, só nas grandes). Leve a sua.",s:SRC_BAG},
      {t:"Funcionou",x:"Segundo o governo, a venda dessas sacolas nos grandes supermercados caiu 95% desde 2015; uma família média passou de cerca de 140 por ano para 4.",s:SRC_BAG},
      {t:"Só na Inglaterra?",x:"As regras de pesos valem para Inglaterra, Escócia e País de Gales; a Irlanda do Norte tem regras próprias.",s:SRC_GWM}
    ],
    ex:[
      {t:"ver",d:"img:carrot",o:["a carrot","a potato","a cabbage","a pear"],why:"É uma cenoura: «a carrot».",fr:"a carrot",pt:"uma cenoura"},
      {t:"ver",d:"img:cabbage",o:["a cabbage","a carrot","an apple","a banana"],why:"É um repolho: «a cabbage».",fr:"a cabbage",pt:"um repolho"},
      {t:"situacao",q:"Você quer 500 gramas de cenouras. O que pede?",o:["Half a kilo of carrots, please.","A kilo of carrots, please.","Two kilos of carrots, please.","Half a carrot, please."],why:"500 g é meio quilo: «half a kilo».",fr:"Half a kilo of carrots, please.",pt:"Meio quilo de cenouras, por favor."},
      {t:"lacuna",h:"O feirante pergunta «Anything else?» e você não quer mais nada.",s:"No, that's ___, thanks.",o:["all","much","ripe","else"],why:"«That's all» quer dizer «é só isso».",fr:"No, that's all, thanks.",pt:"Não, é só isso, obrigado(a)."},
      {t:"ordenar",s:"Can I pay by card?",why:"Pergunta com «Can I» no começo; «pay by card» é «pagar com cartão».",pt:"Posso pagar com cartão?"},
      {t:"situacao",q:"Você quer saber se as peras estão boas para comer hoje. O que pergunta?",o:["Are they ripe?","How much are they?","That's all.","Can I pay by card?"],why:"«Ripe» é maduro: «Are they ripe?» = «Estão maduras?».",fr:"Are they ripe?",pt:"Estão maduras?"},
      {t:"cultura",q:"Na placa da banca está escrito o preço por quilo e, menor, por libra-peso. Isso está certo?",o:["Sim: o quilo é obrigatório e a libra-peso pode vir ao lado, sem destaque maior.","Não: só pode haver libra-peso.","Não: é proibido mostrar libra-peso.","Só vale para leite."],why:"O que é vendido a granel é pesado em gramas e quilos; a medida antiga pode aparecer ao lado.",src:SRC_GWM},
      {t:"cultura",q:"Você esqueceu a sacola e pede uma de plástico numa loja na Inglaterra. O que deve acontecer?",o:["Cobram no mínimo 10 pence pela sacola.","A sacola é sempre de graça.","Sacola de plástico é proibida.","Só cobram em supermercado grande."],why:"Desde 2021 a cobrança mínima de 10p vale para todas as lojas, não só as grandes.",src:SRC_BAG}
    ]
  },{
    id:"station",t:"At the station",pt:"Na estação de trem",who:"Station worker",place:"o Reino Unido",cultT:"O que muda no Reino Unido",
    img:"en-station",alt:"Ilustração em aquarela: uma estação de trem vitoriana na Inglaterra, com teto curvo de ferro e vidro e paredes de tijolo; um grande relógio redondo sem números pendurado no teto; uma viajante de mochila e mala de rodinhas conversa com uma funcionária de colete laranja refletivo, que aponta para a plataforma; ao lado, um trem azul, catracas de bilhete, um banco de madeira e passageiros com guarda-chuvas",pins:[[36,22],[57,72],[45,74],[85,60],[19,79],[31,67]],
    intro:"Você está numa estação de trem britânica de manhã. Pergunta as horas, a que horas sai o trem para Oxford e de qual plataforma, e aprende o jeito britânico de dizer as horas.",
    legend:[[1,"the clock","o relógio"],[2,"the station worker","a funcionária da estação"],[3,"the traveller","a viajante (traveler, nos EUA)"],[4,"the train","o trem"],[5,"the bench","o banco"],[6,"the ticket gates","as catracas de bilhete"]],
    words:[
      {a:"the",w:"station",pt:"estação",d:"img:station"},{a:"the",w:"train",pt:"trem",d:"img:train"},{a:"a",w:"ticket",pt:"bilhete, passagem",d:"img:ticket"},{a:"a",w:"suitcase",pt:"mala",d:"img:suitcase"},
      {a:"the",w:"platform",pt:"plataforma",d:""},{a:"the",w:"clock",pt:"relógio (de parede ou de mesa)",d:"img:clock"},{a:"an",w:"hour",pt:"hora",d:""},{a:"a",w:"minute",pt:"minuto",d:""},
      {a:"a",w:"quarter",pt:"quarto (15 minutos)",d:""},{a:"",w:"today",pt:"hoje",d:""},{a:"",w:"tomorrow",pt:"amanhã",d:""},{a:"the",w:"morning",pt:"manhã",d:"img:sun"},
      {a:"the",w:"evening",pt:"noite (o começo da noite)",d:"img:moon"},{a:"a",w:"week",pt:"semana",d:""}
    ],
    srcW:"Station, train, ticket, suitcase, hour, today, tomorrow, morning, evening e week já estão no vocabulário do app. Platform, clock, minute e quarter: traduções de Claude, sem fonte conferida.",
    phrases:[
      ["What time is it?","Que horas são?","Para perguntar as horas."],
      ["It's nine o'clock.","São nove horas.","Hora certa: número + «o'clock»."],
      ["It's quarter past nine.","São nove e quinze.","«Past» = passado de: um quarto passado das nove."],
      ["It's half past nine.","São nove e meia.","«Half past» = meia passada de."],
      ["It's five to ten.","São cinco para as dez.","«To» = para: cinco para as dez."],
      ["It's ten in the morning.","São dez da manhã.","«In the morning / in the evening» diz se é manhã ou noite."],
      ["What time does the train to Oxford leave?","A que horas sai o trem para Oxford?","Para saber o horário de saída."],
      ["Which platform is it?","Qual é a plataforma?","Para saber onde embarcar."],
      ["What day is it today?","Que dia é hoje?","Resposta: «It's Monday.» (É segunda.)"]
    ],
    dlg:[
      ["c","Excuse me, what time is it?","Com licença, que horas são?"],
      ["s","It's five to ten.","São cinco para as dez."],
      ["c","Thanks. What time does the train to Oxford leave?","Obrigada. A que horas sai o trem para Oxford?"],
      ["s","At quarter past ten.","Às dez e quinze."],
      ["c","Which platform is it?","Qual é a plataforma?"],
      ["s","Platform three, just over there.","Plataforma três, logo ali."],
      ["c","And what time does it get to Oxford?","E a que horas chega a Oxford?"],
      ["s","Half eleven.","Às onze e meia."],
      ["c","Lovely, thank you!","Ótimo, obrigada!"],
      ["s","No worries. Have a good trip!","Imagina. Boa viagem!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. «Half eleven», na fala do funcionário, é o jeito britânico informal de dizer 11h30 (veja «Cuidado»).",
    care:[
      {t:"«Half nine» é 9h30, não 8h30.",x:"No inglês britânico informal, «half» + a hora seguinte quer dizer meia hora DEPOIS: «half ten» = 10h30. Em várias línguas europeias, a mesma forma quer dizer meia hora ANTES, e isso confunde estrangeiros.",s:SRC_DTU},
      {t:"No dia a dia, 12 horas; no horário do trem, 24.",x:"O relógio de 12 horas ainda é muito usado no dia a dia; o de 24 horas aparece nos horários de trem e de transporte, na maioria dos documentos e dos relógios digitais.",s:SRC_DTU},
      {t:"Ponto ou dois-pontos",x:"13:45 e 13.45 são aceitos. A BBC usa dois-pontos; o jornal The Guardian prefere o ponto.",s:SRC_DTU}
    ],
    cult:[
      {t:"A semana costuma começar na segunda",x:"No Reino Unido, a segunda-feira costuma ser tratada como o primeiro dia da semana, mas alguns calendários tradicionais começam no domingo.",s:SRC_DTU},
      {t:"Dia antes do mês",x:"A ordem mais comum é dia/mês/ano (31/12/99), como no Brasil. Na fala e em alguns jornais, o mês às vezes vem primeiro.",s:SRC_DTU},
      {t:"Dias com letra maiúscula",x:"Em inglês, os dias da semana são escritos com letra maiúscula: Monday, Tuesday. (Em português, francês e italiano, com minúscula.)",s:"Escrito por Claude, sem fonte conferida."}
    ],
    ex:[
      {t:"ver",d:"img:clock",o:["the clock","the ticket","the train","the platform"],why:"É um relógio: «the clock».",fr:"the clock",pt:"o relógio"},
      {t:"ver",d:"img:suitcase",o:["a suitcase","a ticket","a station","a week"],why:"É uma mala: «a suitcase».",fr:"a suitcase",pt:"uma mala"},
      {t:"situacao",q:"O relógio marca 9h15. Como você diz?",o:["It's quarter past nine.","It's quarter to nine.","It's half past nine.","It's nine to fifteen."],why:"«Past» = depois: um quarto depois das nove. «Quarter to nine» seria 8h45.",fr:"It's quarter past nine.",pt:"São nove e quinze."},
      {t:"lacuna",h:"O relógio marca 9h55.",s:"It's five ___ ten.",o:["to","past","half","quarter"],why:"«Five to ten» = cinco para as dez.",fr:"It's five to ten.",pt:"São cinco para as dez."},
      {t:"ordenar",s:"Which platform is it?",why:"Pergunta com «Which» (qual) no começo, depois o substantivo.",pt:"Qual é a plataforma?"},
      {t:"situacao",q:"Você quer saber que dia da semana é hoje. O que pergunta?",o:["What day is it today?","What time is it?","Which platform is it?","How much is it?"],why:"«What day» é «que dia».",fr:"What day is it today?",pt:"Que dia é hoje?"},
      {t:"cultura",q:"Um amigo britânico diz: «See you at half nine». A que horas é o encontro?",o:["Às 9h30.","Às 8h30.","Às 9h00.","Às 21h00 em ponto."],why:"No inglês britânico informal, «half nine» = meia hora depois das nove.",src:SRC_DTU},
      {t:"cultura",q:"No painel de partidas da estação, em que formato aparecem as horas?",o:["No relógio de 24 horas (ex.: 14:30).","Só com a.m. e p.m.","Por extenso, em palavras.","Só em minutos."],why:"Os horários de trem e de transporte usam o relógio de 24 horas.",src:SRC_DTU}
    ]
  },{
    id:"shop",t:"In a clothes shop",pt:"Na loja de roupas",who:"Shop assistant",place:"o Reino Unido",cultT:"O que muda no Reino Unido",
    img:"en-shop",alt:"Ilustração em aquarela: uma lojinha de roupas em Londres num dia de chuva, com prateleiras de madeira verde-escura e uma janela grande para casas de tijolo vermelho e um ônibus vermelho de dois andares; uma cliente segura uma blusa de lã cinza diante de um espelho alto enquanto o vendedor, de cardigã, traz no braço um cachecol xadrez e uma calça; ao redor, uma arara de capas de chuva e vestidos, prateleiras de suéteres dobrados, um cabideiro com boné de tweed e gorro de lã, galochas e tênis no chão, um porta-guarda-chuvas, o provador com cortina verde e o balcão com a maquininha de cartão e uma sacola de papel",pins:[[36,46],[69,58],[31,24],[7,30],[73,68],[88,30]],
    intro:"Você entra numa lojinha de roupas em Londres num dia de chuva. O vendedor oferece ajuda, você diz o que procura e o seu tamanho, experimenta no provador e paga.",
    legend:[[1,"the jumper","a blusa de lã"],[2,"the scarf","o cachecol"],[3,"the mirror","o espelho"],[4,"the flat cap","o boné de tweed"],[5,"the wellies","as galochas (botas de borracha)"],[6,"the fitting room","o provador"]],
    words:[
      {a:"a",w:"jumper",pt:"suéter, blusa de lã (inglês britânico)",d:"img:sweater"},{a:"a",w:"scarf",pt:"cachecol",d:"img:scarf"},{a:"a",w:"coat",pt:"casaco",d:"img:coat"},{a:"a",w:"dress",pt:"vestido",d:"img:dress"},
      {a:"a",w:"shirt",pt:"camisa",d:"img:shirt"},{a:"",w:"trousers",pt:"calça (inglês britânico)",d:"img:trousers"},{a:"a",w:"skirt",pt:"saia",d:"img:skirt"},{a:"a",w:"hat",pt:"chapéu",d:"img:hat"},
      {a:"a",w:"cap",pt:"boné, boina",d:"img:cap"},{a:"",w:"boots",pt:"botas",d:"img:boots"},{a:"",w:"trainers",pt:"tênis (inglês britânico)",d:""},{a:"a",w:"mirror",pt:"espelho",d:"img:mirror"},
      {a:"a",w:"size",pt:"tamanho",d:""},{a:"a",w:"receipt",pt:"recibo, cupom do caixa",d:"img:receipt"}
    ],
    srcW:"Shirt, trousers, dress, skirt, coat e hat já estão no vocabulário do app. «Jumper» como blusa de lã é uso sobretudo britânico (Wiktionary, «jumper», página aberta em 06/12/2026). Tradução de scarf, cap, boots, trainers, mirror, size e receipt: de Claude, sem fonte conferida.",
    phrases:[
      ["Hi, can I help you?","Oi, posso ajudar?","O que o vendedor costuma dizer quando você entra."],
      ["I'm just looking, thanks.","Só estou olhando, obrigado(a).","Quando ainda não quer comprar nada."],
      ["I'm looking for a jumper.","Estou procurando uma blusa de lã.","Para dizer o que você quer."],
      ["Have you got this in blue?","Vocês têm esta em azul?","Para pedir outra cor («have you got» é bem britânico)."],
      ["What size are you?","Que tamanho você veste?","O vendedor pergunta o seu tamanho."],
      ["I'm a size 12.","Eu visto 12.","Para dizer o seu tamanho: «I'm a size» + número."],
      ["Can I try it on?","Posso experimentar?","Para ir ao provador («try on» = experimentar roupa)."],
      ["It's a bit small.","Está um pouco pequena.","Ou «a bit big»: um pouco grande."],
      ["I'll take it.","Vou levar.","Quando decide comprar."]
    ],
    dlg:[
      ["s","Hi there, can I help you?","Oi, posso ajudar?"],
      ["c","Hi! I'm looking for a jumper.","Oi! Estou procurando uma blusa de lã."],
      ["s","What size are you?","Que tamanho você veste?"],
      ["c","I'm a size 12. Can I try this one on?","Visto 12. Posso experimentar esta?"],
      ["s","Of course, the fitting room's just there.","Claro, o provador é logo ali."],
      ["c","It's a bit big. Have you got it in a 10?","Está um pouco grande. Vocês têm no 10?"],
      ["s","Yes, here you go. And how about this scarf?","Tenho, aqui está. E que tal este cachecol?"],
      ["c","It's lovely! I'll take both.","É lindo! Vou levar os dois."],
      ["s","Great. Are you paying by card?","Ótimo. Vai pagar com cartão?"],
      ["c","Yes. Thanks, bye!","Sim. Obrigada, tchau!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Pants» não é calça.",x:"No Reino Unido, «pants» quer dizer sobretudo roupa de baixo (cueca ou calcinha). A calça é «trousers». Nos Estados Unidos, «pants» é a calça.",s:SRC_WPA},
      {t:"«Jumper» é a blusa de lã.",x:"No inglês britânico, o suéter de tricô se chama «jumper» (também se ouve «sweater»).",s:SRC_WJU},
      {t:"Troca não é direito automático.",x:"Se a peça não tem defeito e você só mudou de ideia, a loja não é obrigada a devolver o dinheiro. Muitas aceitam a devolução em 14 ou 30 dias, com a peça sem uso, e algumas dão menos prazo na liquidação.",s:SRC_CAD}
    ],
    cult:[
      {t:"Outro número de tamanho",x:"Na tabela de vestidos femininos de uma loja britânica, o tamanho do Reino Unido é o europeu menos 28: UK 10 = EU 38, UK 12 = EU 40. As medidas variam por modelo.",s:SRC_PRI},
      {t:"Com defeito, você está protegido",x:"Se a peça tem defeito, os direitos são outros: você sempre tem proteção, mesmo sem a política de trocas da loja.",s:SRC_CAD},
      {t:"Guarde o recibo",x:"A política de trocas costuma estar no recibo ou no site da loja. Para trocar com mais facilidade, leve o recibo e a peça na embalagem original.",s:SRC_CAD}
    ],
    ex:[
      {t:"ver",d:"img:sweater",o:["a jumper","a shirt","a skirt","a cap"],why:"É uma blusa de lã: no Reino Unido, «a jumper».",fr:"a jumper",pt:"uma blusa de lã"},
      {t:"ver",d:"img:boots",o:["boots","trainers","trousers","a scarf"],why:"São botas: «boots».",fr:"boots",pt:"botas"},
      {t:"situacao",q:"Você quer vestir a blusa antes de comprar. O que diz?",o:["Can I try it on?","I'll take it.","I'm just looking, thanks.","Are you paying by card?"],why:"«Try on» é experimentar roupa.",fr:"Can I try it on?",pt:"Posso experimentar?"},
      {t:"lacuna",h:"O vendedor quer saber o seu tamanho.",s:"What ___ are you?",o:["size","time","card","colour"],why:"«Size» é o tamanho.",fr:"What size are you?",pt:"Que tamanho você veste?"},
      {t:"ordenar",s:"Have you got this in blue?",why:"«Have you got» (vocês têm), «this» (isto) e depois «in» + a cor.",pt:"Vocês têm esta em azul?"},
      {t:"situacao",q:"Em Londres, você quer comprar uma calça. O que pede?",o:["I'm looking for some trousers.","I'm looking for some pants.","I'm looking for a jumper.","I'm looking for a scarf."],why:"No Reino Unido, «pants» é roupa de baixo; a calça é «trousers».",fr:"I'm looking for some trousers.",pt:"Estou procurando uma calça.",src:SRC_WPA},
      {t:"cultura",q:"Você veste 40 no tamanho europeu. Que número procurar num vestido no Reino Unido?",o:["12","40","8","16"],why:"Na tabela consultada, UK 12 = EU 40 (o europeu menos 28).",src:SRC_PRI},
      {t:"cultura",q:"A blusa não tem defeito, você só mudou de ideia. A loja tem de devolver o dinheiro?",o:["Não: depende da política da loja.","Sim, sempre em até 30 dias.","Sim, mas só na liquidação.","Só se você pagou em dinheiro."],why:"Sem defeito, não há direito automático ao reembolso.",src:SRC_CAD}
    ]
  },{
    id:"tube",t:"On the Tube",pt:"No metrô",who:"Station worker",place:"o Reino Unido",cultT:"O que muda no Reino Unido",
    img:"en-tube",alt:"Ilustração em aquarela: a plataforma de uma estação do metrô de Londres, com teto curvo em forma de túnel e azulejos creme; um trem vermelho chega com os faróis acesos; uma jovem de casaco mostarda e bolsa de pano pede informação a um funcionário de turbante, uniforme azul-marinho e colete laranja, que aponta para o trem; ao redor, a faixa amarela na beira da plataforma, um relógio pendurado, um mapa das linhas na parede, um passageiro lendo e um banco de madeira",pins:[[27,52],[47,18],[91,28],[92,82],[22,90],[62,85]],
    intro:"Você está na estação King's Cross, em Londres, e quer ir ao British Museum. Pergunta a um funcionário qual linha pegar, onde descer e como pagar.",
    legend:[[1,"the train","o trem"],[2,"the clock","o relógio"],[3,"the map","o mapa (das linhas)"],[4,"the bench","o banco"],[5,"the yellow line","a faixa amarela (não passe dela)"],[6,"the platform","a plataforma"]],
    words:[
      {a:"the",w:"Tube",pt:"o metrô de Londres (apelido)",d:"img:subway"},{a:"a",w:"station",pt:"estação",d:"img:station"},{a:"a",w:"ticket",pt:"bilhete",d:"img:ticket"},{a:"a",w:"map",pt:"mapa",d:"img:map"},
      {a:"a",w:"line",pt:"linha",d:""},{a:"a",w:"platform",pt:"plataforma",d:""},{a:"a",w:"train",pt:"trem",d:"img:train"},{a:"a",w:"stop",pt:"parada",d:""},
      {a:"the",w:"gap",pt:"o vão (entre o trem e a plataforma)",d:""},{a:"the",w:"way out",pt:"a saída (inglês britânico)",d:"img:door"},{a:"the",w:"stairs",pt:"a escada",d:"img:stairs"},{a:"a",w:"bench",pt:"banco (de sentar)",d:"img:bench"},
      {a:"a",w:"clock",pt:"relógio (de parede)",d:"img:clock"},{a:"a",w:"card",pt:"cartão",d:"img:card"}
    ],
    srcW:"Subway, station, ticket, map e train já estão no vocabulário do app («Tube» é o apelido do metrô de Londres). Tradução de line, platform, stop, gap, way out, stairs, bench, clock e card: de Claude, sem fonte conferida.",
    phrases:[
      ["Excuse me, how do I get to the British Museum?","Com licença, como chego ao British Museum?","Para pedir o caminho."],
      ["Which line is it?","Qual é a linha?","As linhas de Londres têm nomes (Piccadilly, Central…)."],
      ["Take the Piccadilly line.","Pegue a linha Piccadilly.","Para dizer qual linha pegar."],
      ["Get off at Russell Square.","Desça em Russell Square.","«Get off» = descer do trem."],
      ["You need to change at Holborn.","Você precisa trocar de linha em Holborn.","Quando há baldeação."],
      ["How many stops is it?","São quantas paradas?","Para saber se é perto."],
      ["Is this the right platform for Heathrow?","Esta é a plataforma certa para Heathrow?","Para confirmar antes de embarcar."],
      ["Where's the way out?","Onde é a saída?","No metrô de Londres, a saída é «way out»."],
      ["Mind the gap!","Cuidado com o vão!","O aviso famoso: cuidado com o espaço entre o trem e a plataforma."]
    ],
    dlg:[
      ["c","Excuse me, how do I get to the British Museum?","Com licença, como chego ao British Museum?"],
      ["s","Take the Piccadilly line, towards Heathrow.","Pegue a linha Piccadilly, sentido Heathrow."],
      ["c","Is it far?","É longe?"],
      ["s","No, it's just one stop. Get off at Russell Square.","Não, é só uma parada. Desça em Russell Square."],
      ["c","Do I need to change?","Preciso trocar de linha?"],
      ["s","No, it's direct. Have you got a ticket?","Não, é direto. Você tem bilhete?"],
      ["c","I've got a contactless card.","Tenho um cartão por aproximação."],
      ["s","Great. Just touch in and out with the same card.","Ótimo. É só passar o mesmo cartão na entrada e na saída."],
      ["c","Thanks so much!","Muito obrigada!"],
      ["s","You're welcome. And mind the gap!","De nada. E cuidado com o vão!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"O mesmo cartão na entrada e na saída.",x:"Dá para pagar com cartão por aproximação, celular ou relógio. No metrô, use sempre o mesmo cartão ou aparelho para entrar e para sair, senão a tarifa sai errada.",s:SRC_TFV},
      {t:"No ônibus, só na entrada.",x:"Nos ônibus e bondes de Londres, você só passa o cartão ao entrar.",s:SRC_TFV},
      {t:"Bilhete de papel sai mais caro.",x:"Pagar por aproximação («pay as you go») é mais barato do que comprar bilhetes simples.",s:SRC_TFV}
    ],
    cult:[
      {t:"O primeiro do mundo",x:"A origem do metrô de Londres é a Metropolitan Railway, aberta em 10 de janeiro de 1863 como a primeira ferrovia subterrânea de passageiros do mundo.",s:SRC_WLU},
      {t:"Por que «Tube»",x:"O apelido vem dos túneis profundos e redondos, como tubos.",s:SRC_WLU},
      {t:"Onze linhas",x:"São 11 linhas, com cerca de 402 km no total.",s:SRC_WLU}
    ],
    ex:[
      {t:"ver",d:"img:subway",o:["the Tube","the bench","the map","the clock"],why:"É o metrô; em Londres, «the Tube».",fr:"the Tube",pt:"o metrô de Londres"},
      {t:"ver",d:"img:map",o:["a map","a ticket","a card","a platform"],why:"É um mapa: «a map».",fr:"a map",pt:"um mapa"},
      {t:"situacao",q:"Você desceu do trem em Londres e quer sair da estação. O que pergunta?",o:["Where's the way out?","Mind the gap!","Take the Piccadilly line.","Is it far?"],why:"No metrô de Londres, a saída é «way out».",fr:"Where's the way out?",pt:"Onde é a saída?"},
      {t:"lacuna",h:"O funcionário diz em que estação você deve descer.",s:"Get ___ at Russell Square.",o:["off","on","in","out"],why:"«Get off» é descer do trem; «get on» é subir.",fr:"Get off at Russell Square.",pt:"Desça em Russell Square."},
      {t:"ordenar",s:"How many stops is it?",why:"«How many stops» (quantas paradas) + «is it» (são).",pt:"São quantas paradas?"},
      {t:"situacao",q:"Você quer saber se vai precisar trocar de linha. O que pergunta?",o:["Do I need to change?","Where's the way out?","Have you got a ticket?","Mind the gap!"],why:"«Change» aqui é trocar de linha.",fr:"Do I need to change?",pt:"Preciso trocar de linha?"},
      {t:"cultura",q:"Você entrou no metrô com o celular e quer sair. Com o que deve passar na catraca?",o:["Com o mesmo celular que usou para entrar.","Com qualquer cartão.","Com nada: só se paga na entrada.","Com um bilhete de papel."],why:"Use sempre o mesmo cartão ou aparelho na entrada e na saída.",src:SRC_TFV},
      {t:"cultura",q:"Quando abriu a primeira linha do que hoje é o metrô de Londres?",o:["Em 1863, a primeira ferrovia subterrânea de passageiros do mundo.","Em 1900.","Em 1955.","Em 1066."],why:"A Metropolitan Railway abriu em 10/01/1863.",src:SRC_WLU}
    ]
  },{
    id:"hotel",t:"At the hotel",pt:"No hotel",who:"Receptionist",place:"a Inglaterra",cultT:"O que muda na Inglaterra",
    img:"en-hotel",alt:"Ilustração em aquarela: a recepção de um pequeno hotel de família em Londres num dia de chuva; um recepcionista de colete de tweed entrega a chave do quarto a uma hóspede de capa bege e cachecol xadrez, com uma mala verde ao lado; atrás dele, um armário de madeira com as chaves penduradas; no balcão, uma campainha de metal, um vaso de flores e o livro de hóspedes aberto; à esquerda, uma escada com carpete; pela janela grande, casas de tijolo vermelho e um poste de luz; num canto, uma mesinha com bule, xícara e torradas",pins:[[4,14],[34,4],[31,59],[46,59],[84,78],[91,40]],
    intro:"Você chega a um hotelzinho de família em Londres. Diz que tem uma reserva, mostra o passaporte, pergunta sobre o café da manhã e em que andar fica o quarto.",
    legend:[[1,"the stairs","a escada"],[2,"the keys","as chaves"],[3,"the bell","a campainha"],[4,"the guest book","o livro de hóspedes"],[5,"the suitcase","a mala"],[6,"breakfast","o café da manhã"]],
    words:[
      {a:"a",w:"hotel",pt:"hotel",d:"img:hotel"},{a:"a",w:"room",pt:"quarto",d:"img:bedroom"},{a:"a",w:"key",pt:"chave",d:"img:key"},{a:"a",w:"booking",pt:"reserva (também «reservation»)",d:""},
      {a:"a",w:"night",pt:"noite",d:"img:moon"},{a:"a",w:"bed",pt:"cama",d:"img:bed"},{a:"the",w:"stairs",pt:"escada",d:"img:stairs"},{a:"the",w:"lift",pt:"elevador (nos EUA: elevator)",d:""},
      {a:"the",w:"floor",pt:"andar (e também chão)",d:""},{a:"a",w:"suitcase",pt:"mala",d:"img:suitcase"},{a:"a",w:"passport",pt:"passaporte",d:"img:passport"},{a:"the",w:"breakfast",pt:"café da manhã",d:"img:coffee"},
      {a:"the",w:"shower",pt:"chuveiro",d:""},{a:"the",w:"bell",pt:"campainha",d:"img:bell"}
    ],
    srcW:"Hotel, key, night, bed, stairs, suitcase e passport já estão no vocabulário do app. Tradução de room, booking, lift, floor, breakfast, shower e bell: de Claude, sem fonte conferida.",
    phrases:[
      ["I have a booking under the name Silva.","Tenho uma reserva em nome de Silva.","Para fazer o check-in. «Under the name» = em nome de."],
      ["How many nights?","Quantas noites?","O recepcionista pergunta."],
      ["For two nights.","Para duas noites.","Plural regular: night → nights."],
      ["Do you have a double room?","Vocês têm um quarto de casal?","Quando não tem reserva."],
      ["Is breakfast included?","O café da manhã está incluído?","«Included» = incluído."],
      ["What time is breakfast?","A que horas é o café da manhã?","Para saber o horário."],
      ["Which floor is my room on?","Em que andar fica o meu quarto?","Em inglês a preposição «on» vai para o fim da pergunta."],
      ["It's on the first floor.","Fica no primeiro andar.","Na Inglaterra, como no Brasil, o térreo é o «ground floor» e o «first floor» é o andar de cima."],
      ["There's no hot water.","Não tem água quente.","Para reclamar de um problema no quarto."]
    ],
    dlg:[
      ["c","Good evening! I have a booking under the name Silva.","Boa noite! Tenho uma reserva em nome de Silva."],
      ["s","Good evening! How many nights?","Boa noite! Quantas noites?"],
      ["c","For two nights.","Para duas noites."],
      ["s","Lovely. Could I see your passport, please?","Ótimo. Posso ver o seu passaporte, por favor?"],
      ["c","Here you are. Is breakfast included?","Aqui está. O café da manhã está incluído?"],
      ["s","Yes, it is. From seven to ten, in the dining room.","Sim, está. Das sete às dez, na sala de refeições."],
      ["c","Which floor is my room on?","Em que andar fica o meu quarto?"],
      ["s","It's on the first floor. I'm afraid there's no lift.","Fica no primeiro andar. Infelizmente não tem elevador."],
      ["c","That's fine. Thank you!","Tudo bem. Obrigada!"],
      ["s","Here's your key. Enjoy your stay!","Aqui está a sua chave. Boa estadia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. «Lovely» e «I'm afraid» (= infelizmente, sinto muito) são muito usados no inglês britânico.",
    care:[
      {t:"First floor não é o térreo.",x:"No Reino Unido, o andar da rua é o «ground floor»; o «first floor» é o de cima. Nos Estados Unidos é diferente: lá o andar da rua já é o «first floor».",s:SRC_WST},
      {t:"Lift ou elevator?",x:"Na Inglaterra se diz «lift»; «elevator» é a palavra dos Estados Unidos. Os dois querem dizer elevador.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Bed and breakfast».",x:"Um «B&B» oferece pernoite e café da manhã. No Reino Unido, a maioria tem banheiro privativo no quarto («en suite»).",s:SRC_WBB}
    ],
    cult:[
      {t:"O café da manhã inglês",x:"O «full English breakfast» costuma ter bacon, salsichas, ovos, tomate, cogumelos, feijão cozido e torrada. Não há um cardápio fixo: muda de lugar para lugar.",s:SRC_WFB},
      {t:"Estrelas nos B&Bs",x:"No Reino Unido, os B&Bs recebem estrelas da VisitBritain e da AA (associação de motoristas), como os hotéis.",s:SRC_WBB},
      {t:"Andares de baixo",x:"Um subsolo muitas vezes aparece como «lower ground floor» nos prédios britânicos.",s:SRC_WST}
    ],
    ex:[
      {t:"ver",d:"img:key",o:["a key","a suitcase","a bed","a passport"],why:"É uma chave: «a key».",fr:"a key",pt:"uma chave"},
      {t:"ver",d:"img:bed",o:["a bed","a night","a floor","a shower"],why:"É uma cama: «a bed».",fr:"a bed",pt:"uma cama"},
      {t:"situacao",q:"Você chega ao hotel e já tem reserva. O que diz?",o:["I have a booking under the name Silva.","How many nights?","There's no hot water.","Enjoy your stay!"],why:"«I have a booking» = tenho uma reserva.",fr:"I have a booking under the name Silva.",pt:"Tenho uma reserva em nome de Silva."},
      {t:"lacuna",h:"Você quer saber se o café da manhã está incluído.",s:"Is breakfast ___?",o:["included","first","afraid","lovely"],why:"«Included» = incluído.",fr:"Is breakfast included?",pt:"O café da manhã está incluído?"},
      {t:"ordenar",s:"Which floor is my room on?",why:"«Which floor» (que andar) + «is my room» (é o meu quarto) + «on» no fim.",pt:"Em que andar fica o meu quarto?"},
      {t:"situacao",q:"No quarto, o chuveiro só sai frio. O que diz na recepção?",o:["There's no hot water.","Is breakfast included?","For two nights.","It's on the first floor."],why:"«Hot water» = água quente.",fr:"There's no hot water.",pt:"Não tem água quente."},
      {t:"cultura",q:"Num hotel de Londres, o seu quarto fica no «first floor». Onde é?",o:["Um andar acima do térreo.","No térreo, no andar da rua.","No subsolo.","No último andar."],why:"No Reino Unido o térreo é o «ground floor»; o «first floor» é o andar de cima.",src:SRC_WST},
      {t:"cultura",q:"O que costuma vir num «full English breakfast»?",o:["Ovos, bacon, salsichas, feijão e torrada.","Só café e croissant.","Pão de queijo e suco.","Arroz e peixe."],why:"Bacon, salsichas, ovos, tomate, cogumelos, feijão e torrada são o mais comum.",src:SRC_WFB}
    ]
  },{
    id:"directions",t:"Asking the way",pt:"Pedir informação na rua",who:"Passer-by",place:"a Inglaterra",cultT:"O que muda na Inglaterra",
    img:"en-directions",alt:"Ilustração em aquarela: uma rua de Londres num dia claro e nublado; uma turista de capa bege e sacola de pano segura um mapa aberto enquanto um senhor de boina, paletó de tweed e guarda-chuva fechado aponta o caminho; atrás, casas brancas geminadas com grades pretas e portas coloridas, a faixa de pedestres listrada com postes pretos e brancos de globo laranja, um semáforo, um táxi preto, a grade verde de uma praça arborizada e, ao longe, a torre pontuda de uma igreja",pins:[[27,49],[60,76],[84,22],[72,30],[58,12],[92,40]],
    intro:"Você está numa rua de Londres com o mapa na mão e quer chegar ao British Museum. Para alguém na rua, pede licença, pergunta o caminho e entende a resposta: left, right, straight on.",
    legend:[[1,"the map","o mapa"],[2,"the zebra crossing","a faixa de pedestres"],[3,"the traffic lights","o semáforo"],[4,"a black cab","um táxi preto"],[5,"the church","a igreja"],[6,"the square","a praça"]],
    words:[
      {a:"the",w:"street",pt:"rua",d:"img:street"},{a:"a",w:"map",pt:"mapa",d:"img:map"},{a:"",w:"left",pt:"esquerda",d:""},{a:"",w:"right",pt:"direita",d:""},
      {a:"",w:"straight on",pt:"em frente, reto",d:"img:arrow"},{a:"the",w:"corner",pt:"esquina",d:""},{a:"the",w:"traffic lights",pt:"semáforo",d:""},{a:"a",w:"zebra crossing",pt:"faixa de pedestres (listrada)",d:""},
      {a:"the",w:"square",pt:"praça",d:""},{a:"the",w:"church",pt:"igreja",d:"img:church"},{a:"the",w:"bridge",pt:"ponte",d:"img:bridge"},{a:"the",w:"museum",pt:"museu",d:"img:museum"},
      {a:"",w:"far",pt:"longe",d:""},{a:"",w:"near",pt:"perto",d:""}
    ],
    srcW:"Street, map, left, right, corner, square, church, bridge, museum, far e near já estão no vocabulário do app. Tradução de «straight on», «traffic lights» e «zebra crossing»: de Claude, sem fonte conferida.",
    phrases:[
      ["Excuse me, sorry to bother you.","Com licença, desculpe incomodar.","Jeito educado de parar alguém na rua."],
      ["How do I get to the British Museum?","Como eu chego ao British Museum?","«How do I get to…?» = como eu chego a…?"],
      ["Is it far from here?","É longe daqui?","«Far from» = longe de."],
      ["Go straight on.","Siga em frente.","No inglês britânico se diz «straight on»; nos EUA, «straight ahead»."],
      ["Turn left at the traffic lights.","Vire à esquerda no semáforo.","«Traffic lights» vai no plural."],
      ["Take the second right.","Pegue a segunda à direita.","Jeito curto de dizer «a segunda rua à direita»."],
      ["It's about ten minutes' walk.","Fica a uns dez minutos a pé.","«About» = mais ou menos."],
      ["Could you show me on the map?","O senhor poderia me mostrar no mapa?","Quando a explicação ficou difícil."],
      ["Thanks a lot, have a nice day!","Muito obrigada, tenha um bom dia!","Para se despedir."]
    ],
    dlg:[
      ["c","Excuse me, sorry to bother you. How do I get to the British Museum?","Com licença, desculpe incomodar. Como eu chego ao British Museum?"],
      ["s","The British Museum? It's not far at all.","O British Museum? Não é nada longe."],
      ["c","Can I walk there?","Dá para ir a pé?"],
      ["s","Yes, it's about ten minutes' walk. Go straight on to the traffic lights.","Dá, fica a uns dez minutos a pé. Siga em frente até o semáforo."],
      ["c","To the traffic lights, OK.","Até o semáforo, certo."],
      ["s","Then turn left, and take the second right. You'll see it on the corner.","Depois vire à esquerda e pegue a segunda à direita. Você vai ver o museu na esquina."],
      ["c","Sorry, could you show me on the map?","Desculpe, o senhor poderia me mostrar no mapa?"],
      ["s","Of course. We're here, by the square. The museum is just there.","Claro. Nós estamos aqui, perto da praça. O museu fica bem ali."],
      ["c","Thanks a lot, have a nice day!","Muito obrigada, tenha um bom dia!"],
      ["s","You're welcome. Mind how you go!","De nada. Vá com cuidado!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O caminho do diálogo é um exemplo, não um trajeto real. «Mind how you go» é uma despedida britânica que quer dizer «vá com cuidado».",
    care:[
      {t:"Aqui se dirige pela esquerda.",x:"No Reino Unido os carros andam pela esquerda, ao contrário do Brasil. Ao atravessar, os carros mais próximos vêm do lado que você não espera: olhe para os dois lados.",s:SRC_LRT},
      {t:"Na faixa listrada, o carro para.",x:"Desde 29 de janeiro de 2022, motoristas devem dar passagem a quem está numa «zebra crossing» e também, nos cruzamentos, a quem está esperando para atravessar.",s:SRC_HC22},
      {t:"Olhe e escute antes de atravessar.",x:"O código britânico para pedestres manda parar antes do meio-fio, olhar em volta e escutar, porque o trânsito pode vir de qualquer direção, e só atravessar em linha reta, sem correr.",s:SRC_HCP}
    ],
    cult:[
      {t:"As bolas laranja",x:"As faixas listradas britânicas têm postes pretos e brancos com globos laranja que piscam: os «Belisha beacons», com o nome do ministro dos Transportes Leslie Hore-Belisha. Existem desde 1934.",s:SRC_ZEB},
      {t:"Um terço do mundo",x:"Cerca de 75 países e territórios dirigem pela esquerda, mais ou menos um terço da população do mundo.",s:SRC_LRT},
      {t:"«Sorry» serve para tudo",x:"Os britânicos usam «sorry» também para chamar a atenção ou pedir para repetir («Sorry?»), não só para pedir desculpas.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    ex:[
      {t:"ver",d:"img:church",o:["the church","the square","the street","the bridge"],why:"É uma igreja: «the church».",fr:"the church",pt:"a igreja"},
      {t:"ver",d:"img:map",o:["a map","a corner","a museum","a street"],why:"É um mapa: «a map».",fr:"a map",pt:"um mapa"},
      {t:"situacao",q:"Você quer perguntar o caminho a alguém na rua. Como começa?",o:["Excuse me, sorry to bother you.","Go straight on.","Mind how you go!","Take the second right."],why:"Primeiro se pede licença: «Excuse me».",fr:"Excuse me, sorry to bother you.",pt:"Com licença, desculpe incomodar."},
      {t:"lacuna",h:"A pessoa diz para você virar à esquerda no semáforo.",s:"Turn ___ at the traffic lights.",o:["left","right","far","near"],why:"«Left» = esquerda.",fr:"Turn left at the traffic lights.",pt:"Vire à esquerda no semáforo."},
      {t:"ordenar",s:"How do I get to the British Museum?",why:"«How do I get to» (como eu chego a) + «the British Museum».",pt:"Como eu chego ao British Museum?"},
      {t:"situacao",q:"A explicação ficou difícil. O que você pede?",o:["Could you show me on the map?","Is it far from here?","Turn left at the traffic lights.","You're welcome."],why:"«Could you show me…?» = poderia me mostrar…?",fr:"Could you show me on the map?",pt:"O senhor poderia me mostrar no mapa?"},
      {t:"cultura",q:"Em Londres você vai atravessar a rua. Por que tomar cuidado extra?",o:["Porque os carros andam pela esquerda, ao contrário do Brasil.","Porque é proibido atravessar a pé.","Porque os carros nunca param na faixa.","Porque só se atravessa à noite."],why:"No Reino Unido se dirige pela esquerda: os carros vêm do lado que você não espera.",src:SRC_LRT},
      {t:"cultura",q:"O que são os postes com bolas laranja nas faixas listradas?",o:["Os «Belisha beacons», que marcam a faixa de pedestres.","Postes de luz comuns.","Pontos de ônibus.","Caixas de correio."],why:"São os «Belisha beacons», usados desde 1934.",src:SRC_ZEB}
    ]
  },{
    id:"pharmacy",t:"At the chemist's",pt:"Na farmácia",who:"Pharmacist",place:"a Inglaterra",cultT:"O que muda na Inglaterra",
    img:"en-pharmacy",alt:"Ilustração em aquarela: o interior de uma farmácia antiga em Londres; uma jovem de capa de chuva azul-marinho e cachecol vinho, com um lenço no nariz vermelho e um guarda-chuva fechado na mão, conversa com uma farmacêutica de cabelos brancos, óculos e jaleco branco atrás de um balcão de madeira; no balcão, uma caixinha verde-clara, um frasco âmbar de xarope e um termômetro num estojo azul; atrás, prateleiras com potes de vidro cheios de ervas; na vitrine, dois frascos de vidro com líquido vermelho e azul e, lá fora, uma rua de Londres com casas de tijolos debaixo de chuva",pins:[[72,82],[56,80],[46,92],[49,76],[80,50],[92,30]],
    intro:"Você está em Londres, num dia de chuva, e pegou um resfriado. Entra numa farmácia («chemist's»), explica o que sente e pede um remédio sem receita. A farmacêutica faz perguntas e dá conselhos.",
    legend:[[1,"the thermometer","o termômetro"],[2,"the cough syrup","o xarope para tosse"],[3,"the umbrella","o guarda-chuva"],[4,"the box of tablets","a caixa de comprimidos"],[5,"the pharmacist","a farmacêutica"],[6,"the jars","os potes"]],
    words:[
      {a:"the",w:"pharmacy",pt:"farmácia",d:"img:pharmacy"},{a:"the",w:"chemist",pt:"farmacêutico (no inglês britânico; «the chemist's» = a farmácia)",d:""},{a:"the",w:"pharmacist",pt:"farmacêutico ou farmacêutica",d:""},{a:"the",w:"medicine",pt:"remédio",d:"img:medicine"},
      {a:"the",w:"prescription",pt:"receita médica",d:""},{a:"a",w:"fever",pt:"febre",d:"img:thermometer"},{a:"a",w:"cough",pt:"tosse",d:""},{a:"the",w:"throat",pt:"garganta",d:""},
      {a:"the",w:"head",pt:"cabeça",d:"img:head"},{a:"the",w:"pain",pt:"dor",d:""},{a:"the",w:"syrup",pt:"xarope",d:"img:bottle"},{a:"a",w:"tablet",pt:"comprimido",d:""},
      {a:"the",w:"thermometer",pt:"termômetro",d:"img:thermometer"},{a:"the",w:"doctor",pt:"médico",d:"img:doctor"}
    ],
    srcW:"Pharmacy, medicine, prescription, fever, cough, throat, head, pain e doctor já estão no vocabulário do app. «Chemist» (britânico: quem prepara e vende remédios; «chemist's» é a loja) conferido no Oxford Learner's Dictionaries, página aberta em 07/12/2026. Tradução de pharmacist, syrup, tablet e thermometer: de Claude, sem fonte conferida.",
    phrases:[
      ["Hello, I've got a cold.","Olá, estou resfriada.","«Have got a cold» = estar resfriado. Atenção: sozinho, «cold» quer dizer frio."],
      ["I've got a sore throat.","Estou com dor de garganta.","«Sore» = dolorido."],
      ["I've got a headache.","Estou com dor de cabeça.","«Headache» = head (cabeça) + ache (dor)."],
      ["I've got a cough.","Estou com tosse.","Com «a»: a cough."],
      ["Have you got a temperature?","Você está com febre?","No dia a dia, «a temperature» também quer dizer febre."],
      ["How long have you had it?","Há quanto tempo você está assim?","«How long have you had…?» = há quanto tempo você tem…?"],
      ["For two days.","Há dois dias.","«For» + tempo = há (e ainda continua)."],
      ["Do I need a prescription?","Preciso de receita?","«Need» = precisar."],
      ["Take one tablet three times a day.","Tome um comprimido três vezes ao dia.","«Take» = tomar (remédio)."]
    ],
    dlg:[
      ["c","Hello. I've got a cold and a sore throat.","Olá. Estou resfriada e com dor de garganta."],
      ["s","Oh dear. How long have you had it?","Ah, que pena. Há quanto tempo você está assim?"],
      ["c","For two days. And I've got a cough too.","Há dois dias. E também estou com tosse."],
      ["s","Have you got a temperature?","Você está com febre?"],
      ["c","No, I haven't.","Não, não estou."],
      ["s","Are you taking any other medicine?","Está tomando algum outro remédio?"],
      ["c","No, nothing. Do I need a prescription?","Não, nada. Preciso de receita?"],
      ["s","No, you don't. Try this cough syrup and these throat lozenges.","Não precisa. Experimente este xarope para tosse e estas pastilhas para a garganta."],
      ["c","Thank you. How often should I take it?","Obrigada. De quanto em quanto tempo devo tomar?"],
      ["s","Three times a day. If you're not better in a few days, see a doctor.","Três vezes ao dia. Se não melhorar em alguns dias, procure um médico."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. Não é conselho médico: o remédio e a dose do diálogo são só um exemplo de conversa.",
    care:[
      {t:"Três tipos de remédio.",x:"No Reino Unido há remédios com receita (POM), remédios de farmácia (P), que só se vendem na farmácia com um farmacêutico presente e costumam ficar atrás do balcão, e os da lista geral (GSL), vendidos até em supermercados.",s:SRC_MHR},
      {t:"Dor de garganta: o farmacêutico pode atender.",x:"Na Inglaterra, desde 31 de janeiro de 2024, o serviço «Pharmacy First» do NHS deixa o farmacêutico tratar sete problemas comuns, entre eles dor de garganta (a partir de 5 anos), sem consulta marcada nem encaminhamento do médico.",s:SRC_PHF},
      {t:"999 ou 111?",x:"Ligue 999 numa emergência que ameaça a vida. Use o 111 do NHS quando precisa de ajuda médica logo, mas não é emergência: ele indica o serviço certo, como uma farmácia ou um atendimento de urgência.",s:SRC_111}
    ],
    cult:[
      {t:"«Chemist's» = farmácia",x:"No inglês britânico, a farmácia muitas vezes é «the chemist's», e o farmacêutico, «the chemist». Nos Estados Unidos se diz «drugstore».",s:SRC_OCH},
      {t:"«A temperature»",x:"Em inglês, «I've got a temperature» quer dizer «estou com febre», embora toda pessoa tenha uma temperatura.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«I've got» ou «I have»",x:"No Reino Unido se ouve muito «I've got a cold»; «I have a cold» também está certo e é mais comum nos Estados Unidos.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    ex:[
      {t:"ver",d:"img:thermometer",o:["the thermometer","the syrup","the tablet","the prescription"],why:"É um termômetro: «the thermometer».",fr:"the thermometer",pt:"o termômetro"},
      {t:"ver",d:"img:pharmacy",o:["the pharmacy","the throat","the cough","the head"],why:"É uma farmácia: «the pharmacy».",fr:"the pharmacy",pt:"a farmácia"},
      {t:"situacao",q:"Sua garganta dói. O que você diz?",o:["I've got a sore throat.","I've got a headache.","I've got a cough.","For two days."],why:"«Sore throat» = dor de garganta.",fr:"I've got a sore throat.",pt:"Estou com dor de garganta."},
      {t:"lacuna",h:"A farmacêutica quer saber há quanto tempo você está doente.",s:"How ___ have you had it?",o:["long","often","many","much"],why:"«How long» = quanto tempo.",fr:"How long have you had it?",pt:"Há quanto tempo você está assim?"},
      {t:"ordenar",s:"Do I need a prescription?",why:"«Do I need» (eu preciso) + «a prescription» (de uma receita).",pt:"Preciso de receita?"},
      {t:"situacao",q:"A farmacêutica pergunta se você tem febre. Você não tem. O que responde?",o:["No, I haven't.","Yes, I've got a cold.","Three times a day.","Do I need a prescription?"],why:"A pergunta foi «Have you got…?», então a resposta curta é «No, I haven't».",fr:"No, I haven't.",pt:"Não, não estou."},
      {t:"cultura",q:"Na Inglaterra, você está com dor de garganta. Onde pode ser atendida sem marcar consulta?",o:["Numa farmácia, pelo serviço «Pharmacy First».","Só no hospital.","Só com receita do médico.","Em nenhum lugar: é preciso marcar."],why:"Desde 2024 o farmacêutico pode tratar dor de garganta pelo «Pharmacy First», sem consulta marcada.",src:SRC_PHF},
      {t:"cultura",q:"Para que serve o 111 no Reino Unido?",o:["Ajuda médica rápida quando não é emergência.","Emergências que ameaçam a vida.","Chamar a polícia.","Pedir um táxi."],why:"O 111 é para quando você precisa de ajuda logo, mas não é emergência; para emergências é o 999.",src:SRC_111}
    ]
  },{
    id:"airport",t:"At the airport",pt:"No aeroporto",who:"Security officer",place:"a Inglaterra",cultT:"O que muda na Inglaterra",
    img:"en-airport",alt:"Ilustração em aquarela: o controle de segurança de um aeroporto de Londres; uma jovem de casaco azul-marinho e cachecol vinho coloca a bolsa de couro numa bandeja cinza sobre a esteira de rolos; na bandeja, um casaco dobrado e um saquinho plástico transparente com frascos pequenos; um funcionário sorridente de suéter escuro e gravata indica o que fazer; atrás, o pórtico do detector de metais, passageiros esperando na fila e, pelas janelas, um céu cinzento e aviões na pista",pins:[[80,70],[55,88],[38,62],[70,45],[12,16],[95,18]],
    intro:"Você está no aeroporto de Heathrow, em Londres, e vai voltar para casa. No controle de segurança, um funcionário explica o que fazer com a bagagem de mão, os líquidos e o casaco.",
    legend:[[1,"the tray","a bandeja"],[2,"the liquids","os líquidos (no saquinho transparente)"],[3,"the handbag","a bolsa"],[4,"the security officer","o funcionário da segurança"],[5,"the queue","a fila"],[6,"the plane","o avião"]],
    words:[
      {a:"the",w:"airport",pt:"aeroporto",d:"img:airport"},{a:"the",w:"plane",pt:"avião",d:"img:plane"},{a:"the",w:"passport",pt:"passaporte",d:"img:passport"},{a:"the",w:"suitcase",pt:"mala",d:"img:suitcase"},
      {a:"the",w:"boarding pass",pt:"cartão de embarque",d:""},{a:"the",w:"gate",pt:"portão",d:""},{a:"the",w:"flight",pt:"voo",d:""},{a:"the",w:"hand luggage",pt:"bagagem de mão",d:"img:bag"},
      {a:"",w:"security",pt:"segurança (o controle do aeroporto)",d:""},{a:"the",w:"tray",pt:"bandeja",d:""},{a:"the",w:"liquids",pt:"líquidos",d:""},{a:"",w:"delayed",pt:"atrasado",d:"img:clock"},
      {a:"the",w:"seat",pt:"assento",d:""},{a:"the",w:"aisle",pt:"corredor (do avião)",d:""}
    ],
    srcW:"Airport, plane, passport, suitcase, gate, flight e seat já estão no vocabulário do app. Tradução de boarding pass, hand luggage, security, tray, liquids, delayed e aisle: de Claude, sem fonte conferida. «Aisle» se pronuncia como «ail» (o «s» é mudo).",
    phrases:[
      ["Here's my boarding pass.","Aqui está o meu cartão de embarque.","«Here's» = here is (aqui está)."],
      ["Please put your bag in the tray.","Por favor, coloque a sua bolsa na bandeja.","O que o funcionário pede."],
      ["Do I need to take out my liquids?","Preciso tirar os meus líquidos?","«Take out» = tirar (de dentro)."],
      ["Could you take off your coat, please?","Poderia tirar o casaco, por favor?","«Take off» = tirar (roupa)."],
      ["Is the flight delayed?","O voo está atrasado?","«Delayed» = atrasado."],
      ["Which gate is it?","Qual é o portão?","Para achar o portão."],
      ["Could I have an aisle seat?","Eu poderia ficar num assento no corredor?","Na janela: «a window seat»."],
      ["Mind the step.","Cuidado com o degrau.","«Mind» = cuidado com."],
      ["Have a safe flight!","Boa viagem!","Literalmente: tenha um voo seguro."]
    ],
    dlg:[
      ["s","Good morning. Boarding pass, please.","Bom dia. Cartão de embarque, por favor."],
      ["c","Here you are.","Aqui está."],
      ["s","Thanks. Please put your bag and your coat in the tray.","Obrigado. Por favor, coloque a bolsa e o casaco na bandeja."],
      ["c","Do I need to take out my liquids?","Preciso tirar os meus líquidos?"],
      ["s","Yes, please. In a clear plastic bag, on their own.","Sim, por favor. Num saco plástico transparente, separados."],
      ["c","Okay. And my laptop?","Tudo bem. E o meu notebook?"],
      ["s","That can stay in your bag. Walk through, please.","Esse pode ficar na bolsa. Pode passar, por favor."],
      ["c","Sorry, do you know which gate it is for the Lisbon flight?","Desculpe, sabe qual é o portão do voo para Lisboa?"],
      ["s","Check the screens after security. Have a safe flight!","Confira nas telas depois da segurança. Boa viagem!"],
      ["c","Thank you!","Obrigada!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O que tirar da bolsa muda de aeroporto para aeroporto: o diálogo é só um exemplo.",
    care:[
      {t:"Líquidos: cada aeroporto tem a sua regra.",x:"Na maioria dos aeroportos do Reino Unido, frascos com mais de 100 ml não passam na segurança, mesmo meio vazios. Alguns aeroportos aceitam frascos de até 2 litros. Confira as regras de cada aeroporto por onde você passa.",s:SRC_GHL},
      {t:"O saquinho de 1 litro.",x:"Onde pedem os líquidos separados, eles vão num saco plástico transparente que fecha, de até 1 litro (cerca de 20 x 20 cm), um por pessoa. Remédios essenciais e comida de bebê podem passar em frascos de até 2 litros.",s:SRC_GHL},
      {t:"Brasileiros precisam de ETA.",x:"Para visitar o Reino Unido como turista, quem tem passaporte brasileiro precisa pedir antes uma autorização eletrônica de viagem (ETA) ou um visto de visitante.",s:SRC_ETA}
    ],
    cult:[
      {t:"Heathrow",x:"Heathrow fica a cerca de 23 km a oeste do centro de Londres e em 2025 foi o aeroporto com mais passageiros da Europa.",s:SRC_LHR},
      {t:"Três jeitos de ir de trem",x:"O Heathrow Express vai sem paradas até Paddington em cerca de 15 minutos; a Elizabeth line e a linha Piccadilly do metrô também chegam ao centro, mais devagar.",s:SRC_LHR},
      {t:"«Have a safe flight»",x:"Em inglês se deseja um voo seguro («safe flight») ou uma boa viagem («have a good trip»); as duas formas são comuns.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    ex:[
      {t:"ver",d:"img:plane",o:["the plane","the tray","the aisle","the gate"],why:"É um avião: «the plane».",fr:"the plane",pt:"o avião"},
      {t:"ver",d:"img:suitcase",o:["the suitcase","the passport","the seat","the flight"],why:"É uma mala: «the suitcase».",fr:"the suitcase",pt:"a mala"},
      {t:"situacao",q:"Na segurança, você não sabe se precisa tirar os líquidos da bolsa. O que pergunta?",o:["Do I need to take out my liquids?","Is the flight delayed?","Could I have an aisle seat?","Have a safe flight!"],why:"«Take out» = tirar de dentro.",fr:"Do I need to take out my liquids?",pt:"Preciso tirar os meus líquidos?"},
      {t:"lacuna",h:"O funcionário pede para você colocar a bolsa na bandeja.",s:"Please put your bag in the ___.",o:["tray","aisle","gate","seat"],why:"«Tray» = bandeja.",fr:"Please put your bag in the tray.",pt:"Por favor, coloque a sua bolsa na bandeja."},
      {t:"ordenar",s:"Is the flight delayed?",why:"Na pergunta, «is» vem antes: «Is the flight delayed?».",pt:"O voo está atrasado?"},
      {t:"situacao",q:"Você quer um assento no corredor. O que pede?",o:["Could I have an aisle seat?","Could I have a window seat?","Which gate is it?","Here's my boarding pass."],why:"«Aisle seat» = assento no corredor.",fr:"Could I have an aisle seat?",pt:"Eu poderia ficar num assento no corredor?"},
      {t:"cultura",q:"Você vai viajar como turista para o Reino Unido com passaporte brasileiro. O que precisa pedir antes?",o:["Uma ETA (autorização eletrônica) ou um visto de visitante.","Nada: basta o passaporte.","Só a passagem de volta.","Um visto de trabalho."],why:"O governo britânico diz que brasileiros turistas precisam de ETA ou de visto de visitante.",src:SRC_ETA},
      {t:"cultura",q:"Qual trem vai sem paradas de Heathrow a Paddington em cerca de 15 minutos?",o:["Heathrow Express","Leonardo Express","RER B","Eurostar"],why:"O Heathrow Express vai direto até Paddington.",src:SRC_LHR}
    ]
  },{
    id:"morning",t:"In the morning",pt:"A rotina da manhã",who:"Flatmate",place:"a Inglaterra",cultT:"O que muda na Inglaterra",
    img:"en-morning",alt:"Ilustração em aquarela: a cozinha de uma casa antiga em York numa manhã de chuva; uma jovem de casaco azul-marinho e cachecol vinho come uma torrada às pressas; um rapaz sorridente de suéter verde despeja água quente de uma chaleira elétrica num bule de porcelana azul e branca; na mesa de madeira, canecas de chá, um porta-torradas, uma manteigueira e um pote de geleia; um guarda-chuva encostado na porta; pela janela, casas de tijolo vermelho com chaminés e um poste antigo",pins:[[52,30],[72,56],[46,92],[86,80],[12,50],[38,84]],
    intro:"Você divide uma casa em York com um colega inglês. É de manhã: você acorda, toma banho, se veste e desce para a cozinha, onde ele está fervendo água na chaleira para o chá.",
    legend:[[1,"the kettle","a chaleira"],[2,"the teapot","o bule"],[3,"the toast rack","o porta-torradas"],[4,"the jam","a geleia"],[5,"the umbrella","o guarda-chuva"],[6,"the mug","a caneca"]],
    words:[
      {a:"",w:"wake up",pt:"acordar",d:"img:sun"},{a:"",w:"get up",pt:"levantar-se",d:"img:bed"},{a:"",w:"get dressed",pt:"vestir-se",d:""},{a:"the",w:"alarm clock",pt:"despertador",d:"img:clock"},
      {a:"the",w:"bed",pt:"cama",d:"img:bed"},{a:"the",w:"shower",pt:"chuveiro",d:""},{a:"the",w:"toothbrush",pt:"escova de dentes",d:"img:tooth"},{a:"",w:"breakfast",pt:"café da manhã",d:"img:bread"},
      {a:"the",w:"kettle",pt:"chaleira (elétrica)",d:""},{a:"",w:"toast",pt:"torrada",d:"img:toast"},{a:"",w:"tea",pt:"chá",d:"img:teacup"},{a:"the",w:"morning",pt:"manhã",d:"img:sunbeam"},
      {a:"",w:"early",pt:"cedo",d:""},{a:"",w:"late",pt:"tarde, atrasado",d:""}
    ],
    srcW:"Bed, shower, breakfast, toast, tea, morning, early e late já estão no vocabulário do app. Tradução de wake up, get up, get dressed, alarm clock, toothbrush e kettle: de Claude, sem fonte conferida.",
    phrases:[
      ["I wake up at seven.","Eu acordo às sete.","«Wake up» = acordar."],
      ["I get up straight away.","Eu me levanto logo.","«Straight away» = imediatamente."],
      ["I have a shower.","Eu tomo banho.","No inglês britânico, «have a shower»."],
      ["I brush my teeth.","Eu escovo os dentes.","Em inglês se diz «my teeth» (os meus dentes)."],
      ["I get dressed.","Eu me visto.","«Get dressed» = vestir-se."],
      ["Did you sleep well?","Você dormiu bem?","Pergunta comum de manhã."],
      ["Do you fancy a cup of tea?","Quer uma xícara de chá?","«Fancy» = estar com vontade de (britânico)."],
      ["I'm running late!","Estou atrasado!","«Running late» = ficando atrasado."],
      ["See you tonight!","Até a noite!","Despedida para quem você vai ver à noite."]
    ],
    dlg:[
      ["s","Morning! Did you sleep well?","Bom dia! Dormiu bem?"],
      ["c","Yes, thanks. But I didn't hear my alarm clock!","Sim, obrigada. Mas não ouvi o despertador!"],
      ["s","Oh no. I've just boiled the kettle. Do you fancy a cup of tea?","Ah, não. Acabei de ferver a água. Quer uma xícara de chá?"],
      ["c","Yes, please. Milk, no sugar.","Sim, por favor. Com leite, sem açúcar."],
      ["s","There's some toast too, if you want breakfast.","Tem torrada também, se quiser café da manhã."],
      ["c","Lovely, thanks. What time do you start work?","Que ótimo, obrigada. A que horas você começa a trabalhar?"],
      ["s","At nine. And you?","Às nove. E você?"],
      ["c","My class starts at half past eight. I'm running late!","Minha aula começa às oito e meia. Estou atrasada!"],
      ["s","Take an umbrella, it's going to rain.","Leve um guarda-chuva, vai chover."],
      ["c","Thanks! See you tonight!","Obrigada! Até a noite!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. «Morning!» é um jeito curto e informal de dizer «Good morning!».",
    care:[
      {t:"Sem «me» e «se».",x:"Em inglês, a rotina quase não usa pronome: «I get up», «I get dressed», «I have a shower». Não se diz «I wash me».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Get» faz muita coisa.",x:"«Get up» (levantar), «get dressed» (vestir-se), «get ready» (aprontar-se): «get» aparece em muitas expressões da rotina.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Horas com «half past».",x:"No Reino Unido se ouve muito «half past eight» (oito e meia) e «quarter to nine» (quinze para as nove).",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Nove horas descansando",x:"Numa pesquisa do ONS (escritório de estatísticas britânico) de 2023, os adultos no Reino Unido passavam em média 9 h 3 min por dia dormindo e descansando.",s:SRC_ONS},
      {t:"Pouco mais de uma hora comendo",x:"Na mesma pesquisa, comer ocupava 1 h 7 min por dia, e preparar comida e bebida, mais 46 minutos.",s:SRC_ONS},
      {t:"A chaleira elétrica",x:"Nas casas britânicas a chaleira elétrica («kettle») é quase obrigatória: ferver água para o chá faz parte da manhã.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    ex:[
      {t:"ver",d:"img:clock",o:["the alarm clock","the kettle","the toothbrush","the shower"],why:"É um despertador: «the alarm clock».",fr:"the alarm clock",pt:"o despertador"},
      {t:"ver",d:"img:teacup",o:["tea","toast","bed","morning"],why:"É chá: «tea».",fr:"tea",pt:"chá"},
      {t:"situacao",q:"Você quer dizer que acorda às sete. O que diz?",o:["I wake up at seven.","I brush my teeth.","I get dressed.","See you tonight!"],why:"«Wake up» = acordar.",fr:"I wake up at seven.",pt:"Eu acordo às sete."},
      {t:"lacuna",h:"Depois do banho, você se veste.",s:"I get ___.",o:["dressed","up","late","early"],why:"«Get dressed» = vestir-se.",fr:"I get dressed.",pt:"Eu me visto."},
      {t:"ordenar",s:"Did you sleep well?",why:"Na pergunta no passado: «Did» + «you» + «sleep» + «well».",pt:"Você dormiu bem?"},
      {t:"situacao",q:"O colega pergunta «Do you fancy a cup of tea?». O que ele oferece?",o:["Uma xícara de chá.","Uma torrada.","Um guarda-chuva.","Uma carona."],why:"«Fancy» = ter vontade de; ele oferece chá.",fr:"Do you fancy a cup of tea?",pt:"Quer uma xícara de chá?"},
      {t:"cultura",q:"Quanto tempo por dia os adultos no Reino Unido passavam dormindo e descansando, segundo o ONS (2023)?",o:["Cerca de 9 horas.","Cerca de 5 horas.","Cerca de 12 horas.","Cerca de 7 horas."],why:"Eram 9 h 3 min por dia, em média.",src:SRC_ONS},
      {t:"cultura",q:"Quanto tempo por dia se passava comendo no Reino Unido, segundo o ONS (2023)?",o:["Pouco mais de 1 hora.","Mais de 3 horas.","15 minutos.","Meia hora."],why:"Comer ocupava 1 h 7 min por dia.",src:SRC_ONS}
    ]
  },{
    id:"classroom",t:"In the English class",pt:"A sala de aula",who:"Teacher",place:"a Inglaterra",cultT:"Como é a escola na Inglaterra",
    img:"en-classroom",alt:"Ilustração em aquarela: uma sala de aula de uma escola de inglês em Londres; uma professora ruiva, de suéter verde, sorri diante de um quadro branco com uma caneta de quadro na mão; alunos adultos de várias origens estão sentados em volta de uma mesa redonda de madeira, com cadernos abertos, canecas de chá, um estojo florido, uma borracha e uma régua; uma aluna de costas, em primeiro plano, levanta a mão; ao fundo, uma estante cheia de livros e uma janela com casas de tijolo vermelho num dia nublado",pins:[[82,14],[63,79],[66,95],[82,92],[44,24],[8,8]],
    intro:"Você faz um curso de inglês para estrangeiros em Londres. Chega à aula sem o caderno e precisa falar com a professora. Depois, ela explica a lição e passa a lição de casa.",
    legend:[[1,"the whiteboard","o quadro branco"],[2,"the pencil case","o estojo"],[3,"the rubber","a borracha"],[4,"the ruler","a régua"],[5,"the bookshelf","a estante"],[6,"the window","a janela"]],
    words:[
      {a:"",w:"lesson",pt:"lição, aula",d:"img:school"},{a:"",w:"teacher",pt:"professor, professora",d:""},{a:"",w:"student",pt:"estudante",d:""},{a:"",w:"notebook",pt:"caderno",d:"img:paper"},
      {a:"",w:"pen",pt:"caneta",d:"img:pen"},{a:"",w:"pencil",pt:"lápis",d:"img:pencil"},{a:"",w:"rubber",pt:"borracha (no inglês britânico)",d:""},{a:"",w:"ruler",pt:"régua",d:""},
      {a:"",w:"whiteboard",pt:"quadro branco",d:""},{a:"",w:"dictionary",pt:"dicionário",d:"img:book"},{a:"",w:"page",pt:"página",d:"img:paper"},{a:"",w:"homework",pt:"lição de casa",d:""},
      {a:"",w:"question",pt:"pergunta",d:""},{a:"",w:"pencil case",pt:"estojo",d:""}
    ],
    srcW:"Lesson, teacher, student, pen, pencil, page, homework e question já estão no vocabulário do app. Tradução de notebook, rubber, ruler, whiteboard, dictionary e pencil case: de Claude, sem fonte conferida.",
    phrases:[
      ["I've forgotten my notebook.","Esqueci o meu caderno.","«I've forgotten»: present perfect de «forget»."],
      ["Can I borrow a pen?","Posso pegar uma caneta emprestada?","«Borrow» = pegar emprestado."],
      ["I don't understand.","Não entendo.","«Don't» = do not."],
      ["Could you repeat that, please?","Você poderia repetir, por favor?","«Could» deixa o pedido mais educado."],
      ["How do you say « borracha » in English?","Como se diz «borracha» em inglês?","Ótima frase para aprender palavras novas."],
      ["How do you spell it?","Como se soletra?","«Spell» = soletrar, dizer as letras."],
      ["Open your books at page ten.","Abram os livros na página dez.","Frase típica de quem dá aula."],
      ["I've got a question.","Tenho uma pergunta.","«I've got» = I have, muito usado na Inglaterra."],
      ["The homework is for Monday.","A lição de casa é para segunda.","«Homework» não tem plural."]
    ],
    dlg:[
      ["s","Good morning, everyone! Let's start.","Bom dia, pessoal! Vamos começar."],
      ["c","Good morning. Sorry, I've forgotten my notebook.","Bom dia. Desculpe, esqueci o meu caderno."],
      ["s","Don't worry. Here's a sheet of paper.","Não se preocupe. Aqui está uma folha."],
      ["c","Thank you. Can I borrow a pen too?","Obrigada. Posso pegar uma caneta emprestada também?"],
      ["s","Of course. Open your books at page ten.","Claro. Abram os livros na página dez."],
      ["c","Sorry, I don't understand this word. What does it mean?","Desculpe, não entendo esta palavra. O que quer dizer?"],
      ["s","A « rubber » is for rubbing out pencil. Look, I'll write it on the board.","«Rubber» é para apagar lápis. Olhe, vou escrever no quadro."],
      ["c","Oh, I see! How do you spell it?","Ah, entendi! Como se soletra?"],
      ["s","R, U, double B, E, R. The homework is for Monday: exercise three.","R, U, dois B, E, R. A lição de casa é para segunda: o exercício três."],
      ["c","Thanks. See you on Monday!","Obrigada. Até segunda!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Rubber» ou «eraser».",x:"Na Inglaterra a borracha de apagar é «rubber»; nos Estados Unidos se diz «eraser». Os dois são entendidos.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Homework» não tem plural.",x:"Não se diz «homeworks». Para contar, use «a piece of homework» ou só «homework»: «I've got a lot of homework».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"Soletrar com «double».",x:"Ao soletrar, letra repetida vira «double»: «rubber» = R, U, double B, E, R.",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Sair da escola aos 16",x:"Na Inglaterra, pode-se deixar a escola no fim de junho do ano em que se completa 16 anos (até o fim das férias de verão).",s:SRC_LVS},
      {t:"Até os 18, seguir aprendendo",x:"Depois dos 16 e até os 18, é preciso continuar estudando em tempo integral, fazer um aprendizado profissional (apprenticeship) ou trabalhar (ou fazer voluntariado) 20 horas por semana junto com algum curso.",s:SRC_LVS},
      {t:"Notas de 9 a 1",x:"Desde 2017, as notas do GCSE (exame do fim da escola obrigatória) na Inglaterra vão de 9, a mais alta, a 1. Elas substituíram as letras de A* a G.",s:SRC_GCS}
    ],
    ex:[
      {t:"ver",d:"img:pencil",o:["pencil","pen","rubber","ruler"],why:"É um lápis: «pencil».",fr:"pencil",pt:"lápis"},
      {t:"ver",d:"img:pen",o:["pen","notebook","whiteboard","pencil case"],why:"É uma caneta: «pen».",fr:"pen",pt:"caneta"},
      {t:"situacao",q:"Você não entendeu o que a professora disse. O que você diz?",o:["Could you repeat that, please?","The homework is for Monday.","Open your books.","I've forgotten my notebook."],why:"«Could you repeat that?» = poderia repetir?",fr:"Could you repeat that, please?",pt:"Você poderia repetir, por favor?"},
      {t:"lacuna",h:"Você esqueceu o caderno em casa.",s:"I've ___ my notebook.",o:["forgotten","forget","forgot","forgetting"],why:"No present perfect: «I've» + particípio «forgotten».",fr:"I've forgotten my notebook.",pt:"Esqueci o meu caderno."},
      {t:"ordenar",s:"How do you spell it?",why:"«How» (como) + «do you spell» (você soletra) + «it» (isso).",pt:"Como se soletra?"},
      {t:"situacao",q:"A professora diz «The homework is for Monday». O que ela quer dizer?",o:["Que a lição de casa é para segunda-feira.","Que a aula de segunda foi cancelada.","Que a prova é na segunda.","Que os livros chegam na segunda."],why:"«Homework» = lição de casa; «Monday» = segunda-feira.",fr:"The homework is for Monday.",pt:"A lição de casa é para segunda."},
      {t:"cultura",q:"Nas notas do GCSE na Inglaterra, qual é a mais alta?",o:["9","1","10","A"],why:"A escala vai de 9 (a mais alta) a 1, desde 2017.",src:SRC_GCS},
      {t:"cultura",q:"Até que idade um jovem na Inglaterra precisa continuar estudando ou se formando?",o:["Até os 18.","Até os 14.","Até os 16, e depois pode parar de vez.","Até os 21."],why:"Pode sair da escola aos 16, mas até os 18 precisa seguir estudando, fazer um apprenticeship ou trabalhar com algum curso.",src:SRC_LVS}
    ]
  },{
    id:"lab",t:"In the chemistry lab",pt:"O laboratório de química",who:"Teacher",place:"a Inglaterra",cultT:"Química na Inglaterra",
    img:"en-lab",alt:"Ilustração em aquarela: o laboratório de química de uma escola em Londres, com bancada de madeira escura; um professor de barba, de jaleco e óculos de proteção, aponta para a chama azul de um bico de Bunsen; uma aluna de luvas azuis despeja um líquido roxo de um béquer num tubo de ensaio; um aluno de óculos de proteção escreve num caderno; na bancada, um suporte com tubos de ensaio coloridos, um frasco Erlenmeyer com líquido roxo, uma pipeta e uma balança; ao fundo, prateleiras de frascos de vidro sem rótulo e uma janela com casas de tijolo vermelho num dia de chuva",pins:[[30,77],[42,70],[47,51],[54,61],[61,78],[81,45]],
    intro:"Você faz um intercâmbio numa escola de Londres e hoje tem aula prática de química. Antes de começar, o professor explica as regras de segurança; depois, você mistura dois líquidos e observa o que acontece.",
    legend:[[1,"the Bunsen burner","o bico de Bunsen"],[2,"the test tubes","os tubos de ensaio"],[3,"the beaker","o béquer"],[4,"the gloves","as luvas"],[5,"the flask","o frasco Erlenmeyer"],[6,"the goggles","os óculos de proteção"]],
    words:[
      {a:"",w:"laboratory",pt:"laboratório",d:"img:laboratory"},{a:"",w:"chemistry",pt:"química",d:"img:flask"},{a:"",w:"experiment",pt:"experimento",d:"img:microscope"},{a:"",w:"lab coat",pt:"jaleco",d:""},
      {a:"",w:"goggles",pt:"óculos de proteção",d:"img:glasses"},{a:"",w:"gloves",pt:"luvas",d:"img:glove"},{a:"",w:"test tube",pt:"tubo de ensaio",d:""},{a:"",w:"beaker",pt:"béquer",d:""},
      {a:"",w:"bottle",pt:"frasco, garrafa",d:"img:bottle"},{a:"",w:"liquid",pt:"líquido",d:"img:drop"},{a:"",w:"flame",pt:"chama",d:"img:flame"},{a:"",w:"burner",pt:"bico de gás (Bunsen)",d:""},
      {a:"",w:"mixture",pt:"mistura",d:""},{a:"",w:"acid",pt:"ácido",d:""}
    ],
    srcW:"Laboratory, chemistry, experiment, bottle, flame, mixture e acid já estão no vocabulário do app. Tradução de lab coat, goggles, gloves, test tube, beaker, liquid e burner: de Claude, sem fonte conferida.",
    phrases:[
      ["Put on your lab coats and goggles.","Vistam os jalecos e os óculos.","«Put on» = vestir, pôr (roupa)."],
      ["We're going to do an experiment.","Vamos fazer um experimento.","«Going to» + verbo: futuro próximo."],
      ["What do I have to do?","O que eu tenho de fazer?","«Have to» = ter de."],
      ["Pour it slowly.","Despeje devagar.","«Slowly» = devagar."],
      ["Careful, it's hot!","Cuidado, está quente!","«Careful» sozinho já é um aviso."],
      ["Don't touch it!","Não toque nisso!","Ordem negativa: don't + verbo."],
      ["The colour's changing!","A cor está mudando!","Na Inglaterra se escreve «colour»."],
      ["What's happening?","O que está acontecendo?","Pergunta muito comum."],
      ["I've finished.","Terminei.","Present perfect de «finish»."]
    ],
    dlg:[
      ["s","Morning, everyone! Today we're going to do an experiment. Put on your lab coats and goggles.","Bom dia, pessoal! Hoje vamos fazer um experimento. Vistam os jalecos e os óculos."],
      ["c","Gloves too?","Luvas também?"],
      ["s","Yes, gloves too. Never touch the chemicals with your hands.","Sim, luvas também. Nunca toquem nos produtos com as mãos."],
      ["c","OK. What do I have to do?","Certo. O que eu tenho de fazer?"],
      ["s","Take the beaker and pour the liquid slowly into the test tube.","Pegue o béquer e despeje o líquido devagar no tubo de ensaio."],
      ["c","Like this?","Assim?"],
      ["s","Perfect. Now add three drops with the pipette.","Perfeito. Agora acrescente três gotas com a pipeta."],
      ["c","Oh! The colour's changing! What's happening?","Oh! A cor está mudando! O que está acontecendo?"],
      ["s","It's a chemical reaction. Write down the result in your notebook.","É uma reação química. Anote o resultado no seu caderno."],
      ["c","I've finished. Shall I put the things away?","Terminei. Guardo as coisas?"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida. O experimento é só uma situação de conversa: não é uma receita para repetir em casa.",
    care:[
      {t:"«Colour», não «color».",x:"Na Inglaterra se escreve «colour»; nos Estados Unidos, «color». A pronúncia é a mesma.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Chemicals».",x:"Os produtos do laboratório são «chemicals» (substâncias químicas). «Chemist» na Inglaterra também é a farmácia, como na cena da farmácia.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Shall I…?»",x:"Para oferecer ajuda com educação, o inglês britânico usa «Shall I…?»: «Shall I put the things away?» (quer que eu guarde as coisas?).",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Palestras de Natal desde 1825",x:"A Royal Institution, em Londres, criou em 1825 as Christmas Lectures, palestras de ciência para o público geral e para os jovens. Só pararam de 1939 a 1942, por causa da Segunda Guerra.",s:SRC_RIC},
      {t:"Faraday e a vela",x:"Michael Faraday deu as palestras de Natal 19 vezes. Uma das séries mais famosas é «The Chemical History of a Candle» (a história química de uma vela), de 1848 e 1860.",s:SRC_RIC},
      {t:"Ciência na televisão",x:"Em dezembro de 1936 uma palestra de Natal apareceu pela primeira vez na televisão da BBC; de 1966 a 1999 a BBC Two transmitiu cada série inteira.",s:SRC_RIC}
    ],
    ex:[
      {t:"ver",d:"img:flame",o:["flame","bottle","beaker","liquid"],why:"É uma chama: «flame».",fr:"flame",pt:"chama"},
      {t:"ver",d:"img:glove",o:["gloves","lab coat","goggles","test tube"],why:"São luvas: «gloves».",fr:"gloves",pt:"luvas"},
      {t:"situacao",q:"O professor vê um aluno perto do bico aceso. O que ele diz?",o:["Careful, it's hot!","I've finished.","The colour's changing!","Like this?"],why:"«Careful, it's hot!» = cuidado, está quente!",fr:"Careful, it's hot!",pt:"Cuidado, está quente!"},
      {t:"lacuna",h:"O professor anuncia o que a turma vai fazer.",s:"We're ___ to do an experiment.",o:["going","go","goes","went"],why:"Futuro próximo: «be going to» + verbo.",fr:"We're going to do an experiment.",pt:"Vamos fazer um experimento."},
      {t:"ordenar",s:"What do I have to do?",why:"«What» (o que) + «do I have to» (eu tenho de) + «do» (fazer).",pt:"O que eu tenho de fazer?"},
      {t:"situacao",q:"O professor diz «Don't touch it!». O que ele quer?",o:["Que você não toque nisso.","Que você pegue aquilo.","Que você lave as mãos.","Que você comece agora."],why:"«Don't touch» = não toque.",fr:"Don't touch it!",pt:"Não toque nisso!"},
      {t:"cultura",q:"Desde quando existem as Christmas Lectures da Royal Institution?",o:["Desde 1825.","Desde 1966.","Desde 1999.","Desde 1700."],why:"A série começou em 1825.",src:SRC_RIC},
      {t:"cultura",q:"Sobre o que era a série famosa de Faraday?",o:["A história química de uma vela.","A história do relógio.","A química do chá.","Os planetas."],why:"«The Chemical History of a Candle», de 1848 e 1860.",src:SRC_RIC}
    ]
  },{
    id:"date",t:"A date in London",pt:"O encontro de casal",who:"Tom",place:"a Inglaterra",cultT:"Romance na Inglaterra",
    img:"en-date",alt:"Aquarela: um casal faz um piquenique numa toalha xadrez sobre a grama, no alto de uma colina de um parque de Londres, no fim da tarde. Ele serve chá de uma garrafa térmica e os dois riem; ao lado, uma cesta de vime aberta, morangos, scones e canecas. Ao fundo, árvores, uma pessoa passeando com um cachorro e a silhueta da cidade com a cúpula da Catedral de São Paulo.",pins:[[77,90],[69,79],[61,50],[56,92],[17,90],[90,15]],
    intro:"Você combinou um encontro com o Tom, um colega do curso de inglês. Ele preparou um piquenique no alto de uma colina, num parque de Londres, no fim da tarde. Vocês conversam, tomam chá, falam de quem paga da próxima vez e combinam de sair de novo.",
    legend:[[1,"the picnic basket","a cesta de piquenique"],[2,"the strawberries","os morangos"],[3,"the flask","a garrafa térmica"],[4,"the scones","os scones"],[5,"the blanket","a toalha (manta)"],[6,"St Paul's Cathedral","a Catedral de São Paulo"]],
    words:[
      {a:"a",w:"date",pt:"encontro (romântico)",d:""},{a:"a",w:"picnic",pt:"piquenique",d:"img:basket"},{a:"a",w:"blanket",pt:"manta, toalha de piquenique",d:"img:blanket"},{a:"a",w:"basket",pt:"cesta",d:"img:basket"},
      {a:"a",w:"strawberry",pt:"morango",d:"img:strawberry"},{a:"a",w:"sandwich",pt:"sanduíche",d:""},{a:"a",w:"flask",pt:"garrafa térmica",d:""},{a:"a",w:"mug",pt:"caneca",d:"img:teacup"},
      {a:"a",w:"hill",pt:"colina",d:"img:hill"},{a:"a",w:"park",pt:"parque",d:"img:park"},{a:"the",w:"view",pt:"vista",d:""},{a:"a",w:"sunset",pt:"pôr do sol",d:"img:sun"},
      {a:"a",w:"smile",pt:"sorriso",d:""},{a:"a",w:"heart",pt:"coração",d:"img:heart"}
    ],
    srcW:"Tradução das palavras: de Claude, sem fonte conferida. As palavras que já estavam no vocabulário do app mantêm a tradução de lá. «Flask», no inglês britânico, é a garrafa térmica (e também o frasco de laboratório).",
    phrases:[
      ["Thank you, that's really sweet!","Obrigada, que gentil!","«Sweet» aqui = gentil, fofo."],
      ["What a lovely view!","Que vista linda!","«Lovely» é muito usado na Inglaterra."],
      ["Would you like some tea?","Você quer um pouco de chá?","«Would you like» = forma educada de oferecer."],
      ["Yes, please!","Sim, por favor!","Para aceitar algo oferecido."],
      ["I'm having a really nice time.","Estou gostando muito (deste momento).","Elogio ao encontro, sem pressionar."],
      ["Let's split the bill next time.","Da próxima vez a gente divide a conta.","«Split the bill» = dividir a conta."],
      ["It's my treat.","Eu que convido (eu pago).","«Treat» = algo que você oferece a alguém."],
      ["Do you fancy going to the cinema?","Você topa ir ao cinema?","«Do you fancy…?» = você topa…? (britânico, informal)."],
      ["I'd love to see you again.","Eu adoraria te ver de novo.","«I'd love» = I would love: condicional, mais suave."]
    ],
    dlg:[
      ["s","Hi! You look lovely. I brought a picnic.","Oi! Você está linda. Eu trouxe um piquenique."],
      ["c","Thank you, that's really sweet! What a lovely view!","Obrigada, que gentil! Que vista linda!"],
      ["s","Would you like some tea? There are scones and strawberries too.","Você quer um pouco de chá? Tem scones e morangos também."],
      ["c","Yes, please! I love scones.","Sim, por favor! Eu adoro scones."],
      ["s","Milk in your tea?","Leite no seu chá?"],
      ["c","Just a little, thanks. I'm having a really nice time.","Só um pouquinho, obrigada. Estou gostando muito."],
      ["s","Me too. Do you fancy going to the cinema on Saturday?","Eu também. Você topa ir ao cinema no sábado?"],
      ["c","I'd love to see you again! But it's my treat next time.","Eu adoraria te ver de novo! Mas da próxima vez eu convido."],
      ["s","Or we could split the bill. Deal?","Ou a gente pode dividir a conta. Combinado?"],
      ["c","Deal! See you on Saturday, then.","Combinado! Até sábado, então."]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«I fancy you»",x:"Na Inglaterra, «Do you fancy a cup of tea?» é só «quer uma xícara de chá?». Mas «I fancy you» quer dizer «eu estou a fim de você». O mesmo verbo, dois sentidos.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Lovely» e «sweet»",x:"«Lovely» (lindo, ótimo) e «sweet» (fofo, gentil) aparecem o tempo todo no inglês britânico, para pessoas, lugares e gestos. «That's really sweet of you» = que gentileza sua.",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Going Dutch»",x:"Quando cada pessoa paga a sua parte, diz-se «going Dutch». A expressão é antiga e tinha tom de deboche: vem da rivalidade entre ingleses e holandeses no século XVII.",s:SRC_GDU}
    ],
    cult:[
      {t:"O Dia dos Namorados de Chaucer",x:"O poema «Parlement of Foules», de Geoffrey Chaucer, escrito por volta de 1381-1382, tem uma das referências mais antigas ao dia de São Valentim (14 de fevereiro) como um dia dos namorados.",s:SRC_POF},
      {t:"Cartões aos milhões",x:"O Valentine's Day é 14 de fevereiro (no Brasil, o Dia dos Namorados é 12 de junho). Na Inglaterra, os cartões de «valentine» ficaram populares no século XVIII; em 1835 o correio do Reino Unido levou 60 mil deles, e com o selo barato de 1840 o número foi a 400 mil.",s:SRC_VAL},
      {t:"Dividir a conta",x:"«Going Dutch» quer dizer que cada pessoa paga a sua parte, em vez de uma pessoa pagar tudo.",s:SRC_GDU}
    ],
    ex:[
      {t:"ver",d:"img:strawberry",o:["a strawberry","a scone","a blanket","a hill"],why:"É um morango: «a strawberry».",fr:"a strawberry",pt:"um morango"},
      {t:"ver",d:"img:basket",o:["a basket","a flask","a mug","a park"],why:"É uma cesta: «a basket».",fr:"a basket",pt:"uma cesta"},
      {t:"situacao",q:"O Tom diz que você está linda e trouxe um piquenique. O que você responde?",o:["Thank you, that's really sweet!","Let's split the bill next time.","Milk in your tea?","Deal!"],why:"«That's really sweet» = que gentil.",fr:"Thank you, that's really sweet!",pt:"Obrigada, que gentil!"},
      {t:"lacuna",h:"Você quer dizer, com delicadeza, que gostaria de ver o Tom de novo.",s:"I'd ___ to see you again.",o:["love","loved","loving","loves"],why:"«I'd» = I would; depois de «would» vem o verbo na forma básica: «love».",fr:"I'd love to see you again.",pt:"Eu adoraria te ver de novo."},
      {t:"ordenar",s:"Would you like some tea?",why:"«Would you like» (você gostaria de) + «some tea» (um pouco de chá).",pt:"Você quer um pouco de chá?"},
      {t:"situacao",q:"O Tom pergunta se você topa ir ao cinema. Qual frase ele usa?",o:["Do you fancy going to the cinema?","What a lovely view!","It's my treat.","Yes, please!"],why:"«Do you fancy…?» = você topa…?",fr:"Do you fancy going to the cinema?",pt:"Você topa ir ao cinema?"},
      {t:"cultura",q:"Em que dia é o Valentine's Day na Inglaterra?",o:["14 de fevereiro","12 de junho","25 de dezembro","1º de maio"],why:"É o dia de São Valentim, 14 de fevereiro.",src:SRC_VAL},
      {t:"cultura",q:"O que quer dizer «going Dutch»?",o:["Cada pessoa paga a sua parte.","Viajar para a Holanda.","Pedir comida holandesa.","Uma pessoa paga tudo."],why:"«Going Dutch» = cada um paga o seu.",src:SRC_GDU}
    ]
  },{
    id:"roast",t:"Sunday lunch with the family",pt:"A reunião em família",who:"Grandma",place:"a Inglaterra",cultT:"A mesa em família na Inglaterra",
    img:"en-roast",alt:"Aquarela: almoço de domingo na sala de jantar de uma casa de campo inglesa, no aniversário do avô. À mesa de madeira estão o avô, a avó, a filha, o genro e a neta. Sobre a mesa: carne assada numa tábua, batatas assadas, Yorkshire puddings, ervilhas, cenouras, uma molheira, um bolo com velas e louça azul e branca. Ao fundo, uma janela com jardim, um quadro de paisagem e a lareira acesa.",pins:[[40,59],[61,79],[58,93],[62,52],[22,88],[80,38]],
    intro:"Sua amiga Emily convidou você para o almoço de domingo na casa dos avós dela, no interior da Inglaterra. A família inteira está à mesa para o tradicional Sunday roast, e é o aniversário do avô. A avó apresenta todo mundo.",
    legend:[[1,"the roast beef","o rosbife (carne assada)"],[2,"the Yorkshire puddings","os Yorkshire puddings"],[3,"the gravy boat","a molheira"],[4,"the birthday cake","o bolo de aniversário"],[5,"the roast potatoes","as batatas assadas"],[6,"the fireplace","a lareira"]],
    words:[
      {a:"",w:"family",pt:"família",d:"img:house"},{a:"",w:"grandmother",pt:"avó",d:""},{a:"",w:"grandfather",pt:"avô",d:""},{a:"",w:"parents",pt:"pais",d:""},
      {a:"",w:"uncle",pt:"tio",d:""},{a:"",w:"aunt",pt:"tia",d:""},{a:"",w:"cousin",pt:"primo, prima",d:""},{a:"",w:"granddaughter",pt:"neta",d:""},
      {a:"",w:"birthday",pt:"aniversário",d:"img:gift"},{a:"",w:"cake",pt:"bolo",d:"img:cake"},{a:"",w:"candle",pt:"vela",d:"img:candle"},{a:"",w:"tablecloth",pt:"toalha de mesa",d:"img:table"},
      {a:"",w:"roast",pt:"assado",d:"img:meat"},{a:"",w:"gravy",pt:"molho do assado",d:"img:pitcher"}
    ],
    srcW:"Family, grandmother, grandfather, parents, uncle, aunt, cousin, cake e candle já estão no vocabulário do app. Tradução de granddaughter, birthday, tablecloth, roast e gravy: de Claude, sem fonte conferida.",
    phrases:[
      ["This is my husband, Arthur.","Este é o meu marido, Arthur.","Para apresentar alguém: «this is…»."],
      ["These are my daughter and my granddaughter.","Estas são a minha filha e a minha neta.","No plural: «these are»."],
      ["Nice to meet you!","Muito prazer!","Resposta comum ao ser apresentado."],
      ["Happy birthday!","Feliz aniversário!","Também se canta «Happy birthday to you»."],
      ["What a lovely family!","Que família linda!","«Lovely» é muito usado na Inglaterra."],
      ["This is delicious!","Isto está delicioso!","Elogio certo à mesa."],
      ["Can I help with anything?","Posso ajudar em alguma coisa?","Gentileza de convidado."],
      ["Cheers!","Saúde! (ao brindar)","Na Inglaterra, «cheers» também é «obrigado»."],
      ["Thank you for having me.","Obrigada por me receberem.","Jeito educado de agradecer o convite."]
    ],
    dlg:[
      ["s","Hello! You must be Emily's friend. Come in, come in!","Olá! Você deve ser a amiga da Emily. Entre, entre!"],
      ["c","Hello. Thank you for having me.","Olá. Obrigada por me receberem."],
      ["s","This is my husband, Arthur. It's his birthday today!","Este é o meu marido, Arthur. Hoje é o aniversário dele!"],
      ["c","Nice to meet you. Happy birthday!","Muito prazer. Feliz aniversário!"],
      ["s","And these are my daughter, my son-in-law and my granddaughter, Lily.","E estes são a minha filha, o meu genro e a minha neta, Lily."],
      ["c","What a lovely family! Can I help with anything?","Que família linda! Posso ajudar em alguma coisa?"],
      ["s","No, no, sit down. The roast is ready. Would you like some gravy?","Não, não, sente-se. O assado está pronto. Quer um pouco de molho?"],
      ["c","Yes, please. This is delicious!","Sim, por favor. Está delicioso!"],
      ["s","Save some room: there's cake after lunch!","Guarde espaço: tem bolo depois do almoço!"],
      ["c","Lovely! Cheers, everyone!","Que ótimo! Saúde, pessoal!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«My», para todos.",x:"Em inglês o possessivo não muda: «my husband», «my daughter», «my granddaughter». Quem muda é o dono: my (meu), his (dele), her (dela).",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Parents» são os pais.",x:"«Parents» são o pai e a mãe. Para os parentes em geral, o inglês diz «relatives».",s:"Escrito por Claude, sem fonte conferida."},
      {t:"«Thank you for having me».",x:"Ao chegar ou sair da casa de alguém, essa frase agradece o convite. «Having» aqui é «receber».",s:"Escrito por Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"O assado de domingo",x:"O Sunday roast é um prato britânico tradicional de domingo: carne assada (frango, cordeiro, porco ou boi), batatas, Yorkshire pudding, molho «gravy» e legumes. Também pode vir com recheio («stuffing»).",s:SRC_SRO},
      {t:"Depois da igreja",x:"O costume nasceu na Grã-Bretanha como a refeição depois da missa de domingo.",s:SRC_SRO},
      {t:"Muitos nomes",x:"O mesmo almoço também é chamado de «Sunday lunch», «Sunday dinner» ou «roast dinner».",s:SRC_SRO}
    ],
    ex:[
      {t:"ver",d:"img:cake",o:["cake","tablecloth","gravy","candle"],why:"É um bolo: «cake».",fr:"cake",pt:"bolo"},
      {t:"ver",d:"img:candle",o:["candle","cake","roast","birthday"],why:"É uma vela: «candle».",fr:"candle",pt:"vela"},
      {t:"situacao",q:"É o aniversário do avô. O que você diz a ele?",o:["Happy birthday!","Can I help with anything?","Thank you for having me.","Cheers!"],why:"«Happy birthday» = feliz aniversário.",fr:"Happy birthday!",pt:"Feliz aniversário!"},
      {t:"lacuna",h:"A avó apresenta a filha e a neta.",s:"___ are my daughter and my granddaughter.",o:["These","This","That","Is"],why:"Para mais de uma pessoa: «these are».",fr:"These are my daughter and my granddaughter.",pt:"Estas são a minha filha e a minha neta."},
      {t:"ordenar",s:"What a lovely family!",why:"«What a» (que) + «lovely» (linda) + «family» (família).",pt:"Que família linda!"},
      {t:"situacao",q:"A avó pergunta «Would you like some gravy?». O que ela oferece?",o:["Molho para o assado.","Mais bolo.","Um copo de água.","Um lugar para sentar."],why:"«Gravy» é o molho feito com o caldo do assado.",fr:"Would you like some gravy?",pt:"Quer um pouco de molho?"},
      {t:"cultura",q:"Qual destes costuma fazer parte do Sunday roast?",o:["Yorkshire pudding.","Lasanha.","Croissant.","Sushi."],why:"Carne assada, batatas, Yorkshire pudding, gravy e legumes.",src:SRC_SRO},
      {t:"cultura",q:"Como nasceu o costume do Sunday roast?",o:["Como a refeição depois da missa de domingo.","Como um prato de Natal.","Como lanche da escola.","Como comida de viagem."],why:"Nasceu como a refeição depois do serviço religioso de domingo.",src:SRC_SRO}
    ]
  }],de:[{
    id:"hallo",t:"Guten Tag!",pt:"Cumprimentar e se despedir",who:"Vizinha",cultT:"O que muda na Alemanha",place:"a Alemanha",
    img:"de-hallo",alt:"Ilustração em aquarela: entrada de um prédio antigo em Berlim com porta verde aberta; uma senhora de cabelo grisalho aperta a mão de uma moça que carrega uma caixa de mudança; dois amigos se acenam; uma bicicleta e uma árvore",pins:[[20,20],[27,41],[53,33],[7,62],[95,35],[42,55]],
    intro:"Você acaba de se mudar para um prédio em Berlim. Cumprimenta a vizinha na porta e, depois, encontra um amigo.",
    legend:[[1,"die Nachbarin","a vizinha"],[2,"der Händedruck","o aperto de mão"],[3,"die Haustür","a porta da rua"],[4,"das Fahrrad","a bicicleta"],[5,"der Baum","a árvore"],[6,"der Karton","a caixa de papelão"]],
    words:[
      {a:"",w:"guten Morgen",pt:"bom dia (de manhã)",d:""},{a:"",w:"guten Tag",pt:"boa tarde, olá (de dia)",d:""},
      {a:"",w:"guten Abend",pt:"boa noite, ao chegar",d:""},{a:"",w:"hallo",pt:"oi, olá",d:""},
      {a:"",w:"tschüss",pt:"tchau",d:""},{a:"",w:"auf Wiedersehen",pt:"até logo (formal)",d:""},
      {a:"",w:"danke",pt:"obrigado, obrigada",d:""},{a:"",w:"bitte",pt:"por favor; de nada",d:""},
      {a:"die",w:"Nachbarin",pt:"vizinha",d:""},{a:"der",w:"Nachbar",pt:"vizinho",d:""},
      {a:"das",w:"Haus",pt:"casa, prédio",d:"img:house"},{a:"die",w:"Haustür",pt:"porta da rua",d:"img:door"},
      {a:"der",w:"Name",pt:"nome",d:""},{a:"das",w:"Fahrrad",pt:"bicicleta",d:"img:bicycle"}
    ],
    srcW:SRC_DEG,
    phrases:[
      ["Guten Morgen, Frau Becker!","Bom dia, senhora Becker!","De manhã, com quem você trata pelo sobrenome."],
      ["Guten Tag!","Boa tarde! / Olá!","Durante o dia, ao encontrar alguém ou entrar numa loja."],
      ["Hallo! Wie geht's?","Oi! Tudo bem?","Com amigos e pessoas próximas."],
      ["Wie geht es Ihnen?","Como vai o(a) senhor(a)?","A mesma pergunta, no trato formal."],
      ["Gut, danke. Und Ihnen?","Bem, obrigado(a). E o(a) senhor(a)?","Para responder e devolver a pergunta com educação."],
      ["Ich heiße Ana.","Eu me chamo Ana.","Para dizer seu nome."],
      ["Ich bin die neue Nachbarin.","Eu sou a nova vizinha.","Para se apresentar no prédio. Um homem diz: «Ich bin der neue Nachbar»."],
      ["Auf Wiedersehen!","Até logo!","Ao se despedir, no trato formal."],
      ["Tschüss, bis morgen!","Tchau, até amanhã!","Ao se despedir de um jeito mais solto."]
    ],
    dlg:[
      ["s","Guten Tag!","Boa tarde!"],
      ["c","Guten Tag! Ich bin die neue Nachbarin. Ich heiße Ana.","Boa tarde! Eu sou a nova vizinha. Eu me chamo Ana."],
      ["s","Willkommen im Haus, Ana! Ich bin Frau Becker.","Bem-vinda ao prédio, Ana! Eu sou a senhora Becker."],
      ["c","Freut mich, Frau Becker. Wie geht es Ihnen?","Prazer, senhora Becker. Como vai a senhora?"],
      ["s","Gut, danke. Und Ihnen?","Bem, obrigada. E você?"],
      ["c","Auch gut, danke.","Também bem, obrigada."],
      ["s","Schönen Tag noch! Auf Wiedersehen!","Tenha um bom resto de dia! Até logo!"],
      ["c","Danke, gleichfalls! Auf Wiedersehen!","Obrigada, igualmente! Até logo!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"«Sie» (formal) e «du» (próximo)",x:"Com quem você não conhece, use «Sie» e Herr (senhor) ou Frau (senhora) com o sobrenome: Frau Becker. Quem propõe passar para o «du» é a pessoa mais velha ou, no trabalho, quem tem o cargo mais alto.",s:SRC_DEE+" Herr/Frau com sobrenome: "+SRC_DEC},
      {t:"«Wie geht's?» ou «Wie geht es Ihnen?»",x:"São a mesma pergunta. «Wie geht's?» é informal, para amigos. «Wie geht es Ihnen?» é formal.",s:SRC_DEP},
      {t:"«Guten Morgen» só vai até perto do meio-dia.",x:"Depois disso, até umas 18h, o comum é «Guten Tag». À noite, «Guten Abend».",s:SRC_DEP+" O uso de «Guten Abend» à noite é de Claude, sem fonte conferida."}
    ],
    cult:[
      {t:"Aperto de mão olhando nos olhos",x:"O aperto de mão é comum na chegada e na despedida, com contato visual direto.",s:SRC_DEE+" Contato visual: "+SRC_DEC},
      {t:"Cumprimentar ao entrar",x:"Ao entrar numa loja pequena ou numa sala de espera, cumprimenta-se todo mundo com «Guten Tag»; ao sair, «Auf Wiedersehen».",s:SRC_DEE},
      {t:"O «olá» muda com a região",x:"No norte se ouve «Moin», a qualquer hora do dia. Na Baviera e na Áustria, «Servus». No sul, também «Grüß Gott».",s:SRC_DEP+" «Grüß Gott»: "+SRC_DEC}
    ],
    ex:[
      {t:"ver",d:"img:house",o:["das Haus","die Haustür","das Fahrrad","der Name"],why:"É uma casa: «das Haus».",fr:"das Haus",pt:"a casa, o prédio"},
      {t:"ver",d:"img:bicycle",o:["das Fahrrad","das Haus","der Baum","der Karton"],why:"É uma bicicleta: «das Fahrrad».",fr:"das Fahrrad",pt:"a bicicleta"},
      {t:"situacao",q:"São 9 horas da manhã e você encontra a senhora Becker na escada. O que diz?",o:["Guten Morgen, Frau Becker!","Guten Abend, Frau Becker!","Tschüss, Frau Becker!","Ich heiße Frau Becker."],why:"De manhã: «Guten Morgen». «Tschüss» é despedida.",fr:"Guten Morgen, Frau Becker!",pt:"Bom dia, senhora Becker!"},
      {t:"lacuna",h:"Diga o seu nome.",s:"Ich ___ Ana.",o:["heiße","heißt","heißen","geht"],why:"«Ich heiße» = eu me chamo.",fr:"Ich heiße Ana.",pt:"Eu me chamo Ana."},
      {t:"ordenar",s:"Ich bin die neue Nachbarin.",why:"Primeiro «ich bin» (eu sou), depois o artigo, o adjetivo e o substantivo.",pt:"Eu sou a nova vizinha."},
      {t:"situacao",q:"A senhora Becker, que você trata por «Sie», pergunta: «Wie geht es Ihnen?». Como você responde e devolve a pergunta?",o:["Gut, danke. Und Ihnen?","Gut, danke. Und dir?","Ich heiße Ana.","Auf Wiedersehen!"],why:"No trato formal: «Und Ihnen?». «Und dir?» é para amigos.",fr:"Gut, danke. Und Ihnen?",pt:"Bem, obrigado(a). E a senhora?"},
      {t:"situacao",q:"Você se despede da vizinha, no trato formal. O que diz?",o:["Auf Wiedersehen!","Hallo!","Guten Morgen!","Wie geht's?"],why:"«Auf Wiedersehen» é a despedida formal. As outras frases são para começar a conversa.",fr:"Auf Wiedersehen!",pt:"Até logo!"},
      {t:"cultura",q:"Na Alemanha, quem costuma propor a passagem de «Sie» para «du»?",o:["A pessoa mais velha ou, no trabalho, quem tem o cargo mais alto.","Sempre a pessoa mais nova.","Ninguém: só se usa «du».","O vizinho que mora há menos tempo no prédio."],why:"Até alguém propor o «du», continue com «Sie».",src:SRC_DEE}
    ]
  },{
    id:"imcafe",t:"Im Café",pt:"No café",who:"Garçonete",cultT:"O que muda na Alemanha",place:"a Alemanha",
    img:"de-cafe",alt:"Ilustração em aquarela: interior de um café em Berlim, com uma garçonete levando uma bandeja, balcão com máquina de café e uma mesa redonda com cheesecake, xícara, copo de água e cardápio; pela janela se vê uma igreja de cúpula verde",pins:[[8,60],[49,64],[37,71],[62,72],[63,89],[81,56]],
    intro:"Você entra num café em Berlim no meio da tarde, escolhe uma mesa, pede café com bolo e paga a conta.",
    legend:[[1,"die Theke","o balcão"],[2,"die Tasse","a xícara"],[3,"der Käsekuchen","o cheesecake"],[4,"das Glas","o copo"],[5,"die Speisekarte","o cardápio"],[6,"der Stuhl","a cadeira"]],
    words:[
      {a:"der",w:"Kaffee",pt:"café (a bebida)",d:"img:coffee"},{a:"der",w:"Tee",pt:"chá",d:"img:teacup"},{a:"die",w:"Milch",pt:"leite",d:"img:milk"},{a:"der",w:"Zucker",pt:"açúcar",d:"img:sugar"},
      {a:"der",w:"Kuchen",pt:"bolo",d:"img:cake"},{a:"der",w:"Käsekuchen",pt:"cheesecake, torta de queijo",d:""},{a:"die",w:"Tasse",pt:"xícara",d:""},{a:"das",w:"Glas",pt:"copo",d:"img:glass"},
      {a:"das",w:"Wasser",pt:"água",d:""},{a:"die",w:"Speisekarte",pt:"cardápio",d:"img:menu"},{a:"die",w:"Rechnung",pt:"conta (do que você consumiu)",d:"img:receipt"},{a:"das",w:"Trinkgeld",pt:"gorjeta",d:""},
      {a:"die",w:"Kellnerin",pt:"garçonete",d:""},{a:"der",w:"Tisch",pt:"mesa",d:"img:table"}
    ],
    srcW:SRC_DEG,
    phrases:[
      ["Ist dieser Platz noch frei?","Este lugar está livre?","Antes de sentar onde já há gente."],
      ["Ich hätte gern einen Kaffee, bitte.","Eu gostaria de um café, por favor.","Para pedir com educação."],
      ["Einen Kaffee mit Milch, bitte.","Um café com leite, por favor.","Um pedido curto."],
      ["Ich nehme den Käsekuchen.","Vou querer o cheesecake.","Quando você já escolheu."],
      ["Ein stilles Wasser, bitte.","Uma água sem gás, por favor.","Sem «stilles», a água costuma vir com gás."],
      ["Die Speisekarte, bitte.","O cardápio, por favor.","Para ver o que pedir."],
      ["Die Rechnung, bitte.","A conta, por favor.","Quando quer pagar."],
      ["Kann ich mit Karte zahlen?","Posso pagar com cartão?","Pergunte antes: nem todo lugar aceita."],
      ["Das stimmt so.","Pode ficar com o troco.","Ao entregar o dinheiro com a gorjeta incluída."]
    ],
    dlg:[
      ["s","Guten Tag! Was möchten Sie?","Boa tarde! O que deseja?"],
      ["c","Guten Tag! Ich hätte gern einen Kaffee mit Milch, bitte.","Boa tarde! Eu gostaria de um café com leite, por favor."],
      ["s","Gern. Möchten Sie auch Kuchen?","Claro. Quer bolo também?"],
      ["c","Ja, ich nehme den Käsekuchen.","Sim, vou querer o cheesecake."],
      ["s","Hier, bitte. Guten Appetit!","Aqui está. Bom apetite!"],
      ["c","Danke! Die Rechnung, bitte.","Obrigado(a)! A conta, por favor."],
      ["s","Zusammen oder getrennt?","Tudo junto ou separado?"],
      ["c","Zusammen, bitte.","Tudo junto, por favor."],
      ["s","Das macht neun Euro.","São nove euros."],
      ["c","Zehn Euro, das stimmt so.","Dez euros, pode ficar com o troco."],
      ["s","Vielen Dank! Schönen Tag noch!","Muito obrigada! Tenha um bom resto de dia!"]
    ],
    srcP:"Frases e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"Pediu «Wasser» e veio com gás?",x:"Nos restaurantes alemães, o padrão é a água com gás. Para água sem gás, peça «stilles Wasser». Água da torneira («Leitungswasser») muitas vezes não é oferecida, e pedir pode soar mal, embora isso esteja mudando aos poucos.",s:SRC_DEL},
      {t:"«Zusammen oder getrennt?»",x:"Na hora da conta, a pergunta é se o grupo paga tudo junto (zusammen) ou cada um a sua parte (getrennt).",s:SRC_DEL},
      {t:"Leve dinheiro em espécie.",x:"A página aconselha ter dinheiro vivo, porque nem todo lugar aceita cartão. É um texto de 2020: pergunte antes de pedir.",s:SRC_DEL}
    ],
    cult:[
      {t:"Kaffee und Kuchen",x:"Café com bolo à tarde, mais ou menos entre 15h e 17h, é um costume tradicional, em casa ou numa confeitaria. Entre os bolos comuns estão o de maçã, o de ameixa e o Käsekuchen, feito com queijo quark.",s:SRC_DEK},
      {t:"A gorjeta se diz em voz alta",x:"A gorjeta é costume, não obrigação. Em cafés com mesa, arredonda-se a conta ou se dá de 5% a 10%. Não se deixa na mesa: você diz o total. Exemplo da página: a conta é € 15,90, você entrega € 20 e diz «18 Euro».",s:SRC_DET}
    ],
    ex:[
      {t:"ver",d:"img:coffee",o:["der Kaffee","der Tee","die Milch","der Zucker"],why:"É o café: «der Kaffee».",fr:"der Kaffee",pt:"o café"},
      {t:"ver",d:"img:cake",o:["der Kuchen","die Tasse","der Tisch","das Glas"],why:"É um bolo: «der Kuchen».",fr:"der Kuchen",pt:"o bolo"},
      {t:"lacuna",s:"Ich nehme ___ Käsekuchen.",o:["den","der","das","dem"],why:"«Kuchen» é masculino (der). Como é a coisa pedida, «der» vira «den».",fr:"Ich nehme den Käsekuchen.",pt:"Vou querer o cheesecake."},
      {t:"situacao",q:"Você quer água sem gás. O que pede?",o:["Ein stilles Wasser, bitte.","Ein Wasser mit Milch, bitte.","Einen Kaffee, bitte.","Die Rechnung, bitte."],why:"«Stilles Wasser» é a água sem gás.",fr:"Ein stilles Wasser, bitte.",pt:"Uma água sem gás, por favor.",src:SRC_DEL},
      {t:"ordenar",s:"Ich hätte gern einen Kaffee, bitte.",why:"«Ich hätte gern» (eu gostaria), depois o pedido e, no fim, «bitte».",pt:"Eu gostaria de um café, por favor."},
      {t:"situacao",q:"A garçonete pergunta: «Zusammen oder getrennt?». Você vai pagar tudo. O que responde?",o:["Zusammen, bitte.","Getrennt, bitte.","Guten Appetit!","Ein stilles Wasser, bitte."],why:"«Zusammen» = tudo junto. «Getrennt» = cada um paga a sua parte.",fr:"Zusammen, bitte.",pt:"Tudo junto, por favor."},
      {t:"situacao",q:"Você terminou e quer pagar. O que diz?",o:["Die Rechnung, bitte.","Die Speisekarte, bitte.","Ist dieser Platz noch frei?","Ich nehme den Kuchen."],why:"«Die Rechnung» é a conta. «Die Speisekarte» é o cardápio.",fr:"Die Rechnung, bitte.",pt:"A conta, por favor."},
      {t:"cultura",q:"A conta deu € 15,90, e você quer deixar gorjeta. Como se faz na Alemanha?",o:["Digo o total que quero pagar, por exemplo «18 Euro», ao entregar o dinheiro.","Deixo moedas na mesa e saio sem falar nada.","Pago € 15,90: gorjeta é proibida.","Espero a garçonete pedir 20%."],why:"A gorjeta entra no valor que você diz na hora de pagar.",src:SRC_DET}
    ]
  },{
    id:"baeckerei",t:"In der Bäckerei",pt:"Na padaria",who:"Vendedora",cultT:"O que muda na Alemanha",place:"a Alemanha",
    img:"de-baeckerei",alt:"Ilustração em aquarela: padaria em Berlim num dia de chuva; a vendedora de lenço branco entrega um saquinho de papel a uma cliente; prateleiras com pães escuros e vitrine com pãezinhos, pretzels e bolo com farofa doce",pins:[[88,20],[54,67],[75,89],[93,71],[55,38],[72,13]],
    intro:"É de manhã, chove em Berlim, e você entra na padaria para comprar pãezinhos e um pão escuro.",
    legend:[[1,"das Brot","o pão"],[2,"das Brötchen","o pãozinho"],[3,"die Brezel","o pretzel"],[4,"der Streuselkuchen","o bolo com farofa doce"],[5,"die Tüte","o saquinho"],[6,"die Verkäuferin","a vendedora"]],
    words:[
      {a:"die",w:"Bäckerei",pt:"padaria",d:""},{a:"das",w:"Brot",pt:"pão",d:"img:bread"},{a:"das",w:"Brötchen",pt:"pãozinho",d:"img:bun"},{a:"die",w:"Schrippe",pt:"pãozinho (nome usado em Berlim)",d:""},
      {a:"das",w:"Vollkornbrot",pt:"pão integral",d:"img:loaf"},{a:"die",w:"Brezel",pt:"pretzel",d:""},{a:"das",w:"Croissant",pt:"croissant",d:"croissant"},{a:"der",w:"Pfannkuchen",pt:"sonho recheado (em Berlim); panqueca (no resto do país)",d:""},
      {a:"der",w:"Streuselkuchen",pt:"bolo com farofa doce por cima",d:""},{a:"die",w:"Butter",pt:"manteiga",d:"img:butter"},{a:"die",w:"Tüte",pt:"saquinho, sacola",d:"img:paperbag"},{a:"die",w:"Verkäuferin",pt:"vendedora",d:""},
      {a:"das",w:"Bargeld",pt:"dinheiro vivo",d:"img:money"},{a:"das",w:"Kleingeld",pt:"dinheiro trocado",d:"img:coin"}
    ],
    srcW:SRC_DEG+" «Schrippe»: "+SRC_DES+" «Pfannkuchen»: "+SRC_DEB,
    phrases:[
      ["Guten Morgen! Was darf es sein?","Bom dia! O que vai ser?","É a vendedora quem diz, quando chega a sua vez."],
      ["Ich hätte gern vier Brötchen, bitte.","Eu gostaria de quatro pãezinhos, por favor.","Para pedir por unidade."],
      ["Ein Vollkornbrot, bitte.","Um pão integral, por favor.","Um pedido curto."],
      ["Können Sie das Brot schneiden?","A senhora pode fatiar o pão?","Para levar o pão já em fatias."],
      ["Sonst noch etwas?","Mais alguma coisa?","É a vendedora quem pergunta."],
      ["Nein, danke, das ist alles.","Não, obrigado(a), é só isso.","Quando você terminou o pedido."],
      ["Was kostet das?","Quanto custa?","Para saber o preço."],
      ["Ich brauche keine Tüte, danke.","Não preciso de saquinho, obrigado(a).","Quando você trouxe a sua sacola."],
      ["Haben Sie am Sonntag geöffnet?","Vocês abrem no domingo?","Para confirmar o horário."]
    ],
    dlg:[
      ["s","Guten Morgen! Was darf es sein?","Bom dia! O que vai ser?"],
      ["c","Guten Morgen! Ich hätte gern vier Brötchen, bitte.","Bom dia! Eu gostaria de quatro pãezinhos, por favor."],
      ["s","Gern. Sonst noch etwas?","Claro. Mais alguma coisa?"],
      ["c","Ja, ein Vollkornbrot. Können Sie das Brot schneiden?","Sim, um pão integral. A senhora pode fatiar o pão?"],
      ["s","Natürlich. Brauchen Sie eine Tüte?","Claro. Precisa de um saquinho?"],
      ["c","Nein, danke. Was kostet das?","Não, obrigado(a). Quanto custa?"],
      ["s","Das macht sechs Euro zwanzig.","São seis euros e vinte."],
      ["c","Hier, bitte. Tschüss!","Aqui está. Tchau!"],
      ["s","Danke schön. Tschüss, schönen Tag!","Muito obrigada. Tchau, tenha um bom dia!"]
    ],
    srcP:"Frases, preços e diálogo: escritos por Claude, sem fonte conferida.",
    care:[
      {t:"O pãozinho muda de nome.",x:"«Brötchen» é a palavra mais geral. Em Berlim se ouve «Schrippe»; na Baviera, na Saxônia e na Áustria, «Semmel»; em Baden-Württemberg, «Weck».",s:SRC_DES},
      {t:"«Pfannkuchen» em Berlim é um sonho.",x:"Em Berlim, «Pfannkuchen» é o doce frito e recheado, parecido com o nosso sonho. No resto da Alemanha a palavra costuma ser panqueca. A panqueca, em Berlim, é «Eierkuchen».",s:SRC_DEB},
      {t:"«Brötchen» não muda no plural.",x:"Ein Brötchen, vier Brötchen: só o artigo muda (das Brötchen, die Brötchen).",s:"Conferido: Wikcionário em alemão, pelo pacote german-nouns 1.2.5, consultado em 27/12/2026."}
    ],
    cult:[
      {t:"Mais de 3 mil pães",x:"A Alemanha tem mais de 3.000 tipos de pão registrados. Em 2014, a cultura alemã do pão entrou na lista nacional de patrimônio cultural imaterial, feita pela comissão alemã da UNESCO.",s:SRC_DEU},
      {t:"Domingo é dia de loja fechada",x:"Na Alemanha, o comércio em geral fecha aos domingos e feriados: o descanso é protegido pela Constituição. Há exceções, como postos, estações e aeroportos. A página não diz qual é a regra das padarias, então vale perguntar o horário.",s:SRC_DEO}
    ],
    ex:[
      {t:"ver",d:"img:bread",o:["das Brot","die Butter","die Tüte","die Brezel"],why:"É o pão: «das Brot».",fr:"das Brot",pt:"o pão"},
      {t:"ver",d:"img:paperbag",o:["die Tüte","das Brötchen","das Bargeld","die Bäckerei"],why:"É o saquinho de papel: «die Tüte».",fr:"die Tüte",pt:"o saquinho"},
      {t:"situacao",q:"A vendedora diz: «Was darf es sein?». Você quer quatro pãezinhos. O que responde?",o:["Ich hätte gern vier Brötchen, bitte.","Nein, danke, das ist alles.","Was kostet das?","Auf Wiedersehen!"],why:"«Ich hätte gern» = eu gostaria de.",fr:"Ich hätte gern vier Brötchen, bitte.",pt:"Eu gostaria de quatro pãezinhos, por favor."},
      {t:"lacuna",h:"Você já pediu tudo.",s:"Nein, danke, das ist ___.",o:["alles","alle","allein","als"],why:"«Das ist alles» = é só isso.",fr:"Nein, danke, das ist alles.",pt:"Não, obrigado(a), é só isso."},
      {t:"ordenar",s:"Können Sie das Brot schneiden?",why:"Na pergunta, o verbo «können» vem primeiro e o outro verbo («schneiden», cortar) vai para o fim.",pt:"A senhora pode fatiar o pão?"},
      {t:"situacao",q:"Você trouxe a sua sacola. A vendedora pergunta: «Brauchen Sie eine Tüte?». O que responde?",o:["Nein, danke.","Vier Brötchen, bitte.","Guten Morgen!","Was kostet das?"],why:"Ela ofereceu um saquinho, e você não precisa: «Nein, danke».",fr:"Nein, danke.",pt:"Não, obrigado(a)."},
      {t:"cultura",q:"Você está em Berlim e pede «einen Pfannkuchen» na padaria. O que recebe?",o:["Um doce frito e recheado, parecido com o sonho.","Uma panqueca com mel.","Um pão escuro fatiado.","Um pretzel com sal."],why:"Em Berlim, «Pfannkuchen» é o sonho. A panqueca é «Eierkuchen».",src:SRC_DEB},
      {t:"situacao",q:"Você quer saber o preço. O que pergunta?",o:["Was kostet das?","Sonst noch etwas?","Was darf es sein?","Wie geht's?"],why:"«Kosten» é custar: «Was kostet das?».",fr:"Was kostet das?",pt:"Quanto custa?"}
    ]
  }]};



  /* v1.106: as outras 14 cenas do alemão (cenas_de.js) */
  CENAS.de=CENAS.de.concat(window.CENAS_DE||[]);
  CENAS.zh=CENAS_ZH; /* mandarim: telas próprias em mandarim.js */
  /* v1.102: séries feitas em cada idioma (series.js: alemão; series2.js: francês, italiano e inglês): mesmo motor das Cenas, tipo próprio "serie", fora da trilha «Hoje»/«Próximo» e sem revisita agendada */
  Object.keys(window.SERIES||{}).forEach(l=>{CENAS[l]=(CENAS[l]||[]).concat(SERIES[l]);});
  /* ---------- registro na lista de páginas (Volume 5 · Conversação) ---------- */
  window.cenaPic=p=>{const c=(CENAS[(p.langs||[])[0]]||[])[p.cn];return c?{img:c.img,t:c.t}:null;};
  VOLUME3.types=VOLUME3.types.concat([["cena","Cenas do dia a dia","Cena"],["serie","Séries feitas neste idioma","Série"]]);
  GAMENAME.serie="Séries";STAGES.serie="#gstage";DOCKS.serie="none";GAMEFN.serie=startCena;
  const isC=()=>!!P&&(P.type==="cena"||P.type==="serie");
  GAMENAME.cena="Cenas do dia a dia";STAGES.cena="#gstage";DOCKS.cena="none";GAMEFN.cena=startCena;
  /* v1.82 (decisão dela, 06/12/2026: «Cenas viram o caminho principal»): as cenas entram no começo da trilha «Hoje»/«Próximo» (lessonPath, p13.js),
     na ordem de ORD; cada cena diz a que temas antigos se liga (TEMAS), para o botão «Praticar mais este tema» no fim. */
  const ORD={nihao:1,bonjour:1,buongiorno:1,hello:1,hallo:1,imcafe:2,baeckerei:3,cafe:2,bar:2,boulangerie:3,forno:3,bakery:3,restaurant:4,ristorante:4,marche:5,mercato:5,market:5,gare:7,stazione:7,station:7,vetements:6,negozio:6,shop:6,metro:8,tube:8,chemin:9,strada:9,directions:9,routine:10,mattina:10,morning:10,hotel:11,albergo:11,pharmacie:12,farmacia:12,pharmacy:12,aeroport:13,aeroporto:13,airport:13,classe:14,lezione:14,classroom:14,labo:15,chimica:15,lab:15,famille:17,famiglia:17,rendezvous:16,appuntamento:16,date:16,roast:17,gasthaus:4,wochenmarkt:5,bahnhof:7,kleidung:6,ubahn:8,weg:9,morgens:10,apotheke:12,flughafen:13,deutschkurs:14,labor:15,geburtstag:17,weihnachtsmarkt:16};
  const TEMAS={nihao:[],hallo:["saudacoes"],imcafe:["restaurante","comida"],baeckerei:["comida","compras"],bonjour:["saudacoes"],buongiorno:["saudacoes"],hello:["saudacoes"],cafe:["restaurante","comida"],bar:["restaurante","comida"],boulangerie:["comida","compras"],forno:["comida","compras"],bakery:["comida","compras"],restaurant:["restaurante","comida"],ristorante:["restaurante","comida"],marche:["comida","compras"],mercato:["comida","compras"],market:["comida","compras"],gare:["dias","cidade"],stazione:["dias","cidade"],station:["dias","cidade"],vetements:["roupas","compras"],negozio:["roupas","compras"],shop:["roupas","compras"],metro:["cidade","direcoes"],tube:["cidade","direcoes"],hotel:["cidade","casa"],albergo:["cidade","casa"],chemin:["direcoes","cidade"],strada:["direcoes","cidade"],directions:["direcoes","cidade"],pharmacie:["saude","corpo"],farmacia:["saude","corpo"],pharmacy:["saude","corpo"],aeroport:["cidade","dias"],aeroporto:["cidade","dias"],airport:["cidade","dias"],routine:["casa","dias"],mattina:["casa","dias"],morning:["casa","dias"],classe:["trabalho","pessoas"],lezione:["trabalho","pessoas"],classroom:["trabalho","pessoas"],labo:["laboratorio"],chimica:["laboratorio"],lab:["laboratorio"],famille:["familia","casa"],famiglia:["familia","casa"],rendezvous:["pessoas","restaurante"],appuntamento:["pessoas","comida"],date:["pessoas","comida"],roast:["familia","casa"],gasthaus:["restaurante","comida"],wochenmarkt:["comida","compras"],bahnhof:["dias","cidade"],kleidung:["roupas","compras"],ubahn:["cidade","direcoes"],weg:["direcoes","cidade"],apotheke:["saude","corpo"],flughafen:["cidade","dias"],morgens:["casa","dias"],deutschkurs:["trabalho","pessoas"],labor:["laboratorio"],geburtstag:["familia","casa"],weihnachtsmarkt:["pessoas","comida"]};
  /* off:1 = cena pronta no texto, mas ainda sem a imagem em aquarela: não aparece no app */
  Object.keys(CENAS).forEach(lang=>CENAS[lang].map((c,k)=>[c,k]).filter(x=>!x[0].off&&!x[0].serie).sort((a,b)=>(ORD[a[0].id]||99)-(ORD[b[0].id]||99)).forEach(([c,k],j)=>{
    c.cats=TEMAS[c.id]||[];
    VOLUME3.pages.push({id:"cena-"+lang+"-"+c.id,type:"cena",n:j+1,langs:[lang],themes:c.cats.slice(),sub:c.pt,meta:"Cena do dia a dia",cn:k});
  }));
  Object.keys(CENAS).forEach(lang=>CENAS[lang].map((c,k)=>[c,k]).filter(x=>x[0].serie&&!x[0].off).forEach(([c,k],j)=>{
    c.cats=[];VOLUME3.pages.push({id:"serie-"+lang+"-"+c.id,type:"serie",n:j+1,langs:[lang],themes:[],sub:c.pt,meta:"Série em "+LNAME[lang].toLowerCase(),cn:k});
  }));

  /* ---------- v1.90 (auditoria): palavras das cenas no vocabulário do app ----------
     Antes só as palavras que já existiam no vocabulário voltavam na revisão, no Jardim e no Dicionário (de 3 a 11 das 14 de cada cena).
     Agora cada cena ganha um «tema» escondido (cena_<idioma>_<id>, fora de CATS: não gera lições) com as palavras que faltavam.
     Palavras já existentes ficam no tema antigo (sem repetir). Desenho: a aquarela da cena (img/d) ou o desenho vetorial dela. */
  window.SCENECAT={};
  ["fr","it","en","de","zh"].forEach(l=>{
    if(!VOCAB[l]||!CENAS[l])return;
    const ix={};Object.values(VOCAB[l]).flat().forEach(e=>{ix[e.w.toLowerCase()]=1;});
    const IMG=window.DRAWIMG&&(DRAWIMG[l]||(DRAWIMG[l]={})),DR=typeof DRAW!=="undefined"&&(DRAW[l]||(DRAW[l]={}));
    CENAS[l].forEach(c=>{
      if(c.off)return;
      const cat="cena_"+l+"_"+c.id,arr=[];
      c.words.forEach(w=>{
        const k=w.w.toLowerCase();
        if(w.d&&IMG&&DR&&!IMG[k]){const id=w.d.indexOf("img:")===0?w.d.slice(4):IMGK[w.d];
          if(id){IMG[k]=id;if(!DR[k])DR[k]="<!--img:"+id+"-->";}else if(CD()[w.d]&&!DR[k])DR[k]=CD()[w.d];}
        if(ix[k])return;ix[k]=1;
        arr.push(Object.assign({w:w.w,a:w.a||"",pt:w.pt,s:norm(w.w),cat:cat},w.p?{p:w.p,py:w.py}:{}));
      });
      if(arr.length){VOCAB[l][cat]=arr;SCENECAT[cat]={name:(c.serie?"Série «":"Cena «")+c.pt+"»",lang:l,cena:c.id};}
    });
  });
  /* v1.106.1: a série «L'amica geniale» saiu. As palavras que só ela ensinava ficam no vocabulário, para não sumirem da revisão nem do jardim de quem já fez a lição. */
  {
    const ix={};Object.values(VOCAB.it).flat().forEach(e=>{ix[e.w.toLowerCase()]=1;});
    const kept=[["la","bambola","boneca"],["la","maestra","professora (de crianças)"],["il","dialetto","dialeto"],["l'","infanzia","infância"],["il","vulcano","vulcão","volcano"]].filter(x=>!ix[x[1]]);
    if(kept.length){
      VOCAB.it.cena_it_amica=kept.map(x=>({w:x[1],a:x[0],pt:x[2],s:norm(x[1]),cat:"cena_it_amica"}));
      SCENECAT.cena_it_amica={name:"Outras palavras",lang:"it"};
      kept.forEach(x=>{if(x[3]&&window.DRAWIMG&&DRAWIMG.it){DRAWIMG.it[x[1]]=x[3];if(!DRAW.it[x[1]])DRAW.it[x[1]]="<!--img:"+x[3]+"-->";}});
    }
  }
  linkImgs();
  /* palavra da Cena sem desenho próprio usa a aquarela do vocabulário */
  ["fr","it","en","de"].forEach(l=>(CENAS[l]||[]).forEach(c=>c.words.forEach(w=>{const id=!w.d&&DRAWIMG[l][w.w.toLowerCase()];if(id)w.d="img:"+id;})));
  if(typeof _vi!=="undefined")_vi=null;
  /* alemão: parte do vocabulário vem das Cenas, então os jogos «der, die, das» e memória só são montados agora */
  __mkGen("de");__mkMem("de");

  /* Estrutura de cada cena (v1.90): um ponto de gramática que a cena usa, com a página do Volume 4 que o treina.
     Explicações escritas por Claude, sem fonte conferida. */
  const ESTR={
    "fr:plancoeur":["reflexivos-1","«On se voit ce soir ?», «ils se sont séparés»: se voir (ver-se) e se séparer (separar-se) levam o pronome «se» antes do verbo. No passado, usam «être»: ils se sont séparés."],
    "it:guida":["prep-1","A preposição se junta ao artigo: in + l' = nell' (nell'oroscopo), di + il = del (del Leone), a + il = al (in bocca al lupo)."],
    "en:abbott":["presente-1","«She teaches second grade», «it makes me laugh»: com he, she e it, o verbo ganha -s no presente. Depois de -ch, entra -es: teach, teaches."],
    "de:biohackers":["presente-1","«Mia studiert», «sie wohnt», «die Serie spielt»: com er, sie e es, o verbo termina em -t no presente. Com «ich», termina em -e: ich lerne."],
    "fr:lupin":["negacao-1","«Personne ne le reconnaît», «ne me raconte pas la fin»: a negação francesa tem duas partes. O «ne» fica antes do verbo e a segunda parte muda: pas (não), rien (nada), personne (ninguém)."],
    "fr:dixpourcent":["possessivos-1","«Il joue son propre rôle»: «son» combina com a coisa (le rôle, masculino), não com a pessoa. Com «agence», feminino que começa com vogal, também é «son»: son agence."],
    "fr:revenants":["reflexivos-1","«Elle ne se souvient de rien», «qu'est-ce qui s'est passé ?»: se souvenir (lembrar-se) e se passer (acontecer) levam o pronome «se», que fica antes do verbo."],
    "it:baby":["reflexivos-1","«Mi fido di te», «si chiamano Chiara e Ludovica»: fidarsi e chiamarsi levam o pronome que acompanha a pessoa: mi fido, ti fidi, si fida."],
    "it:curon":["passado-1","«La madre è scomparsa» usa essere (è), e o particípio combina com a pessoa: la madre è scomparsa, il figlio è scomparso, i gemelli sono scomparsi."],
    "it:montalbano":["prep-1","A preposição se junta ao artigo: su + la = sulla (sulla spiaggia), di + la = della (della Sicilia), a + il = al (al mare)."],
    "it:lidia":["prep-1","«Nello studio del fratello»: in + lo = nello, di + il = del. «Lo» aparece antes de s + consoante: lo studio, nello studio."],
    "en:stranger":["presente-1","«His friends look for him», «she has strange powers»: com he, she e it, o verbo ganha -s no presente (goes, finds). «Have» vira «has»."],
    "en:sherlock":["passado-1","«Did you watch…?», «I didn't see that coming»: na pergunta e na negação do passado, «did» leva o passado e o outro verbo fica na forma simples: watch, see."],
    "en:downton":["condicional-1","«Would you like some tea?», «that would be lovely»: «would» deixa a oferta e a resposta mais educadas. É o jeito inglês de oferecer e aceitar."],
    "de:dark":["artigos-1","Palavra composta: o último pedaço decide o artigo. Das Kraftwerk, então das Atomkraftwerk. Die Reise, então die Zeitreise. Die Stadt, então die Kleinstadt."],
    "de:kaiserin":["artigos-1","«Der Kaiser liebt die Kaiserin»: quem ama fica com «der». Se trocar, o masculino muda: «Die Kaiserin liebt den Kaiser». O feminino «die» não muda."],
    "de:d83":["artigos-1","«Er bekommt einen Auftrag»: Auftrag é masculino (der) e, como é a coisa recebida, «ein» vira «einen». Feminino e neutro não mudam: eine Zeitung, ein Telefon."],
    "de:hallo":["artigos-1","Em alemão todo substantivo começa com letra maiúscula, até no meio da frase: Guten Tag, die Nachbarin, das Haus. E cada um tem um artigo: der, die ou das."],
    "de:imcafe":["artigos-1","«Ich nehme den Käsekuchen»: Kuchen é masculino (der) e, quando é a coisa pedida, «der» vira «den». Feminino e neutro não mudam: ich nehme die Milch, ich nehme das Wasser."],
    "de:baeckerei":["artigos-1","Em alemão há três gêneros: der (masculino), die (feminino) e das (neutro). Aprenda a palavra junto com o artigo: das Brot, die Brezel, der Streuselkuchen."],
    "de:gasthaus":["passado-1","«Ich habe einen Tisch reserviert»: para contar o que já aconteceu, o alemão usa «haben» no presente (ich habe) e põe o outro verbo no fim (reserviert). Equivale ao nosso «reservei»."],
    "de:wochenmarkt":["plural-1","«Die Erdbeere, die Erdbeeren», «der Apfel, die Äpfel»: o plural alemão muda de palavra para palavra, e o artigo do plural é sempre «die». Aprenda a palavra já com o plural."],
    "de:bahnhof":["negacao-1","«Wann fährt der Zug?», «Muss ich umsteigen?»: com palavra de pergunta, o verbo fica em segundo lugar; na pergunta de sim ou não, o verbo vem primeiro."],
    "de:kleidung":["classes-3","«Die Jacke passt. Hier ist sie in Blau.»: o pronome segue o gênero da palavra. Die Jacke = sie, der Mantel = er, das Kleid = es."],
    "de:ubahn":["prep-1","«Wie komme ich zur Museumsinsel?», «zum Bahnhof»: «zu» se junta ao artigo. Zu + der = zur (femininos), zu + dem = zum (masculinos e neutros)."],
    "de:hotel":["negacao-1","«Die Heizung funktioniert nicht», «ich habe kein Handtuch»: «nicht» nega o verbo ou a frase; «kein» nega um substantivo que teria «ein» ou nenhum artigo."],
    "de:weg":["prep-1","«Bis zur Ampel», «an der Brücke», «zum Schloss»: a preposição decide a forma do artigo. Depois de «zu» o artigo é sempre dem ou der: zum, zur."],
    "de:apotheke":["negacao-1","«Ich habe kein Fieber»: para dizer que não tem alguma coisa, use «kein» antes do substantivo: kein Fieber, keine Allergie, keinen Husten."],
    "de:flughafen":["condicional-1","«Ich hätte gern einen Fensterplatz»: «hätte gern» (gostaria de ter) é o jeito educado de pedir. «Ich will» soa brusco."],
    "de:morgens":["reflexivos-1","«Ich ziehe mich an», «ich putze mir die Zähne»: verbos com pronome da própria pessoa. É «mir» quando há outra coisa na frase (die Zähne); senão é «mich»."],
    "de:deutschkurs":["passado-1","«Ich habe mein Heft vergessen», «ich habe das nicht verstanden»: «habe» fica em segundo lugar e o outro verbo vai para o fim da frase."],
    "de:labor":["ordem-1","«Heute machen wir einen Versuch»: em alemão o verbo da frase simples fica sempre em segundo lugar. Se a frase começa com «heute», o sujeito (wir) passa para depois do verbo."],
    "de:geburtstag":["possessivos-1","«Mein Mann», «meine Tochter»: o possessivo ganha -e com palavra feminina ou no plural (meine Tochter, meine Enkel) e fica «mein» com masculino e neutro."],
    "de:weihnachtsmarkt":["condicional-1","«Ich würde dich gern wiedersehen»: «würde» + outro verbo no fim deixa o desejo mais delicado que «ich will»."],
    "fr:bonjour":["reflexivos-1","«Je m'appelle Ana» usa um verbo pronominal: s'appeler (chamar-se). O pronome muda com a pessoa: je m'appelle, tu t'appelles, il s'appelle."],
    "fr:cafe":["condicional-1","«Je voudrais un café» usa o condicional de vouloir (querer). É o jeito educado de pedir, como «eu gostaria» em português."],
    "fr:boulangerie":["artigos-1","Todo substantivo tem gênero, e o artigo mostra qual: un croissant (masculino), une baguette (feminino). Vale aprender a palavra junto com o artigo."],
    "fr:restaurant":["futuro-1","«Je vais prendre le menu» é o futuro próximo: aller (ir) no presente + verbo no infinitivo, como «vou pegar» em português."],
    "fr:marche":["plural-1","No plural, a maioria das palavras ganha -s, que não se pronuncia: une tomate, des tomates. O adjetivo concorda: elles sont mûres."],
    "fr:gare":["negacao-1","«Quelle heure est-il ?» é uma pergunta com inversão: o verbo vem antes do sujeito, ligados por hífen (est-il)."],
    "it:buongiorno":["reflexivos-1","«Mi chiamo Ana» usa o verbo reflexivo chiamarsi: mi chiamo, ti chiami, si chiama. «Lei», com maiúscula, é o tratamento formal."],
    "it:bar":["negacao-1","A pergunta costuma ter a mesma ordem da afirmação; muda só a entonação: «Posso pagare con la carta?»."],
    "it:forno":["condicional-1","«Vorrei del pane» usa o condicional de volere (querer): é o pedido educado, como «eu gostaria». «Del pane» quer dizer «um pouco de pão»."],
    "it:ristorante":["passado-1","«Ho prenotato» é o passato prossimo: avere (ou essere) no presente + particípio (prenotato). Equivale ao nosso «reservei»."],
    "it:mercato":["plural-1","Plural mais comum: -o vira -i (pomodoro → pomodori) e -a vira -e (arancia → arance). O artigo também muda: il → i, la → le."],
    "it:stazione":["artigos-1","Para dizer as horas o italiano usa o artigo feminino: «sono le nove» (as nove), mas «è l'una» (uma hora, no singular)."],
    "en:hello":["presente-1","«I'm fine» e «I'm your new neighbour» usam o verbo to be no presente: I am, you are, he/she is. «I'm» é a forma curta de «I am»."],
    "en:cafe":["negacao-1","Para pedir com educação, o inglês faz uma pergunta com can ou could: «Can I have a coffee?», «Could we have the bill?». Could soa um pouco mais formal."],
    "en:bakery":["plural-1","Plural regular: acrescenta -s (roll → rolls, scone → scones). «Loaf» é irregular: loaves."],
    "en:restaurant":["futuro-1","«I'll have the soup» usa will (I'll = I will) para decidir na hora o que vai pedir."],
    "en:market":["plural-1","Coisas que se contam vão para o plural (four bananas, the pears); por isso a pergunta é «How much are…?», com are."],
    "en:station":["prep-1","Nas horas, past = depois de e to = antes de: «quarter past nine» (9h15), «five to ten» (9h55)."],
    "fr:vetements":["classes-3","«Je peux l'essayer ?»: «l'» é um pronome que substitui a roupa (le pull → je peux l'essayer). Em francês esse pronome vem antes do verbo."],
    "it:negozio":["classes-3","«Posso provarla?»: «la» substitui «la giacca» e se junta ao fim do infinitivo (provare → provarla). Para uma palavra masculina seria «provarlo»."],
    "en:shop":["classes-3","«Can I try it on?»: «it» substitui a roupa. Com verbos de duas partes, como try on, o pronome fica no meio: try it on (e não try on it)."],
    "fr:metro":["prep-1","Com nome de estação ou de cidade usa-se «à»: «descendez à Palais-Royal», «il faut changer à Châtelet». Antes de palavra masculina com artigo, à + le vira «au»: «pour aller au Louvre»."],
    "it:metro":["prep-1","Com nome de estação ou de cidade usa-se «a»: «scenda a Ottaviano», «deve cambiare a Termini». Com artigo, a preposição se junta a ele: a + i = «ai» («per andare ai Musei Vaticani»)."],
    "en:tube":["prep-1","Para dizer onde descer ou trocar de linha usa-se «at» + o nome da estação: «get off at Russell Square», «change at Holborn». Para o destino, «to»: «how do I get to the British Museum?»."],
    "fr:hotel":["negacao-1","«Il n'y a pas d'eau chaude»: a negação francesa tem duas partes, «ne … pas», em volta do verbo («n'» antes de vogal). Depois da negação, «de l'eau» vira só «d'eau»."],
    "it:albergo":["negacao-1","«Non c'è acqua calda»: em italiano a negação é só «non», antes do verbo. «C'è» (= ci è) quer dizer «há, tem»; «non c'è» = «não tem»."],
    "en:hotel":["negacao-1","«There's no hot water»: «there is» (curto: there's) quer dizer «há, tem». Para negar, «there's no» + o substantivo, ou «there isn't any hot water»."],
    "fr:chemin":["presente-1","«Allez tout droit», «tournez à gauche», «prenez la rue»: para dar uma instrução com «vous», o francês usa o imperativo, que é a forma do presente com «vous» sem o pronome (vous allez → allez; vous tournez → tournez)."],
    "it:strada":["subjuntivo-1","«Vada», «giri», «prenda»: para dar instruções a um desconhecido (com «Lei»), o italiano usa as formas do congiuntivo presente (che lei vada, giri, prenda). Com um amigo seria «va', gira, prendi»."],
    "en:directions":["presente-1","«Go straight on», «turn left», «take the second right»: o imperativo em inglês é só o verbo, sem «to» e sem sujeito, igual para uma ou várias pessoas. Para soar mais gentil na pergunta: «Could you…?»."],
    "fr:pharmacie":["negacao-1","«Je n'ai pas de fièvre»: a negação «ne … pas» fica em volta do verbo (n' antes de vogal) e, depois dela, «de la fièvre» vira só «de fièvre»."],
    "it:farmacia":["negacao-1","«Non ho la febbre»: em italiano a negação é só «non», logo antes do verbo. Não há segunda palavra como no francês."],
    "en:pharmacy":["presente-1","«I've got a cold»: em inglês britânico, «have got» é um jeito comum de dizer «ter». Na pergunta, «got» fica depois do sujeito: «Have you got a temperature?»; na resposta curta, «No, I haven't»."],
    "fr:aeroport":["condicional-1","«Je voudrais une place côté hublot»: «je voudrais» (eu queria) é o condicional de «vouloir» e é o jeito educado de pedir."],
    "it:aeroporto":["prep-1","«In ritardo», «al gate», «vicino al finestrino»: a preposição junta-se ao artigo (a + il = al)."],
    "en:airport":["condicional-1","«Could I have an aisle seat?»: «could» é o jeito educado de pedir (mais gentil que «can»)."],
    "fr:routine":["reflexivos-1","«Je me réveille», «je m'habille»: verbos com «me, te, se», o pronome que acompanha a pessoa."],
    "it:mattina":["reflexivos-1","«Mi sveglio», «mi lavo i denti»: verbos com «mi, ti, si», o pronome que acompanha a pessoa e vem antes do verbo."],
    "en:morning":["presente-1","«I wake up», «I get dressed»: a rotina em inglês usa o presente simples, sem pronome como «me» ou «se»."],
    "fr:classe":["passado-1","«J'ai oublié mon cahier» usa o passado composto: o verbo «avoir» no presente (j'ai) + o particípio (oublié). É o tempo mais comum para contar o que já aconteceu."],
    "it:lezione":["passado-1","«Ho dimenticato il quaderno», «non ho capito»: o passato prossimo é feito com «avere» no presente (ho) + o particípio (dimenticato, capito). É o tempo mais comum para contar o que já aconteceu."],
    "en:classroom":["passado-1","«I've forgotten my notebook»: o present perfect (have + particípio) fala de algo que acabou de acontecer e ainda importa agora: o caderno não está aqui."],
    "fr:labo":["futuro-1","«On va faire une expérience» é o futuro próximo: aller (ir) no presente + verbo no infinitivo, como «vamos fazer» em português. Com «on», o verbo fica «va»."],
    "it:chimica":["passado-1","«Ho finito»: o passato prossimo é «avere» no presente (ho) + o particípio (finito). Repare também em «Oggi facciamo un esperimento»: em italiano o presente já serve para o futuro próximo."],
    "en:lab":["futuro-1","«We're going to do an experiment»: «be going to» + verbo fala de um plano para logo mais. Compare com «I've finished» (present perfect: have + particípio), que diz que algo acabou de terminar."],
    "fr:famille":["possessivos-1","«Mon mari», «ma fille», «mes petits-enfants»: o possessivo combina com a coisa possuída (masculino, feminino ou plural), não com quem fala. Por isso a avó diz «mon mari» e um avô diria igual «ma femme»."],
    "it:famiglia":["possessivos-1","«Mio marito», «mia figlia», mas «i miei nipoti»: com um parente no singular e sem adjetivo, o possessivo italiano vem sem artigo; no plural, ou com adjetivo («il mio caro marito»), o artigo volta."],
    "fr:rendezvous":["condicional-1","«J'aimerais bien te revoir», «ça te dirait d'aller au cinéma ?»: o condicional deixa o desejo e o convite mais suaves que o presente («j'aime», «ça te dit»). Forma: o radical do futuro + as terminações do imperfeito (j'aimer-ais, ça te dir-ait)."],
    "it:appuntamento":["condicional-1","«Mi piacerebbe rivederti», «ti andrebbe di uscire?»: o condizionale deixa o desejo e o convite mais delicados que o presente («mi piace», «ti va»)."],
    "en:date":["condicional-1","«I'd love to see you again», «would you like some tea?»: «would» (abreviado «'d») + verbo deixa o desejo e a oferta mais educados que «I want» ou «do you want»."],
    "en:roast":["possessivos-1","«my husband», «his birthday», «her family»: em inglês o possessivo não muda com a coisa possuída, só com o dono (my, your, his, her, our, their)."]
  };
  const estrOf=c=>{const x=ESTR[S.lang+":"+c.id];if(!x)return null;const pg=VOLUME4.pages.find(p=>p.id===x[0]);return pg&&pageInLang(pg)?{pg:pg,t:x[1],name:(pg.meta||"").split(" · ").pop()||pg.id}:null;};

  /* ---------- tela ---------- */
  let cn=null;
  /* v1.90 (auditoria): exercícios intercalados com a apresentação (praticar logo depois de ver), em ordem sorteada,
     mais 1 de escrever (palavra com desenho) e 1 de ouvir (frase útil). Cada exercício tem um id para o «retomar» poder refazer a mesma sessão:
     "e<k>" = exercício k da cena; "w:<palavra>" = escrever; "o:<k>" = ouvir a frase útil k. */
  /* v1.111, pedido dela (29/12/2026): os três exercícios que mais ajudaram no aprendizado abrem e fecham toda Cena, sempre nesta ordem:
     "p:<n>" (par) = ligar cada palavra à tradução, 5 por vez; "s:<palavra>" (som) = ouvir, repetir em voz alta e escrever;
     "t:<k>" (traduz) = ler a frase útil k em português e escrevê-la no idioma (passo 3 da trilha, revisita, revisão da etapa e Treino). */
  const GRP={par:1,base:12,som:11,traduz:2,ver:1,escrever:1,lacuna:2,ordenar:2,ouvir:2,recado:2,lacouvir:2,situacao:3,tom:3,cultura:4};
  /* "recado" (v1.108, séries) monta a frase como "ordenar", com palavras a mais (e.x) */
  const typed=e=>e.t==="escrever"||e.t==="som"||e.t==="traduz"; /* resposta digitada */
  const tiles=e=>e.t==="ordenar"||e.t==="recado",need=e=>e.s.split(" ").length;
  const oneWord=w=>/^[\p{L}'-]+$/u.test(w.w);
  function mkEx(c,id){
    const r={id:id,sel:null,ok:null};
    if(id[0]==="e"){
      const e=c.ex[+id.slice(1)];if(!e)return null;r.e=e;
      if(tiles(e)){const tk=e.s.split(" ").concat(e.x||[]);let sh=shuffle(tk),n=0;while(sh.join(" ")===tk.join(" ")&&n++<6)sh=shuffle(tk);r.tk=sh;r.pick=[];}
      else{r.opts=shuffle(e.o.slice());r.ans=r.opts.indexOf(e.o[0]);if(e.t==="lacouvir")r.show=!canHear();}
      return r;
    }
    if(id.indexOf("w:")===0){const w=c.words.find(x=>x.w===id.slice(2));if(!w)return null;r.e={t:"escrever",w:w};r.inp="";return r;}
    if(id.indexOf("s:")===0){const w=c.words.find(x=>x.w===id.slice(2));if(!w)return null;r.e={t:"som",w:w};r.inp="";return r;}
    if(id.indexOf("t:")===0){const ph=c.phrases[+id.slice(2)];if(!ph)return null;r.e={t:"traduz",s:ph[0],pt:ph[1]};r.inp="";return r;}
    if(id.indexOf("p:")===0){const l=c.words.slice(+id.slice(2)*5,+id.slice(2)*5+5);if(!l.length)return null;r.e={t:"par",l:l};r.pr=shuffle(l.map((_,i)=>i));r.hit=[];r.miss=[];r.cur=null;return r;}
    /* "b:<grupo>:<n>" = par com as palavras básicas (BASE, etapas.js) */
    if(id.indexOf("b:")===0){const a=id.split(":"),g=+a[1],q=BASE[g]?BASE[g][2]:0,l=baseWords(g).slice(+a[2]*q,+a[2]*q+q);if(!l.length)return null;r.g=g;r.e={t:"par",base:1,l:l};r.pr=shuffle(l.map((_,i)=>i));r.hit=[];r.miss=[];r.cur=null;return r;}
    if(id.indexOf("o:")===0){
      const k=+id.slice(2),ph=c.phrases[k];if(!ph)return null;
      const others=shuffle(c.phrases.filter((_,j)=>j!==k&&c.phrases[j][1]!==ph[1]).map(p=>p[1])).slice(0,3);
      r.e={t:"ouvir",s:ph[0],pt:ph[1],o:[ph[1]].concat(others)};r.opts=shuffle(r.e.o.slice());r.ans=r.opts.indexOf(ph[1]);r.show=!canHear();return r;
    }
    return null;
  }
  const somIds=(c,n)=>shuffle(c.words.filter(oneWord)).slice(0,n).map(w=>"s:"+w.w);
  /* frases para escrever: de 2 a 8 palavras, das curtas para as longas */
  const tradIds=(c,n)=>shuffle(c.phrases.map((p,k)=>[k,p[0].split(" ").length]).filter(x=>x[1]>1&&x[1]<9)).slice(0,n).sort((a,b)=>a[1]-b[1]).map(x=>"t:"+x[0]);
  function pickIds(c,rv){
    if(!c.serie){
      const e=c.ex.map((x,k)=>[x,k]).filter(x=>rv||x[0].t!=="ver").map(x=>"e"+x[1]);
      return rv?["p:"+rnd(3)].concat(somIds(c,2),e,tradIds(c,2)):["p:0","p:1","p:2"].concat(somIds(c,3),e,c.phrases.length>=4?["o:"+rnd(c.phrases.length)]:[]);
    }
    const ids=c.ex.map((_,k)=>"e"+k);
    const verW=c.ex.filter(e=>e.t==="ver").map(e=>e.o[0]);
    const cw=shuffle(c.words.filter(w=>w.d&&oneWord(w)&&verW.indexOf(w.w)<0&&verW.indexOf(fw(w))<0));
    const cw2=cw.length?cw:shuffle(c.words.filter(oneWord));
    if(cw2.length)ids.push("w:"+cw2[0].w);
    if(c.phrases.length>=4&&!c.niv)ids.push("o:"+rnd(c.phrases.length));
    return ids;
  }
  /* passos: cena → palavras → [ver, escrever] → frases → [lacuna, ordenar, ouvir] → diálogo → [situação] → cuidado → [cultura] → fim */
  function buildSteps(ex,rv,c,part){
    const st=[],g=n=>ex.map((r,i)=>[r,i]).filter(x=>(x[0].e.base?12:GRP[x[0].e.t])===n);
    const push=(k,n)=>st.push({k:k,n:n});
    const exs=n=>g(n).forEach(x=>st.push({k:"ex",i:x[1]}));
    if(part==="ouvir"){push("ow","Da tradução à escrita");ex.forEach((r,i)=>st.push({k:"ex",i:i}));}
    else if(rv){push("rv","Revisitar");[1,11,2,3,4].forEach(exs);ex.forEach((r,i)=>{if(!GRP[r.e.t])st.push({k:"ex",i:i});});}
    else if(part==="palavras"){push("cena","A cena");push("palavras","Palavras");exs(1);exs(11);if(g(12).length)push("base","Mais palavras");exs(12);}
    else{if(part!=="frases"){push("cena",c.serie?"A série":"A cena");push("palavras","Palavras");exs(1);exs(11);}push("frases","Frases úteis");exs(2);if(c.txt)push("txt","Leia em "+LNAME[S.lang].toLowerCase());push("dlg","Diálogo");exs(3);push("care","Cuidado");exs(4);
    ex.forEach((r,i)=>{if(!GRP[r.e.t])st.splice(st.length,0,{k:"ex",i:i});});}
    let n=0;const tot=st.filter(x=>x.k==="ex").length;st.forEach(x=>{if(x.k==="ex")x.n="Exercício "+(++n)+" de "+tot;});
    push("fim","Pronto");return st;
  }
  function orderIds(c,ids){ /* sorteia a ordem dentro de cada grupo */
    const by={};ids.forEach(id=>{const r=mkEx(c,id);if(!r)return;const k=GRP[r.e.t]||9;(by[k]=by[k]||[]).push(id);});
    return [1,11,2,3,4,9].flatMap(k=>shuffle(by[k]||[]));
  }
  /* passo 3 da trilha: 3 palavras para ouvir e escrever e 4 frases para escrever a partir do português */
  const baseIds=()=>{const g=baseGroup(P),n=g<0?0:Math.ceil(baseWords(g).length/BASE[g][2]);return Array.from({length:n},(_,k)=>"b:"+g+":"+k);};
  const owIds=c=>somIds(c,3).concat(tradIds(c,4));
  function startCena(){
    if(S.lang==="zh"){cn=null;startZh();return;}
    seedNow();fitFn=null;
    const c=CENAS[S.lang][P.cn];
    const rv=!!window.__cnRevisit;window.__cnRevisit=false;
    /* v1.109, Trilha da Cena: «frases» = continua a Cena depois das palavras; «ouvir» = só ouvir e escrever (passo 3) */
    const part=rv||c.serie?null:window.__cnPart||null;
    let ids=part==="ouvir"?owIds(c):orderIds(c,pickIds(c,rv));
    if(part==="frases"||part==="palavras")ids=ids.filter(id=>([1,11].indexOf(GRP[mkEx(c,id).e.t])<0)===(part==="frases"));
    if(part==="palavras")ids=ids.concat(baseIds());
    const ex=ids.map(id=>mkEx(c,id)).filter(Boolean);
    cn={c:c,part:part,st:buildSteps(ex,rv,c,part),i:0,ex:ex,pts:0,rev:{},recd:{},dl:{},dlo:{},dskip:false,revisit:rv};renderCena();
  }
  const frLine=(t,pt)=>'<p class="cn-fr"><b>'+esc(t)+"</b> "+speakBtn(t)+"</p>"+(pt?'<p class="help">'+esc(pt)+"</p>":"");
  const fw=w=>!w.a?w.w:w.a==="l'"?"l'"+w.w:w.a+" "+w.w;
  /* cena em aquarela: imagem img/cenas/<arquivo>.webp com os números por cima (pins em % da largura/altura) */
  const sceneHtml=c=>c.img?'<div class="cn-pic"><img src="img/cenas/'+c.img+'.webp" alt="'+esc(c.alt||c.pt)+'" decoding="async">'+(c.pins||[]).map((p,i)=>'<span class="cn-bd cn-pin" style="left:'+p[0]+'%;top:'+p[1]+'%">'+(i+1)+"</span>").join("")+"</div>":"";
  /* diálogo com escolha (v1.90): nas falas de «Você», a pessoa escolhe o que dizer entre a fala certa e outras falas suas da mesma cena.
     Não vale ponto: é para pensar antes de ler. «Só ler o diálogo» mostra tudo de uma vez. */
  function dlgOpts(c,i){
    if(cn.dlo[i])return cn.dlo[i];
    const right=c.dlg[i][1],mine=c.dlg.filter((l,j)=>l[0]==="c"&&j!==i&&l[1]!==right).map(l=>l[1]);
    let pool=shuffle(mine);if(pool.length<2)pool=pool.concat(shuffle(c.phrases.map(p=>p[0]).filter(x=>x!==right&&pool.indexOf(x)<0)));
    return (cn.dlo[i]=shuffle([right].concat(pool.slice(0,2))));
  }
  const dlgDone=c=>cn.dskip||c.dlg.every((l,i)=>l[0]!=="c"||cn.dl[i]!==undefined);
  function dlgHtml(c){
    let h='<p class="help">'+(cn.dskip?"Ouça ou leia. A tradução de cada fala fica escondida até você pedir.":"Na sua vez, escolha o que você diria. Depois confira e siga a conversa.")+'</p><div class="cn-dlg">';
    for(let i=0;i<c.dlg.length;i++){
      const l=c.dlg[i],me=l[0]==="c";
      if(me&&!cn.dskip&&cn.dl[i]===undefined){
        h+='<div class="cn-b me cn-ask"><small>Sua vez: o que você diz?</small><div class="lopts">'+dlgOpts(c,i).map((o,j)=>'<button type="button" class="lopt long" data-cnd="'+i+"|"+j+'">'+esc(o)+"</button>").join("")+"</div></div>";
        h+="</div>";return h;
      }
      const pick=me&&cn.dl[i]!==undefined?cn.dlo[i][cn.dl[i]]:null,wrong=pick!==null&&pick!==l[1];
      h+='<div class="cn-b '+(me?"me":"sv")+'"><small>'+(me?"Você":(c.who||"Garçom"))+(pick!==null?(wrong?" · você escolheu outra fala":" · boa escolha"):"")+"</small>"+
        (wrong?'<p class="help">Você escolheu: «'+esc(pick)+"». Aqui cabe melhor:</p>":"")+
        "<p><b>"+esc(l[1])+"</b> "+speakBtn(l[1])+"</p>"+(cn.rev[i]?'<p class="help">'+esc(l[2])+"</p>":'<button type="button" class="btn small" data-cnr="'+i+'">Ver tradução</button>')+"</div>";
    }
    h+="</div>";
    return h+'<div class="row"><button type="button" class="btn" id="cn-allpt">Ver toda a tradução</button></div>';
  }
  /* v1.112: título de cada grupo de palavras básicas */
  const BASET={perguntas:["Perguntas e palavrinhas","Servem em qualquer conversa."],numeros:["Números","Para preços, horas e quantidades."],cores:["Cores","Para descrever o que você vê."],clima:["Tempo e estações","Para falar do dia lá fora."],verbos:["Verbos do dia a dia","A forma do dicionário, sem conjugar."],descricoes:["Descrições","Para falar de pessoas e coisas."]};
  const NM=c=>c.serie?"série":"cena";
  function renderCena(){
    const c=cn.c,s=cn.st[cn.i],N=cn.st.length;
    let h='<div class="cn-prog" role="progressbar" aria-valuemin="0" aria-valuemax="'+(N-1)+'" aria-valuenow="'+cn.i+'"><i style="width:'+Math.round(cn.i/(N-1)*100)+'%"></i></div>';
    h+='<p class="help cn-step">'+(cn.part?(cn.i+1)+" de "+(cn.part==="palavras"?N-1:N):"Passo "+(cn.i+1)+" de "+N+" · "+esc(s.n))+"</p>";$("#g-new").hidden=s.k!=="fim";
    let nav="",next="Continuar";
    if(s.k==="ow"){
      h+='<h3 class="cn-t">'+esc(c.t)+'</h3><p>Agora é a sua vez de escrever. Primeiro, 3 palavras: ouça, repita e escreva. Depois, 4 frases: leia em português e escreva em '+esc(NEWL[S.lang])+'.</p><div class="cn-scene">'+sceneHtml(c)+"</div>";
      next="Começar";
    }else if(s.k==="rv"){
      h+='<h3 class="cn-t">'+esc(c.t)+'</h3><p>Revisita: só os exercícios desta cena, em outra ordem. Lembrar depois de alguns dias ajuda a guardar.</p><div class="cn-scene">'+sceneHtml(c)+"</div>";
      next="Começar";
    }else if(s.k==="cena"){
      h+='<div class="cn-scene">'+sceneHtml(c)+'</div><h3 class="cn-t">'+esc(c.t)+"</h3>"+(c.serie&&c.pt!==c.t?'<p class="help">'+esc("No Brasil: «"+c.pt+"»")+"</p>":"")+'<p class="cn-in">'+esc(c.intro)+"</p>";
      if(c.fic)h+='<div class="note cn-n cn-fic"><b>Ficha da série</b><dl>'+c.fic.map(f=>"<dt>"+esc(f[0])+"</dt><dd>"+esc(f[1])+"</dd>").join("")+"</dl><small>"+esc(c.ficS)+"</small>"+(c.niv?"<small>O nível é uma estimativa nossa, sem fonte conferida: vale para ver a série com legendas no idioma. As frases desta página são mais fáceis.</small>":"")+"</div>"+
        '<div class="note cn-n"><b>Idade</b><br>'+esc(c.avis)+(c.avisS?"<br><small>"+esc(c.avisS)+"</small>":"")+"</div>"+
        '<p class="help">Página de estudo independente, sem ligação com quem fez a série. A ilustração é um lugar genérico, não é uma cena da série.</p>';
      h+='<div class="cn-leg">'+c.legend.map(l=>'<div class="srow"><span class="cn-bd">'+l[0]+'</span><span class="pt"><b>'+esc(l[1])+"</b><br><small>"+esc(l[2])+"</small></span>"+speakBtn(l[1])+"</div>").join("")+"</div>";
      next="Conhecer as palavras";
    }else if(s.k==="palavras"){
      h+='<div class="cn-list">'+c.words.map(w=>'<div class="cn-wr">'+(w.d?'<span class="cn-dr">'+dsvg(w.d)+"</span>":"")+'<span class="cn-wt"><b>'+esc(fw(w))+"</b><small>"+esc(w.pt)+"</small></span>"+speakBtn(fw(w))+"</div>").join("")+"</div>";
      h+='<p class="help">'+esc(c.srcW)+(c.serie||S.lang==="de"?" "+esc(revNote(c.serie?"series":"de")):"")+"</p>";
    }else if(s.k==="base"){
      const l=cn.ex.filter(r=>r.e.base),t=BASE[l[0].g][0];
      h+='<h3 class="cn-t">'+esc(BASET[t][0])+'</h3><p class="help">'+esc(BASET[t][1])+'</p><div class="cn-list">'+l.flatMap(r=>r.e.l).map(w=>{const d=t==="clima"&&DRAWIMG[S.lang][w.w.toLowerCase()]?drawSvg(S.lang,w.w,""):"";return '<div class="cn-wr">'+(d?'<span class="cn-dr">'+d+"</span>":"")+'<span class="cn-wt"><b>'+esc(fw(w))+"</b><small>"+esc(w.pt)+"</small></span>"+speakBtn(fw(w))+"</div>";}).join("")+"</div>";
    }else if(s.k==="frases"){
      h+=c.phrases.map(p=>'<div class="cn-ph">'+frLine(p[0],p[1])+'<p class="cn-when">'+esc(p[2])+"</p></div>").join("");
      const es=estrOf(c);
      if(es)h+='<div class="note cn-n cn-estr"><b>'+(c.serie?"Gramática que aparece aqui":"Estrutura desta cena")+'</b><br>'+esc(es.t)+"<br><small>Explicação escrita por Claude, sem fonte conferida.</small></div>";
      h+='<p class="help">'+esc(c.srcP)+"</p>";
    }else if(s.k==="txt"){
      h+='<p class="help">Texto nosso sobre a série, com frases curtas. Leia, ouça e abra a tradução só se precisar.</p>'+c.txt.map((l,i)=>'<div class="cn-ph"><p class="cn-fr"><b>'+esc(l[0])+"</b> "+speakBtn(l[0])+"</p>"+(cn.rev["t"+i]?'<p class="help">'+esc(l[1])+"</p>":'<button type="button" class="btn small" data-cnr="t'+i+'">Ver tradução</button>')+"</div>").join("");
      h+='<p class="help">'+esc(c.srcP)+"</p>";
    }else if(s.k==="dlg"){
      h+=dlgHtml(c);
      if(!dlgDone(c)){next=null;nav+='<button type="button" class="btn" id="cn-dskip">Só ler o diálogo</button>';}
      h+='<p class="help">'+esc(c.srcP)+"</p>";
    }else if(s.k==="care"){
      h+='<h3 class="cn-t">Cuidado com estas</h3>'+c.care.map(x=>'<div class="note cn-n"><b>'+esc(x.t)+"</b><br>"+esc(x.x)+'<br><small>'+esc(x.s)+"</small></div>").join("");
      h+='<h3 class="cn-t">'+esc(c.cultT||"O que muda na França")+'</h3>'+c.cult.map(x=>'<div class="note cn-n"><b>'+esc(x.t)+"</b><br>"+esc(x.x)+'<br><small>'+esc(x.s)+"</small></div>").join("");
    }else if(s.k==="ex"){
      h+=exHtml(cn.ex[s.i]);
      const r=cn.ex[s.i];
      if(r.ok===null){next=null;}
      else next=cn.i===N-2&&cn.part!=="palavras"?"Ver o resultado":"Continuar";
    }else{
      const t=cn.ex.length,r=cn.pts/t;
      h+='<h3 class="cn-t">'+(c.serie?"Série concluída":cn.part==="ouvir"?"Da tradução à escrita: feito":cn.part==="frases"?"Frases: feito":"Cena concluída")+'</h3><p class="note"><b>'+cn.pts+" de "+t+"</b> exercícios certos de primeira. "+(r>=.99?"Tudo certo!":r>=.6?"Boa! Releia as frases úteis para fixar o que escapou.":"Vale repetir: volte às frases úteis e ao diálogo e tente de novo.")+"</p>";
      h+='<p class="help">Fatos sobre '+esc(c.place||"a França")+': conferidos nas fontes que aparecem '+(c.serie?"na ficha e em":"em")+' «Cuidado». Frases, diálogo, exercícios e traduções: escritos por Claude, sem fonte conferida.</p>';
      next=cn.part?"Continuar":"Concluir";
    }
    if(cn.i>0&&s.k!=="ex"&&s.k!=="fim")nav='<button type="button" class="btn" id="cn-back">Voltar</button>'+nav;
    if(next)nav+='<button type="button" class="btn primary" id="cn-next">'+esc(next)+"</button>";
    else if(s.k==="ex"){const r=cn.ex[s.i];
      if(tiles(r.e))nav+='<button type="button" class="btn primary" id="cn-check"'+(r.pick.length===need(r.e)?"":" disabled")+">Verificar</button>";
      else if(typed(r.e))nav+='<button type="button" class="btn primary" id="cn-wok">Verificar</button>';}
    $("#gstage").innerHTML=h+'<div class="row cn-nav">'+nav+"</div>";
    if(s.k==="ex"&&typed(cn.ex[s.i].e)&&cn.ex[s.i].ok===null){const inp=document.getElementById("cn-win");if(inp)inp.value=cn.ex[s.i].inp||"";}
  }
  const NEWL={fr:"francês",it:"italiano",en:"inglês",de:"alemão",zh:"mandarim"};
  const plain=t=>String(t||"").toLowerCase().replace(/[’]/g,"'").replace(/\s+/g," ").trim();
  function exHtml(r){
    const e=r.e,done=r.ok!==null;
    let h="";
    if(e.t==="ver"){
      h+='<p class="help">Qual é a palavra para este desenho?</p><div class="cn-big"><span class="cn-dr">'+dsvg(e.d)+"</span></div>";
    }else if(e.t==="escrever"){
      h+='<p class="help">Escreva a palavra em '+esc(LNAME[S.lang])+(e.w.a?" (com ou sem o artigo)":"")+'.</p>'+(e.w.d?'<div class="cn-big"><span class="cn-dr">'+dsvg(e.w.d)+"</span></div>":"")+'<p class="qz-s">'+esc(e.w.pt)+"</p>";
      h+=done?'<p class="cn-typed">Você escreveu: <b>'+esc(r.inp||"(nada)")+"</b></p>":'<input type="text" class="field" id="cn-win" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Sua resposta" style="width:100%;margin:6px 0">';
    }else if(e.t==="som"){
      h+='<h3 class="cn-t">Som e escrita</h3><p class="help">Ouça, repita em voz alta e escreva. O app não grava a sua voz.</p><div class="cn-som">'+(e.w.d?'<span class="cn-dr">'+dsvg(e.w.d)+"</span>":"")+speakBtn(fw(e.w)).replace(/aria-label="[^"]*"/,'aria-label="Ouvir a palavra"')+'<b>'+esc(e.w.pt)+"</b></div>";
      h+=done?'<p class="cn-typed">Você escreveu: <b>'+esc(r.inp||"(nada)")+"</b></p>":'<input type="text" class="field" id="cn-win" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Escreva a palavra" placeholder="Escreva em '+esc(NEWL[S.lang])+'" style="width:100%;margin:6px 0">';
    }else if(e.t==="traduz"){
      h+='<h3 class="cn-t cn-exh">Da tradução à escrita</h3><p class="help">Escreva esta frase em '+esc(NEWL[S.lang])+'.</p><p class="qz-s">'+esc(e.pt)+"</p>";
      if(done)h+='<p class="cn-typed">Você escreveu: <b>'+esc(r.inp)+"</b></p>";
      else h+='<textarea class="field" id="cn-win" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Escreva a frase" style="width:100%;margin:6px 0"></textarea>'+(r.show?'<p class="cn-dica">'+esc(phraseHint(e.s))+'</p><p class="help">Com dica, não conta como certa de primeira.</p>':'<button type="button" class="btn small" id="cn-oshow">Dica: primeira letra de cada palavra</button>');
    }else if(e.t==="par"){
      h+='<h3 class="cn-t cn-exh">Palavra e tradução</h3><p class="help">'+(done?"Leia os pares mais uma vez.":"Toque numa palavra e depois na tradução dela.")+'</p><div class="cn-par">';
      if(done)h+=e.l.map((w,i)=>'<div class="srow"><span class="w">'+esc(fw(w))+'</span><span class="pt">'+esc(w.pt)+(r.miss.indexOf(i)>=0?" <small>(para rever)</small>":"")+"</span>"+speakBtn(fw(w))+"</div>").join("");
      else{const col=(l,k)=>'<div class="cn-pc" role="group" aria-label="'+(k==="l"?"Palavras":"Traduções")+'">'+l.map(i=>'<button type="button" class="lopt'+(r.hit.indexOf(i)>=0?" right":r.cur&&r.cur[0]===k&&r.cur[1]===i?" sel":r.bad&&r.bad[k]===i?" wrong":"")+'" data-cp="'+k+i+'"'+(r.hit.indexOf(i)>=0?" disabled":"")+(r.cur&&r.cur[0]===k&&r.cur[1]===i?' aria-pressed="true"':"")+">"+esc(k==="l"?fw(e.l[i]):e.l[i].pt)+"</button>").join("")+"</div>";
        h+=col(e.l.map((_,i)=>i),"l")+col(r.pr,"r");}
      h+='</div><p class="help" aria-live="polite">'+(r.bad&&!done?"Esse par não combina. Tente outra tradução.":"")+"</p>";
      if(done)return h+'<p class="note"><b>'+(r.ok?"Certo!":"Quase.")+"</b> "+(r.ok?"Os "+e.l.length+" pares de primeira.":(e.l.length-r.miss.length)+" de "+e.l.length+" pares de primeira. Os outros voltam na revisão.")+"</p>";
    }else if(e.t==="ouvir"){
      h+='<p class="help">Ouça a frase e escolha o que ela quer dizer.</p><p class="cn-fr">'+speakBtn(e.s)+" "+(r.show||done?"<b>"+esc(e.s)+"</b>":'<button type="button" class="btn small" id="cn-oshow">Mostrar a frase (sem áudio)</button>')+"</p>";
    }else if(e.t==="lacuna"){
      h+='<p class="help">'+esc(e.h||"Complete a frase.")+'</p><p class="qz-s">'+esc(e.s).replace("___",'<span class="cn-blank">'+(done?esc(r.opts[r.ans]):"___")+"</span>")+"</p>";
    }else if(e.t==="lacouvir"){
      h+='<p class="help">Ouça a frase e escolha a palavra que falta.</p><p class="qz-s">'+speakBtn(e.fr).replace(/aria-label="[^"]*"/,'aria-label="Ouvir a frase"')+" "+esc(e.s).replace("___",'<span class="cn-blank">'+(done?esc(r.opts[r.ans]):"___")+"</span>")+"</p>";
      if(!done)h+=r.show?'<p class="cn-pt">'+esc(e.pt)+"</p>":'<button type="button" class="btn small" id="cn-oshow">Ver a tradução (sem áudio)</button>';
    }else if(tiles(e)){
      h+=e.t==="recado"?'<p class="help">Traduza a mensagem para '+esc(NEWL[S.lang])+". São "+need(e)+' palavras; '+e.x.length+' sobram.</p><div class="cn-dlg"><div class="cn-b sv"><small>Mensagem para '+esc(cn.c.who)+"</small><p>"+esc(e.pt)+"</p></div></div>":
        '<p class="help">Monte a frase na ordem certa (toque nas palavras).</p><p class="cn-pt">'+esc(e.pt)+'</p>';
      h+='<div class="cn-ans" aria-live="polite">'+(r.pick.length?r.pick.map((ti,p)=>'<button type="button" class="cn-tk" data-cu="'+p+'"'+(done?" disabled":"")+">"+esc(r.tk[ti])+"</button>").join(""):'<span class="help">As palavras que você tocar aparecem aqui.</span>')+"</div>";
      h+='<div class="cn-bank">'+r.tk.map((t,i)=>r.pick.indexOf(i)<0?'<button type="button" class="cn-tk" data-ct="'+i+'"'+(done?" disabled":"")+">"+esc(t)+"</button>":"").join("")+"</div>";
    }else{
      h+='<p class="qz-s">'+esc(e.q)+"</p>";
    }
    if(r.opts){
      h+='<div class="lopts">'+r.opts.map((o,i)=>'<button type="button" class="lopt'+(e.t==="situacao"||e.t==="cultura"||e.t==="ouvir"||e.t==="tom"?" long":"")+(done?(i===r.ans?" right":(i===r.sel?" wrong":"")):"")+'" data-cn="'+i+'"'+(done?" disabled":"")+">"+esc(o)+"</button>").join("")+"</div>";
    }
    if(done){
      const right=tiles(e)||e.t==="traduz"?e.s:typed(e)?fw(e.w):r.opts[r.ans];
      if(e.t==="traduz")return h+phraseBack(r.chk,e.s,r.show);
      h+='<p class="note"><b>'+(r.ok?"Certo!":"Quase.")+"</b> "+(r.ok?(r.acc?"Atenção ao acento: <b>"+esc(right)+"</b>. ":""):(e.t==="ordenar"?"A ordem certa é: ":e.t==="recado"?"A mensagem fica assim: ":"A resposta era: ")+"<b>"+esc(right)+"</b>. ")+esc(e.why||"");
      if(tiles(e))h+="<br><small>"+esc(e.pt)+"</small> "+speakBtn(e.s);
      else if(typed(e)){h+=" "+speakBtn(fw(e.w));const sy=(SIL[S.lang]||{})[e.w.w];if(e.t==="som"&&sy&&sy.indexOf("·")>0)h+="<br><small>Sílabas: "+esc(sy)+". Repita em voz alta mais uma vez.</small>";}
      else if(e.t==="ouvir")h+="<br><small>"+esc(e.s)+"</small> "+speakBtn(e.s);
      else if(e.fr)h+="<br><small>"+esc(e.fr)+" · "+esc(e.pt)+"</small> "+speakBtn(e.fr);
      if(e.src)h+="<br><small>"+esc(e.src)+"</small>";
      h+="</p>";
    }
    return h;
  }
  /* palavras da cena que existem no vocabulário do app (vIdx; desde a v1.90 são todas): entram em S.sk, na revisão e no Jardim */
  const vocW=c=>{const ix=vIdx()[S.lang]||{};return c.words.filter(w=>ix[w.w.toLowerCase()]);};
  const hasW=(txt,w)=>{const t=" "+String(txt||"").toLowerCase().replace(/[.,!?;:«»"()]/g," ").replace(/[’']/g,"' ")+" ";return t.indexOf(" "+w.toLowerCase()+" ")>=0||t.indexOf("'"+w.toLowerCase()+" ")>=0;};
  const FORM={ver:0,ouvir:1,escrever:2,som:2};
  function recWords(r,ok){
    if(r.e.t==="par")return; /* cada par já foi registrado no toque */
    const e=r.e,dp=window.__dictPlain,txt=tiles(e)||e.t==="traduz"?e.s:typed(e)?fw(e.w):e.t==="ouvir"?e.s:(e.t==="ver"?r.opts[r.ans]:(e.fr||r.opts[r.ans]));
    vocW(cn.c).forEach(w=>{if(!hasW(txt,w.w)||(cn.recd[w.w]||0)>=2)return;cn.recd[w.w]=(cn.recd[w.w]||0)+1;
      window.GDFORM=FORM[e.t]!==undefined?FORM[e.t]:3;try{skRec(w.w,(vIdx()[S.lang][w.w.toLowerCase()]||w).pt,ok||(e.t==="traduz"&&hasW(dp(r.inp),dp(w.w))));}finally{window.GDFORM=undefined;}});
  }
  /* no fim, as palavras do vocabulário que a cena mostrou e ainda não estão na fila voltam no Ciclo da palavra (amanhã as não praticadas, em 2 dias as acertadas) */
  function scheduleScene(){
    const sk=S.sk[S.lang]||{};
    vocW(cn.c).forEach(w=>{const k=w.w.toLowerCase(),key=S.lang+":v|"+k;
      if(S.rvv[key]||Object.keys(S.rvv).length>=400)return;
      const a=sk[k];S.rvv[key]=a&&a[0]>=1?[rvDue(2),1,0]:[rvDue(1),0,0];});
    save();
  }
  /* as palavras básicas treinadas entram na mesma fila */
  function scheduleBase(){
    cn.ex.filter(r=>r.e.base&&r.ok!==null).forEach(r=>r.e.l.forEach((w,i)=>{const key=S.lang+":v|"+w.w.toLowerCase();
      if(S.rvv[key]||Object.keys(S.rvv).length>=400)return;S.rvv[key]=r.miss.indexOf(i)<0?[rvDue(2),1,0]:[rvDue(1),0,0];}));
    save();
  }
  /* v1.91: agenda a próxima revisita (4, 10 e 30 dias; depois da 3ª, sai da fila) */
  function sceneRevisit(){
    if(!S.crv)S.crv={};
    const k=S.lang+":"+P.id,v=S.crv[k];
    if(cn.revisit){const n=(v?v[1]:0)+1;if(n>=CRV_DAYS.length)delete S.crv[k];else S.crv[k]=[rvDue(CRV_DAYS[n]),n];}
    else if(!v&&Object.keys(S.crv).length<60)S.crv[k]=[rvDue(CRV_DAYS[0]),0];
  }
  function answer(ok){
    const r=cn.ex[cn.st[cn.i].i];r.ok=ok;if(ok&&!(r.e.t==="traduz"&&r.show))cn.pts++;
    recWords(r,ok);
    bump();if(typeof gamAns==="function")gamAns(ok);sfx(ok?"ok":"bad");renderCena();
  }
  function pairTap(r,k,i){
    const e=r.e;r.bad=null;
    if(!r.cur||r.cur[0]===k){r.cur=r.cur&&r.cur[1]===i?null:[k,i];renderCena();return;}
    const a=k==="l"?i:r.cur[1],b=k==="l"?r.cur[1]:i,w=e.l[a],good=a===b;r.cur=null;
    if(good){
      r.hit.push(a);const v=vIdx()[S.lang][w.w.toLowerCase()];
      if(v&&(cn.recd[w.w]||0)<2){cn.recd[w.w]=(cn.recd[w.w]||0)+1;window.GDFORM=0;try{skRec(w.w,v.pt,r.miss.indexOf(a)<0);}finally{window.GDFORM=undefined;}}
      if(r.hit.length===e.l.length){answer(!r.miss.length);return;}
      sfx("ok");
    }else{if(r.miss.indexOf(a)<0)r.miss.push(a);r.bad={l:a,r:b};sfx("bad");}
    renderCena();
  }
  function checkWrite(r){
    if(r.e.t==="traduz"){r.chk=phraseCheck(r.inp,r.e.s);answer(r.chk.ok);return;}
    const w=r.e.w,inp=plain(r.inp),ok1=[w.w,fw(w)].map(plain);
    if(ok1.indexOf(inp)>=0){r.acc=false;answer(true);return;}
    const n=norm(inp),ok2=[w.w,fw(w)].map(norm);
    if(n&&ok2.indexOf(n)>=0){r.acc=true;answer(true);return;}
    answer(false);
  }
  /* «Praticar mais este tema»: a 1ª lição ainda não feita do tema na trilha (ou a 1ª do tema, se todas já foram feitas) */
  function moreRef(t){
    if(typeof lessonPath!=="function")return null;
    const L=lessonPath().filter(r=>r.page.type!=="cena"&&(r.page.cat===t||r.page.main===t||r.page.id.indexOf("-"+t+"-")>0||r.page.id.slice(-t.length-1)==="-"+t)&&pageInLang(r.page));
    return L.find(r=>!S.done[S.lang+":"+r.page.id])||L[0]||null;
  }
  window.__cnMore=moreRef;
  document.addEventListener("click",ev=>{
    let b=ev.target.closest("[data-cnmore]");
    if(b){const r=moreRef(b.dataset.cnmore);closeSheet();if(r)startLesson(r);return;}
    b=ev.target.closest("[data-cngram]");
    if(b){const pg=VOLUME4.pages.find(p=>p.id===b.dataset.cngram);closeSheet();if(pg)startLesson({vol:4,page:pg});}
  });
  /* frase de contexto para a revisão (Ciclo da palavra, lição «Use a palavra na frase»): quando a palavra não tem frase do Wikcionário
     nem de Claude (p11.js ctxFor), usa uma frase útil ou do diálogo de uma cena em que ela aparece. */
  window.sceneCtx=function(e){
    const w=String(e&&e.w||"");if(!w||!CENAS[S.lang])return null;
    if(S.lang==="zh"){for(const c of CENAS.zh)for(const p of c.phrases)if(p[0].indexOf(w)>=0)return {s:p[0]+" "+p[2],pt:p[1],src:"Frase da cena «"+c.pt+"», escrita por Claude, sem fonte conferida."};return null;}
    const re=new RegExp("(^|[^\\p{L}\\p{N}])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}\\p{N}])","iu");
    for(const c of CENAS[S.lang]){if(c.off)continue;
      for(const p of c.phrases.concat(c.dlg.map(l=>[l[1],l[2]])))if(re.test(p[0]))return {s:p[0],pt:p[1],src:(c.serie?"Frase da página sobre a série «":"Frase da cena «")+c.pt+"», escrita por Claude, sem fonte conferida."};}
    return null;
  };
  $("#gstage").addEventListener("input",ev=>{if(ev.target.id==="cn-win"&&cn){const s=cn.st[cn.i];if(s.k==="ex")cn.ex[s.i].inp=ev.target.value;}});
  $("#gstage").addEventListener("keydown",ev=>{if(ev.key==="Enter"&&ev.target.id==="cn-win"){ev.preventDefault();const b=document.getElementById("cn-wok");if(b)b.click();}});
  $("#gstage").addEventListener("click",ev=>{
    if(!isC()||!cn)return;
    const s=cn.st[cn.i];
    const rv=ev.target.closest("[data-cnr]");
    if(rv){cn.rev[rv.dataset.cnr]=1;renderCena();return;}
    const dc=ev.target.closest("[data-cnd]");
    if(dc&&s.k==="dlg"){const p=dc.dataset.cnd.split("|"),i=+p[0],j=+p[1];if(cn.dl[i]===undefined&&cn.dlo[i]){cn.dl[i]=j;sfx(cn.dlo[i][j]===cn.c.dlg[i][1]?"ok":"bad");}renderCena();return;}
    if(ev.target.closest("#cn-dskip")){cn.dskip=true;renderCena();return;}
    if(ev.target.closest("#cn-allpt")){cn.c.dlg.forEach((_,i)=>{cn.rev[i]=1;});renderCena();return;}
    if(ev.target.closest("#cn-back")){cn.i=Math.max(0,cn.i-1);renderCena();window.scrollTo(0,0);return;}
    if(ev.target.closest("#cn-next")){
      /* v1.111: dentro do caminho, o fim de uma parte abre direto o assunto seguinte da Cena */
      if(cn.part==="palavras"&&cn.i===cn.st.length-2){scheduleBase();trlMark(P,1);sfx("done");startLesson(trlRef(P,trlStep(P)));return;}
      if(s.k==="fim"&&cn.part==="ouvir"){
        trlMark(P,4);sfx("done");
        {const r=trlAfter(P);if(r){startLesson(r);return;}}
        openSheet("Da tradução à escrita: "+cn.pts+" de "+cn.ex.length,'<p class="help">Você escreveu as frases desta Cena.'+(cn.pts<cn.ex.length?" As palavras que escaparam voltam na revisão.":"")+"</p>",true);
        return;
      }
      if(s.k==="fim"){
        if(!cn.c.serie&&!cn.revisit)trlMark(P,3);
        scheduleScene();if(!cn.c.serie)sceneRevisit();markDone();sfx("done");
        if(cn.part==="frases"){const r=trlAfter(P);if(r){startLesson(r);return;}}
        const more=(cn.c.cats||[]).filter(t=>moreRef(t)).map(t=>{const ct=CATS.find(x=>x[0]===t);return '<button type="button" class="btn" data-cnmore="'+t+'">Praticar mais: '+esc(ct?ct[1]:t)+"</button>";}).join("");
        const es=estrOf(cn.c);
        openSheet((cn.revisit?"Cena revisitada: ":(cn.c.serie?"Série concluída: ":"Cena concluída: "))+cn.pts+" de "+cn.ex.length,'<details class="srcbox"><summary>Praticar mais este tema</summary>'+(more?'<div class="note"><b>Praticar mais este tema</b><br><small>Lições e jogos com mais palavras do mesmo assunto.</small><div class="row cn-more">'+more+"</div></div>":"")+
          (es?'<div class="note"><b>'+(cn.c.serie?"Gramática que aparece aqui":"Estrutura desta cena")+'</b><br><small>'+esc(es.t)+'</small><div class="row cn-more"><button type="button" class="btn" data-cngram="'+es.pg.id+'">Gramática: '+esc(es.name)+"</button></div></div>":"")+
          '</details><p class="help">'+(cn.pts/cn.ex.length>=.99?"Tudo certo de primeira.":"Releia as frases úteis quando quiser.")+" As palavras desta "+NM(cn.c)+" voltam no Ciclo da palavra nos próximos dias.</p>",true);
        return;
      }
      cn.i=Math.min(cn.st.length-1,cn.i+1);
      if(cn.st[cn.i].k==="frases"&&!cn.c.serie&&!cn.part)trlMark(P,1);
      renderCena();window.scrollTo(0,0);
      const n=cn.st[cn.i];if(n.k==="ex"&&typed(cn.ex[n.i].e)){const inp=document.getElementById("cn-win");if(inp)inp.focus();}
      return;
    }
    if(s.k!=="ex")return;
    const r=cn.ex[s.i];if(r.ok!==null)return;
    if(ev.target.closest("#cn-oshow")){r.show=true;renderCena();return;}
    if(ev.target.closest("#cn-wok")){const inp=document.getElementById("cn-win");r.inp=inp?inp.value:r.inp;if(!plain(r.inp)){if(inp)inp.focus();return;}checkWrite(r);return;}
    const cp=ev.target.closest("[data-cp]");
    if(cp&&r.pr){pairTap(r,cp.dataset.cp[0],+cp.dataset.cp.slice(1));return;}
    const ob=ev.target.closest("[data-cn]");
    if(ob&&r.opts){r.sel=+ob.dataset.cn;answer(r.sel===r.ans);return;}
    const tk=ev.target.closest("[data-ct]");
    if(tk){r.pick.push(+tk.dataset.ct);renderCena();return;}
    const un=ev.target.closest("[data-cu]");
    if(un){r.pick.splice(+un.dataset.cu,1);renderCena();return;}
    if(ev.target.closest("#cn-check")){answer(r.pick.map(i=>r.tk[i]).join(" ")===r.e.s);}
  });
  /* (v1.89; v1.90 com a ordem sorteada) retomar no passo em que parou, se o Android descartar a página no meio da cena.
     Guarda os ids dos exercícios na ordem da sessão e refaz a mesma sessão (mkEx + buildSteps). */
  const RSM={
    get(){if(S.lang==="zh")return zhResume.get();if(!cn||!isC()||cn.st[cn.i].k==="fim")return null;
      return {c:cn.c.id,rv:!!cn.revisit,part:cn.part||null,ids:cn.ex.map(r=>r.id),i:cn.i,pts:cn.pts,rev:cn.rev,recd:cn.recd,dl:cn.dl,dlo:cn.dlo,dskip:!!cn.dskip,
        ex:cn.ex.map(r=>({o:r.opts||null,tk:r.tk||null,pk:r.pick||null,sl:r.sel,ok:r.ok,inp:r.inp||"",acc:!!r.acc,sh:!!r.show,pr:r.pr||null,hit:r.hit||null,miss:r.miss||null}))};},
    set(st){
      if(S.lang==="zh")return zhResume.set(st);
      if(!cn||!st||st.c!==cn.c.id||!Array.isArray(st.ids)||!Array.isArray(st.ex)||st.ids.length!==st.ex.length)return;
      const c=cn.c,ex=st.ids.map(id=>typeof id==="string"?mkEx(c,id):null);
      if(ex.some(r=>!r))return;
      const okA=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.slice().sort().join("|")===b.slice().sort().join("|");
      /* «ouvir»: as 3 opções erradas foram sorteadas; aceita as guardadas se forem traduções de frases desta cena */
      const pts=c.phrases.map(p=>p[1]);
      ex.forEach((r,k)=>{const x=st.ex[k];if(r.e.t==="ouvir"&&x&&Array.isArray(x.o)&&x.o.length===r.opts.length&&x.o.indexOf(r.e.pt)>=0&&x.o.every(o=>pts.indexOf(o)>=0)){r.e.o=[r.e.pt].concat(x.o.filter(o=>o!==r.e.pt));r.opts=r.e.o.slice();}});
      if(!st.ex.every((x,k)=>{const r=ex[k];return r.opts?okA(x.o,r.opts):r.tk?okA(x.tk,r.tk):r.pr?okA(x.pr,r.pr)&&[x.hit,x.miss].every(a=>Array.isArray(a)&&a.every(i=>r.pr.indexOf(i)>=0)):true;}))return;
      st.ex.forEach((x,k)=>{const r=ex[k];
        if(r.opts){r.opts=x.o;r.ans=r.opts.indexOf(r.e.o[0]);}else if(r.tk){r.tk=x.tk;r.pick=(x.pk||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<r.tk.length);}
        r.sel=Number.isInteger(x.sl)?x.sl:null;r.ok=x.ok===true||x.ok===false?x.ok:null;r.inp=String(x.inp||"").slice(0,200);if(r.pr){r.pr=x.pr;r.hit=x.hit;r.miss=x.miss;}if(r.e.t==="traduz"&&r.ok!==null)r.chk=phraseCheck(r.inp,r.e.s);r.acc=!!x.acc;if(x.sh)r.show=true;});
      const part=["palavras","frases","ouvir"].indexOf(st.part)>=0?st.part:null,stp=buildSteps(ex,!!st.rv,c,part);cn.revisit=!!st.rv;cn.part=part;
      const dlo={};if(st.dlo&&typeof st.dlo==="object")Object.keys(st.dlo).forEach(i=>{const a=st.dlo[i],l=c.dlg[+i];if(l&&Array.isArray(a)&&a.length&&a.length<=3&&a.indexOf(l[1])>=0&&a.every(x=>typeof x==="string"))dlo[+i]=a;});
      const dl={};if(st.dl&&typeof st.dl==="object")Object.keys(st.dl).forEach(i=>{const j=st.dl[i];if(dlo[+i]&&Number.isInteger(j)&&j>=0&&j<dlo[+i].length)dl[+i]=j;});
      cn.ex=ex;cn.st=stp;cn.dlo=dlo;cn.dl=dl;cn.dskip=!!st.dskip;
      cn.i=Math.max(0,Math.min(stp.length-2,+st.i||0));cn.pts=Math.max(0,Math.min(ex.length,+st.pts||0));
      cn.rev=st.rev&&typeof st.rev==="object"?st.rev:{};cn.recd=st.recd&&typeof st.recd==="object"?st.recd:{};
      renderCena();
    }
  };
  RESUME.reg("cena",RSM);RESUME.reg("serie",RSM);
  window.__cnState=()=>cn;window.__cenaData=CENAS;window.__cnEstr=ESTR;window.__cnGo=i=>{if(cn){cn.i=i;renderCena();}};
})();
