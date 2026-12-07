/* Notas de atualização: mais nova primeiro. Acrescente uma entrada a cada versão publicada (mesmo número de VERSION). */
const NOVIDADES=[
{"v": "1.99.0", "d": "2026-12-07", "t": ["Cena nova em francês e italiano: a reunião em família. «Le repas de famille» (almoço de domingo no interior da França) e «Il pranzo in famiglia» (aniversário da avó perto de Florença): apresentar a família, dar parabéns, elogiar a comida e recusar mais um prato com educação", "Curiosidades com fonte conferida: a refeição festiva dos franceses, patrimônio da UNESCO desde 2010, e a ordem dos pratos na mesa italiana (primo, secondo, contorno). A versão em inglês chega numa próxima atualização"]},
{"v": "1.98.0", "d": "2026-12-07", "t": ["Tela inicial repaginada: cada atalho (Hoje, Lições, Treino, Meu jardim, Livros, Dicionário, Amigos, Estatísticas, Perfil e Ajustes) ganhou uma ilustração em aquarela, no mesmo estilo das Cenas", "Em Lições, as Cenas e os 5 volumes também ganharam ilustrações", "Corrigido: as linhas «Lições» e «Treino» passavam da borda da tela em celulares estreitos"]},
{"v": "1.97.1", "d": "2026-12-07", "t": ["O laboratório de química chegou ao inglês: «In the chemistry lab», numa escola de Londres (bico de Bunsen, béquer, óculos de proteção e «be going to» para o que vai acontecer)", "Curiosidade com fonte conferida: as palestras de Natal da Royal Institution, que existem desde 1825"]},
{"v": "1.97.0", "d": "2026-12-07", "t": ["Cena nova em francês e italiano: o laboratório de química. «Au labo de chimie» (um liceu em Paris) e «In laboratorio di chimica» (um liceo em Turim): as regras de segurança, pôr luvas e óculos de proteção, misturar dois líquidos e dizer o que acontece", "Curiosidades com fonte conferida: Lavoisier e Marie Curie (França), Avogadro e o livro «A tabela periódica» de Primo Levi (Itália). A versão em inglês chega numa próxima atualização"]},
{"v": "1.96.0", "d": "2026-12-07", "t": ["Cena nova nos três idiomas: a sala de aula. «En cours de français» (Paris), «A lezione d'italiano» (Bolonha) e «In the English class» (Londres): esquecer o caderno, pedir uma caneta emprestada, dizer que não entendeu, pedir para repetir e soletrar uma palavra", "Curiosidades com fonte oficial: até que idade a escola é obrigatória e como são as notas em cada país (0 a 20 na França, 1 a 10 na Itália, 9 a 1 no GCSE inglês)"]},
{"v": "1.95.0", "d": "2026-12-07", "t": ["Cena nova nos três idiomas: a rotina da manhã. «Le matin» (Paris), «La mattina» (Bolonha) e «In the morning» (York): acordar, tomar banho, escovar os dentes, se vestir e tomar o café da manhã conversando com quem mora com você", "Em francês e italiano a cena ensina os verbos com «me/se» e «mi/si» (je me lève, mi alzo); em inglês, que não usa esse pronome (I get up). Curiosidades com dados oficiais: quanto tempo se passa comendo na França (Insee), o almoço como refeição principal na Itália (Istat) e as horas de descanso no Reino Unido (ONS)"]},
{"v": "1.94.0", "d": "2026-12-07", "t": ["Cena nova nos três idiomas: no aeroporto. «À l'aéroport» (check-in em Paris), «All'aeroporto» (portão de embarque em Roma) e «At the airport» (controle de segurança em Londres): despachar a mala, pedir lugar na janela ou no corredor, perguntar se o voo está atrasado", "Cuidados com fonte conferida: a regra dos líquidos de 100 ml na bagagem de mão, o novo registro de digitais e foto na fronteira da Europa (EES) e a autorização eletrônica (ETA) que brasileiros precisam para visitar o Reino Unido"]},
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
