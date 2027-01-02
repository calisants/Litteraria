/* ===== Vozes do app (v1.113): áudios gerados antes (MP3 em ../audio/<idioma>/<chave>.mp3), por tools/audio/.
   ../audio/<idioma>.txt = as chaves que existem, juntas (10 letras cada). Texto sem áudio, sem internet ou com erro: fala a voz do aparelho (deviceSpeak, p3.js). ===== */
/* o que se fala: sem a explicação em português do fim («(aller)») nem o rótulo antes da frase */
const spoken=t=>/[\u4e00-\u9fff]/.test(t)?String(t).replace(/[^\u3400-\u9fff，。！？、]/g,""): /* mandarim: o pinyin ao lado não se fala */
  String(t).replace(/\u00a0/g," ").replace(/^Subjuntivo formal: /,"").replace(/ \([^()]*\)$/,"").trim();
function audioKey(t){
  let a=0x811c9dc5,b=0x1234567;
  for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,0x01000193)>>>0;b=Math.imul(b^c,0x5bd1e995)>>>0;b=(b^(b>>>15))>>>0;}
  const f=n=>("0000000"+n.toString(36)).slice(-5);return f(a)+f(b);
}
const AUD={idx:{},el:null,n:0,url:null};
function audioIndex(l){
  if(!AUD.idx[l])AUD.idx[l]=fetch("audio/"+l+".txt").then(r=>r.ok?r.text():"").then(s=>new Set(s.trim().match(/.{10}/g)||[])).catch(()=>{delete AUD.idx[l];return new Set();});
  return AUD.idx[l];
}
function audioStop(){AUD.n++;if(AUD.el){AUD.el.onended=AUD.el.onerror=null;try{AUD.el.pause();}catch(_){}}}
const audioWait=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error("demorou")),ms))]);
/* fala o texto; done (opcional) roda quando a fala termina */
function speak(t,done,lang){
  const l=lang||S.lang,s=spoken(t);audioStop();const me=AUD.n;
  try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(_){}
  const dev=()=>{if(me===AUD.n)deviceSpeak(s,done,l);};
  if(location.protocol==="file:"||!window.fetch||!window.Audio)return dev();
  const k=audioKey(s);
  audioWait(audioIndex(l),2500).then(ix=>{
    if(me!==AUD.n)return;
    if(!ix.has(k))return dev();
    return audioWait(fetch("audio/"+l+"/"+k+".mp3").then(r=>{if(!r.ok)throw new Error("sem áudio");return r.blob();}),4000).then(b=>{
      if(me!==AUD.n)return;
      const el=AUD.el=AUD.el||new Audio();
      if(AUD.url)URL.revokeObjectURL(AUD.url);AUD.url=URL.createObjectURL(b);
      el.onended=()=>{if(me===AUD.n&&done)done();};el.src=AUD.url;
      /* o navegador espera o 1º toque para deixar tocar: não é falha */
      return el.play().catch(e=>{if(me!==AUD.n)return;if(e&&e.name==="NotAllowedError"){if(done)done();}else dev();});
    });
  }).catch(dev);
}
/* iPhone: o som só toca depois de um toque na tela; um silêncio curto no 1º toque libera os próximos */
(function(){
  const wav="data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==";
  function free(){
    document.removeEventListener("click",free,true);
    if(AUD.el)return;
    try{const el=AUD.el=new Audio(wav);const p=el.play();if(p)p.catch(()=>{});}catch(_){}
  }
  document.addEventListener("click",free,true);
  if(location.protocol!=="file:"&&window.fetch)setTimeout(()=>audioIndex(S.lang),1500);
})();
