"""Extrai de german-verbs-dict 3.4.0 (npm, dados LanguageTool/german-pos-dict, CC BY-SA 4.0) e german-verbs-database (Wikcionário) os verbos usados no app.
Uso: python3 -I ext_verbos.py verbs.json verbs.csv  → verbos_de.json. Grafia antiga (daß/muß) passa para a atual (ß→ss depois de vogal curta)."""
import json,csv,sys,os
H=os.path.dirname(os.path.abspath(__file__))
D=json.load(open(sys.argv[1],encoding='utf8'));R={r['Infinitive']:r for r in csv.DictReader(open(sys.argv[2],encoding='utf8'))}
V="sein haben werden gehen kommen machen sprechen essen fahren sehen lesen nehmen geben schlafen arbeiten wohnen lernen trinken schreiben finden wissen können müssen wollen dürfen sollen mögen kaufen denken heißen laufen spielen bleiben bringen helfen treffen".split()
AUX={'sein':'sein'}
out={}
for v in V:
    old=v in('wissen','müssen');fx=lambda s:(s.replace('ß','ss') if old and s and not(v=='wissen' and s.startswith('wei')) else s)
    d=D[v];f=lambda t:[fx(d[t][n].get(p)) for n in 'SP' for p in '123']
    o={'pres':f('PRÄ'),'pret':f('PRT'),'k2':f('KJ2')}
    if v=='müssen':o['pret'][1]='musstest'   # falta no arquivo; mesma terminação de «konntest»
    r=R.get(v)
    o['p2']='gewesen' if v=='sein' else fx(r['Partizip II'].strip());o['aux']=AUX.get(v) or r['Hilfsverb'].strip()
    assert o['p2'] in [fx(x) for x in d['PA2']],(v,o['p2'],d['PA2'])
    if r and v not in('helfen',):assert o['pret'][0]==r['Präteritum_ich'],(v,o['pret'][0],r['Präteritum_ich'])
    assert all(o['pres']+o['pret']+o['k2']),v
    out[v]=o
json.dump(out,open(H+'/verbos_de.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
print(len(out),'verbos')
