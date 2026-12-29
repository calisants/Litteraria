/* ===== Expressões para guardar ao terminar uma «Leitura» (v1.113) =====
   Cada expressão está, palavra por palavra, no trecho de livros_leitura.js (o t67 confere). Tradução: Claude, sem fonte conferida. */
const BOOKEXP={
 grimmde:[
  [["was hast du für große Ohren","que orelhas grandes você tem"],["Daß ich dich besser hören kann","para eu ouvir você melhor"],["was hast du für große Augen","que olhos grandes você tem"],["Daß ich dich besser sehen kann","para eu ver você melhor"],["was hast du für große Hände","que mãos grandes você tem"]],
  [["schenk mir etwas","dê-me alguma coisa"],["es friert mich","sinto frio"],["noch eine Weile","mais um pouco (de tempo)"],["kam wieder ein Kind","veio outra criança"],["gab sie ihm","deu-o a ele"]]],
 peter:[
  [["Once upon a time","era uma vez"],["there were","havia"],["underneath the root","debaixo da raiz"],["one morning","certa manhã"],["had an accident","teve um acidente"]],
  [["all over the garden","pelo jardim inteiro"],["the way back","o caminho de volta"],["one of his shoes","um dos sapatos dele"],["got caught","ficou preso"],["might have got away","poderia ter escapado"]]],
 alice:[
  [["get very tired of","ficar muito cansada de"],["having nothing to do","não ter nada para fazer"],["once or twice","uma ou duas vezes"],["what is the use of","para que serve"],["was reading","estava lendo"]],
  [["come to an end","chegar ao fim"],["I wonder","eu me pergunto"],["how many miles","quantas milhas"],["by this time","até agora, a esta altura"],["she said aloud","disse ela em voz alta"]]],
 wind:[
  [["working very hard","trabalhando muito"],["all the morning","a manhã inteira"],["all over his black fur","por todo o pelo preto dele"],["an aching back","as costas doendo"],["weary arms","braços cansados"]],
  [["It was small wonder","não era de admirar"],["flung down","jogou no chão, largou"],["bolted out of the house","saiu correndo de casa"],["without even waiting","sem nem esperar"],["put on his coat","vestir o casaco"]]],
 sherlock:[
  [["I have seldom heard","raramente ouvi"],["under any other name","por qualquer outro nome"],["In his eyes","aos olhos dele"],["the whole of","a totalidade de"],["akin to love","parecido com amor"]],
  [["You see","você vê"],["you do not observe","você não observa"],["The distinction is clear","a diferença é clara"],["For example","por exemplo"],["you have frequently seen","você viu muitas vezes"]]],
 frank:[
  [["a dreary night","uma noite sombria"],["lay at my feet","estava aos meus pés"],["one in the morning","uma da manhã"],["against the panes","contra as vidraças"],["nearly burnt out","quase apagada"]],
  [["You will rejoice to hear","você vai se alegrar ao saber"],["I arrived here yesterday","cheguei aqui ontem"],["far north of London","bem ao norte de Londres"],["as I walk in the streets","enquanto ando pelas ruas"],["fills me with delight","me enche de alegria"]]],
 musq:[
  [["Le premier lundi du mois","a primeira segunda-feira do mês"],["du côté de","para os lados de"],["sur le seuil des portes","na soleira das portas"],["En ce temps-là","naquele tempo"],["peu de jours","poucos dias"]],
  [["Et maintenant","e agora"],["sans se donner la peine","sem se dar ao trabalho"],["tous pour un, un pour tous","todos por um, um por todos"],["tout bas","bem baixinho"],["d'une seule voix","a uma só voz"]]],
 dante:[
  [["Nel mezzo del cammin","no meio do caminho"],["mi ritrovai","eu me encontrei"],["per una selva oscura","por uma selva escura"],["la diritta via","o caminho reto"],["è cosa dura","é coisa difícil"]],
  [["Per me si va","por mim se vai"],["ne la città dolente","à cidade das dores"],["la perduta gente","a gente perdida"],["io etterno duro","eu duro eternamente"],["Lasciate ogne speranza","deixai toda esperança"]]],
 principe:[
  [["Nasce da questo","disso nasce"],["essere amato che temuto","ser amado do que temido"],["l'uno e l'altro","um e outro"],["è molto più sicuro","é muito mais seguro"],["si può dire questo","pode-se dizer isto"]],
  [["Sendo adunque","sendo, portanto"],["sapere bene usare","saber usar bem"],["non si defende da","não se defende de"],["perché il lione","porque o leão"],["conoscere e' lacci","conhecer as armadilhas"]]]
};

/* capítulos: frases curtas do próprio capítulo, com a tradução dele (só entra quando original e tradução têm o mesmo número de frases) */
function chapExpr(ps,nat){
  const AB=/\b(Mr|Mrs|St|Dr|Sra?|Mme|Mlle)\./g;
  const cut=s=>(String(s).replace(AB,"$1\u2024").match(/[^.!?…]+[.!?…]+[»”’"'“]*|[^.!?…]+$/g)||[]).map(x=>x.replace(/^[\s«»“”„"'‘’—–\-:;,]+|[\s«»“”„"'‘’—–\-:;,]+$/g,"").replace(/\u2024/g,".")).filter(x=>/\p{L}/u.test(x));
  const out=[],seen={};
  ps.forEach(pr=>{
    const a=cut(pr[0]),b=cut(!nat&&pr[2]||pr[1]);if(a.length!==b.length)return;
    a.forEach((s,i)=>{const t=b[i],n=s.split(/\s+/).length,r=t.length/s.length,k=s.toLowerCase();
      if(n<3||n>9||s.length>70||t.length>90||r<.6||r>1.7||seen[k]||!/^\p{Lu}/u.test(s)||/[\[\]()\d«»“”„"‘]|[’'][ ,]/.test(s+t)||/\b\p{Lu}\.$/u.test(s))return;
      if((s.slice(-1)==="?")!==(t.slice(-1)==="?")||(s.slice(-1)==="!")!==(t.slice(-1)==="!"))return;
      seen[k]=1;out.push([s,t]);});
  });
  const k=Math.min(5,out.length);return Array.from({length:k},(_,i)=>out[Math.floor(i*out.length/k)]);
}
/* folha do fim da leitura: marcar as que quiser; elas entram no caderno (S.cad) e voltam na revisão do dia seguinte */
let EXPR=null;
function exprSheet(title,list,items,book,src){
  if(!list.length){if(items.length)doneSheet(title+" · palavras do texto",items);else openSheet(title,'<p class="help">Ler no original já conta.</p>',true);return;}
  EXPR={list:list,book:book};
  const has=w=>S.cad.some(c=>c.l===S.lang&&c.w===w);
  openSheet(title,"<p>Escolha "+(list.length>3?"de 3 a "+list.length+" expressões":"as expressões")+' para guardar. Elas voltam amanhã em Praticar.</p><div class="exl">'+
    list.map((x,i)=>'<label class="exp"><input type="checkbox" data-exp="'+i+'"'+(has(x[0])?" checked disabled":"")+'><span><b lang="'+S.lang+'">'+esc(x[0])+"</b><small>"+esc(x[1])+(has(x[0])?" · já guardada":"")+"</small></span></label>").join("")+
    '</div><button type="button" class="btn wide primary" id="exp-save" disabled>Guardar</button><p class="help">'+esc(src)+"</p>"+
    (items.length?'<details class="stp"><summary>Palavras do texto ('+items.length+")</summary>"+items.map(wordRow).join("")+"</details>":""),true);
}
document.addEventListener("change",e=>{
  if(!e.target.matches||!e.target.matches("[data-exp]"))return;
  const n=document.querySelectorAll("[data-exp]:checked:not(:disabled)").length,b=$("#exp-save");b.disabled=!n;b.textContent=n?"Guardar "+n:"Guardar";
});
document.addEventListener("click",e=>{
  if(!e.target.closest||!e.target.closest("#exp-save")||!EXPR)return;
  const L=[...document.querySelectorAll("[data-exp]:checked:not(:disabled)")].map(i=>EXPR.list[+i.dataset.exp]),n=Math.min(L.length,300-S.cad.length);
  L.slice(0,n).forEach(x=>S.cad.push({l:S.lang,w:x[0],pt:x[1],b:EXPR.book,d:rvDue(1),s:0}));save();
  openSheet("Guardado",'<p class="help">'+(n<L.length?"O caderno está cheio (300 itens). Tire alguns para guardar mais.":n+(n>1?" expressões guardadas. Elas voltam":" expressão guardada. Ela volta")+" amanhã em Praticar. Tudo fica também em Livros, no seu caderno.")+"</p>",true);
});
