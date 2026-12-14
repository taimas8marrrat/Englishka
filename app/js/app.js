(() => {
  const C = window.Core, KEY = 'englishka-v1';
  const $app = document.getElementById('app'), $nav = document.getElementById('nav');
  let DB = {}, S, view = { name: 'today' }, run = null, audioUrls = [], lastScreen = '', gained = 0, updateReady = false, version = '';
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICONS = {
    today: svg('M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-6h4v6'),
    library: svg('M5 4h4v16H5zM10.5 4h4v16h-4zM16 5.2l3.8-1 3 15.4-3.8 1z'),
    words: svg('M4 7h13v13H4zM7 4h13v13M7.5 12h6M7.5 15.5h4'),
    speak: svg('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7'),
    me: svg('M4 20V11h4v9M10 20V4h4v16M16 20v-6h4v6')
  };

  const fresh = () => ({ app: 'englishka', v: 1, ui: null, known: null, level: null, from: null, minutes: 60, perWeek: 7, accent: 'en-US', talkBest: 0, recog: [], reviews: [], showTr: false, tone: 'normal', voice: '', weak: [], lastTest: null, moreListening: false, start: null, srs: {}, lessons: {}, finals: {}, mistakes: [], custom: [], days: {}, skill: {}, topic: {}, history: [], res: [], read: {}, xp: 0, why: '', habits: {}, tasks: {}, writings: [] });
  function valid(o) {
    const obj = x => x && typeof x === 'object' && !Array.isArray(x);
    return obj(o) && o.app === 'englishka' && o.v === 1 && obj(o.srs) && obj(o.lessons) && obj(o.finals) && obj(o.days)
      && Array.isArray(o.mistakes) && Array.isArray(o.custom) && C.MINUTES.includes(o.minutes) && [3, 5, 7].includes(o.perWeek) && ['en-US', 'en-GB'].includes(o.accent) && Number.isFinite(o.talkBest) && Array.isArray(o.recog) && o.recog.every(Number.isFinite) && Array.isArray(o.reviews) && o.reviews.every(r => r && typeof r === 'object') && typeof o.showTr === 'boolean' && ['normal', 'calm', 'rude'].includes(o.tone) && typeof o.voice === 'string' && typeof o.moreListening === 'boolean' && Array.isArray(o.weak) && o.weak.every(w => typeof w === 'string') && (o.lastTest === null || (obj(o.lastTest) && obj(o.lastTest.scores) && Array.isArray(o.lastTest.missed) && o.lastTest.missed.every(obj)))
      && obj(o.skill) && obj(o.topic) && obj(o.read) && Object.values(o.skill).every(Array.isArray) && Object.values(o.topic).every(Array.isArray)
      && Array.isArray(o.history) && o.history.every(obj) && Array.isArray(o.res) && o.res.every(obj) && Number.isFinite(o.xp) && typeof o.why === 'string'
      && obj(o.habits) && obj(o.tasks) && Array.isArray(o.writings) && o.writings.every(obj)
      && [null, 'en', 'ru', 'kk'].includes(o.ui) && [null, ...C.LEVELS].includes(o.level) && [undefined, null, ...C.LEVELS].includes(o.from) && [null, 'zero', ...C.LEVELS].includes(o.known);
  }
  // older saves measured time in hours; carry everything over
  const migrate = o => {
    if (o && o.app === 'englishka' && o.minutes === undefined) Object.assign(o, { minutes: ([1, 2, 3].includes(o.hours) ? o.hours : 1) * 60, perWeek: 7, accent: 'en-US', talkBest: 0, recog: [] });
    // fields added later: keep older progress valid
    if (o && o.app === 'englishka') { delete o.hours; o.reviews ??= []; o.showTr ??= false; o.tone ??= 'normal'; o.voice ??= ''; o.weak ??= []; o.lastTest ??= null; o.moreListening ??= false; }
    return o;
  };
  function load() { try { const o = migrate(JSON.parse(localStorage.getItem(KEY))); if (valid(o)) return o; } catch (e) {} return fresh(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  S = load();
  Speech.prefer(S.voice, S.accent);

  const high = () => C.isHigh(S.level);
  const lang = () => (high() ? 'en' : S.ui || 'ru');     // B1 and above: everything in English
  const t = k => I18N.t(k, lang());
  const tx = o => o[lang()] || o.en;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => C.dayStr();
  const dayRec = () => (S.days[today()] ||= { done: {}, newWords: 0 });
  const gain = n => { S.xp += n; gained += n; dayRec().xp = (dayRec().xp || 0) + n; };
  const mark = id => { if (!dayRec().done[id]) gain(10); dayRec().done[id] = true; save(); };
  const btn = (action, label, arg = '', cls = '') => `<button type="button" class="btn ${cls}" data-action="${action}" data-arg="${esc(arg)}">${label}</button>`;
  const card = (html, cls = '') => `<section class="card ${cls}">${html}</section>`;
  const sayBtns = text => `<span class="say">${btn('say', t('play'), text, 'small')}${btn('slow', t('slow'), text, 'small ghost')}</span>`;
  // long explanations stay folded behind a small "?" so the screen shows only the action
  const hint = (body, label = '') => `<details class="hint"><summary><i>?</i>${label}</summary><div>${body}</div></details>`;
  const say = key => {
    const all = EXTRAS.tones[S.tone]?.[key];
    if (!all) return '';
    const p = all[(new Date().getDate() + (view.name === 'quiz' && run ? run.i : 0)) % all.length];
    return tx({ en: p[0], ru: p[1], kk: p[2] });
  };
  const voicePicker = () => {
    const list = Speech.voices();
    return `<h3>${t('voice')}</h3>${list.length > 1 ? `<select data-pick="voice" aria-label="${t('voice')}">${list.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === Speech.current() ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>` : ''}
      ${btn('voiceTest', t('voiceCheck'), '', 'small')}<p class="muted">${t('voiceNote')}</p>`;
  };
  const tonePicker = () => `<h3>${t('tone')}</h3><div class="row">${['normal', 'calm', 'rude'].map(k => btn('tone', t('tone_' + k), k, S.tone === k ? 'primary small' : 'small')).join('')}</div>`;
  const daySteps = () => C.session(S.minutes, dayNumber(), S.moreListening);
  // with extra listening a longer plan needs two recordings, not one
  const listenNeed = () => (S.moreListening && S.minutes >= 45 ? 2 : 1);
  const heardOne = () => { const d = dayRec(); d.listened = (d.listened || 0) + 1; if (d.listened >= listenNeed()) mark('listen'); else save(); };
  const dayComplete = () => { const d = S.days[today()]; return !!d && daySteps().every(s => d.done[s.id]); };
  const allWords = () => DB.words.concat(S.custom);
  // unfinished words of earlier studied levels stay in the queue after a level up; B1 is English only
  const newLevels = () => C.LEVELS.slice(Math.max(C.LEVELS.indexOf(S.from || S.level), high() ? 2 : 0), C.LEVELS.indexOf(S.level) + 1);
  // B1+ learners get English-only cards, so A-level words (translated cards) are left out
  const lifeItems = () => PACKS.flatMap(p => p.items);
  function queue() {
    const prof = C.profile(S.minutes), d = dayRec(), now = today();
    const life = lifeItems();
    const lifeDue = life.filter(w => S.srs[w.id] && S.srs[w.id].due <= now);
    const lifeNew = life.filter(w => !S.srs[w.id]).slice(0, Math.max(0, prof.life - (d.newLife || 0)));
    const words = C.wordQueue(allWords().filter(w => !high() || C.isHigh(w.level) || w.level === 'my'), S.srs, newLevels(), prof.words - d.newWords, now);
    return lifeDue.concat(lifeNew, words);
  }
  const levelLessons = l => DB.lessons.filter(x => x.level === l);
  const ordered = l => levelLessons(l).slice().sort((a, b) => C.isCore(b.id) - C.isCore(a.id) || a.n - b.n);
  const unlockedLesson = id => { const L = DB.lessons.find(x => x.id === id); return L && unlocked(L.level) ? L : null; };
  const weakLesson = () => S.weak.map(unlockedLesson).find(Boolean);
  const nextLesson = () => weakLesson() || ordered(S.level).find(x => !S.lessons[x.id]?.passed);
  const unlocked = l => C.LEVELS.indexOf(l) <= C.LEVELS.indexOf(S.level);
  let timer = null;

  function go(name, extra = {}) { Speech.halt(); audioUrls.forEach(u => URL.revokeObjectURL(u)); audioUrls = []; clearInterval(timer); view = { name, ...extra }; render(); }
  // animate and scroll up only when the screen really changes, not on every redraw
  function screenKey() { return [S.ui ? 1 : 0, S.start ? 1 : 0, S.known, view.name, view.id, view.name === 'quiz' && run ? run.i : ''].join('|'); }
  function showXp() {
    if (!gained) return;
    const el = document.createElement('div');
    el.className = 'xp'; el.textContent = `+${gained} XP`; gained = 0;
    document.body.append(el); setTimeout(() => el.remove(), 1300);
  }

  function render() {
    document.documentElement.lang = lang();
    const onboarding = !S.start;
    $nav.hidden = onboarding;
    const finished = !onboarding && dayComplete() && !dayRec().carded;
    if (finished && view.name === 'today') view = { name: 'day' };
    if (view.name === 'day' && !onboarding) { dayRec().carded = true; save(); }
    const key = screenKey(), moved = key !== lastScreen, top = $app.scrollTop;
    $app.innerHTML = onboarding ? Onboarding() : Views[view.name]();
    if (updateReady && view.name !== 'quiz') $app.insertAdjacentHTML('afterbegin', `<div class="card focus"><p>${t('updateReady')}</p>${btn('reload', t('updateNow'), '', 'primary')}</div>`);
    if (moved) { $app.classList.remove('enter'); void $app.offsetWidth; $app.classList.add('enter'); }
    $app.scrollTop = moved ? 0 : top;
    lastScreen = key;
    if (moved && view.name === 'quiz' && ['placement', 'listening'].includes(run?.kind)) { $app.classList.add('lock'); setTimeout(() => $app.classList.remove('lock'), 350); }
    showXp();
    const inQuiz = view.name === 'quiz' && run && run.i < run.items.length;
    if (finished && view.name !== 'day' && !inQuiz) $app.insertAdjacentHTML('afterbegin', `<div class="card focus"><p>${t('allDone')}</p>${btn('nav', t('openDayCard'), 'day', 'primary')}</div>`);
    $app.insertAdjacentHTML('afterbegin', navigator.onLine ? '' : `<p class="offline" role="status">${t('offlineNow')}</p>`);
    if (!onboarding && view.name === 'lab') showRecordings();
    if (!onboarding && ['share', 'day'].includes(view.name)) showCard();
    $nav.innerHTML = ['today', 'library', 'words', 'speak', 'me'].map(n =>
      `<button type="button" data-action="nav" data-arg="${n}" data-testid="nav-${n}" ${view.name === n ? 'aria-current="page"' : ''}>${ICONS[n]}<span>${t(n)}</span></button>`).join('');
  }

  const STARTER = [
    ['BBC Learning English', 'https://www.bbc.co.uk/learningenglish', 's_bbc'],
    ['British Council LearnEnglish', 'https://learnenglish.britishcouncil.org', 's_bc'],
    ['VOA Learning English', 'https://learningenglish.voanews.com', 's_voa'],
    ['News in Levels', 'https://www.newsinlevels.com', 's_nil'],
    ['YouGlish', 'https://youglish.com', 's_yg'],
    ['Cambridge Dictionary', 'https://dictionary.cambridge.org', 's_cd']
  ];

  /* ---------- onboarding ---------- */
  function Onboarding() {
    if (!S.ui) return `<h1>Englishka</h1><p>Choose a language / Выберите язык / Тілді таңдаңыз</p>
      <div class="stack">${btn('lang', 'Русский', 'ru')}${btn('lang', 'Қазақша', 'kk')}${btn('lang', 'English', 'en')}</div>`;
    if (view.name === 'quiz') return Views.quiz();
    if (view.name === 'result') return Views.result();
    if (view.name === 'listenIntro') return Views.listenIntro();
    if (!S.known) return `<h1>Englishka</h1><p class="lead">${t('welcome')}</p>${hint(t('testHint'))}
      <div class="stack">${btn('test', t('takeTest'), '', 'primary')}${btn('zero', t('beginner'))}</div>`;
    const f = C.forecast(S.known, S.minutes, S.perWeek);
    return `<h1>${t('yourLevel')}: ${S.level}</h1>
      ${timePicker()}
      ${card(`<p>${t('forecast')}</p><p class="big">${f.level}</p>${hint(t('forecastNote'))}`)}
      ${btn('begin', t('start'), '', 'primary huge')}
      ${btn('test', t('retake'), '', 'ghost')}${levelPicker()}`;
  }
  const minutesLabel = m => (m < 90 ? `${m} ${t('min')}` : `${m / 60} ${t('hour')}`);
  const planText = () => {
    const p = C.profile(S.minutes);
    return `<p class="muted">${C.session(S.minutes, 1, S.moreListening).map(b => `${t('p_' + b.id)} ${b.minutes} ${t('min')}`).join(' · ')}</p>
      <p class="muted">${t('newPerDay')}: ${p.words} + ${p.life} ${t('lifePhrases')}</p>`;
  };
  const timePicker = () => `<h2>${t('howMuch')}</h2><div class="row wrap">${C.MINUTES.map(m => btn('minutes', minutesLabel(m), m, S.minutes === m ? 'primary' : '')).join('')}</div>
    <h3>${t('perWeek')}</h3><div class="row">${[3, 5, 7].map(n => btn('perWeek', String(n), n, S.perWeek === n ? 'primary' : '')).join('')}</div>${planText()}`;

  /* ---------- quiz engine (placement, lesson, level test, mistakes, dialog) ---------- */
  const choice = (q, a, wrong, extra = {}) => ({ type: 'choice', q, a, options: C.shuffle([a, ...wrong]), ...extra });
  function startRun(kind, items, meta = {}) { run = { kind, items, i: 0, ok: 0, answered: null, scores: {}, ...meta }; go('quiz'); }

  const lessonChoice = (L, i) => { const q = L.quiz[i]; return choice(q.q, q.a, q.wrong, { ref: [L.id, i], skill: 'grammar', topic: L.id }); };
  const wordItem = (w, pool) => {
    const meaning = x => x.def ? x.def : lang() === 'kk' ? x.kk : lang() === 'ru' ? x.ru : `${x.ru} / ${x.kk}`;
    return choice(meaning(w), w.w, C.shuffle(pool.filter(x => x.w !== w.w && x.level === w.level)).slice(0, 3).map(x => x.w), { skill: 'vocab' });
  };
  // words already studied first; before that, the most frequent words of the current level
  function wordTest(n) {
    const pool = DB.words.filter(w => !high() || C.isHigh(w.level));
    const seen = C.shuffle(pool.filter(w => S.srs[w.id]));
    const rest = C.shuffle(pool.filter(w => !S.srs[w.id] && w.level === S.level).slice(0, 100));
    return seen.concat(rest).slice(0, n).map(w => wordItem(w, pool));
  }
  function weeklyTest() {
    let ls = DB.lessons.filter(L => S.lessons[L.id] || S.topic[L.id]);
    if (!ls.length) ls = ordered(S.level).slice(0, 3);
    const grammar = C.shuffle(ls.flatMap(L => L.quiz.map((q, i) => [L, i]))).slice(0, 15).map(([L, i]) => lessonChoice(L, i));
    return grammar.concat(wordTest(10));
  }
  function lessonItems(L) {
    const items = L.quiz.map((q, i) => lessonChoice(L, i));
    const ex = C.shuffle(L.examples);
    ex.slice(0, 2).forEach(e => items.push({ skill: 'grammar', topic: L.id, type: 'build', a: e.en, hint: lang() !== 'en' ? e[lang()] : '', bank: C.shuffle(e.en.split(' ')), picked: [] }));
    ex.slice(2, 4).forEach(e => items.push({ skill: 'listening', topic: L.id, type: 'dictation', a: e.en }));
    if (!C.isHigh(L.level) && lang() !== 'en') { const e = ex[4]; items.push({ skill: 'grammar', topic: L.id, type: 'translate', a: e.en, hint: e[lang()] }); }
    return items;
  }

  function answer(value) {
    const it = run.items[run.i];
    if (run.answered) return;
    run.answeredCount = (run.answeredCount || 0) + 1;
    const ok = value !== null && C.normalize(value) === C.normalize(it.a);
    run.answered = { ok, value };
    if (['placement', 'listening'].includes(run.kind) && !ok) (run.missed ||= []).push({ q: it.q, a: it.a, value, level: it.level, say: it.say, lesson: it.lesson });
    if (ok) { run.ok++; if (it.level) run.scores[it.level] = (run.scores[it.level] || 0) + 1; }
    C.record(S, it.skill, it.topic, ok); if (ok && !['placement', 'listening'].includes(run.kind)) gain(2); save();
    if (it.ref) {
      const key = it.ref.join('#');
      S.mistakes = S.mistakes.filter(m => m !== key);
      if (!ok) S.mistakes.push(key);
      save();
    }
    if (['placement', 'listening'].includes(run.kind)) return advance();
    render();
  }

  function advance() {
    run.answered = null; run.i++;
    const prev = run.items[run.i - 1];
    const need = { placement: 9, listening: 4 }[run.kind];
    if (need && run.items[run.i] && run.items[run.i].level !== prev.level && (run.scores[prev.level] || 0) < need) run.i = run.items.length;
    if (run.i < run.items.length) { render(); if (run.kind === 'listening') Speech.halt(); return; }
    const pct = Math.round(100 * run.ok / (run.kind === 'placement' ? Math.max(1, run.answeredCount || run.items.length) : run.items.length));
    run.pct = pct;
    if (['lesson', 'final', 'weekly', 'vocab'].includes(run.kind)) S.history = [...S.history, { date: today(), type: run.kind, id: run.id || '', pct }].slice(-60);
    if (run.kind === 'placement') { view = { name: 'listenIntro', grammar: { scores: run.scores, missed: run.missed || [], pct } }; return render(); }
    if (run.kind === 'listening') return finishTest(run.grammar, { scores: run.scores, missed: run.missed || [] });
    if (run.kind === 'lesson') {
      const old = S.lessons[run.id] || {};
      S.lessons[run.id] = { score: Math.max(pct, old.score || 0), passed: old.passed || pct >= 80 };
      if (pct >= 80) { mark('lesson'); S.weak = S.weak.filter(id => id !== run.id); }
    }
    if (run.kind === 'final') {
      mark('lesson');
      if (pct >= 75) {
        S.finals[run.id] = pct;
        const n = C.LEVELS.indexOf(run.id) + 1;
        if (run.id === S.level) { S.known = run.id; if (C.LEVELS[n]) S.level = C.LEVELS[n]; }
      }
    }
    if (run.kind === 'dialog') { heardOne(); if (pct >= 60) (S.read ||= {})[run.id] = true; }
    if (run.kind === 'lesson' && run.pct < 80) save();
    if (run.kind === 'text') { heardOne(); if (pct >= 60) (S.read ||= {})[run.id] = true; }
    save(); render();
  }

  // the course level comes from grammar; listening is reported next to it
  function finishTest(grammar, listening) {
    const r = C.placement(grammar.scores), heard = listening ? C.placement(listening.scores, 4).known : null;
    // the first test sets the course; a retake only proposes, the learner decides
    if (!S.start) { S.known = r.known; S.level = S.from = r.study; }
    S.history = [...S.history, { date: today(), type: 'placement', id: r.study, pct: grammar.pct, listening: heard }].slice(-60);
    save();
    const missed = grammar.missed.concat(listening?.missed || []);
    // lessons with the most mistakes first, easier level first when equal
    const count = {};
    missed.forEach(m => { if (m.lesson) count[m.lesson] = (count[m.lesson] || 0) + 1; });
    S.weak = Object.keys(count).sort((x, y) => count[y] - count[x] || C.LEVELS.indexOf(x.slice(0, 2)) - C.LEVELS.indexOf(y.slice(0, 2)));
    if (heard !== null) S.moreListening = C.LEVELS.indexOf(heard) < C.LEVELS.indexOf(r.known);
    S.lastTest = { scores: grammar.scores, listening: listening && { scores: listening.scores }, heard, missed, known: r.known, study: r.study };
    save();
    view = { name: 'result', ...S.lastTest };
    render();
  }
  function weakBlock(missed) {
    const list = S.weak.map(id => DB.lessons.find(x => x.id === id)).filter(Boolean);
    if (!list.length) return '';
    const n = id => missed.filter(m => m.lesson === id).length;
    const open = list.find(L => S.start && unlocked(L.level));
    return card(`<h2>${t('weakFromTest')}</h2><div class="stack">${list.map(L => {
      const label = `<span>${esc(tx(L.title))}</span><small>${L.level} · ${n(L.id)}</small>`;
      return S.start && unlocked(L.level) ? btn('openWeak', label, L.id, 'item') : `<div class="weakrow">${label}</div>`;
    }).join('')}</div><p class="muted">${t('weakFirst')}</p>${open ? btn('openWeak', t('fixWeak'), open.id, 'primary huge') : ''}`, 'focus');
  }
  function playListening() {
    const it = run.items[run.i];
    if (run.answered || (it.plays || 0) >= 2) return;
    if (Speech.say(it.say, 1)) { it.plays = (it.plays || 0) + 1; render(); } else alert(t('noVoice'));
  }

  function quizView() {
    if (run.i >= run.items.length) {
      const msg = run.kind === 'lesson' ? (run.pct >= 80 ? t('passed') : t('retry')) : run.kind === 'final' && run.pct >= 75 ? t('levelPassed') : '';
      const L = run.kind === 'lesson' && DB.lessons.find(x => x.id === run.id);
      return `<h1>${t('score')}: ${run.pct}%</h1><div class="ring pop" style="--p:${run.pct}"><b>${run.pct}%</b></div><p class="center">${msg}</p><p class="center muted">${say(run.pct >= 80 ? 'passed' : 'retry')}</p>
        ${L ? card(`<p>${esc(tx(L.task))}</p>${btn('task', t('p_speak'), L.id, 'primary')}`) : ''}
        ${btn('nav', t('finish'), ['dialog', 'text'].includes(run.kind) ? 'speak' : 'today')}`;
    }
    const it = run.items[run.i], a = run.answered;
    let body = '';
    if (it.type === 'choice') body = `${run.kind === 'listening' ? `<button type="button" class="btn primary huge" data-action="playListen" ${(it.plays || 0) >= 2 ? 'disabled' : ''}>${t('play')} · ${2 - (it.plays || 0)}</button>` : ''}<p class="question">${esc(it.q)}</p><div class="stack">${it.options.map((o, i) =>
      btn('pick', esc(o), i, a ? (o === it.a ? 'good' : o === a.value ? 'bad' : '') : '')).join('')}
      ${['placement', 'listening'].includes(run.kind) ? btn('skip', t('dontKnow'), '', 'ghost') : ''}</div>${run.kind === 'listening' ? btn('listenSkip', t('listenSkip'), '', 'ghost small') : ''}`;
    if (it.type === 'build') body = `<p>${t('build')}</p><p class="muted">${esc(it.hint)}</p>
      <div class="answerline">${it.picked.map((p, n) => btn('unpick', esc(it.bank[p]), n, 'small')).join('')}</div>
      <div class="row wrap">${it.bank.map((w, n) => it.picked.includes(n) ? '' : btn('word', esc(w), n, 'small')).join('')}</div>
      ${a ? '' : btn('checkBuild', t('check'), '', 'primary')}`;
    if (it.type === 'dictation') body = `<p>${t('dictation')}</p>${sayBtns(it.a)}
      <form data-form="dictation"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false" ${a ? `disabled value="${esc(a.value)}"` : ''}>
      ${a ? '' : `<button class="btn primary">${t('check')}</button>`}</form>`;
    if (it.type === 'translate') body = `<p>${t('translate')}</p><p class="question">${esc(it.hint)}</p>
      <form data-form="dictation"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false" ${a ? `disabled value="${esc(a.value)}"` : ''}>
      ${a ? '' : `<button class="btn primary">${t('check')}</button>`}</form>${a && !a.ok ? btn('accept', t('alsoRight'), '', 'ghost') : ''}`;
    return `<p class="muted">${run.i + 1} / ${run.items.length}</p><progress max="${run.items.length}" value="${run.i}"></progress>
      ${card(body)}${a ? `<p class="feedback ${a.ok ? 'good' : 'bad'}" role="status">${a.ok ? say('right') || t('correct') : t('wrong') + ' ' + esc(it.a)}${!a.ok && say('wrong') ? `<small class="tr">${say('wrong')}</small>` : ''}</p>${btn('advance', t('next'), '', 'primary')}` : ''}
      ${['placement', 'listening'].includes(run.kind) && !S.start ? '' : btn('nav', t('back'), 'today', 'ghost')}`;
  }

  /* ---------- main views ---------- */
  const dayNumber = () => Math.floor((new Date(today() + 'T12:00') - new Date(S.start + 'T12:00')) / 864e5) + 1;
  const hub = () => `<div class="hub">${btn('nav', t('cards'), 'cards')}${btn('nav', t('writing'), 'writing')}${btn('nav', t('talk'), 'talk')}${btn('nav', t('tasksDaily'), 'challenges')}${btn('nav', t('awards'), 'awards')}${btn('nav', t('teacher'), 'teacher')}${btn('nav', t('shareTitle'), 'share')}${btn('nav', t('core'), 'core')}${btn('nav', t('tests'), 'tests')}${btn('nav', t('indicators'), 'me')}${btn('nav', t('resources'), 'res')}</div>`;
  const meter = (name, pct) => `<div class="meter"><span>${name}</span><b>${pct === null ? '—' : pct + '%'}</b><progress max="100" value="${pct || 0}"></progress></div>`;

  function problems() {
    const out = [];
    S.weak.map(unlockedLesson).filter(Boolean).forEach(L => out.push([`${esc(tx(L.title))} (${t('fromTest')})`, btn('lesson', t('open'), L.id, 'small')]));
    const fromIdx = C.LEVELS.indexOf(S.from || S.level);
    // only the levels that can realistically be reached in 90 days count towards the pace
    const goal = Math.max(C.LEVELS.indexOf(S.level), C.LEVELS.indexOf(C.forecast(S.known, S.minutes, S.perWeek).level));
    const course = DB.lessons.filter(L => C.LEVELS.indexOf(L.level) >= fromIdx && C.LEVELS.indexOf(L.level) <= goal);
    const p = C.pace(course.length, course.filter(L => S.lessons[L.id]?.passed).length, dayNumber());
    if (p.behind > 0) out.push([`${t('behind')}: ${p.behind}`, btn('nav', t('open'), 'course', 'small')]);
    const active = C.lastDays(S.days, today());
    if (dayNumber() >= 7 && active < 5) out.push([`${t('rare')}: ${active}/7`, '']);
    const due = DB.words.concat(S.custom).filter(w => S.srs[w.id] && S.srs[w.id].due <= today()).length;
    if (due > 30) out.push([`${t('overdue')}: ${due}`, btn('nav', t('open'), 'words', 'small')]);
    C.SKILLS.forEach(k => { const a = S.skill[k], v = C.accuracy(a); if (a && a.length >= 6 && v < 70) out.push([`${t('sk_' + k)}: ${v}%`, '']); });
    C.weakTopics(S.topic).slice(0, 5).forEach(w => { const L = DB.lessons.find(x => x.id === w.id); if (L) out.push([`${esc(tx(L.title))}: ${w.pct}%`, btn('lesson', t('open'), L.id, 'small')]); });
    return out;
  }

  const taskText = x => ({ en: x[1], ru: x[2], kk: x[3] });
  const dayTask = () => EXTRAS.tasks[(dayNumber() - 1) % EXTRAS.tasks.length];
  const playerBar = () => {
    const r = C.rank(S.xp), from = C.rankStart(r), to = C.rankStart(r + 1);
    return `<div class="meter player"><span>${t('rank')} ${r} · ${S.xp} XP</span><b>${C.streak(S.days, today())} ${t('streak')}</b><progress max="${to - from}" value="${S.xp - from}"></progress></div>`;
  };
  function cheer() {
    const active = Object.keys(S.days).filter(d => Object.values(S.days[d].done || {}).some(Boolean)).sort();
    const last = active[active.length - 1];
    if (S.tone !== 'normal') return say(!last ? 'start' : last < C.addDays(today(), -2) ? 'back' : last === today() ? 'today' : 'go');
    if (!last) return t('cheerStart');
    if (last < C.addDays(today(), -2)) return t('cheerBack');
    if (last === today()) return t('cheerToday');
    return t('cheerGo');
  }
  const myStats = () => ({
    lessons: Object.values(S.lessons).filter(x => x.passed).length, words: Object.keys(S.srs).filter(k => !k.startsWith('f:')).length,
    streak: C.streak(S.days, today()), writings: S.writings.length, tasks: Object.keys(S.tasks).length, finals: Object.keys(S.finals).length
  });
  const formulaQueue = () => {
    const ls = DB.lessons.filter(L => unlocked(L.level) && (!high() || C.isHigh(L.level)) && C.LEVELS.indexOf(L.level) >= C.LEVELS.indexOf(S.from || S.level) - (S.from === S.level ? 1 : 0));
    const due = ls.filter(L => S.srs['f:' + L.id]?.due <= today()), fresh = ls.filter(L => !S.srs['f:' + L.id]).sort((a, b) => (b.level === S.level) - (a.level === S.level) || C.isCore(b.id) - C.isCore(a.id));
    return due.concat(fresh);
  };
  const talkList = () => EXTRAS.talk[S.level];
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  function startTimer(seconds) {
    clearInterval(timer);
    let left = seconds;
    const show = () => { const el = document.getElementById('clock'); if (el) el.textContent = left > 0 ? clock(left) : t('timeUp'); };
    show();
    timer = setInterval(() => { left--; show(); if (left <= 0) { clearInterval(timer); if (seconds >= 60) { mark('speak'); } } }, 1000);
  }
  const back = () => btn('nav', t('back'), 'today', 'ghost');
  const meaningOf = w => {
    if (w.level === 'my') return w.meaning;
    if (w.level === 'life') return high() ? w.def : lang() === 'en' ? `${w.ru} / ${w.kk}` : w[lang()];
    return w.def ? w.def : lang() === 'en' ? `${w.ru} / ${w.kk}` : w[lang()];
  };
  const packPct = p => Math.round(100 * p.items.filter(w => S.srs[w.id]?.box >= 1).length / p.items.length);
  const lifePct = () => Math.round(100 * lifeItems().filter(w => S.srs[w.id]?.box >= 1).length / lifeItems().length);
  const BLOCKS = [['A', ['A1', 'A2'], true], ['B', ['B1', 'B2'], true], ['C', ['C1', 'C2'], false]];
  const lessonList = l => `<div class="stack">${ordered(l).map((x, i) => btn('lesson', `<span>${i + 1}. ${esc(tx(x.title))}</span><span>${C.isCore(x.id) ? '<b class="badge">80/20</b> ' : ''}${S.lessons[x.id]?.passed ? '✓' : ''}</span>`, x.id, 'item')).join('')}</div>`;
  const textBtn = x => btn('text', `<span>${esc(tx(x.title))}</span><small>${S.read?.[x.id] ? '✓ ' : ''}${x.level}</small>`, x.id, 'item');
  const dialogBtn = d => btn('dialog', `<span>${esc(tx(d.title))}</span><small>${S.read?.[d.id] ? '✓ ' : ''}${d.level}</small>`, d.id, 'item');
  const nextFirst = (a, b) => !!S.read?.[a.id] - !!S.read?.[b.id] || (b.level === S.level) - (a.level === S.level);
  // where each step of the session leads
  function stepTarget(id) {
    const L = nextLesson();
    return { review: ['words'], lesson: L ? ['lesson', L.id] : ['library'], listen: ['speak'], speak: ['lab'], write: ['writing'], outside: ['challenges'] }[id];
  }
  const talkRef = level => { const s = C.reference('talk', level); return s < 60 ? `${s} ${t('sec')}` : `${Math.round(s / 6) / 10} ${t('min')}`; };
  const HELPERS = { A1: ['I am ...', 'I like ...', 'I have ...', 'In the morning I ...'], A2: ['Yesterday I ...', 'I am going to ...', 'I think it is ...', 'because ...'],
    B1: ['In my opinion ...', 'I have been ...', 'If I could ...', 'The main reason is ...'], B2: ['On the one hand ...', 'What I mean is ...', 'I would have ...', 'That depends on ...'],
    C1: ['It could be argued that ...', 'Not only ... but also ...', 'That said, ...', 'To put it another way, ...'], C2: ['Much as I agree, ...', 'What it comes down to is ...', 'Be that as it may, ...', 'I would be hard pressed to ...'] };
  // words the learner has met, so they can be reused while speaking
  function helperWords() {
    // short function words are no help as prompts
    const useful = w => w.w.length > 3 && !/^(this|that|these|those|there|here|what|when|where|which|with|from|they|them|their|have|will|would|could|should|your|been|were|does|into|than|then|some|very|just|also|about)$/i.test(w.w);
    const seen = DB.words.filter(w => S.srs[w.id] && useful(w)), pool = seen.length >= 8 ? seen : DB.words.filter(w => w.level === S.level && useful(w)).slice(0, 80);
    return (view.helpers ||= C.shuffle(pool).slice(0, 8).map(w => w.w));
  }
  // which translations to show: the chosen language, or both when the interface is English
  const trText = pair => (!pair ? '' : S.ui === 'ru' ? pair[0] : S.ui === 'kk' ? pair[1] : `${pair[0]} / ${pair[1]}`);
  const trLine = s => (S.showTr && s ? `<p class="muted tr">${esc(s)}</p>` : '');
  const wordTr = w => { const x = DB.words.find(y => y.w === w); return x ? (x.ru ? trText([x.ru, x.kk]) : x.def) : ''; };
  const CRITERIA = ['speaking', 'pronunciation', 'grammar', 'writing'];
  const lastReview = () => S.reviews[0];
  function cardData() {
    const st = myStats(), r = C.rank(S.xp), lv = S.known, t10 = lastReview();
    const und = S.recog.length ? Math.round(10 * S.recog.reduce((a, b) => a + b, 0) / S.recog.length) : null;
    const best = Math.max(0, ...S.writings.map(w => w.text.length));
    const rows = [];
    if (S.talkBest) rows.push([t('m_talk'), `${S.talkBest} ${t('sec')}`]);
    if (best) rows.push([t('m_essay'), `${best} ${t('chars')}`]);
    if (und !== null) rows.push([t('m_phone'), `${und} / 10`]);
    rows.push([`${t('m_ielts')} (${t('estimated')})`, C.reference('ielts', lv)]);
    if (t10) rows.push([`${t('teacher')} (${t10.date})`, `${(CRITERIA.reduce((a, k) => a + t10[k], 0) / 4).toFixed(1)} / 10`]);
    return {
      title: t('shareTitle'), sub: `${t('level')}: ${S.level} · ${t('rank')} ${r} · ${today()}`,
      stats: [[t('xpLabel'), String(S.xp)], [t('streakDays'), String(st.streak)], [t('lessonsDone'), String(st.lessons)], [t('m_words'), String(st.words)]],
      rowsTitle: t('results'), rows, barsTitle: t('lifeTitle'), bars: PACKS.map(p => [tx(p), packPct(p)]),
      badgesTitle: t('badgesOnly'), badges: C.badges(st).filter(b => b.got).map(b => t('b_' + b.id)), note: t('disclaimer')
    };
  }
  function dayData() {
    const d = dayRec(), lv = S.known, i = C.LEVELS.indexOf(lv), next = C.LEVELS[i + 1];
    const can = l => { const c = EXTRAS.cando[l]; return { who: tx({ en: c[0], ru: c[1], kk: c[2] }), what: tx({ en: c[3], ru: c[4], kk: c[5] }) }; };
    const sections = [];
    if (i >= 0) sections.push([`${t('confirmed')} ${lv}: ${can(lv).who}`, `${t('usually')} ${can(lv).what}`]);
    if (next) sections.push([`${t('aimAt')} ${next}: ${can(next).who}`, can(next).what]);
    return {
      title: `${t('day')} ${dayNumber()} — ${t('dayDone')}`, sub: `${t('courseLevel')}: ${S.level} · ${today()}`,
      stats: [[t('streakDays'), String(C.streak(S.days, today()))], [t('xpToday'), `+${d.xp || 0}`], [t('stepsDone'), `${daySteps().length} / ${daySteps().length}`], [t('wordsToday'), String(d.graded || 0)]],
      quote: say('done'), sections, rows: [], bars: [], badges: [], note: t('candoNote')
    };
  }
  let cardBlob = null;
  async function showCard() {
    const canvas = document.createElement('canvas');
    cardBlob = null;
    cardBlob = await ProgressCard.draw(canvas, view.name === 'day' ? dayData() : cardData());
    const box = document.getElementById('cardBox');
    if (!box || !cardBlob) return;
    const url = URL.createObjectURL(cardBlob); audioUrls.push(url);
    box.innerHTML = `<img class="progressCard" src="${url}" alt="${esc(t('shareTitle'))}">`;
  }
  // the course level chosen by hand; the level below it counts as already known
  function setLevel(study, known) {
    const n = C.LEVELS.indexOf(study);
    S.level = study;
    S.known = known || (n === 0 ? 'zero' : C.LEVELS[n - 1]);
    if (!S.start || !S.from || n < C.LEVELS.indexOf(S.from)) S.from = study;
  }
  const levelPicker = () => `<details class="card"><summary>${t('chooseLevel')}</summary><p class="muted">${t('chooseHint')}</p>
    <div class="chips">${C.LEVELS.map(l => btn('setLevel', l, l, S.level === l ? 'primary' : '')).join('')}</div></details>`;
  async function showRecordings() {
    let items = [];
    try { items = await Recordings.list(); } catch (e) {}
    const box = document.getElementById('recList');
    if (!box) return;
    audioUrls.forEach(u => URL.revokeObjectURL(u)); audioUrls = [];
    box.innerHTML = items.length ? items.map(r => { const u = URL.createObjectURL(r.blob); audioUrls.push(u);
      return card(`<p>${esc(r.date)} · ${r.seconds} ${t('sec')} · ${esc(r.topic)}</p><audio controls preload="metadata" src="${u}"></audio>${btn('delRec', t('del'), r.id, 'small ghost')}`); }).join('') : `<p class="muted">${t('noRecs')}</p>`;
  }


  const Views = {
    listenIntro() {
      return `<h1>${t('listenPart')}</h1>${card(`<p>${t('listenIntro')}</p>${hint(t('listenMore'), t('more_info'))}`)}
        ${card(voicePicker())}
        ${btn('listenStart', t('start'), '', 'primary huge')}${btn('listenSkip', t('listenSkip'), '', 'ghost')}`;
    },
    result() {
      const same = view.study === S.level;
      return `<h1>${t('testDone')}</h1>
        ${card(`<p>${t('confirmed')}</p><p class="big">${view.known === 'zero' ? t('belowA1') : view.known}</p><p>${t('courseStarts')}: <b>${view.study}</b></p>`, 'focus')}
        ${card(C.LEVELS.map(l => { const n = view.scores[l];
          const reached = l === C.LEVELS[0] || (view.scores[C.LEVELS[C.LEVELS.indexOf(l) - 1]] || 0) >= 9;
          return `<div class="meter ${!reached ? 'off' : (n || 0) >= 9 ? 'good' : 'bad'}"><span>${l}</span><b>${reached ? `${n || 0} / 12` : '—'}</b><progress max="12" value="${n || 0}"></progress></div>`; }).join('') + `${hint(t('passRule'))}`)}
        ${card(`<p>${t('listenResult')}</p><p class="big">${!view.listening ? t('notTaken') : view.heard === 'zero' ? t('belowA1') : view.heard}</p>${view.listening ? hint(C.LEVELS.filter((l, i) => !i || (view.listening.scores[C.LEVELS[i - 1]] || 0) >= 4).map(l => `${l}: ${view.listening.scores[l] || 0} / 5`).join('<br>'), t('details')) : ''}${S.moreListening ? `<p><b>${t('moreListenNote')}</b></p>` : ''}`)}
        ${weakBlock(view.missed)}
        ${!S.start ? btn('toPlan', t('next'), '', 'primary huge')
          : same ? btn('nav', t('finish'), 'today', 'primary huge')
          : `${btn('setLevel', `${t('applyLevel')} ${view.study}`, view.study, 'primary huge')}${btn('nav', `${t('keepLevel')} ${S.level}`, 'today')}`}
        ${view.missed.length ? `<details class="card"><summary>${t('mistakesShow')} (${view.missed.length})</summary>${view.missed.map(m =>
          `<div class="miss"><small>${esc(m.level)}</small>${m.say ? `<p class="muted">${esc(m.say)}</p>` : ''}<p>${esc(m.q)}</p><p class="bad">${t('yours')}: ${m.value === null ? t('dontKnow') : esc(m.value)}</p><p class="good">${t('rightIs')}: ${esc(m.a)}</p>${S.start && unlockedLesson(m.lesson) ? btn('openWeak', t('openLesson'), m.lesson, 'small') : ''}</div>`).join('')}</details>` : ''}
        ${card(`<p><b>${t('grammarOnly')}</b></p>${hint(t('grammarOnlyMore'), t('more_info'))}<a class="btn" href="https://www.efset.org" target="_blank" rel="noopener">${t('efset')}</a>`)}
        ${levelPicker()}`;
    },
    day() {
      return `<h1>${t('dayDone')}</h1><p class="lead">${say('done') || t('allDone')}</p><div id="cardBox"></div>
        <div class="row">${btn('saveCard', t('savePhoto'), '', 'primary')}${navigator.share ? btn('shareCard', t('shareBtn')) : ''}</div>
        ${btn('nav', t('finish'), 'today', 'ghost')}`;
    },
    library() {
      return `<h1>${t('library')}</h1>${hint(t('libraryHint'))}` + BLOCKS.map(([id, lv, focus]) => {
        const ls = DB.lessons.filter(x => lv.includes(x.level)), done = ls.filter(x => S.lessons[x.id]?.passed).length;
        const tn = DB.texts.filter(x => lv.includes(x.level)).length, dn = DB.dialogs.filter(x => lv.includes(x.level)).length;
        return `<button type="button" class="shelf shelf-${id.toLowerCase()} ${focus ? 'focusShelf' : ''}" data-action="shelf" data-arg="${id}">
          <span class="shelfName">${lv.join('–')}</span>${focus ? `<b class="badge">${t('mainFocus')}</b>` : ''}${lv.includes(S.level) ? `<b class="badge">${t('youHere')}</b>` : ''}
          <span>${t('l_' + id)}</span><small>${ls.length} ${t('lessonsN')} · ${tn} ${t('textsN')} · ${dn} ${t('dialogsN')}</small><progress max="${ls.length}" value="${done}"></progress></button>`;
      }).join('') + `<h2>${t('lifeTitle')}</h2><div class="stack">${PACKS.map(p => btn('pack', `<span>${esc(tx(p))}</span><small>${packPct(p)}%</small>`, p.id, 'item')).join('')}</div>`;
    },
    shelf() {
      const [, lv] = BLOCKS.find(b => b[0] === view.id);
      return `${btn('nav', t('back'), 'library', 'ghost')}<h1>${lv.join('–')}</h1>` + lv.map(l => `<h2>${l}</h2>` + (unlocked(l)
        ? `${lessonList(l)}<h3>${t('texts')}</h3><div class="stack">${DB.texts.filter(x => x.level === l).map(textBtn).join('')}</div>
           <h3>${t('dialogs')}</h3><div class="stack">${DB.dialogs.filter(x => x.level === l).map(dialogBtn).join('')}</div>`
        : `<p class="muted">${t('lockedAt')} ${l}</p>`)).join('');
    },
    pack() {
      const p = PACKS.find(x => x.id === view.id);
      return `${btn('nav', t('back'), 'library', 'ghost')}<h1>${esc(tx(p))}</h1>${meter(t('canName'), packPct(p))}${hint(t('packHint'))}` +
        p.items.map(w => card(`<p class="en"><b>${esc(w.w)}</b>${S.srs[w.id]?.box >= 1 ? ' ✓' : ''}</p>${sayBtns(w.w)}
          <details><summary>${t('meaning')}</summary><p>${esc(meaningOf(w))}</p></details>`)).join('');
    },
    more() {
      const pr = problems();
      return `${back()}<h1>${t('more')}</h1>${playerBar()}
        ${card(`<h3>${t('todayTask')}</h3><p>${esc(tx(taskText(dayTask())))}</p>${S.tasks[dayTask()[0]] === today() ? '<p class="check">✓</p>' : btn('taskDone', t('markDone'), dayTask()[0], 'primary')}`)}
        ${pr.length ? card(`<h3>${t('weak')}</h3><p>${pr[0][0]}</p>${pr[0][1]}`, 'warn') : ''}
        ${hub()}${btn('nav', t('course'), 'course')}
        ${S.mistakes.length ? btn('mistakes', `${t('mistakes')} (${S.mistakes.length})`) : ''}`;
    },
    lab() {
      const list = talkList(), q = list[(view.i || 0) % list.length];
      const example = DB.lessons.filter(x => x.level === S.level)[(view.i || 0) % 8].examples[0].en;
      const standalone = navigator.standalone === true;
      return `${btn('nav', t('back'), 'speak', 'ghost')}<h1>${t('lab')}</h1>
        <label class="switch"><input type="checkbox" data-toggle="showTr" ${S.showTr ? 'checked' : ''}> ${t('showTr')}</label>
        ${card(`<p class="question en">${esc(q)}</p>${trLine(trText(EXTRAS.talkTr[S.level][(view.i || 0) % list.length]))}${sayBtns(q)}${btn('nextQ', t('next'))}
          <p class="muted">${t('starters')}</p><div class="row wrap">${HELPERS[S.level].map((h, i) => btn('say', esc(h) + (S.showTr ? `<small class="tr">${esc(trText(EXTRAS.startersTr[S.level][i]))}</small>` : ''), h, 'small ghost')).join('')}</div>
          <p class="muted">${t('helperWords')}</p><div class="row wrap">${helperWords().map(w => btn('say', esc(w) + (S.showTr ? `<small class="tr">${esc(wordTr(w))}</small>` : ''), w, 'small')).join('')}</div>`, 'focus')}
        ${card(`<h2>${t('recordTitle')}</h2>${hint(t('recordHint'))}${btn('rec', t('record'), '', 'primary')}<div id="playback"></div>`, 'recorder')}
        ${card(`<h2>${t('recoTitle')}</h2>${hint(t('recoNet'), t('needNet'))}${standalone ? `${hint(t('recoIos'))}` : ''}
          <div class="row">${[['en-US', 'American'], ['en-GB', 'British']].map(([k, n]) => btn('accent', n, k, S.accent === k ? 'primary' : '')).join('')}</div>
          <p class="muted">${t('sayThis')}</p><p class="question en" id="target">${esc(example)}</p>${sayBtns(example)}
          <div class="row wrap">${btn('recoPhrase', t('checkPhrase'), example, 'primary')}${btn('recoFree', t('speakFree'))}</div><p id="heard" class="en" aria-live="polite"></p>`)}
        <h2>${t('myRecs')}</h2><div id="recList"></div>`;
    },
    teacher() {
      const opts = `<option value="">—</option>` + Array.from({ length: 10 }, (_, i) => `<option>${i + 1}</option>`).join('');
      return `${back()}<h1>${t('teacher')}</h1>${hint(t('teacherHint'))}
        <form data-form="review" class="card"><label>${t('teacherName')}<input name="who" required maxlength="40"></label>
          ${CRITERIA.map(k => `<label>${t('cr_' + k)} (1–10)<select name="${k}" required>${opts}</select></label>`).join('')}
          <label>${t('teacherLevel')}<select name="level"><option value="">—</option>${C.LEVELS.map(l => `<option>${l}</option>`).join('')}</select></label>
          <label>${t('comment')}<textarea name="note" rows="3" maxlength="400"></textarea></label><button class="btn primary">${t('save')}</button></form>
        ${S.reviews.map(r => card(`<p><b>${esc(r.date)} · ${esc(r.who)}</b>${r.level ? ' · ' + esc(r.level) : ''}</p>${CRITERIA.map(k => meter(t('cr_' + k), Number(r[k]) * 10)).join('')}
          ${r.note ? `<p class="note">${esc(r.note)}</p>` : ''}${btn('delReview', t('del'), r.id, 'small ghost')}`)).join('')}`;
    },
    share() {
      return `${back()}<h1>${t('shareTitle')}</h1>${hint(t('shareHint'))}<div class="row wrap">${btn('saveCard', t('savePhoto'), '', 'primary')}${navigator.share ? btn('shareCard', t('shareBtn')) : ''}</div><div id="cardBox"></div>`;
    },
    skills() {
      const lv = S.known, sim = view.sim || S.minutes, months = view.months || 1;
      const next = C.LEVELS[C.LEVELS.indexOf(lv) + 1];
      const src = measured => `<small class="muted">${measured ? t('measured') : t('estimated')}</small>`;
      const metric = (title, value, measured, target) => card(`<h3>${title}</h3><p class="big">${value}</p>${src(measured)}${target ? `<p class="muted">${t('atLevel')} ${next}: ${target}</p>` : ''}`, 'metric');
      const best = Math.max(0, ...S.writings.map(w => w.text.length));
      const und = S.recog.length ? Math.round(10 * S.recog.reduce((a, b) => a + b, 0) / S.recog.length) : null;
      const pr = C.project(S.known, sim, S.perWeek, months);
      // a projection cannot promise more material than the app holds
      const fromIdx = C.LEVELS.indexOf(S.from || S.level);
      pr.lessons = Math.min(pr.lessons, DB.lessons.filter(L => C.LEVELS.indexOf(L.level) >= fromIdx && !S.lessons[L.id]?.passed).length);
      pr.words = Math.min(pr.words, DB.words.filter(w => C.LEVELS.indexOf(w.level) >= fromIdx && !S.srs[w.id]).length);
      const total = lifeItems().length, now = lifePct(), then = Math.min(100, Math.round(now + 100 * pr.life / total));
      const rv = lastReview(), teacherSrc = `<small class="muted">${t('byTeacher')}</small>`;
      const rated = (title, value, target) => card(`<h3>${title}</h3><p class="big">${value}</p>${teacherSrc}${target ? `<p class="muted">${t('atLevel')} ${next}: ${target}</p>` : ''}`, 'metric');
      return `${back()}<h1>${t('skills')}</h1><p>${t('level')}: ${S.level}</p>${btn('nav', t('shareTitle'), 'share', 'primary huge')}
        ${card(`<h3>${t('teacher')}</h3>${rv ? `<p>${esc(rv.who)} · ${esc(rv.date)}</p>${CRITERIA.map(k => meter(t('cr_' + k), Number(rv[k]) * 10)).join('')}` : `<p class="muted">${t('noReview')}</p>`}${btn('nav', t('addReview'), 'teacher', 'small')}`)}
        ${metric(t('m_talk'), S.talkBest ? `${S.talkBest} ${t('sec')}` : talkRef(lv), !!S.talkBest, next && talkRef(next))}
        ${metric(t('m_essay'), `${best || C.reference('chars', lv)} ${t('chars')}`, !!best, next && `${C.reference('chars', next)} ${t('chars')}`)}
        ${rv ? rated(t('m_und'), `${Number(rv.pronunciation)} / 10`, next && `${C.reference('understood', next)} / 10`)
          : metric(t('m_und'), `${und ?? C.reference('understood', lv)} / 10`, und !== null, next && `${C.reference('understood', next)} / 10`)}
        ${rv && rv.level ? rated(t('m_ielts'), C.reference('ielts', rv.level), next && C.reference('ielts', next))
          : metric(t('m_ielts'), C.reference('ielts', lv), false, next && C.reference('ielts', next))}
        ${metric(t('m_words'), String(Object.keys(S.srs).filter(k => !k.startsWith('f:')).length), true)}
        ${card(`<h2>${t('lifeTitle')}</h2>${PACKS.map(p => meter(esc(tx(p)), packPct(p))).join('')}${btn('nav', t('open'), 'library', 'small')}`)}
        ${card(`<h2>${t('ifTitle')}</h2><p class="muted">${t('ifMinutes')}</p><div class="row wrap">${C.MINUTES.map(m => btn('sim', minutesLabel(m), m, sim === m ? 'primary' : 'small')).join('')}</div>
          <p class="muted">${t('ifMonths')}</p><div class="row">${[1, 3, 6].map(m => btn('months', String(m), m, months === m ? 'primary' : '')).join('')}</div>
          <ul class="projection"><li>${t('r_days')}: ${pr.studyDays} (${pr.hours} ${t('hour')})</li><li>${t('r_words')}: +${pr.words}</li><li>${t('r_lessons')}: ${pr.lessons}</li>
          <li>${t('r_life')}: ${now}% → <b>${then}%</b></li><li>${t('r_level')}: <b>${pr.level}</b></li><li>${t('m_ielts')}: <b>${pr.level === '<A1' ? '—' : C.reference('ielts', pr.level)}</b></li></ul>
          ${hint(t('ifNote'))}${sim !== S.minutes ? btn('minutes', `${t('makePlan')}: ${minutesLabel(sim)}`, sim, 'primary') : ''}`, 'focus')}
        <div class="disclaimer">${hint(t('disclaimer'), t('approx'))}</div>`;
    },
    cards() {
      const q = formulaQueue(), L = q[0];
      const body = !L ? card(t('doneWords')) : `<button type="button" class="flip ${view.shown ? 'open' : ''}" data-action="reveal">
          ${view.shown ? `<span class="formula">${esc(L.formula)}</span><span>${esc(tx(L.rule))}</span><span class="en">${esc(L.examples[0].en)}</span>` : `<span class="big">${esc(tx(L.title))}</span><small>${L.level} · ${t('tapCard')}</small>`}
        </button>${view.shown ? `<div class="row">${btn('gradeF', t('forgot'), 0, 'bad')}${btn('gradeF', t('knew'), 1, 'good')}</div>` : ''}`;
      return `${back()}<h1>${t('cards')}</h1>${btn('nav', t('wordCards'), 'words')}<h2>${t('formulaCards')} <small>${q.length}</small></h2>${body}`;
    },
    writing() {
      const prompts = EXTRAS.writing[S.level], p = view.p || 0, r = view.result;
      return `${back()}<h1>${t('writing')}</h1>${hint(t('writingHint'))}
        <div class="stack">${prompts.map((x, i) => btn('prompt', esc(x), i, i === p ? 'primary item' : 'item')).join('')}</div>
        <form data-form="writing" class="card"><p class="en"><b>${esc(prompts[p])}</b></p><textarea name="text" rows="9" maxlength="5000" lang="en">${esc(view.text || '')}</textarea>
          <button class="btn primary">${t('check')}</button></form>
        ${r ? card(`<h3>${r.words} / ${r.minWords} ${t('wordsCount')}</h3><p>${t('linkersUsed')}: ${r.linkers.length ? esc(r.linkers.join(', ')) : '—'}</p>
          ${r.issues.length ? `<ul>${r.issues.map(i => `<li>${t('w_' + i.code)}${i.sample ? ` <b>${esc(i.sample)}</b>` : ''}</li>`).join('')}</ul>` : `<p class="feedback good">${t('noIssues')}</p>`}
          ${hint(t('checkLimit'))}
          <ul><li>${t('sc1')}</li><li>${t('sc2')}</li><li>${t('sc3')}</li></ul>
          ${btn('copyAi', t('copyAi'), '', 'primary')}<div id="copied"></div>`) : ''}
        ${S.writings.length ? `<h2>${t('myTexts')}</h2>` + S.writings.slice(0, 10).map(w => `<details class="card"><summary>${esc(w.date)} · ${esc(w.prompt)}</summary><p class="note">${esc(w.text)}</p></details>`).join('') : ''}`;
    },
    talk() {
      const q = talkList()[(view.i || 0) % talkList().length];
      return `${back()}<h1>${t('talk')}</h1>
        ${card(`<p class="question en">${esc(q)}</p>${sayBtns(q)}${btn('nextQ', t('next'))}`, 'focus')}
        ${card(`<h2>${t('selfTalk')}</h2>${hint(t('selfHint'))}<div class="row wrap">${btn('timer', t('oneMin'), 60)}${btn('timer', t('threeMin'), 180)}</div>`)}
        ${card(`<h2>${t('partner')}</h2>${hint(t('partnerHint'))}<ol><li>${t('pt1')}</li><li>${t('pt2')}</li><li>${t('pt3')}</li></ol>${btn('timer', t('fiveMin'), 300)}`)}
        <p class="big" id="clock" role="timer"></p>${recorder()}`;
    },
    challenges() {
      return `${back()}<h1>${t('tasksDaily')}</h1><h2>${t('habits')}</h2>${card(EXTRAS.habits.map(h => btn('habit', `<span>${esc(tx(taskText(h)))}</span><span>${S.habits[h[0]] ? '✓' : ''}</span>`, h[0], 'item')).join(''), 'stack')}
        <h2>${t('tasksAll')}</h2>${EXTRAS.tasks.map(x => card(`<p>${esc(tx(taskText(x)))}</p>${S.tasks[x[0]] === today() ? '<p class="check">✓</p>' : btn('taskDone', t('markDone'), x[0], 'small')}`)).join('')}`;
    },
    awards() {
      return `${back()}<h1>${t('awards')}</h1>${playerBar()}${hint(t('freezeNote'))}
        <div class="hub">${C.badges(myStats()).map(b => `<div class="card badgecard ${b.got ? 'got' : ''}">${b.got ? '✓ ' : ''}${t('b_' + b.id)}</div>`).join('')}</div>
        <form data-form="why" class="card"><label>${t('whyAsk')}<textarea name="why" rows="3" maxlength="300">${esc(S.why)}</textarea></label><button class="btn primary">${t('save')}</button></form>`;
    },
    core() {
      return `${btn('nav', t('back'), 'today', 'ghost')}<h1>${t('core')}</h1>${hint(t('coreIntro'))}
        ${card(`<ol><li>${t('k1')}</li><li>${t('k2')}</li><li>${t('k3')}</li></ol>`, 'focus')}
        <h2>${t('keyTopics')}</h2>` + C.LEVELS.filter(unlocked).reverse().map(l => `<h3>${l}</h3>` + ordered(l).filter(L => C.isCore(L.id)).map(L => {
          const v = C.accuracy(S.topic[L.id]);
          return `<details class="card"><summary>${esc(tx(L.title))}${v === null ? '' : ` · ${v}%`}</summary><p>${esc(tx(L.rule))}</p><p class="formula">${esc(L.formula)}</p><p class="en">${esc(L.examples[0].en)}</p>${btn('lesson', t('open'), L.id, 'small')}</details>`;
        }).join('')).join('');
    },
    tests() {
      const last = S.history.slice(-10).reverse();
      const name = h => h.type === 'lesson' || h.type === 'final' ? (() => { const L = DB.lessons.find(x => x.id === h.id); return L ? esc(tx(L.title)) : `${t('levelTest')} ${esc(h.id)}`; })()
        : h.type === 'placement' ? `${t('takeTest')}: ${esc(h.id)}` : t(h.type === 'weekly' ? 'weekly' : 'vocabTest');
      const ready = levelLessons(S.level).every(x => S.lessons[x.id]?.passed);
      return `${btn('nav', t('back'), 'today', 'ghost')}<h1>${t('tests')}</h1>
        ${card(`<h3>${t('weekly')}</h3><p>${t('weeklyHint')}</p>${btn('weekly', t('start'), '', 'primary')}`)}
        ${card(`<h3>${t('vocabTest')}</h3><p>${t('vocabHint')}</p>${btn('vocab', t('start'), '', 'primary')}`)}
        ${card(`<h3>${t('levelTest')} ${S.level}</h3><p>${t('levelHint')}</p>${ready ? btn('final', t('start'), S.level, 'primary') : ''}`)}
        ${card(`<h3>${t('takeTest')}</h3><p>${t('retakeHint')}</p>${btn('test', t('start'))}`)}
        <h2>${t('history')}</h2>${last.length ? card(`<ul>${last.map(h => `<li>${esc(h.date)} · ${name(h)} · <b>${Number(h.pct) || 0}%</b></li>`).join('')}</ul>`) : `<p class="muted">${t('noData')}</p>`}`;
    },
    res() {
      const types = ['site', 'channel', 'video', 'text', 'other'];
      const shown = S.res.filter(r => !view.type || r.type === view.type);
      const link = (url, title) => { const u = C.safeUrl(url); return u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>` : esc(title); };
      return `${btn('nav', t('back'), 'today', 'ghost')}<h1>${t('resources')}</h1>${hint(t('resHint'))}
        <form data-form="res" class="card"><label>${t('title')}<input name="title" required maxlength="100"></label>
          <label>${t('link')}<input name="url" inputmode="url" autocapitalize="off" maxlength="500" placeholder="https://"></label>
          <label>${t('kind')}<select name="type">${types.map(k => `<option value="${k}">${t('r_' + k)}</option>`).join('')}</select></label>
          <label>${t('note')}<textarea name="note" rows="3" maxlength="2000"></textarea></label><button class="btn primary">${t('add')}</button></form>
        <div class="row wrap">${['', ...types].map(k => btn('filter', t(k ? 'r_' + k : 'all'), k, (view.type || '') === k ? 'primary small' : 'small')).join('')}</div>
        ${shown.map(r => card(`<h3>${link(r.url, r.title)}</h3><p class="muted">${types.includes(r.type) ? t('r_' + r.type) : ''}</p>${r.note ? `<p class="note">${esc(r.note)}</p>` : ''}${btn('delRes', t('del'), r.id, 'small ghost')}`)).join('')}
        <h2>${t('starter')}</h2>${card(`<ul>${STARTER.map(([n, u, k]) => `<li>${link(u, n)}<br><span class="muted">${t(k)}</span></li>`).join('')}</ul>`)}`;
    },
    quiz: quizView,
    today() {
      const d = dayRec(), dayNo = dayNumber(), steps = daySteps();
      const at = steps.findIndex(s => !d.done[s.id]), step = steps[at];
      const month = C.project(S.known, S.minutes, S.perWeek, 1), now = lifePct(), then = Math.min(100, Math.round(now + 100 * month.life / lifeItems().length));
      return `<h1>${t('day')} ${dayNo} <small>/ 90</small></h1><p class="muted">${S.level} · ${C.streak(S.days, today())} ${t('streak')} · ${minutesLabel(S.minutes)}</p>
        ${card(`<div class="ring" style="--p:${Math.round(100 * steps.filter(s => d.done[s.id]).length / steps.length)}"><b>${steps.filter(s => d.done[s.id]).length}/${steps.length}</b></div><ol class="steps">${steps.map((s, i) => `<li class="${d.done[s.id] ? 'is-done' : i === at ? 'current' : ''}">${d.done[s.id] ? '✓ ' : ''}${t('p_' + s.id)} <small>${s.minutes} ${t('min')}</small>${s.id === 'listen' && S.moreListening && !d.done[s.id] ? `<br><small>${t('boosted')}${listenNeed() > 1 ? ` · ${d.listened || 0}/${listenNeed()} ${t('recordings')}` : ''}</small>` : ''}${s.id === 'lesson' && !d.done[s.id] && weakLesson() ? `<br><small>${esc(tx(weakLesson().title))} · ${t('fromTest')}</small>` : ''}</li>`).join('')}</ol>
          ${step ? `${btn('startStep', at === 0 ? t('startSession') : `${t('continueS')}: ${t('p_' + step.id)}`, step.id, 'primary huge')}${btn('done', t('skipDone'), step.id, 'ghost small')}`
            : `<p class="feedback good">${t('allDone')}</p>${btn('nav', t('openDayCard'), 'day', 'primary')}`}`, 'focus')}
        ${card(`<p>${cheer()}</p>${btn('toneNext', `${t('tone')}: ${t('tone_' + S.tone)}`, '', 'ghost small')}<br>${S.why ? `<p class="muted">${t('myWhy')}: ${esc(S.why)}</p>` : btn('nav', t('whyAsk'), 'awards', 'ghost small')}`)}
        ${card(`<p>${t('r_life')}: <b>${now}%</b></p><p class="muted">${t('inMonth')}: ${then}%</p>${btn('nav', t('skills'), 'skills')}`)}
        <div class="hub">${btn('nav', t('library'), 'library')}${btn('nav', t('more'), 'more')}</div>`;
    },
    course() {
      return `<h1>${t('course')}</h1>${hub()}${hint(t('coreNote'))}` + C.LEVELS.map(l => {
        const ls = levelLessons(l), done = ls.filter(x => S.lessons[x.id]?.passed).length;
        return `<h2>${l} <small>${done}/${ls.length}</small></h2>` + (unlocked(l)
          ? `<div class="stack">${ordered(l).map((x, i) => btn('lesson', `<span>${i + 1}. ${esc(tx(x.title))}</span><span>${C.isCore(x.id) ? '<b class="badge">80/20</b> ' : ''}${S.lessons[x.id]?.passed ? '✓' : ''}</span>`, x.id, 'item')).join('')}
             ${done === ls.length ? btn('final', t('levelTest') + (S.finals[l] ? ` ✓ ${S.finals[l]}%` : ''), l, 'primary') : ''}</div>`
          : `<p class="muted">—</p>`);
      }).join('');
    },
    lesson() {
      const L = DB.lessons.find(x => x.id === view.id);
      return `${view.back === 'result' ? btn('reviewTest', t('back'), '', 'ghost') : btn('nav', t('back'), 'course', 'ghost')}<h1>${esc(tx(L.title))}</h1>
        ${card(`<h2>${t('rule')}</h2><p>${esc(tx(L.rule))}</p><p class="formula">${esc(L.formula)}</p>`)}
        <h2>${t('examples')}</h2>${L.examples.map(e => card(`<p class="en">${esc(e.en)}</p>${sayBtns(e.en)}
          ${lang() !== 'en' ? `<details><summary>${t('showTr')}</summary><p>${esc(e[lang()])}</p></details>` : ''}`)).join('')}
        ${btn('quizLesson', t('exercises'), L.id, 'primary')}`;
    },
    words() {
      const q = queue();
      const learned = Object.entries(S.srs).filter(([k, c]) => !k.startsWith('f:') && c.box >= 3).length;
      const head = `<h1>${t('words')}</h1>${btn('nav', t('formulaCards'), 'cards')}<p class="muted">${learned} ${t('learned')} · ${q.length}</p>`;
      const w = q[0];
      let body;
      if (!w) body = card(t('doneWords'));
      else {
        const c = S.srs[w.id], produce = c && c.box >= 2;
        const meaning = meaningOf(w);
        if (produce) body = card(`<p class="question">${esc(meaning)}</p><p>${t('typeWord')}</p>
          ${view.shown ? `<p class="feedback ${view.ok ? 'good' : 'bad'}">${view.ok ? t('correct') : t('wrong') + ' ' + esc(w.w)}</p>${sayBtns(w.w)}${btn('grade', t('next'), view.ok ? 1 : 0, 'primary')}`
            : `<form data-form="word"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary">${t('check')}</button></form>`}`);
        else body = card(`<p class="question">${esc(w.w)}</p>${sayBtns(w.w)}
          ${view.shown ? `<p class="big">${esc(meaning)}</p>${w.ex ? `<p>${esc(w.ex)}</p>${sayBtns(w.ex)}` : ''}<div class="row">${btn('grade', t('forgot'), 0, 'bad')}${btn('grade', t('knew'), 1, 'good')}</div>`
            : btn('reveal', t('reveal'), '', 'primary')}`);
      }
      return head + body + `<details class="card"><summary>${t('addWord')}</summary><form data-form="add">
        <label>${t('word')}<input name="w" required maxlength="60"></label><label>${t('meaning')}<input name="m" required maxlength="160"></label><button class="btn">${t('add')}</button></form></details>`;
    },
    speak() {
      const ls = DB.lessons.filter(x => unlocked(x.level) && x.level === S.level);
      const ds = DB.dialogs.filter(x => unlocked(x.level)).sort(nextFirst), readList = DB.texts.filter(x => unlocked(x.level)).sort(nextFirst);
      // a short list: the next recordings to do, the rest on request
      const short = list => (view.all ? list : list.slice(0, 5));
      return `<h1>${t('speak')}</h1>${btn('nav', t('lab'), 'lab', 'primary huge')}${hint(t('speakHow'))}
        <h2>${t('texts')}</h2><div class="stack">${short(readList).map(textBtn).join('')}</div>
        <h2>${t('dialogs')}</h2><div class="stack">${short(ds).map(dialogBtn).join('')}</div>
        ${view.all ? '' : btn('showAll', `${t('showAll')} (${readList.length + ds.length})`, '', 'ghost')}
        <h2>${t('shadow')} / ${t('tasks')}</h2><div class="stack">${ls.map(x => btn('task', esc(tx(x.title)), x.id, 'item')).join('')}</div>
        <details class="card"><summary>${t('why')}</summary><ul>${['w1', 'w2', 'w3', 'w4', 'w5'].map(k => `<li>${t(k)}</li>`).join('')}</ul></details>`;
    },
    text() {
      const x = DB.texts.find(y => y.id === view.id);
      return `${btn('nav', t('back'), 'speak', 'ghost')}<h1>${esc(tx(x.title))}</h1>${hint(t('listenFirst'))}
        ${btn('say', t('play'), x.body, 'primary')} ${btn('slow', t('slow'), x.body, 'ghost')}
        <details class="card"><summary>${t('text')}</summary><p class="en">${esc(x.body)}</p></details>
        ${btn('textQuiz', t('check'), x.id, 'primary')}`;
    },
    dialog() {
      const d = DB.dialogs.find(x => x.id === view.id);
      return `${btn('nav', t('back'), 'speak', 'ghost')}<h1>${esc(tx(d.title))}</h1>
        ${btn('say', t('play'), d.lines.join(' '), 'primary')}
        <details class="card"><summary>${t('text')}</summary>${d.lines.map(x => `<p class="en">${esc(x)}</p>${sayBtns(x)}`).join('')}</details>
        ${recorder()}${btn('dialogQuiz', t('check'), d.id, 'primary')}`;
    },
    task() {
      const L = DB.lessons.find(x => x.id === view.id);
      return `${btn('nav', t('back'), 'speak', 'ghost')}<h1>${esc(tx(L.title))}</h1>
        <h2>${t('shadow')}</h2>${L.examples.map(e => card(`<p class="en">${esc(e.en)}</p>${sayBtns(e.en)}`)).join('')}
        ${card(`<h2>${t('tasks')}</h2><p>${esc(tx(L.task))}</p>`)}${recorder()}
        <form data-form="self" class="card">${['c1', 'c2', 'c3'].map(k => `<label class="tick"><input type="checkbox" name="${k}"> ${t(k)}</label>`).join('')}<button class="btn primary">${t('finish')}</button></form>`;
    },
    me() {
      const passed = Object.values(S.lessons).filter(x => x.passed).length;
      const f = C.forecast(S.known, S.minutes, S.perWeek);
      const learned = Object.entries(S.srs).filter(([k, c]) => !k.startsWith('f:') && c.box >= 3).length;
      const pr = problems();
      return `<h1>${t('me')}</h1>${btn('nav', t('skills'), 'skills', 'primary huge')}
        ${card(`<h2>${t('current')}</h2>${C.SKILLS.map(k => meter(t('sk_' + k), C.accuracy(S.skill[k]))).join('')}
          ${hint(t('currentNote'))}<p>${t('learned')}: ${learned} · ${t('week')}: ${C.lastDays(S.days, today())}/7</p>`)}
        ${S.lastTest ? btn('reviewTest', t('reviewLast')) : ''}
        ${card(`<h2>${t('weak')}</h2>${pr.length ? `<ul class="weaklist">${pr.map(([a, b]) => `<li>${a} ${b}</li>`).join('')}</ul>` : `<p>${t('noWeak')}</p>`}`)}
        ${hub()}
        ${card(`<h2>${t('stats')}</h2><p>${t('lessonsDone')}: ${passed}/${DB.lessons.length}</p><p>${t('words')}: ${Object.keys(S.srs).filter(k => !k.startsWith('f:')).length}/${allWords().length}</p>
          <p>${C.streak(S.days, today())} ${t('streak')}</p><p>${t('forecast')}: <b>${f.level}</b></p>${hint(t('forecastNote'))}`)}
        <details class="card"><summary>${t('install')}</summary><p>${t('installIos')}</p><p>${t('installAndroid')}</p><p class="muted">${t('installNote')}</p></details>
        <details class="card"><summary>${t('netTitle')}</summary><p><b>${t('netOffline')}</b></p><p>${t('netOfflineList')}</p><p><b>${t('netOnline')}</b></p><p>${t('netOnlineList')}</p></details>
        ${card(`<h2>${t('yourLevel')}: ${S.level}</h2>${btn('test', t('retake'))}${levelPicker()}`)}
        ${card(`<h2>${t('settings')}</h2>${voicePicker()}<label class="switch"><input type="checkbox" data-toggle="moreListening" ${S.moreListening ? 'checked' : ''}> ${t('moreListenToggle')}</label>${tonePicker()}${timePicker()}
          ${!high() ? `<p>${t('language')}</p><div class="row">${[['ru', 'Русский'], ['kk', 'Қазақша'], ['en', 'English']].map(([k, n]) => btn('lang', n, k, S.ui === k ? 'primary' : '')).join('')}</div>` : ''}
          <div class="stack">${btn('export', t('exportP'))}<label class="btn file">${t('importP')}<input type="file" accept=".json,application/json" data-file="import" hidden></label>${btn('reset', t('reset'), '', 'bad')}</div>`)}
        <p class="muted">${t('about')}</p><p class="muted">${t('version')}: ${version}</p>`;
    }
  };
  const recorder = () => `<div class="card recorder">${btn('rec', t('record'), '', 'primary')}<div id="playback"></div></div>`;

  /* ---------- actions ---------- */
  const actions = {
    nav: a => go(a),
    lang: a => { S.ui = a; save(); render(); },
    zero: () => { S.known = 'zero'; S.level = S.from = 'A1'; save(); render(); },
    test: () => startRun('placement', DB.test.map(q => choice(q.q, q.a, q.wrong, { level: q.level, lesson: q.lesson }))),
    minutes: a => { S.minutes = Number(a); view.sim = null; save(); render(); },
    perWeek: a => { S.perWeek = Number(a); save(); render(); },
    shelf: a => go('shelf', { id: a }),
    pack: a => go('pack', { id: a }),
    startStep: a => go(...[stepTarget(a)].map(([n, id]) => [n, id ? { id } : {}])[0]),
    sim: a => { view.sim = Number(a); render(); },
    months: a => { view.months = Number(a); render(); },
    accent: a => { S.accent = a; S.voice = ''; Speech.prefer('', a); save(); render(); },
    recoPhrase: a => listen(a),
    recoFree: () => listen(null),
    toPlan: () => go('today'),
    listenStart: () => startRun('listening', DB.listen.map(q => choice(q.q, q.a, q.wrong, { level: q.level, say: q.say, skill: 'listening' })), { grammar: view.grammar }),
    listenSkip: () => { Speech.halt(); finishTest(view.name === 'quiz' ? run.grammar : view.grammar, null); },
    playListen: playListening,
    tone: a => { S.tone = a; save(); render(); },
    toneNext: () => { const l = ['normal', 'calm', 'rude']; S.tone = l[(l.indexOf(S.tone) + 1) % 3]; save(); render(); },
    reload: () => location.reload(),
    setLevel: a => { const fromTest = view.name === 'result' && a === view.study; setLevel(a, fromTest ? view.known : null); save(); go('today'); },
    delReview: a => { if (confirm(t('del') + '?')) { S.reviews = S.reviews.filter(r => r.id !== a); save(); render(); } },
    saveCard: () => {
      if (!cardBlob) return;
      const link = document.createElement('a'), url = URL.createObjectURL(cardBlob);
      link.href = url; link.download = `englishka-progress-${today()}.png`; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    },
    shareCard: async () => {
      if (!cardBlob) return;
      const file = new File([cardBlob], `englishka-progress-${today()}.png`, { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch (e) {} }
      else actions.saveCard();
    },
    delRec: async a => { if (confirm(t('del') + '?')) { await Recordings.remove(Number(a)); showRecordings(); } },
    begin: () => { S.start = today(); save(); navigator.storage?.persist?.(); go('today'); },
    lesson: a => go('lesson', { id: a }),
    openWeak: a => go('lesson', { id: a, back: 'result' }),
    reviewTest: () => go('result', S.lastTest),
    voiceTest: () => speakText('Hello! This is how I sound. She goes to work by bus every day.', 1),
    weekly: () => startRun('weekly', weeklyTest()),
    vocab: () => startRun('vocab', wordTest(20)),
    filter: a => { view.type = a; render(); },
    delRes: a => { if (confirm(t('del') + '?')) { S.res = S.res.filter(r => r.id !== a); save(); render(); } },
    quizLesson: a => startRun('lesson', lessonItems(DB.lessons.find(x => x.id === a)), { id: a }),
    final: a => startRun('final', C.shuffle(levelLessons(a).flatMap(L => L.quiz.map((q, i) => [L, i]))).slice(0, 25).map(([L, i]) => lessonChoice(L, i)), { id: a }),
    mistakes: () => {
      const items = S.mistakes.slice(0, 15).map(k => { const [id, i] = k.split('#'); const q = DB.lessons.find(x => x.id === id)?.quiz[i]; return q && lessonChoice(DB.lessons.find(x => x.id === id), Number(i)); }).filter(Boolean);
      if (items.length) startRun('mistakes', items);
    },
    pick: a => answer(run.items[run.i].options[a]),
    skip: () => answer(null),
    advance,
    accept: () => { const it = run.items[run.i]; if (!run.answered || run.answered.ok) return; run.answered.ok = true; run.ok++; C.record(S, it.skill, it.topic, true); save(); render(); },
    word: a => { if (!run.answered) { run.items[run.i].picked.push(Number(a)); render(); } },
    unpick: a => { if (!run.answered) { run.items[run.i].picked.splice(Number(a), 1); render(); } },
    checkBuild: () => { const it = run.items[run.i]; answer(it.picked.map(n => it.bank[n]).join(' ')); },
    say: a => speakText(a, 1),
    slow: a => speakText(a, .65),
    done: a => { mark(a); render(); },
    reveal: () => { view.shown = true; render(); },
    gradeF: a => {
      const L = formulaQueue()[0]; if (!L) return;
      S.srs['f:' + L.id] = C.srsAnswer(S.srs['f:' + L.id], a === '1', today()); gain(a === '1' ? 2 : 1); save();
      // a missed card goes to the back of the deck
      if (a !== '1') DB.lessons.push(...DB.lessons.splice(DB.lessons.indexOf(L), 1));
      view = { name: 'cards' }; render();
    },
    prompt: a => { view = { name: 'writing', p: Number(a) }; render(); },
    copyAi: async () => {
      const msg = `I am learning English (level ${S.level}). Task: ${EXTRAS.writing[S.level][view.p || 0]}\nCorrect my text, explain each mistake briefly and give my CEFR level.\n\n${view.text}`;
      const box = document.getElementById('copied');
      try { await navigator.clipboard.writeText(msg); box.textContent = t('copied'); }
      catch (e) { box.innerHTML = `<textarea rows="6" readonly>${esc(msg)}</textarea>`; }
    },
    nextQ: () => { view.i = (view.i || 0) + 1; Speech.halt(); clearInterval(timer); render(); },
    timer: a => startTimer(Number(a)),
    habit: a => { if (S.habits[a]) delete S.habits[a]; else { S.habits[a] = today(); gain(20); } save(); render(); },
    taskDone: a => { if (S.tasks[a] !== today()) { S.tasks[a] = today(); gain(20); dayRec().done.outside = true; save(); } render(); },
    grade: a => {
      const w = queue()[0]; if (!w) return;
      if (!S.srs[w.id]) w.level === 'life' ? (dayRec().newLife = (dayRec().newLife || 0) + 1) : dayRec().newWords++;
      dayRec().graded = (dayRec().graded || 0) + 1;
      S.srs[w.id] = C.srsAnswer(S.srs[w.id], a === '1', today());
      C.record(S, 'vocab', null, a === '1'); gain(a === '1' ? 2 : 1);
      // a missed word goes to the end of the queue
      if (a !== '1' && w.level !== 'life') { const list = w.level === 'my' ? S.custom : DB.words; list.push(...list.splice(list.indexOf(w), 1)); }
      view = { name: 'words' };
      if (!queue().length || dayRec().graded >= C.profile(S.minutes).blocks.review * 4) mark('review'); else save();
      render();
    },
    showAll: () => { view.all = true; render(); },
    text: a => go('text', { id: a }),
    textQuiz: a => startRun('text', DB.texts.find(x => x.id === a).questions.map(q => choice(q.q, q.a, q.wrong, { skill: 'reading' })), { id: a }),
    dialog: a => go('dialog', { id: a }),
    dialogQuiz: a => { const q = DB.dialogs.find(x => x.id === a).question; startRun('dialog', [choice(q.q, q.a, q.wrong, { skill: 'listening' })]); },
    task: a => go('task', { id: a }),
    rec: async (a, el) => {
      const topic = view.name === 'lab' ? talkList()[(view.i || 0) % talkList().length] : t(view.name === 'dialog' ? 'dialogs' : 'tasks');
      try {
        const recording = await Speech.toggle(async ({ blob, seconds, longest }) => {
          el.textContent = t('record');
          const box = document.getElementById('playback'), url = URL.createObjectURL(blob);
          audioUrls.push(url);
          if (box) box.innerHTML = `<p>${t('mine')} · ${seconds} ${t('sec')}${longest ? ` · ${t('longest')}: ${longest} ${t('sec')}` : ''}</p><audio controls src="${url}"></audio>`;
          if (longest) S.talkBest = Math.max(S.talkBest, longest);
          if (seconds >= 10 && view.name === 'lab') mark('speak'); else save();
          try { await Recordings.add({ id: Date.now(), date: today(), topic, seconds, blob }); } catch (e) { if (box) box.insertAdjacentHTML('beforeend', `<p>${t('notSaved')}</p>`); }
          if (view.name === 'lab') showRecordings();
        });
        el.textContent = recording ? t('stop') : t('record');
      } catch (e) { document.getElementById('playback').textContent = t('noMic'); }
    },
    export: () => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
      link.download = `englishka-${today()}.json`; link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    },
    reset: () => { if (confirm(t('sure'))) { S = fresh(); save(); go('today'); } }
  };
  function listen(target) {
    const box = document.getElementById('heard');
    if (!navigator.onLine) box.textContent = t('recoOffline');
    else box.textContent = t('listening');
    Speech.recognise(S.accent, {
      onText: s => { box.textContent = s; },
      onEnd: s => {
        if (!s) { box.textContent = t('recoNothing'); return; }
        if (!target) { box.textContent = `${s} (${s.split(/\s+/).length} ${t('wordsCount')})`; return; }
        const m = C.matchWords(target, s);
        S.recog = [...S.recog, m].slice(-20); C.record(S, 'speaking', null, m >= .8); if (m >= .8) mark('speak'); else save();
        box.textContent = `${s} — ${t('understood')}: ${Math.round(m * 10)} / 10`;
      },
      onError: code => { box.textContent = t(code === 'not-allowed' ? 'noMic' : code === 'unsupported' ? 'recoNone' : !navigator.onLine || code === 'network' ? 'recoOffline' : 'recoFail'); }
    });
  }
  function speakText(text, rate) { if (!Speech.say(text, rate)) alert(t('noVoice')); }

  const forms = {
    dictation: f => { const v = f.v.value.trim(); if (v) answer(v); },
    word: f => { const w = queue()[0]; const v = f.v.value.trim(); if (!v) return; view.shown = true; view.ok = C.normalize(v) === C.normalize(w.w); render(); },
    add: f => { const w = f.w.value.trim(), m = f.m.value.trim(); if (!w || !m) return; S.custom.push({ id: 'my:' + Date.now(), level: 'my', w, meaning: m }); save(); render(); },
    self: f => { ['c1', 'c2', 'c3'].forEach(k => C.record(S, 'speaking', null, f[k].checked)); mark('speak'); go('today'); },
    writing: f => {
      const text = f.text.value.trim(); if (!text) return;
      const prompt = EXTRAS.writing[S.level][view.p || 0];
      view.text = text; view.result = C.checkWriting(text, S.level);
      if (view.result.words >= view.result.minWords) {
        const i = S.writings.findIndex(w => w.date === today() && w.prompt === prompt);
        if (i >= 0) S.writings.splice(i, 1); else gain(15);
        S.writings = [{ date: today(), prompt, text }, ...S.writings].slice(0, 30); mark('write');
      }
      render();
    },
    review: f => {
      const who = f.who.value.trim();
      const scores = Object.fromEntries(CRITERIA.map(k => [k, Number(f[k].value)]));
      if (!who || Object.values(scores).some(v => !(v >= 1 && v <= 10))) return;
      const level = C.LEVELS.includes(f.level.value) ? f.level.value : '';
      S.reviews = [{ id: 't' + Date.now(), date: today(), who, ...scores, level, note: f.note.value.trim() }, ...S.reviews].slice(0, 30);
      save(); render();
    },
    why: f => { S.why = f.why.value.trim(); save(); go('today'); },
    res: f => {
      const title = f.title.value.trim(), url = C.safeUrl(f.url.value), note = f.note.value.trim();
      if (!title) return;
      if (url === null) return alert(t('badUrl'));
      S.res.unshift({ id: 'r' + Date.now(), type: f.type.value, title, url, note }); save(); render();
    }
  };

  document.addEventListener('click', e => { const el = e.target.closest('[data-action]'); if (el) actions[el.dataset.action]?.(el.dataset.arg, el); });
  document.addEventListener('submit', e => { e.preventDefault(); forms[e.target.dataset.form]?.(e.target.elements); });
  document.addEventListener('change', async e => {
    if (e.target.dataset.pick === 'voice') { S.voice = e.target.value; Speech.prefer(S.voice, S.accent); save(); actions.voiceTest(); return; }
    if (['showTr', 'moreListening'].includes(e.target.dataset.toggle)) { S[e.target.dataset.toggle] = e.target.checked; save(); render(); return; }
    if (e.target.dataset.file !== 'import' || !e.target.files[0]) return;
    try { const o = migrate(JSON.parse(await e.target.files[0].text())); if (!valid(o)) throw 0; S = o; Speech.prefer(S.voice, S.accent); save(); go('today'); }
    catch (err) { alert(t('badFile')); }
  });

  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('focusout', () => setTimeout(() => window.scrollTo(0, 0), 50));
  // phones deliver the voice list late
  Speech.onVoices(() => { if (DB.test && ['me', 'listenIntro'].includes(view.name)) render(); });
  window.addEventListener('online', () => { if (DB.test && view.name !== 'quiz') render(); });
  window.addEventListener('offline', () => { if (DB.test && view.name !== 'quiz') render(); });

  Promise.all(['lessons', 'words', 'dialogs', 'texts', 'test', 'listen'].map(n => fetch(`data/${n}.json`).then(r => { if (!r.ok) throw new Error(n); return r.json(); }).then(j => DB[n] = j)))
    .then(render)
    .catch(() => { $app.innerHTML = '<p>Could not load the lessons. Open the app once with internet, then it works offline.</p>'; });
  if ('serviceWorker' in navigator) {
    const hadOld = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadOld) { updateReady = true; if (DB.test && view.name !== 'quiz') render(); } });
    navigator.serviceWorker.ready.then(() => caches.keys()).then(ks => { version = (ks.find(k => k.startsWith('englishka-')) || '').slice(10); }).catch(() => {});
  }
})();
