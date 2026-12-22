"""Builds app/data/*.json from content/*.txt. Run after editing content."""
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
C, D = R/'content', R/'app'/'data'
def lines(n): return [l.rstrip() for l in (C/n).read_text(encoding='utf-8').split('\n') if l.strip()]

lessons = []
LEVELS = ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')
HIGH = LEVELS[2:]          # English only
formulas = dict(l.split('=', 1) for f in ('formulas.txt', 'formulas_more.txt') if (C/f).exists() for l in lines(f))
for level in LEVELS:
    n = 0
    for l in [x for f in (level.lower()+'.txt', 'more_'+level.lower()+'.txt') if (C/f).exists() for x in lines(f)]:
        if l.startswith('@'):
            p = l[1:].split('|'); n += 1
            title = {'en': p[1]}
            if level not in HIGH: title.update(ru=p[2], kk=p[3])
            cur = {'id': f'{level}-{p[0]}', 'level': level, 'n': n, 'title': title, 'rule': {}, 'examples': [], 'quiz': [], 'task': {}}
            lessons.append(cur); continue
        tag, body = l.split(': ', 1); p = body.split('|')
        if tag in 'ERK' and len(tag) == 1: cur['rule'][{'E':'en','R':'ru','K':'kk'}[tag]] = body
        elif tag == 'x': cur['examples'].append(dict(zip(('en','ru','kk'), p)))
        elif tag == 'q':
            assert len(p) == 4 and len(set(p[1:])) == 3, (cur['id'], l)
            cur['quiz'].append({'q': p[0], 'a': p[1], 'wrong': p[2:]})
        elif tag == 's': cur['task'] = dict(zip(('en','ru','kk'), p))
        else: raise ValueError(l)

words = []
for level in LEVELS:
    for l in lines(f'words_{level.lower()}.txt'):
        p = l.split('='); assert len(p) == 3, l
        w = {'id': f'{level}:{p[0]}', 'level': level, 'w': p[0]}
        if level in HIGH: w.update({'def': p[1], 'ex': p[2]})
        else: w.update(ru=p[1], kk=p[2])
        words.append(w)

# 80/20: most frequent words first inside each level
try:
    from wordfreq import zipf_frequency
    order = {l: i for i, l in enumerate(LEVELS)}
    words.sort(key=lambda w: (order[w['level']], -zipf_frequency(w['w'], 'en')))
except ImportError:
    print('wordfreq not installed: keeping file order')

dialogs = []
for l in lines('dialogs.txt'):
    if l.startswith('@'):
        p = l[1:].split('|'); t = {'en': p[1]}
        if p[0] not in HIGH: t.update(ru=p[2], kk=p[3])
        dialogs.append({'id': f'D{len(dialogs)+1}', 'level': p[0], 'title': t, 'lines': []})
    elif l.startswith('? '):
        p = l[2:].split('|'); dialogs[-1]['question'] = {'q': p[0], 'a': p[1], 'wrong': p[2:]}
    else: dialogs[-1]['lines'].append(l)

texts = []
for l in lines('texts.txt'):
    if l.startswith('@'):
        p = l[1:].split('|'); t = {'en': p[1]}
        if p[0] not in HIGH: t.update(ru=p[2], kk=p[3])
        texts.append({'id': f'T{len(texts)+1}', 'level': p[0], 'title': t, 'body': '', 'questions': []})
    elif l.startswith('? '):
        p = l[2:].split('|'); assert len(p) == 4 and len(set(p[1:])) == 3, l
        texts[-1]['questions'].append({'q': p[0], 'a': p[1], 'wrong': p[2:]})
    else: texts[-1]['body'] = (texts[-1]['body'] + ' ' + l).strip()
assert all(x['body'] and len(x['questions']) == 3 for x in texts)

test = []
for l in lines('test.txt'):
    p = l.split('|'); assert len(p) == 7 and len(set(p[2:6])) == 4, l
    hits = [x for x in lessons if x['id'].split('-', 1)[1] == p[6] and LEVELS.index(x['level']) <= LEVELS.index(p[0])]
    assert len(hits) == 1, ('no lesson for', l)
    test.append({'level': p[0], 'q': p[1], 'a': p[2], 'wrong': p[3:6], 'lesson': hits[0]['id']})
# extra items ("@" = which sentence is correct?): asked only when a level ends on 6 or 7 of 12, 6 per level, appended after the 72 main items
for l in lines('test_extra.txt'):
    p = l.split('|'); assert len(p) == 7 and len(set(p[2:6])) == 4, l
    hits = [x for x in lessons if x['id'].split('-', 1)[1] == p[6] and LEVELS.index(x['level']) <= LEVELS.index(p[0])]
    assert len(hits) == 1, ('no lesson for', l)
    test.append({'level': p[0], 'q': p[1], 'a': p[2], 'wrong': p[3:6], 'lesson': hits[0]['id'], 'extra': 1})
assert [sum(1 for x in test if x.get('extra') and x['level'] == l) for l in LEVELS] == [6] * 6

listen = []
for l in lines('listen.txt'):
    p = l.split('|'); assert len(p) == 7 and len(set(p[3:])) == 4, l
    listen.append({'level': p[0], 'say': p[1], 'q': p[2], 'a': p[3], 'wrong': p[4:]})
assert all(sum(x['level'] == l for x in listen) == 6 for l in LEVELS)

for x in lessons:
    x['formula'] = formulas[x['id']]
    need = ('en',) if x['level'] in HIGH else ('en','ru','kk')
    assert len(x['examples'])==5 and len(x['quiz'])==6, x['id']
    assert all(k in x['rule'] and k in x['task'] for k in need), x['id']
    assert x['level'] in HIGH or all(len(e)==3 for e in x['examples']), x['id']

# pronunciation (IPA) from the CMU dictionary; words it does not know get none
try:
    import cmudict, re
    _d = cmudict.dict()
    IPA = {'AA':'ɑ','AE':'æ','AH':'ʌ','AO':'ɔ','AW':'aʊ','AY':'aɪ','B':'b','CH':'tʃ','D':'d','DH':'ð','EH':'e','ER':'ɜr','EY':'eɪ','F':'f','G':'ɡ','HH':'h','IH':'ɪ','IY':'iː','JH':'dʒ','K':'k','L':'l','M':'m','N':'n','NG':'ŋ','OW':'oʊ','OY':'ɔɪ','P':'p','R':'r','S':'s','SH':'ʃ','T':'t','TH':'θ','UH':'ʊ','UW':'uː','V':'v','W':'w','Y':'j','Z':'z','ZH':'ʒ'}
    def ipa_word(w):
        v = _d.get(w.lower())
        if not v: return None
        ph = v[0]; syl = sum(p[-1].isdigit() for p in ph); out = []; mark = None
        for p in ph:
            base, stress = (p[:-1], p[-1]) if p[-1].isdigit() else (p, '')
            if base == 'AH' and stress == '0': sym = 'ə'
            elif base == 'ER' and stress == '0': sym = 'ər'
            else: sym = IPA.get(base)
            if sym is None: return None
            if stress == '1' and syl > 1:
                i = len(out)
                while i > 0 and not out[i - 1][1]: i -= 1   # back over the consonants of this syllable
                mark = i
            out.append((sym, stress != ''))
        if mark is not None: out.insert(mark, ('ˈ', False))
        return ''.join(x[0] for x in out)
    for w in words:
        parts = [ipa_word(x) for x in re.split(r"[\s/]+", w['w'].replace('(', ' ').replace(')', ' ').strip()) if x]
        if parts and all(parts): w['p'] = ' '.join(parts)
    print('ipa', sum('p' in w for w in words), 'of', len(words))
except ImportError:
    print('cmudict not installed: no pronunciation')

# optional layers: plain-words explanations and "why" explanations
def merged(name):
    # content/<name>.txt plus content/<name>_more.txt (new lessons)
    return [l for f in (f'{name}.txt', f'{name}_more.txt') if (C / f).exists() for l in lines(f)]
for src, dst, parse in (('simple.txt', 'simple', lambda p: (p[0], p[1:4])), ('why.txt', 'why', None)):
    f = C / src
    if not f.exists(): continue
    if parse:
        obj = {}
        for l in merged('simple'):
            p = l.split('|')
            if len(p) == 4: obj[p[0]] = p[1:]
    else:
        obj = {'T': {}, 'L': {}}
        for l in lines(src):
            p = l.split('|')
            if len(p) == 5 and p[0] in obj: obj[p[0]][p[1]] = p[2:]
    (D / f'{dst}.json').write_text(json.dumps(obj, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(dst, len(obj) if parse else {k: len(v) for k, v in obj.items()})

# why the right answer of a lesson quiz item fits: content/why_lessons.txt -> why.json "Q" {"<lesson id>#<i>": [en, ru, kk]}
if (C / 'why_lessons.txt').exists():
    why = json.loads((D / 'why.json').read_text(encoding='utf-8'))
    quiz = {f"{L['id']}#{i}": q['a'] for L in lessons for i, q in enumerate(L['quiz'])}
    why['Q'] = {}
    for l in lines('why_lessons.txt'):
        if l.startswith('#'): continue
        p = l.split('|')
        key = f'{p[0]}#{p[1]}'
        assert len(p) == 6 and all(p), f'why_lessons: bad line {l[:60]}'
        assert quiz.get(key) == p[2], f'why_lessons: {key} answer is {quiz.get(key)!r}, line says {p[2]!r}'
        why['Q'][key] = p[3:]
    missing = len(quiz) - len(why['Q'])
    if missing: print('why_lessons: no explanation for', missing, 'quiz items')
    (D / 'why.json').write_text(json.dumps(why, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('why Q', len(why['Q']))
D.mkdir(parents=True, exist_ok=True)
for name, obj in (('lessons',lessons),('words',words),('dialogs',dialogs),('texts',texts),('test',test),('listen',listen)):
    (D/f'{name}.json').write_text(json.dumps(obj, ensure_ascii=False, separators=(',',':')), encoding='utf-8')
print({'lessons':len(lessons),'words':len(words),'dialogs':len(dialogs),'texts':len(texts),'test':len(test),'listen':len(listen)})


# Resources guide, IELTS tasks and IELTS reading/listening sets (optional files)
def tri(p): return {'en': p[0], 'ru': p[1], 'kk': p[2]}
if (C / 'guide.txt').exists():
    secs = []
    for l in lines('guide.txt'):
        p = l.split('|')
        if p[0] == 'S': secs.append({'id': p[1], 'title': tri(p[2:5]), 'summary': tri(p[5:8]), 'items': [], 'links': []})
        elif p[0] == 'I': next(x for x in secs if x['id'] == p[1])['items'].append({'title': tri(p[2:5]), 'body': tri(p[5:8]), 'min': int(float(p[8] or 0))})
        elif p[0] == 'L': next(x for x in secs if x['id'] == p[1])['links'].append({'name': p[2], 'url': p[3], 'note': tri(p[4:7])})
    (D / 'guide.json').write_text(json.dumps(secs, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); print('guide', len(secs), sum(len(x['items']) for x in secs))
if (C / 'ielts.txt').exists():
    ie = {'sp1': {}, 'sp2': {}, 'sp3': {}, 'w1': {}, 'w2': {}, 'tip': {}, 'cl': {}}
    for l in lines('ielts.txt'):
        p = l.split('|'); k = p[0].lower()
        if k in ('sp1', 'sp2', 'sp3', 'w1', 'w2', 'cl'): ie[k].setdefault(p[1], []).append(tri(p[2:5]))
        elif k == 'tip': ie['tip'].setdefault(p[1], {}).setdefault(p[2], []).append(tri(p[3:6]))
    # Part 3 questions linked to a Part 2 card: sp3l[level][n-1] = [question, ...]
    if (C / 'ielts_sp3link.txt').exists():
        ie['sp3l'] = {}
        for l in lines('ielts_sp3link.txt'):
            p = l.split('|')
            if p[0] != 'L': continue
            lv, n = p[1], int(p[2])
            assert 1 <= n <= len(ie['sp2'].get(lv, [])), f'ielts_sp3link: no SP2 card {lv} {n}'
            cards = ie['sp3l'].setdefault(lv, [[] for _ in ie['sp2'][lv]])
            cards[n - 1].append(tri(p[3:6]))
    # model answers, shown only after the learner's own attempt: model[kind][level][n-1] = [paragraph, ...]
    if (C / 'ielts_models.txt').exists():
        ie['model'] = {'w1': {}, 'w2': {}}
        for l in lines('ielts_models.txt'):
            p = l.split('|')
            if p[0] != 'M': continue
            assert len(p) == 5 and 1 <= int(p[3]) <= len(ie[p[1]].get(p[2], [])), f'ielts_models: no prompt {p[1:4]}'
            arr = ie['model'][p[1]].setdefault(p[2], [None] * len(ie[p[1]][p[2]]))
            arr[int(p[3]) - 1] = [x.strip() for x in p[4].split('¶') if x.strip()]
    # paraphrase trainer items: para = [{level, q, a, wrong, why}]
    if (C / 'paraphrase.txt').exists():
        ie['para'] = []
        for l in lines('paraphrase.txt'):
            p = l.split('|')
            if p[0] != 'P': continue
            assert len(p) == 9 and all(p) and p[1] in LEVELS, f'paraphrase: bad line {l[:60]}'
            ie['para'].append({'level': p[1], 'q': p[2], 'a': p[3], 'wrong': p[4:6], 'why': p[6:9]})
    (D / 'ielts.json').write_text(json.dumps(ie, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); print('ielts', {k: len(d) if isinstance(d, list) else sum(len(v) for v in d.values()) for k, d in ie.items()})
# Item types inside a set (after the passage lines):
#   ? question|right|wrong|wrong[|wrong]       multiple choice (also True/False/Not Given)
#   H: heading|heading|...                     heading list for the set (reading only, more headings than paragraphs)
#   P: 2|heading                               matching headings: paragraph 2 takes this heading from the H: list
#   G: sentence with ____|answer|other answer  completion: at most two words and/or a number, found word for word in the text
# Old files keep their numbered ids (I1..I52), so saved progress keeps its meaning. Sets in ielts_sets_add_*.txt get ids
# from level, kind and title, so new files never shift anyone's ids.
WORD_LIMIT = 2
def set_id(x, extra):
    if not extra: return f'I{x}'
    return 'X-' + extra['kind'] + extra['level'] + '-' + re.sub(r'[^a-z0-9]+', '-', extra['title']['en'].lower()).strip('-')
def gap_ok(ans, body):
    words = [w for w in ans.split() if not re.fullmatch(r'[\d.,:$£%/-]+', w)]
    norm = lambda t: ' ' + re.sub(r'[^a-z0-9$£%.:/ -]+', ' ', t.lower().replace('-', ' ')).replace('. ', ' ').replace(', ', ' ') + ' '
    return len(words) <= WORD_LIMIT and len(ans.split()) <= WORD_LIMIT + 1 and norm(ans).strip() in norm(body).replace('  ', ' ')
if (C / 'ielts_sets.txt').exists():
    sets = []
    old_files = ['ielts_sets.txt', 'ielts_sets_more.txt', 'ielts_sets_c1.txt', 'ielts_sets_c1l.txt']
    src = [(l, False) for f in old_files if (C / f).exists() for l in lines(f)]
    src += [(l, True) for f in sorted(C.glob('ielts_sets_add_*.txt')) for l in lines(f.name)]
    for l, new in src:
        if l[0] == '@' and l[1] in 'RL' and l[2] == '|':
            p = l[1:].split('|'); x = {'kind': p[0], 'level': p[1], 'title': tri(p[2:5]), 'body': '', 'paras': [], 'questions': []}
            x['id'] = set_id(len(sets) + 1, x if new else None); sets.append(x)
        elif l.startswith('? '):
            p = l[2:].split('|'); assert len(p) in (3, 4, 5) and len(set(p[1:])) == len(p) - 1, l
            sets[-1]['questions'].append({'q': p[0], 'a': p[1], 'wrong': p[2:]})
        elif l.startswith('H: '):
            h = l[3:].split('|'); assert len(h) == len(set(h)) >= 4, l; sets[-1]['heads'] = h
        elif l.startswith('P: '):
            n, h = l[3:].split('|'); x = sets[-1]
            assert x['kind'] == 'R' and h in x.get('heads', []) and 1 <= int(n) <= len(x['paras']), (x['title']['en'], l)
            x['questions'].append({'t': 'head', 'p': int(n), 'a': h})
        elif l.startswith('G: '):
            p = l[3:].split('|'); assert len(p) >= 2 and p[0].count('____') == 1, l
            assert gap_ok(p[1], sets[-1]['body']), ('answer must be <= 2 words/number and appear in the text', l)
            sets[-1]['questions'].append({'t': 'gap', 'q': p[0], 'a': p[1], 'alts': p[2:]})
        else: sets[-1]['body'] = (sets[-1]['body'] + ' ' + l).strip(); sets[-1]['paras'].append(l)
    for x in sets:
        heads = [q for q in x['questions'] if q.get('t') == 'head']
        assert len({q['p'] for q in heads}) == len(heads) and len({q['a'] for q in heads}) == len(heads), ('heading used twice', x['title']['en'])
        assert not heads or len(x['heads']) >= len(heads) + 2, ('need at least two extra headings', x['title']['en'])
        if x['kind'] == 'L' or len(x['paras']) < 2: x.pop('paras')
        if not heads: x.pop('heads', None)
    assert all(x['body'] and len(x['questions']) >= 5 for x in sets)
    assert len({x['id'] for x in sets}) == len(sets), 'two sets share an id'
    (D / 'ielts_sets.json').write_text(json.dumps(sets, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('ielts_sets', len(sets), {t: sum(q.get('t', 'mc') == t for x in sets for q in x['questions']) for t in ('mc', 'head', 'gap')})

# self-assessment criteria for Writing and Speaking: @skill|id|title en|ru|kk then b|band|desc en|ru|kk
cr = {}
if (C / 'ielts_criteria.txt').exists():
    for l in lines('ielts_criteria.txt'):
        if l[0] == '@': p = l[1:].split('|'); cr.setdefault(p[0], []).append({'id': p[1], 't': tri(p[2:5]), 'b': {}})
        elif l.startswith('b|'): p = l.split('|'); cr[list(cr)[-1]][-1]['b'][p[1]] = tri(p[2:5])
(D / 'criteria.json').write_text(json.dumps(cr, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); print('criteria', {k: len(v) for k, v in cr.items()})

# list of available recordings (app/audio/<id>.mp3); the id comes from the same hash as js/speech.js clipId
(D / 'audio.json').write_text(json.dumps(sorted(f.stem for f in (R / 'app' / 'audio').glob('*.mp3')) if (R / 'app' / 'audio').exists() else []))
for n, empty in (('guide', '[]'), ('ielts', '{}'), ('ielts_sets', '[]')):
    if not (D / f'{n}.json').exists(): (D / f'{n}.json').write_text(empty)

# new cache version whenever any app file changes, so installed phones get updates
import hashlib, re
h = hashlib.sha256()
for f in sorted((R/'app').rglob('*')):
    if f.is_file() and f.name != 'sw.js': h.update(f.read_bytes())
sw = R/'app'/'sw.js'
sw.write_text(re.sub(r"const VERSION = '[^']*'", f"const VERSION = '{h.hexdigest()[:10]}'", sw.read_text()))
