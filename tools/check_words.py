import csv
lv={}
for x in csv.DictReader(open('/home/claude/src_dl/cefrj/cefrj-vocabulary-profile-1.5.csv')):
    for w in x['headword'].split('/'): lv.setdefault(w.lower(),set()).add(x['CEFR'])
for L in ('A1','A2','B1'):
    ws=[l.split('=')[0] for l in open(f'content/words_{L.lower()}.txt').read().split('\n') if l]
    print(L,len(ws),'not in list at any level:',[w for w in ws if w.lower() not in lv],'| higher than B1:',[w for w in ws if lv.get(w.lower()) and lv[w.lower()]<={'B2'}])
