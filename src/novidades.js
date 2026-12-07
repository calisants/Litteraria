/* Notas de atualização: mais nova primeiro. Acrescente uma entrada a cada versão publicada (mesmo número de VERSION). */
const NOVIDADES=[
{"v": "1.92.1", "d": "2026-12-07", "t": ["Ilustrações com corte errado consertadas: 24 aquarelas tinham um pedacinho do desenho vizinho na borda (por exemplo cadeira, relógio, gota, abajur, termômetro, garrafa de água, banco e passaporte). Agora mostram só o próprio objeto"]},
{"v": "1.92.0", "d": "2026-12-07", "t": ["Cena nova nos três idiomas: pedir informação na rua. «Demander son chemin» (Paris: «tournez à gauche au feu», os 20 «arrondissements» e as fontes Wallace), «Chiedere la strada» (Roma: «scusi», «giri a destra» e como beber num «nasone») e «Asking the way» (Londres: «straight on», a faixa listrada com bolas laranja e por que olhar para os dois lados)", "Cena nova nos três idiomas: o hotel. «À l'hôtel» (Paris: a «taxe de séjour» cobrada à parte e as estrelas dos hotéis), «In albergo» (Florença: por que pedem o passaporte e a «imposta di soggiorno» até 7 noites) e «At the hotel» (Londres: «first floor» é o andar de cima do térreo, «lift» e o «full English breakfast»)", "Cena nova nos três idiomas: o metrô. «Dans le métro» (Paris: linha 1 «direction La Défense», bilhetes diferentes para metrô e ônibus desde 2025), «In metro» (Roma: linha A até Ottaviano e o bilhete de 100 minutos) e «On the Tube» (Londres: «get off», «way out», «mind the gap» e o mesmo cartão na entrada e na saída)", "Os costumes foram conferidos em páginas abertas (RATP, Service-Public, ATAC, Transport for London, Wikipédia); frases e diálogos são de Claude, sem fonte conferida"]},
{"v": "1.91.0", "d": "2026-12-07", "t": ["Cenas voltam: alguns dias depois de concluir uma Cena, o «Hoje» sugere revisitá-la (depois de 4, 10 e 30 dias)", "Treino mais enxuto: a Lição do Jardim fica em Lições (Volume 5) e não aparece mais no Treino", "O app abre um pouco mais rápido: as notas de versões antigas só carregam quando você abre Novidades"]},
{"v":"1.90.0","d":"2026-12-07","t":["Todas as palavras das Cenas agora voltam na revisão, no Meu jardim e no Dicionário (antes, até 11 de 14 palavras de uma cena sumiam depois dela)","Exercícios no meio da Cena, logo depois de ver: palavras → exercícios → frases → exercícios → diálogo → exercícios. A ordem muda a cada vez","Dois exercícios novos em cada Cena: escrever a palavra a partir do desenho e ouvir uma frase útil para escolher o que ela quer dizer (com «Mostrar a frase» para quem estuda sem som)","Diálogo com escolha: na sua vez, você escolhe o que diria; depois o app mostra a fala certa. «Só ler o diálogo» continua lá","«Estrutura desta cena»: um ponto de gramática que a cena usa (por exemplo, «Je voudrais» é o condicional), com botão para a página de Gramática no fim da Cena","Lista de palavras da Cena em uma coluna, com o desenho ao lado","Treino mais simples: um botão principal («Revisar agora» ou «Treino rápido de 5 minutos»); as outras formas ficam em «Outras formas de treinar»","Palavras sem frase de exemplo usam uma frase da Cena no Ciclo da palavra"]},
{"v":"1.89.0","d":"2026-12-06","t":["Cena nova nos três idiomas: a loja de roupas. «Dans une boutique» (França: «bonjour» ao entrar, «je fais du 38» e as «soldes» com data marcada), «In negozio» (Milão: «porto la 48», os «saldi» da Lombardia e o que a etiqueta precisa mostrar) e «In a clothes shop» (Londres: «jumper», «trousers», e por que não pedir «pants»; tamanho britânico = europeu menos 28)","Os costumes foram conferidos em páginas abertas (Service-Public, INC, Regione Lombardia, Altroconsumo, Citizens Advice, Wiktionary, Primark); frases e diálogos são de Claude, sem fonte conferida","Menos repetição: depois de uma Cena, o «Hoje» não leva mais às lições antigas do mesmo tema (cumprimentos, café, comida, compras, dias, cidade). Elas continuam em «Praticar mais este tema», no fim da Cena, e na tela Lições","Lições agora começa pelas «Cenas do dia a dia»; os volumes ficam para praticar por assunto","Se o celular fechar o app no meio de uma Cena, ela volta no passo em que você estava","Topo da Cena mais limpo: o nome da cena e o passo («Passo 3 de 19»); o botão «Recomeçar» só aparece no fim, para não ser tocado sem querer","No fim da Cena, menos coisas na tela: o resultado, «Praticar mais» e «Próximo»","Cada palavra pode contar até 2 acertos por Cena, em exercícios diferentes"]},
{"v":"1.88.0","d":"2026-12-06","t":["Cena nova nos três idiomas: a estação de trem, para aprender as horas e os dias. «À la gare» (França: «dix heures moins cinq», horários escritos de 0 a 24 h, a máquina amarela de validar que está sumindo), «In stazione» (Itália: «sono le tre», com artigo e sem a.m./p.m.; dias da semana com letra minúscula) e «At the station» (Reino Unido: «five to ten», «half past nine» e o britânico «half nine» = 9h30)","Os costumes foram conferidos em páginas abertas (Wikipédia, UFC-Que Choisir, Trenitalia, Balarm); frases e diálogos são de Claude, sem fonte conferida"]},
{"v":"1.87.0","d":"2026-12-06","t":["Cena nova nos três idiomas: a feira. «Au marché» (França: não pegue as frutas sem pedir, pesos em quilo e «une livre» = meio quilo), «Al mercato» (Roma: quem escolhe é a feirante, «un etto» são 100 gramas, não se pechincha a comida) e «At the market» (Londres: tudo é pesado em quilos, «pound» é moeda e peso, sacola plástica custa 10 pence)","Os costumes foram conferidos em páginas oficiais e guias (fonte em cada cartão); frases e diálogos são de Claude, sem fonte conferida"]},
{"v":"1.86.0","d":"2026-12-06","t":["Cena nova nos três idiomas: o restaurante. «Au restaurant» (bistrô em Paris: «le menu» é a refeição de preço fixo e «la carte» é o cardápio; os pontos da carne, que na França vêm menos passados), «In trattoria» (Roma: antipasto, primo, secondo e contorno; água com ou sem gás; o «coperto»; a conta só vem quando você pede) e «At the restaurant» (Londres: água da torneira de graça, taxa de serviço opcional, «bill» e «starter»)","Os costumes foram conferidos em Service-Public, Lawless French, FrenchEntrée, The Local Italy, Italy Handbook, Freeths e Startups.co.uk, com a fonte na tela; frases e traduções são de Claude, sem fonte conferida","Fundos novos em aquarela nos estilos Rua de Baker Street (Sherlock) e Noite de Tempestade (Frankenstein)","Correção: no vocabulário de francês, «le menu» agora diz «menu (refeição de preço fixo)», e não «cardápio»"]}
]
function renderNews(){
  const el=$("#news-list");if(!el)return;
  const all=NOVIDADES.concat(window.NOVIDADES_OLD||[]);
  el.innerHTML=all.map(n=>'<article class="news"><h3>Versão '+esc(n.v)+' · '+esc(n.d.split("-").reverse().join("/"))+'</h3><ul>'+n.t.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul></article>").join("")+
    (window.NOVIDADES_OLD?"":'<p class="muted" id="news-more">Carregando as versões anteriores…</p>');
  /* As notas antigas (~40 KB) ficam fora do app e só carregam aqui (auditoria O5, v1.91.0). */
  if(!window.NOVIDADES_OLD&&!renderNews.ld){
    renderNews.ld=1;
    const sc=document.createElement("script");sc.src="novidades_antigas.js?v="+APP_REL.v;
    sc.onload=()=>{if(window.NOVIDADES_OLD)renderNews();};
    sc.onerror=()=>{renderNews.ld=0;const m=$("#news-more");if(m)m.textContent="Sem internet: as versões anteriores aparecem quando o app abrir com conexão.";};
    document.head.appendChild(sc);
  }
}

window.renderNews=renderNews;
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#open-news")){go("news");renderNews();}});

/* ===== Aviso na primeira abertura depois de uma atualização (v1.43) =====
   Guarda a última versão vista em localStorage (fora do progresso). Quem abre o app pela 1ª vez nunca vê o aviso. */
(function(){
  const K="mots-parole-lastver";
  let last=null;
  try{last=localStorage.getItem(K);if(last===null&&localStorage.getItem(KEY)!==null)last="antes";}catch(_){}
  const cur=APP_REL.v;
  const mark=()=>{try{localStorage.setItem(K,cur);}catch(_){}};
  if(last===null||last===cur){mark();return;}
  const box=document.createElement("div");
  box.id="upd-note";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","App atualizado");
  box.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.45)";
  const n=NOVIDADES.find(x=>x.v===cur);
  box.innerHTML='<div style="max-width:420px;width:100%;background:var(--surface,#fff);color:var(--ink,#222);border:1px solid var(--line,#ccc);border-radius:16px;padding:20px;box-shadow:0 10px 30px rgba(0,0,0,.3)">'+
    '<h3 style="margin:0 0 8px;font-size:1.15rem">O app foi atualizado</h3>'+
    '<p style="margin:0 0 6px">Agora você está na versão <b>'+esc(cur)+'</b>. Leia as notas de atualização para saber o que há de novo.</p>'+
    (n?'<p style="margin:0 0 14px;color:var(--muted,#666);font-size:.92rem">Resumo: '+esc(n.t[0])+(n.t.length>1?" (e mais "+(n.t.length-1)+")":"")+'</p>':'')+
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn wide" id="upd-read">Ler as novidades</button><button type="button" class="btn wide" id="upd-close">Agora não</button></div></div>';
  let closed=false,readd=0;
  const close=()=>{closed=true;mark();box.remove();};
  box.addEventListener("click",e=>{
    const t=e.target.closest&&e.target.closest("button");if(!t)return;
    if(t.id==="upd-read"){close();go("news");renderNews();}
    else if(t.id==="upd-close")close();
  });
  /* Marca como visto só depois de 4 s na tela (ou ao tocar nos botões): sair do app depois de ler não faz o aviso voltar,
     mas uma recarga logo ao abrir (atualização do app) não gasta o aviso. Se algo tirar o aviso da tela sozinho, ele volta (até 5 vezes). */
  const add=()=>{
    document.body.appendChild(box);setTimeout(mark,4000);
    try{new MutationObserver(()=>{if(!closed&&!box.isConnected&&readd<5){readd++;document.body.appendChild(box);}}).observe(document.body,{childList:true});}catch(_){}
  };
  if(document.body)add();else document.addEventListener("DOMContentLoaded",add);
})();

/* ===== Aviso de mudança de endereço (v1.52.1) =====
   Só aparece no endereço antigo (github.io). No endereço novo o armazenamento começa vazio, então lá não faz sentido. */
(function(){
  if((window.__moveTest?"calisants.github.io":location.hostname)!=="calisants.github.io")return; /* __moveTest: só para o teste */
  const K="mots-parole-move";let st=null;
  try{st=localStorage.getItem(K);}catch(_){}
  const today=new Date().toISOString().slice(0,10);
  if(st==="ok"||st===today)return;
  const box=document.createElement("div");
  box.id="move-note";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Mudança de endereço");
  box.style.cssText="position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.5)";
  box.innerHTML='<div style="max-width:440px;width:100%;max-height:92vh;overflow:auto;background:var(--surface,#fff);color:var(--ink,#222);border:1px solid var(--line,#ccc);border-radius:16px;padding:20px;box-shadow:0 10px 30px rgba(0,0,0,.3)">'+
    '<h3 style="margin:0 0 8px;font-size:1.15rem">O Litteraria vai mudar de endereço</h3>'+
    '<p style="margin:0 0 8px">Em breve o app passa a ficar em <b>litteraria.com.br</b>. O progresso que está <b>só neste aparelho</b> não vai junto sozinho.</p>'+
    '<p style="margin:0 0 8px"><b>Para não perder nada:</b> baixe o backup agora. Depois, no endereço novo, vá em Ajustes → Dados → «Escolher arquivo de backup».</p>'+
    '<p style="margin:0 0 14px;color:var(--muted,#666);font-size:.92rem">Se você tem conta na nuvem e o progresso já está salvo nela, basta entrar de novo no endereço novo. Você vai precisar instalar o app de novo e ligar os lembretes outra vez.</p>'+
    '<p id="move-msg" aria-live="polite" style="margin:0 0 10px;font-weight:600"></p>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn wide primary" id="move-bk">Baixar backup agora</button><button type="button" class="btn wide" id="move-later">Lembrar depois</button></div></div>';
  box.addEventListener("click",e=>{
    const t=e.target.closest&&e.target.closest("button");if(!t)return;
    if(t.id==="move-bk"){const b=document.getElementById("bk-save");if(b)b.click();try{localStorage.setItem(K,"ok");}catch(_){}
      document.getElementById("move-msg").textContent="Backup baixado. Procure o arquivo litteraria-progresso em Downloads.";t.hidden=true;document.getElementById("move-later").textContent="Fechar";}
    else if(t.id==="move-later"){try{if(localStorage.getItem(K)!=="ok")localStorage.setItem(K,today);}catch(_){}box.remove();}
  });
  const add=()=>document.body.appendChild(box);
  if(document.body)setTimeout(add,400);else document.addEventListener("DOMContentLoaded",()=>setTimeout(add,400));
})();
