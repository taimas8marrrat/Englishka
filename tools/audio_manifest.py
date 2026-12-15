"""Lists every sentence that can be recorded, by priority, with the file name the app expects.
Usage: python3 tools/audio_manifest.py  -> audio_todo/P1.csv P2.csv P3.csv (id,text,where)
Put each recording at app/audio/<id>.mp3 (mono, 64 kbps is enough), run tools/build.py, push."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; D = R / 'app' / 'data'; O = R / 'audio_todo'; O.mkdir(exist_ok=True)
def clip_id(text):
    a, b = 0x811c9dc5, 0x1b873593
    for ch in text.strip().encode('utf-16-le')[::2] if False else [ord(c) for c in text.strip()]:
        a = ((a ^ ch) * 16777619) & 0xffffffff
        b = ((b + ch) * 2246822519) & 0xffffffff
        b ^= b >> 13
    return f'{a:08x}{b:08x}'
def load(n): return json.loads((D / f'{n}.json').read_text(encoding='utf-8'))
tiers = {'P1': [], 'P2': [], 'P3': []}
for L in load('lessons'):
    for e in L['examples']: tiers['P1'].append((e['en'], f"lesson {L['id']}"))
for q in load('listen'): tiers['P1'].append((q['say'], 'listening test'))
for x in load('dialogs'):
    for line in x['lines']: tiers['P2'].append((line, 'dialog'))
for w in load('words'):
    if w['level'] in ('A1', 'A2', 'B1'): tiers['P2'].append((w['w'], f"word {w['level']}"))
    else: tiers['P3'].append((w['w'], f"word {w['level']}"))
for x in load('texts'): tiers['P3'].append((x['body'], 'text'))
import csv
for k, items in tiers.items():
    seen = set(); rows = []
    for text, where in items:
        if not text or text in seen: continue
        seen.add(text); rows.append((clip_id(text), text, where))
    with open(O / f'{k}.csv', 'w', newline='', encoding='utf-8') as f: csv.writer(f).writerows(rows)
    print(k, len(rows), 'clips,', sum(len(r[1]) for r in rows), 'characters')
