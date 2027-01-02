/* ===== Mandarim: 5º idioma, em teste (1 Cena) =====
   Pedido dela (02/01/2027). Caracteres simplificados com pinyin; escrever = pinyin com o tom. Sem cruzadinha, caça-palavras e leitor de livros.
   Dados e funções de pinyin; as telas ficam em mandarim.js.
   Palavra: w caractere, p pinyin, py sílabas, pt tradução (conferidas no CC-CEDICT). Frases, traduções e explicações: Claude, sem fonte conferida. */
VOCAB.zh={};GRAM.items.zh={};GRAM.rules.zh={};DRILL_ZH=1;
window.CENAS_ZH=[{id:"nihao",zh:1,img:"zh-nihao",t:"你好",pt:"Cumprimentos em Pequim",
  intro:"Ana, do Brasil, chega à primeira aula de chinês e conhece o professor Li.",
  legend:[],care:[],cult:[],ex:[],
  words:[
    {"w": "你", "p": "nǐ", "py": ["nǐ"], "pt": "você"},
    {"w": "好", "p": "hǎo", "py": ["hǎo"], "pt": "bom, bem"},
    {"w": "我", "p": "wǒ", "py": ["wǒ"], "pt": "eu"},
    {"w": "叫", "p": "jiào", "py": ["jiào"], "pt": "chamar-se"},
    {"w": "什么", "p": "shénme", "py": ["shén", "me"], "pt": "o quê, qual"},
    {"w": "名字", "p": "míngzi", "py": ["míng", "zi"], "pt": "nome"},
    {"w": "是", "p": "shì", "py": ["shì"], "pt": "ser"},
    {"w": "人", "p": "rén", "py": ["rén"], "pt": "pessoa"},
    {"w": "老师", "p": "lǎoshī", "py": ["lǎo", "shī"], "pt": "professor, professora"},
    {"w": "高兴", "p": "gāoxìng", "py": ["gāo", "xìng"], "pt": "contente"},
    {"w": "谢谢", "p": "xièxie", "py": ["xiè", "xie"], "pt": "obrigado, obrigada"},
    {"w": "再见", "p": "zàijiàn", "py": ["zài", "jiàn"], "pt": "tchau, até logo"}],
  /* frases: as palavras já vêm separadas (caractere:pinyin); v = quem fala (a Ana, l professor Li) */
  f:{nihao:["你:nǐ 好:hǎo ！","Olá!","l"],ninhao:["您:nín 好:hǎo ！","Olá! (com respeito)","a"],jiao:["你:nǐ 叫:jiào 什么:shénme 名字:míngzi ？","Como você se chama?","l"],anna:["我:wǒ 叫:jiào 安娜:Ānnà 。","Eu me chamo Ana.","a"],guo:["你:nǐ 是:shì 哪:nǎ 国:guó 人:rén ？","De que país você é?","l"],baxi:["我:wǒ 是:shì 巴西人:Bāxīrén 。","Eu sou do Brasil.","a"],li:["我:wǒ 是:shì 李:Lǐ 老师:lǎoshī 。","Eu sou o professor Li.","l"],hen:["很:hěn 高兴:gāoxìng 认识:rènshi 你:nǐ ！","Muito prazer em conhecer você!","l"],ye:["我:wǒ 也:yě 很:hěn 高兴:gāoxìng ！","Eu também!","a"],xiexie:["谢谢:xièxie 老师:lǎoshī ！","Obrigada, professor!","a"],buke:["不客气:búkèqi ！","De nada!","l"],zaijian:["再见:zàijiàn ！","Tchau!","a"]},
  /* diálogo: quem fala, frase e, nas falas da Ana, duas respostas que não cabem ali */
  conversa:[["l","nihao"],["a","ninhao",["zaijian","xiexie"]],["l","jiao"],["a","anna",["jiao","baxi"]],["l","li"],["l","guo"],["a","baxi",["anna","zaijian"]],["l","hen"],["a","ye",["guo","ninhao"]],["a","xiexie",["nihao","jiao"]],["l","buke"],["a","zaijian",["ninhao","anna"]]]
}];
CENAS_ZH.forEach(c=>{
  const txt=f=>f[0].split(" ").map(x=>x.split(":")[0]).join("");
  c.phrases=Object.values(c.f).map(f=>[txt(f),f[1],f[0].split(" ").map(x=>x.split(":")[1]).filter(Boolean).join(" ")]);
  c.dlg=c.conversa.map(d=>[d[0]==="a"?"c":"s",txt(c.f[d[1]]),c.f[d[1]][1]]);
});
SIL.zh={};CENAS_ZH.forEach(c=>c.words.forEach(w=>{SIL.zh[w.w]=w.py.join("·");}));
/* ----- pinyin: 2 = certo, 1 = letras certas e tom errado, 0 = letras erradas. Aceita «nǐ hǎo», «ni3 hao3» e «nǐhǎo» ----- */
const ZHMK={"\u0304":1,"\u0301":2,"\u030c":3,"\u0300":4};
function zhPin(s,syl){
  let L="";const T=[];
  for(const c of String(s).toLowerCase().normalize("NFD")){if(/[a-z]/.test(c))L+=c;else if(ZHMK[c])T.push([L.length-1,ZHMK[c]]);else if(/[1-4]/.test(c))T.push([L.length-1,+c]);else if(c==="\u0306")T.push([L.length-1,3]);}
  const at=i=>{let n=0;for(let k=0;k<syl.length;k++){n+=syl[k].normalize("NFD").replace(/[^a-z]/gi,"").length;if(i<n)return k;}return 9;};
  return {l:L,t:T.map(x=>at(x[0])+":"+x[1]).join()};
}
function zhCheck(inp,e){
  const syl=e.py;if(String(inp).trim()===e.w)return 2;
  const a=zhPin(inp,syl),b=zhPin(syl.join(" "),syl);return a.l!==b.l?0:a.t===b.t?2:1;
}
/* põe a marca do tom na última sílaba digitada, na vogal certa (regra da marca: a ou e; senão o «o» de «ou»; senão a última vogal) */
function zhTone(s,t){
  s=s.normalize("NFD");const g=[...s.matchAll(/(?:[aeiou][\u0300-\u036f]*)+/gi)].pop();if(!g)return s.normalize("NFC");
  const v=g[0].replace(/[\u0304\u0301\u030c\u0300]/g,"");let i=v.search(/[ae]/i);if(i<0)i=v.search(/o(?=u)/i);if(i<0)i=v.search(/[aeiou][\u0300-\u036f]*$/i);
  let e=i+1;while(v[e]==="\u0308")e++;
  return (s.slice(0,g.index)+v.slice(0,e)+["","\u0304","\u0301","\u030c","\u0300"][t]+v.slice(e)+s.slice(g.index+g[0].length)).normalize("NFC");
}
/* botões de tom para o campo de resposta de id «id» */
const zhTones=id=>'<div class="zh-tb" role="group" aria-label="Marcar o tom da última sílaba">'+["ā","á","ǎ","à"].map((t,k)=>'<button type="button" class="btn" data-zht="'+(k+1)+'" data-zhi="'+id+'" aria-label="'+(k+1)+'º tom">'+t+"</button>").join("")+"</div>";
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-zht]");if(!b)return;const i=document.getElementById(b.dataset.zhi);if(!i||i.disabled)return;i.value=zhTone(i.value,+b.dataset.zht);i.dispatchEvent(new Event("input",{bubbles:true}));i.focus();});
