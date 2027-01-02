/* ===== Nível estimado por idioma, de A1 a B2 na escala A1–C2 do Quadro Europeu (v1.108) =====
   Pedido dela (28/12/2026): sai o nível numérico por pontos («Nív. 27»), entra uma estimativa por idioma. É só conta sobre o progresso que já existe:
   nada novo é gravado. Sempre com «~» ou «rumo ao», porque é estimativa do app e não certificado.
   Um nível só vale quando os 4 critérios são cumpridos: palavras, cenas e conversas, gramática e leitura.
   PALAVRAS (com fonte): A1 650 e B1 2.400 = listas dos exames do Goethe-Institut; A2 1.250 = descrição do exame Fit in Deutsch 2; B2 3.250 = começo da faixa medida
   para o inglês por Milton e Alexiou. São números do alemão e do inglês, usados como referência nos 4 idiomas.
   CENAS, GRAMÁTICA, LEITURA e o peso 3/4 da palavra solta: julgamento de Claude, sem fonte.
   TETO: C1 e C2 nunca são dados pelo app (ele não avalia fala livre nem redação). E o app não estima acima do que o conteúdo do idioma permite (cefrOf().max). */
(function(){
  const LV=["A1","A2","B1","B2"],ALL=["A1","A2","B1","B2","C1","C2"];
  const REQ=[
    {w:650, s:5, g:5, r:0},
    {w:1250,s:10,g:10,r:2},
    {w:2400,s:15,g:15,r:8},
    {w:3250,s:20,g:17,r:25}
  ];
  const PESO=0.75;      /* palavra dominada, mas nunca usada em frase nem escrita */
  const QUASE=0.7;      /* a partir daqui a faixa mostra dois níveis: ~A1/A2 */
  const CTX=(1<<2)|(1<<3); /* formas do jardim: 2 = escrever, 3 = frase */
  const CENAT=new Set(["cena","serie","conversa"]),CTXT=new Set(["contexto","escreva"]);
  const SRC=[
    ["Goethe-Institut, lista de palavras do exame A1 (cerca de 650)","https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf"],
    ["Goethe-Institut, descrição do exame A2 «Fit in Deutsch 2» (cerca de 1.250)","https://goethe.de/pro/relaunch/prf/de/Pruefungsziele_Testbeschreibung_A2_Fit2.pdf"],
    ["Goethe-Institut, lista de palavras do exame B1 (cerca de 2.400)","https://www.goethe.de/pro/relaunch/prf/da/Goethe-Zertifikat_B1_Wortliste.pdf"],
    ["Milton e Alexiou, tamanho do vocabulário por nível (B2 em inglês: 3.250 a 3.750)","https://www.enl.auth.gr/gala/14th/Papers/English%20papers/Milton&Alexiou.pdf"],
    ["Conselho da Europa, o que cada nível descreve","https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale"]
  ];
  /* conteúdo do idioma: não muda enquanto o app está aberto */
  const INV={};
  function inv(l){
    if(INV[l])return INV[l];
    const o={words:new Set(),scenes:[],gram:{},read:[],ctx:[]},cur=S.lang;
    Object.values(VOCAB[l]||{}).forEach(a=>a.forEach(e=>o.words.add(String(e.w).toLowerCase())));
    S.lang=l; /* pageInLang olha o idioma atual */
    try{VOLUMES.forEach(v=>v.pages.forEach(p=>{
      if(!pageInLang(p))return;
      if(CENAT.has(p.type))o.scenes.push(p.id);
      else if(p.type==="leitura")o.read.push(p.id);
      else if(CTXT.has(p.type)&&p.cat&&p.part)o.ctx.push(p);
      if(v.id===4)(o.gram[p.type]=o.gram[p.type]||[]).push(p.id);
    }));}finally{S.lang=cur;}
    o.caps=[];BOOKS.forEach(b=>{const t=(window.BOOKTXT_INFO||{})[b.id];if(b.lang===l&&t)t.chs.forEach(c=>o.caps.push(b.id+"-"+c.n));});
    return INV[l]=o;
  }
  /* palavras que ela já praticou em frase ou por escrito: pelo registro do jardim e pelas páginas concluídas (vale para o progresso antigo) */
  function ctxWords(l,o){
    const set=new Set();
    o.ctx.forEach(p=>{if(!S.done[l+":"+p.id])return;
      const a=(VOCAB[l]||{})[p.cat]||[],K=p.K||2,n=a.length;
      a.slice(Math.round((p.part-1)*n/K),Math.round(p.part*n/K)).forEach(e=>set.add(String(e.w).toLowerCase()));});
    return set;
  }
  const meets=(h,q)=>h.w>=q.w&&h.s>=q.s&&h.g>=q.g&&h.r>=q.r;
  function cefrOf(l){
    const o=inv(l),sk=S.sk[l]||{},cx=ctxWords(l,o),done=id=>!!S.done[l+":"+id];
    let full=0,solo=0;
    for(const k in sk){
      const a=sk[k];if(!o.words.has(k)||a[0]<2||a[0]<=a[1])continue;
      const g=S.gd[l+":"+k.slice(0,40)];
      if(cx.has(k)||(g&&(g[2]&CTX)))full++;else solo++;
    }
    const gt=Object.keys(o.gram);
    const have={w:Math.floor(full+solo*PESO),s:o.scenes.filter(done).length,g:gt.filter(t=>o.gram[t].every(done)).length,
      r:o.caps.filter(k=>S.cap[k]).length+o.read.filter(done).length};
    const top={w:o.words.size,s:o.scenes.length,g:gt.length,r:o.caps.length+o.read.length};
    let i=-1,max=-1;
    while(i+1<REQ.length&&meets(have,REQ[i+1]))i++;
    while(max+1<REQ.length&&meets(top,REQ[max+1]))max++;
    const n=REQ[i+1]||null;let near=0;
    if(n){near=1;["w","s","g","r"].forEach(k=>{if(n[k])near=Math.min(near,have[k]/n[k]);});}
    const half=i>=0&&n&&near>=QUASE;
    return {lang:l,i:i,max:max,any:l!=="zh"&&full+solo+have.s+have.g+have.r>0,full:full,solo:solo,have:have,top:top,
      next:n?LV[i+1]:null,need:n,code:i<0?"<A1":half?LV[i]+"/"+LV[i+1]:LV[i]};
  }
  const codeText=c=>c==="<A1"?"rumo ao A1":"~"+c;
  const CODES=["<A1","A1","A1/A2","A2","A2/B1","B1","B1/B2","B2"];
  window.cefrOf=cefrOf;
  window.cefrLabel=r=>codeText(r.code);
  window.cefrCodeText=c=>CODES.indexOf(c)>=0?codeText(c):"";
  /* só para Amigos, e só se a pessoa deixar marcado */
  window.cefrCodes=()=>{const o={};Object.keys(LNAME).forEach(l=>{const r=cefrOf(l);if(r.any)o[l]=r.code;});return o;};

  const num=n=>String(n).replace(/\B(?=(\d{3})+$)/g,".");
  function ruler(r){
    return '<div class="cefr-r" aria-hidden="true">'+ALL.map((x,k)=>'<span class="'+(k<=r.i?"on":k===r.i+1&&r.code.indexOf("/")>0?"half":"")+(k>3?" off":"")+'"><i></i>'+x+"</span>").join("")+"</div>";
  }
  const NOME=[["w","Palavras"],["s","Cenas e conversas"],["g","Assuntos de gramática"],["r","Leituras de livros"]];
  function falta(r){
    if(!r.need)return '<p class="help">Você cumpriu tudo o que o app consegue medir. Para saber se já é C1 ou C2, só um exame que avalie também fala e redação.</p>';
    const q=r.need;
    let h='<h3 class="cefr-h">Para chegar ao '+r.next+"</h3>"+NOME.filter(n=>q[n[0]]>0).map(n=>{
      const a=r.have[n[0]],b=q[n[0]],ok=a>=b;
      return '<div class="cefr-l"><span>'+n[1]+"</span><b>"+(ok?"✓ ":"")+num(a)+" de "+num(b)+'</b><span class="gbar" aria-hidden="true"><i style="width:'+Math.min(100,Math.round(100*a/b))+'%"></i></span>'+(n[0]==="w"&&r.solo&&!ok?"<small>Você dominou "+num(r.full+r.solo)+". As "+num(r.solo)+" que só apareceram em jogos valem ¾.</small>":"")+"</div>";
    }).join("");
    if(r.i+1>r.max){
      const m=NOME.filter(n=>r.top[n[0]]<q[n[0]]).map(n=>n[1].toLowerCase()+" ("+num(r.top[n[0]])+")");
      h+='<p class="help">O app ainda não tem conteúdo suficiente em '+LNAME[r.lang].toLowerCase()+" para estimar "+r.next+". Falta ampliar: "+m.join(", ")+".</p>";
    }
    return h;
  }
  function comoHtml(){
    return '<p class="help"><b>É uma estimativa do app, não um certificado.</b> Ela olha só o que você fez aqui. Se você já estudou esse idioma em outro lugar, o seu nível real pode ser maior.</p>'+
      '<p class="help">Para receber um nível, é preciso cumprir todos os critérios dele:</p>'+
      '<table class="cefr-t"><thead><tr><th scope="col">Nível</th><th scope="col">Palavras</th><th scope="col">Cenas</th><th scope="col">Gramática</th><th scope="col">Leituras</th></tr></thead><tbody>'+
      REQ.map((q,k)=>'<tr><th scope="row">'+LV[k]+"</th><td>"+num(q.w)+"</td><td>"+q.s+"</td><td>"+q.g+"</td><td>"+(q.r||"—")+"</td></tr>").join("")+"</tbody></table>"+
      '<ul class="help"><li><b>Palavras:</b> contam as dominadas, isto é, com 2 acertos ou mais e mais acertos do que erros. Se você já usou a palavra em frase ou por escrito, ela vale 1. Se só a viu em jogos, vale ¾. Exemplo: 100 palavras só de jogos valem 75.</li>'+
      "<li><b>Cenas:</b> Cenas do dia a dia, séries e conversas com escolhas que você concluiu.</li>"+
      "<li><b>Gramática:</b> assuntos com todas as páginas concluídas.</li>"+
      "<li><b>Leituras:</b> capítulos de livros e páginas de Leitura.</li>"+
      "<li><b>Dois níveis juntos</b>, como ~A1/A2: você tem o primeiro e já fez pelo menos 70% de cada critério do segundo.</li>"+
      "<li><b>C1 e C2:</b> o app nunca dá. Esses níveis pedem fala livre e redação, que o app não avalia.</li></ul>"+
      '<details class="srcbox"><summary>Fontes</summary><p class="help">Os números de palavras vêm de exames e pesquisas de alemão e inglês. Aqui servem de referência para os 4 idiomas:</p><ul class="help">'+
      SRC.map(s=>'<li><a href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(s[0])+"</a></li>").join("")+
      '</ul><p class="help">Páginas abertas em 28/12/2026. As quantidades de cenas, gramática e leituras, o peso ¾ e os 70% foram escolhidos por Claude, sem fonte conferida.</p></details>';
  }
  function head(r){return '<p class="cefr-n"><span>'+LNAME[r.lang]+"</span><b>"+codeText(r.code)+"</b></p>";}
  /* resumo curto, para o painel de pontos */
  /* mandarim: o exame chinês (HSK) não tem equivalência aceita com A1–C2, e o app só tem 1 Cena */
  const ZHNO='<p class="help">Ainda não há estimativa de nível para o mandarim: só existe uma Cena, e a prova chinesa (HSK) não tem uma equivalência aceita com a escala A1–C2.</p>';
  window.cefrShort=l=>{if(l==="zh")return '<h3 class="sub">Nível estimado</h3>'+ZHNO;const r=cefrOf(l);return '<h3 class="sub">Nível estimado</h3>'+head(r)+ruler(r)+'<p class="help">Estimativa do app, não é certificado. Os detalhes estão em Estatísticas.</p>';};
  function boxHtml(l){
    if(l==="zh")return '<div class="cefr">'+ZHNO+"</div>";
    const r=cefrOf(l),ot=Object.keys(LNAME).filter(x=>x!==l).map(cefrOf).filter(x=>x.any);
    return '<div class="cefr">'+head(r)+ruler(r)+
      '<p class="help">'+(r.any?"Estimativa do app pelo que você praticou aqui. Não é certificado.":"Faça a primeira lição para a estimativa começar.")+"</p>"+falta(r)+
      (ot.length?'<p class="cefr-o">'+ot.map(x=>"<span>"+LNAME[x.lang]+" <b>"+codeText(x.code)+"</b></span>").join("")+"</p>":"")+
      '<details class="cefr-d"><summary>Como o app calcula</summary>'+comoHtml()+"</details></div>";
  }
  window.openCefr=()=>openSheet("Nível estimado",boxHtml(S.lang),false);
  const _rs=renderStats;
  renderStats=function(){
    _rs.apply(this,arguments);
    const el=$("#cefr-box");if(!el)return;
    const d=el.querySelector(".cefr-d"),op=!!(d&&d.open),s=el.querySelector(".srcbox"),os=!!(s&&s.open);
    el.innerHTML='<h2 class="lab" style="margin-top:14px">Nível estimado</h2>'+boxHtml(S.lang);
    if(op)el.querySelector(".cefr-d").open=true;
    if(os)el.querySelector(".srcbox").open=true;
  };
})();
