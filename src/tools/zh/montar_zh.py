"""Mandarim: junta os áudios da Cena em ../audio/zh, a lista ../audio/zh.txt e os traços em ../zh/hanzi.js.
Uso (em src/): python3 tools/zh/montar_zh.py <pasta das gravações Audio-CMN> <pasta das frases Kokoro> <pasta do npm com hanzi-writer e hanzi-writer-data>
Gravações: nome do arquivo = a palavra (ma1.mp3 = o som «mā», guardado como 妈). Frases: <voz>_<id da frase>.mp3 (gerar_zh.py).
Vozes escolhidas por ela em 02/01/2027, ouvindo: Ana = B (zf_044), professor Li = D (zm_050)."""
import sys,os,json,shutil,subprocess,re
W,K,N=sys.argv[1:4];out='../audio/zh/';VO={'a':'zf_044','l':'zm_050'}
js="""const fs=require('fs');global.VOCAB={};global.GRAM={items:{},rules:{}};global.SIL={};global.window=global;global.document={addEventListener(){}};
const a=fs.readFileSync('audio.js','utf8');const f=new Function(a.slice(a.indexOf('const spoken'),a.indexOf('const AUD='))+';return [spoken,audioKey]')();
new Function(fs.readFileSync('mandarim_dados.js','utf8'))();const o=[];const k=t=>f[1](f[0](t));
CENAS_ZH.forEach(c=>{c.words.forEach(w=>o.push(['w',w.w,k(w.w)]));Object.keys(c.f).forEach((id,i)=>o.push([c.f[id][2],id,k(c.phrases[i][0])]));});
[['ma1','妈'],['麻','麻'],['马','马'],['骂','骂']].forEach(x=>o.push(['w',x[0],k(x[1])]));console.log(JSON.stringify(o));"""
L=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True,check=True).stdout)
os.makedirs(out,exist_ok=True)
for f in os.listdir(out):os.remove(out+f)
for v,n,k in L:shutil.copy(f'{W}/{n}.mp3' if v=='w' else f'{K}/{VO[v]}_{n}.mp3',out+k+'.mp3')
ks=sorted({k for _,_,k in L});assert len(ks)==len(L);open('../audio/zh.txt','w').write(''.join(ks))
hz={c:json.load(open(f'{N}/hanzi-writer-data/{c}.json',encoding='utf8')) for c in '人你好叫口'}
lib=open(f'{N}/hanzi-writer/dist/hanzi-writer.min.js',encoding='utf8').read().split('//# sourceMappingURL')[0]
open('../zh/hanzi.js','w',encoding='utf8').write('/* Hanzi Writer 3.7.3 (MIT) e traços do hanzi-writer-data 2.0.1 (Arphic Public License). Licenças: zh/LICENCAS.md */\n'+lib+'\nwindow.ZHLIB={HanziWriter:window.HanziWriter,hz:'+json.dumps(hz,ensure_ascii=False,separators=(',',':'))+'};\n')
print(len(ks),'áudios')
