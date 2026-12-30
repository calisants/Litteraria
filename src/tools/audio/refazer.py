"""Refaz os áudios com nota baixa e fica com o melhor de cada um. Uso: python3 tools/audio/refazer.py textos.json <idioma> <py_supertonic> <py_chatterbox> <rodadas> notas*.json
Grava as notas finais em <1ª notas>.final. Nota final abaixo de .6: apaga o MP3 (fala a voz do aparelho)."""
import sys,os,json,shutil,subprocess as P
tx,l,p1,p2,rod=sys.argv[1:6];here=os.path.dirname(os.path.abspath(__file__));d=os.path.join(here,'..','..','..','audio',l);N={}
for f in sys.argv[6:]:N.update(json.load(open(f)))
tipo={x[3]:(x[2],x[0]) for x in json.load(open(tx))[l]};run=lambda c:P.run(c,stdout=P.DEVNULL,stderr=P.DEVNULL)
for r in range(int(rod)):
    ruim=[k for k in N if N[k][0]<.85];print(l,'rodada',r,'baixas',len(ruim),flush=True)
    if not ruim:break
    kf=f'/tmp/redo_{l}';open(kf,'w').write(' '.join(ruim));bk=f'/tmp/bk_{l}';shutil.rmtree(bk,ignore_errors=True);os.makedirs(bk)
    for k in ruim:shutil.copy(f'{d}/{k}.mp3',bk)
    ps=[P.Popen([p1,'-I',here+'/gerar.py',tx,l,str(i),'4','900',kf],stdout=P.DEVNULL,stderr=P.DEVNULL) for i in range(4)];[p.wait() for p in ps]
    if l=='it':run([p2,'-I',here+'/gerar_it.py',tx,'1500',kf,str(50+r)])
    novo={};ps=[]
    for i in range(4):
        o=f'/tmp/redo_{l}_{i}.json'
        if os.path.exists(o):os.remove(o)
        ps.append(P.Popen([p1,'-I',here+'/conferir.py',tx,l,str(i),'4','900',o,kf],stdout=P.DEVNULL,stderr=P.DEVNULL))
    [p.wait() for p in ps]
    for i in range(4):
        o=f'/tmp/redo_{l}_{i}.json'
        if os.path.exists(o):novo.update(json.load(open(o)))
    m=0
    for k in ruim:
        if k in novo and novo[k][0]>N[k][0]:N[k]=novo[k];m+=1
        else:shutil.copy(f'{bk}/{k}.mp3',f'{d}/{k}.mp3')
    print('melhoraram',m,flush=True)
ap=[k for k in N if N[k][0]<.6]
for k in ap:os.remove(f'{d}/{k}.mp3')
json.dump(N,open(sys.argv[6]+'.final','w'),ensure_ascii=False)
print(l,'apagados',len(ap),[N[k][1:] for k in ap][:40],'\\nabaixo de .85:',sum(.6<=v[0]<.85 for v in N.values()),flush=True)
