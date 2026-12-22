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
    me: svg('M4 20V11h4v9M10 20V4h4v16M16 20v-6h4v6'),
    shield: svg('M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z'),
    flame: svg('M12 3c.5 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z'),
    listening: svg('M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z'),
    reading: svg('M4 5.5C6 4 9 4 12 6c3-2 6-2 8-.5V19c-2-1.5-5-1.5-8 .5-3-2-6-2-8-.5z M12 6v13.5'),
    writing: svg('M4 20l1-4L16 5l3 3L8 19zM14 7l3 3'),
    speaking: svg('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7'),
    gear: svg('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'),
    text: svg('M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7'),
    dialog: svg('M4 5h12v9H9l-4 3v-3H4zM18 9h2v9h-1v2l-3-2h-5v-2'),
    lesson: svg('M4 5.5C6 4 9 4 12 6c3-2 6-2 8-.5V19c-2-1.5-5-1.5-8 .5-3-2-6-2-8-.5z M12 6v13.5')
  };

  const fresh = () => ({ app: 'englishka', v: 1, ui: null, known: null, level: null, from: null, minutes: 60, perWeek: 7, accent: 'en-US', talkBest: 0, recog: [], reviews: [], showTr: false, tone: 'normal', voice: '', weak: [], lastTest: null, moreListening: false, goal: { target: 6.5, date: null, set: false }, bandLog: [], skillMin: {}, diagDone: false, mock: null, mocks: [], start: null, srs: {}, lessons: {}, finals: {}, mistakes: [], custom: [], days: {}, skill: {}, topic: {}, history: [], res: [], read: {}, xp: 0, why: '', habits: {}, tasks: {}, writings: [], errlog: [], mockTimer: false, tester: {}, cue: '' });
  function valid(o) {
    const obj = x => x && typeof x === 'object' && !Array.isArray(x);
    return obj(o) && o.app === 'englishka' && o.v === 1 && obj(o.srs) && obj(o.lessons) && obj(o.finals) && obj(o.days)
      && Array.isArray(o.mistakes) && Array.isArray(o.custom) && C.MINUTES.includes(o.minutes) && Number.isInteger(o.perWeek) && o.perWeek >= 1 && o.perWeek <= 7 && ['en-US', 'en-GB'].includes(o.accent) && Number.isFinite(o.talkBest) && Array.isArray(o.recog) && o.recog.every(Number.isFinite) && Array.isArray(o.reviews) && o.reviews.every(r => r && typeof r === 'object') && typeof o.showTr === 'boolean' && ['normal', 'calm', 'rude'].includes(o.tone) && typeof o.voice === 'string' && typeof o.moreListening === 'boolean' && Array.isArray(o.weak) && o.weak.every(w => typeof w === 'string') && (o.lastTest === null || (obj(o.lastTest) && obj(o.lastTest.scores) && Array.isArray(o.lastTest.missed) && o.lastTest.missed.every(obj)))
      && obj(o.skill) && obj(o.topic) && obj(o.read) && Object.values(o.skill).every(Array.isArray) && Object.values(o.topic).every(Array.isArray)
      && Array.isArray(o.history) && o.history.every(obj) && Array.isArray(o.res) && o.res.every(obj) && Number.isFinite(o.xp) && typeof o.why === 'string'
      && obj(o.habits) && obj(o.tasks) && Array.isArray(o.writings) && o.writings.every(obj)
      && [null, 'en', 'ru', 'kk'].includes(o.ui) && [null, ...C.LEVELS].includes(o.level) && [undefined, null, ...C.LEVELS].includes(o.from) && [null, 'zero', ...C.LEVELS].includes(o.known);
  }
  // older saves measured time in hours; carry everything over
  const migrate = o => {
    if (o && o.app === 'englishka' && o.minutes === undefined) Object.assign(o, { minutes: ([1, 2, 3].includes(o.hours) ? o.hours : 1) * 60, perWeek: 7, accent: 'en-US', talkBest: 0, recog: [] });
    // fields added later: keep older progress valid
    if (o && o.app === 'englishka') { delete o.hours; o.reviews ??= []; o.showTr ??= false; o.tone ??= 'normal'; o.voice ??= ''; if (!['uk', 'own'].includes(o.char)) o.char = 'uk'; o.weak ??= []; o.lastTest ??= null; o.moreListening ??= false; o.speed ??= 'normal'; o.goal ??= { target: 6.5, date: null, set: !!o.start }; o.bandLog ??= []; o.skillMin ??= {}; o.diagDone ??= !!o.start; o.mock ??= null; o.mocks ??= []; o.char ??= 'uk'; o.simple ??= false; o.logic ??= false; o.wmode ??= 'mix'; o.petSeen ??= ''; o.errlog ??= []; o.mockTimer ??= false; o.tester ??= {}; o.cue ??= ''; o.snap ??= {}; o.ret ??= []; o.duo ??= null; o.repairAt ??= ''; o.enHigh ??= true; }
    return o;
  };
  function load() { try { const o = migrate(JSON.parse(localStorage.getItem(KEY))); if (valid(o)) return o; } catch (e) {} return fresh(); }
  // one small snapshot a day, so 'a month ago' can be compared with now (words known for sure and 'I can' skills cannot be rebuilt later)
  function snapshot() {
    if (!S.start || !DB.lessons) return;
    S.snap[C.dayStr()] = { s: C.solidCount(S.srs), c: C.canDo(S.lessons, S.srs).filter(x => x.state === 'done' || x.state === 'solid').length };
    const keys = Object.keys(S.snap).sort(); keys.slice(0, Math.max(0, keys.length - 400)).forEach(k => delete S.snap[k]);
  }
  function save() {
    try { snapshot(); } catch (e) {}   // a failed snapshot must never stop the progress itself from being saved
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }

  S = migrate(load());
  Speech.prefer(S.voice, S.accent); Speech.setStyle(S.char);

  const high = () => C.isHigh(S.level);
  const lang = () => (high() && S.enHigh !== false ? 'en' : S.ui || 'ru');     // B1 and above: English by default, the learner can switch back
  const t = k => I18N.t(k, lang());
  const tx = o => o[lang()] || o.en;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => C.dayStr();
  const dayRec = () => (S.days[today()] ||= { done: {}, newWords: 0 });
  const gain = n => { S.xp += n; gained += n; dayRec().xp = (dayRec().xp || 0) + n; };
  const ALIAS = { listen: 'listening', speak: 'speaking', write: 'writing' };
  const mark = id => { if (!dayRec().done[id]) gain(10); dayRec().done[id] = true; if (ALIAS[id]) dayRec().done[ALIAS[id]] = true; repairCheck(); save(); };
  // a broken streak comes back when today's plan is finished; progress itself is never lost
  const repairList = () => (S.start ? C.repairable(S.days, today(), S.repairAt) : []);
  function repairCheck() {
    const miss = repairList();
    if (!miss.length || !dayComplete()) return;
    miss.forEach(d => { (S.days[d] ||= { done: {}, newWords: 0 }).fixed = true; });
    S.repairAt = today(); dayRec().repaired = true;
  }
  /* IELTS goal: band estimates, minutes per skill and the plan of the day */
  const bandInfo = () => C.bandsOf(S.bandLog, S.known || 'A1');
  const bandNums = () => Object.fromEntries(C.IELTS_SKILLS.map(k => [k, bandInfo()[k].band]));
  const logBand = (skill, band, src, lv) => { S.bandLog = [...S.bandLog, { d: today(), skill, band, src, ...(lv ? { lv } : {}) }].slice(-80); save(); };
  const logMin = (skill, m) => { const r = (S.skillMin[today()] ||= {}); r[skill] = (r[skill] || 0) + m; save(); };
  const doneMin7 = () => { const o = {}; for (let i = 0; i < 7; i++) { const r = S.skillMin[C.addDays(today(), -i)] || {}; for (const k in r) o[k] = (o[k] || 0) + r[k]; } return o; };
  const resetPlan = () => { if (S.start && S.days[today()]) delete S.days[today()].plan; save(); };
  const KK_MONTHS = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'];
  const fmtMonth = d => { const x = new Date(d + 'T12:00:00'); return lang() === 'kk' ? `${x.getFullYear()} ${KK_MONTHS[x.getMonth()]}` : x.toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'en-GB', { month: 'long', year: 'numeric' }).replace(/\s*г\.$/, ''); };
  // month pill for the goal picker: short month on top, year below
  const monPill = d => { const x = new Date(d + 'T12:00:00'), m = lang() === 'kk' ? KK_MONTHS[x.getMonth()] : x.toLocaleDateString(lang() === 'ru' ? 'ru-RU' : 'en-GB', { month: 'short' }).replace('.', '');
    return `<span>${m}</span><small>${x.getFullYear()}</small>`; };
  const monthEnd = (y, m) => C.dayStr(new Date(y, m + 1, 0, 12));   // last day of month m (0-based), the goal means 'during that month'
  const inMonthsDate = n => { const d = new Date(today() + 'T12:00:00'); d.setMonth(d.getMonth() + Number(n)); return C.dayStr(d); };
  const fill = (k, o) => Object.entries(o).reduce((a, [x, v]) => a.replace('{' + x + '}', v), t(k));
  const stepName = id => (id === 'review' ? t('p_review') : id === 'lesson' ? t('p_lesson') : id === 'mock' ? t('mockTitle') : t('it_' + id));
  const strat = () => C.strategy(S.goal, bandNums(), S, today());
  let flow = null;   // set while a mock exam is running
  const btn = (action, label, arg = '', cls = '') => `<button type="button" class="btn ${cls}" data-action="${action}" data-arg="${esc(arg)}">${label}</button>`;
  const card = (html, cls = '') => `<section class="card ${cls}">${html}</section>`;
  const sayBtns = text => `<span class="say">${btn('say', t('play'), text, 'small')}${btn('slow', t('slow'), text, 'small ghost')}</span>`;
  // long explanations stay folded behind a small "?" so the screen shows only the action
  const hint = (body, label = '') => `<details class="hint"><summary><i>?</i>${label}</summary><div>${body}</div></details>`;
  // late at night the finished day suggests stopping: sleep helps memory, the app never rewards studying instead of sleeping
  // the mock guess: half a band below the target up to half above
  const predBands = () => { const out = []; for (let b = Math.max(3, S.goal.target - 1.5); b <= Math.min(9, S.goal.target + 0.5); b += 0.5) out.push(b); return out; };
  // guess vs result, said without judging: close, higher than the result, or lower
  const calib = (guess, got, near) => t(Math.abs(guess - got) <= near ? 'calNear' : guess > got ? 'calHigh' : 'calLow');
  // an if-then plan ties study to something the learner already does every day; 'no' hides the card for good
  const CUES = ['tea', 'road', 'lunch', 'dinner', 'bed'];
  const cueCard = () => !S.start || S.cue === 'no' ? '' : S.cue ? `<p class="muted center">${fill('cueMine', { cue: t('cue_' + S.cue) })} ${btn('cue', t('cueChange'), '', 'ghost small')}</p>`
    : card(`<h3>${t('cueTitle')}</h3><p class="muted">${t('cueHint')}</p><div class="chips c1">${CUES.map(k => btn('cue', t('cue_' + k), k, 'small')).join('')}</div>${btn('cue', t('cueNo'), 'no', 'ghost small')}`);
  // B1+ is English only, but a learner can still peek at the rule or the explanation in the language they chose at the start
  const nativeHint = obj => { const k = S.ui; return high() && lang() === 'en' && obj && ['ru', 'kk'].includes(k) && obj[k] ? `<details class="hint l1"><summary><i>?</i>${k === 'kk' ? 'Қазақша' : 'По-русски'}</summary><div>${esc(obj[k])}</div></details>` : ''; };
  // a model answer only after the learner's own attempt: compare, do not memorise
  const modelCard = (part, lv) => { const list = DB.ielts?.[part]?.[lv] || [], m = DB.ielts?.model?.[part]?.[lv]?.[(view.i || 0) % (list.length || 1)];
    return m ? `<details class="card model"><summary>${t('modelTitle')}</summary><p class="muted">${t('modelHint')}</p>${m.map(x => `<p class="en">${esc(x)}</p>`).join('')}</details>` : ''; };
  // paraphrase trainer: same meaning in other words vs near misses, up to the learner's level
  const paraItems = () => { const top = Math.max(1, C.LEVELS.indexOf(S.level)); return C.shuffle((DB.ielts?.para || []).filter(x => C.LEVELS.indexOf(x.level) <= top)).slice(0, 10)
    .map(x => choice(x.q, x.a, x.wrong, { skill: 'reading', why: x.why, lead: t('paraQ') })); };
  const paraCard = () => (DB.ielts?.para?.length ? card(`<h3>${t('paraTitle')}</h3><p>${t('paraHint')}</p>${btn('para', t('start'), '', 'primary')}`) : '');
  const isLate = () => { const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); return m >= 22 * 60 + 30 || m < 5 * 60; };
  const lateNote = () => (isLate() ? `<p class="nudge calm">${t('lateNote')}</p>` : '');
  const say = key => {
    // after three misses in a row a joke stops being funny: the plain message only
    if (key === 'wrong' && run?.wrong >= 3) return '';
    const all = EXTRAS.tones[S.tone]?.[key];
    if (!all) return '';
    const p = all[(new Date().getDate() + (view.name === 'quiz' && run ? run.i : 0)) % all.length];
    return tx({ en: p[0], ru: p[1], kk: p[2] });
  };
  const voicePicker = () => {
    const list = Speech.voices();
    return `<details class="card"><summary>${t('ownVoice')}</summary><h3>${t('voice')}</h3>${list.length > 1 ? `<select data-pick="voice" aria-label="${t('voice')}">${list.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === Speech.current() ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>` : ''}
      ${btn('voiceTest', t('voiceCheck'), '', 'small')}</details>`;
  };
  /* offline voices: download every clip into the same cache the service worker reads from */
  const AUDIO_MB = 39, AUDIO_CACHE = 'audio-clips';
  let audioRun = false, installEvt = null;
  const installCard = (plan) => !installEvt || (plan && localStorage.getItem('englishka-install-hide')) ? ''
    : card(`<h3>${t('installBtn')}</h3><p class="muted">${t('installWhy')}</p>${btn('install', t('installBtn'), '', 'primary')}${plan ? btn('installLater', t('installLater'), '', 'ghost small') : ''}`);
  // the Android APK (android/, js/native.js) carries all voices; on the site an Android visitor is offered that APK
  const NATIVE = window.NativeApp, RELEASE = 'https://github.com/taimas8marrrat/Englishka/releases/latest';
  const apkCard = () => (NATIVE || !/Android/.test(navigator.userAgent) ? '' : card(`<h2>${t('apkTitle')}</h2><p class="muted">${t('apkNote')}</p><a class="btn" href="${RELEASE}" target="_blank" rel="noopener">${t('apkGet')}</a>`));
  const audioUrl = id => new URL(`audio/${id}.mp3`, location.href).href;
  const audioStat = txt => { const el = document.getElementById('audioStat'); if (el) el.textContent = txt; };
  async function audioMissing() {
    const c = await caches.open(AUDIO_CACHE), have = new Set((await c.keys()).map(r => r.url));
    return { c, miss: DB.audio.filter(id => !have.has(audioUrl(id))) };
  }
  async function audioShow() {
    if (!document.getElementById('audioStat') || !Array.isArray(DB.audio)) return;
    try { const { miss } = await audioMissing(); const all = DB.audio.length, n = all - miss.length;
      audioStat(n === all ? t('audioDone') : fill('audioHave', { n, all }));
      const b = document.querySelector('[data-action="audioAll"]'); if (b && n === all) b.style.display = 'none';
    } catch (e) {}
  }
  async function audioAll() {
    if (audioRun) return; audioRun = true;
    try {
      const { c, miss } = await audioMissing(), all = DB.audio.length; let n = all - miss.length, failed = false;
      if (navigator.storage?.estimate) { const e = await navigator.storage.estimate(); const need = miss.length / all * AUDIO_MB * 1.1e6; if (e.quota && e.quota - e.usage < need) { audioStat(fill('audioSpace', { mb: Math.ceil(need / 1e6) })); return; } }
      navigator.storage?.persist?.();
      const queue = miss.slice();
      const worker = async () => { while (queue.length && !failed) { const id = queue.shift(); try { const r = await fetch(audioUrl(id), { cache: 'reload' }); if (!r.ok) throw 0; await c.put(audioUrl(id), r); n++; if (n % 20 === 0 || n === all) audioStat(fill('audioHave', { n, all })); } catch (e) { failed = true; } } };
      await Promise.all(Array.from({ length: 6 }, worker));
      audioStat(failed ? t('audioFail') : t('audioDone'));
      if (!failed) { const b = document.querySelector('[data-action="audioAll"]'); if (b) b.style.display = 'none'; }
    } catch (e) { audioStat(t('audioFail')); } finally { audioRun = false; }
  }
  const CHARS = ['uk'];
  const charPicker = () => `<h3>${t('charTitle')}</h3><div class="chars">${CHARS.map(k => `<button type="button" class="btn char ${S.char === k ? 'primary' : ''}" data-action="char" data-arg="${k}"><b>${t('ch_' + k)}</b></button>`).join('')}</div>
    ${btn('voiceTest', t('voiceCheck'), '', 'small')}`;
  const speedPicker = () => `<h3>${t('speedTitle')}</h3><div class="chips fluid">${['slow', 'normal', 'fast'].map(k => btn('speed', t('spd_' + k), k, S.speed === k ? 'primary small' : 'small')).join('')}</div>`;
  const toggle = (k, label, note) => `<label class="switch"><input type="checkbox" data-toggle="${k}" ${S[k] ? 'checked' : ''}> ${t(label)}</label>${hint(t(note))}`;
  const tonePicker = () => `<h3>${t('tone')}</h3><div class="chips fluid">${['normal', 'calm', 'rude'].map(k => btn('tone', t('tone_' + k), k, S.tone === k ? 'primary small' : 'small')).join('')}</div>`;
  // back after 3+ days away: the first day is a short one (15-minute plan, at most 20 reviews, no new words); a restart beats a pile
  const dayPlan = () => { const d = dayRec(); if (!d.plan) { if (d.comeback === undefined) d.comeback = S.start && activeDays().length > 0 && daysAway() >= 3; d.plan = C.dayTasks(d.comeback ? 15 : S.minutes, S.goal, bandNums(), doneMin7(), dayNumber(), S.perWeek, strat()); save(); } return d.plan; };
  const daySteps = () => dayPlan();
  // with extra listening a longer plan needs two recordings, not one
  const listenNeed = () => (S.moreListening && S.minutes >= 45 ? 2 : 1);
  const heardOne = () => { const d = dayRec(); d.listened = (d.listened || 0) + 1; if (d.listened >= listenNeed()) mark('listen'); else save(); };
  const dayComplete = () => { if (!S.start) return false; const d = dayRec(); return daySteps().every(s => d.done[s.id]); };
  const allWords = () => DB.words.concat(S.custom);
  // unfinished words of earlier studied levels stay in the queue after a level up; B1 is English only
  const newLevels = () => C.LEVELS.slice(Math.max(C.LEVELS.indexOf(S.from || S.level), high() ? 2 : 0), C.LEVELS.indexOf(S.level) + 1);
  // B1+ learners get English-only cards, so A-level words (translated cards) are left out
  const lifeItems = () => PACKS.flatMap(p => p.items);
  function queue() {
    const prof = C.profile(S.minutes), d = dayRec(), now = today();
    const life = lifeItems();
    const lifeDue = life.filter(w => S.srs[w.id] && S.srs[w.id].due <= now);
    const lifeNew = d.comeback ? [] : life.filter(w => !S.srs[w.id]).slice(0, Math.max(0, prof.life - (d.newLife || 0)));
    const words = C.wordQueue(allWords().filter(w => !high() || C.isHigh(w.level) || w.level === 'my'), S.srs, newLevels(), d.comeback ? 0 : prof.words - d.newWords, now);
    const all = lifeDue.concat(lifeNew, words);
    return d.comeback ? all.slice(0, 20) : all;
  }
  const levelLessons = l => DB.lessons.filter(x => x.level === l);
  const ordered = l => levelLessons(l).slice().sort((a, b) => C.isCore(b.id) - C.isCore(a.id) || a.n - b.n);
  const unlockedLesson = id => { const L = DB.lessons.find(x => x.id === id); return L && unlocked(L.level) ? L : null; };
  const weakLesson = () => S.weak.map(unlockedLesson).find(Boolean);
  const IELTS_LESSONS = { writing: ['task2', 'task1', 'cohesion', 'paraphrase', 'cautious', 'complexband7'], speaking: ['speaking23'], reading: ['paraphrase'], listening: [] };
  // outside the foundation phase the weakest skill pulls its IELTS lessons forward
  const goalLesson = () => {
    if (!S.goal?.set || strat().phase === 'build') return null;
    const bn = bandNums(), sk = C.IELTS_SKILLS.slice().sort((a, b) => bn[a] - bn[b]);
    for (const k of sk) { const L = IELTS_LESSONS[k].map(unlockedLesson).find(x => x && !S.lessons[x.id]?.passed); if (L) return L; }
    return null;
  };
  const nextLesson = () => weakLesson() || goalLesson() || ordered(S.level).find(x => !S.lessons[x.id]?.passed);
  const unlocked = l => C.LEVELS.indexOf(l) <= C.LEVELS.indexOf(S.level);
  let timer = null;

  function go(name, extra = {}) { if (name === 'mock' && S.mock) flow = { kind: 'mock' }; else if (flow && !['skill', 'iset', 'quiz'].includes(name)) flow = null; Speech.halt(); audioUrls.forEach(u => URL.revokeObjectURL(u)); audioUrls = []; clearInterval(timer); view = { name, ...extra }; render(); }
  // animate and scroll up only when the screen really changes, not on every redraw
  function screenKey() { return [S.ui ? 1 : 0, S.start ? 1 : 0, S.known, view.name, view.id, view.name === 'quiz' && run ? run.i : ''].join('|'); }
  function showXp() {
    if (!gained) return;
    const el = document.createElement('div');
    el.className = 'xp'; el.textContent = `+${gained} XP ${t('xpFor')}`; gained = 0;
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
    if (finished && view.name !== 'day' && !inQuiz) $app.insertAdjacentHTML('afterbegin', `<div class="card focus"><p>${t('allDone')}</p>${lateNote()}${btn('nav', t('openDayCard'), 'day', 'primary')}</div>`);
    if (flow?.kind === 'mock' && S.mock?.clock && ['skill', 'iset', 'quiz'].includes(view.name)) { $app.insertAdjacentHTML('afterbegin', '<p class="mockclock" id="mockClock" role="timer"></p>'); tickClock(); }
    $app.insertAdjacentHTML('afterbegin', navigator.onLine ? '' : `<p class="offline" role="status">${t('offlineNow')}</p>`);
    if (!onboarding && view.name === 'lab') showRecordings();
    if ((!onboarding && ['share', 'day'].includes(view.name)) || view.name === 'result') showCard();
    // the tour opens before anything else on first launch and after a reset; before a language is chosen it follows the browser
    if (window.Intro && !Intro.seen()) Intro.open(S.ui ? lang() : (/^(kk|en)/.exec(navigator.language || '') || ['ru'])[0], petSvg);
    if (moved && window.Helper) { Helper.screen(); helperFirst(); }
    if (view.name === 'settings') audioShow();
    // every screen keeps one tab lit, so the user always knows where they are: skill screens light their skill, the rest belong to the Plan
    const cur = view.name === 'skill' ? view.skill : 'today';
    $nav.innerHTML = ['today', ...C.IELTS_SKILLS].map(n => {
      const skill = n !== 'today';
      return `<button type="button" data-action="${skill ? 'skill' : 'nav'}" data-arg="${n}" data-testid="nav-${n}" ${cur === n ? 'aria-current="page"' : ''}>${skill ? ICONS[n] : ICONS.today}<span>${skill ? t('it_' + n) : t('navPlan')}</span></button>`;
    }).join('');
  }

  /* ---------- Irbis the helper: what to say on this screen ---------- */
  const helperPet = () => petSvg(petStage(), 'happy');
  // first = the one-time tip on a first visit; otherwise it is the idle tip, which never interrupts thinking, reading or writing
  function helperTip(first) {
    if (!S.ui) return null;
    if (!first && ['quiz', 'skill'].includes(view.name)) return null;
    const tip = (key, sel, o) => ({ key: key + ':' + view.name, text: o ? fill(key, o) : t(key), sel });
    if (view.name === 'quiz' && run) {
      // never during the level test, the listening test or a mock exam part
      if (['placement', 'listening'].includes(run.kind) || flow?.kind === 'mock' || run.i >= run.items.length) return null;
      return run.answered ? tip('hp_next', '[data-action="advance"]') : tip('hp_think');
    }
    if (!S.start) {
      if (['quiz', 'result', 'listenIntro', 'skill', 'goal'].includes(view.name)) return null;
      if (!S.goal.set) return tip('hp_goal', '[data-action="goalDone"]');
      if (!S.known) return tip('hp_test', '[data-action="test"]');
      if (!S.diagDone) return tip('hp_diag', '[data-action="diagGo"]');
      return tip('hp_begin', '[data-action="begin"]');
    }
    if (view.name === 'today') {
      const d = dayRec(), step = daySteps().find(x => !d.done[x.id]);
      return step ? tip('hp_today', '[data-action="planGo"]', { step: stepName(step.id) }) : tip('hp_todayDone', '[data-action="nav"][data-arg="mock"]');
    }
    const sels = { skill: '#app .btn.primary', lesson: '[data-action="quizLesson"]', library: '.focusShelf', mock: '#app .btn.primary', words: '', settings: '' };
    return view.name in sels ? tip('hp_' + view.name, sels[view.name] || undefined) : null;
  }
  const tourSteps = () => [['[data-action="planGo"]', 'tour1'], ['.card:has(.bandrow)', 'tour2'], ['#nav', 'tour3'], ['[data-testid="top-library"]', 'tour4'], ['[data-action="nav"][data-arg="mock"]', 'tour5'], ['[data-testid="top-settings"]', 'tour6']]
    .map(([sel, k]) => ({ sel, text: t(k) }));
  const startTour = () => Helper.tour.start(tourSteps(), { next: t('tourNext'), skip: t('tourSkip'), done: t('tourDone') });
  // the first visit to a main screen gets one tip, once ever; the first Plan screen gets the tour instead
  function helperFirst() {
    if (S.start && view.name === 'today' && window.Helper && !Helper.tour.done()) return setTimeout(() => { if (view.name === 'today' && !document.querySelector('.intro')) startTour(); }, 700);
    if (!S.start || !window.Helper || !['today', 'library', 'words', 'mock', 'skill'].includes(view.name)) return;
    const name = view.name;
    setTimeout(() => { if (view.name === name && !document.querySelector('.helper')) { const tip = helperTip(true); if (tip) Helper.show({ ...tip, key: 'first:' + name, once: true }, helperPet()); } }, 1200);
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
    if (view.name === 'skill') return Views.skill();
    if (view.name === 'goal') return goalHtml(false);
    if (!S.goal.set) return goalHtml(true);
    if (!S.known) return `<h1>Englishka</h1><p class="lead">${t('welcome')}</p>${hint(t('testHint'))}
      <div class="stack">${btn('test', t('takeTest'), '', 'primary')}${btn('zero', t('beginner'))}</div>`;
    if (!S.diagDone) return diagHub();
    const bn = bandNums(), info = bandInfo();
    return `<h1>${t('planTitle')}</h1>
      ${card(`<div class="goalHead"><div><small>${t('target')}</small><b class="big">${S.goal.target}</b></div><div><small>${t('nowBand')}</small><b class="big">${C.overall(info)}</b></div></div>${planLine()}`, 'focus')}
      ${card(C.IELTS_SKILLS.map(k => bandBar(k, info[k])).join('') + hint(t('estNote')))}
      ${card(`<h3>${t('todayPlan')}</h3>${planText()}${hint(t('planNote'))}`)}
      ${btn('begin', t('start'), '', 'primary huge')}
      ${btn('nav', t('editGoal'), 'goal', 'ghost')}${btn('test', t('retake'), '', 'ghost')}${levelPicker()}`;
  }
  function diagHub() {
    const log = k => S.bandLog.filter(x => x.skill === k && x.src === 'diag').slice(-1)[0];
    const row = (k, action) => `<div class="mockrow"><span>${t('it_' + k)}</span><b>${log(k) ? log(k).band : '—'}</b>${btn(action, log(k) && (k === 'reading') ? t('diagMore') : t('diagTake'), k, 'small' + (log(k) ? ' ghost' : ' primary'))}</div>`;
    return `<h1>${t('diagTitle')}</h1><p class="lead">${t('diagLead')}</p>
      ${card(`<div class="mockrow"><span>${t('diagGrammar')}</span><b>${S.known === 'zero' ? 'Pre-A1' : S.known}</b><span></span></div>${row('reading', 'diagGo')}${row('writing', 'diagGo')}${row('speaking', 'diagGo')}`)}
      ${btn('diagDone', t('buildPlan'), '', 'primary huge')}`;
  }
  const minutesLabel = m => (m < 90 ? `${m}\u00a0${t('min')}` : `${m / 60}\u00a0${t('hour')}`);
  const planText = () => {
    const p = C.profile(S.minutes), st = strat();
    return `<div class="kv"><h3>${t('exampleDay')}</h3>${C.dayTasks(S.minutes, S.goal, bandNums(), {}, 2, S.perWeek, st).map(b => `<span>${stepName(b.id)}</span><b>${b.minutes} ${t('min')}</b>`).join('')}
      <span>${t('newPerDay')}</span><b>${p.words} + ${p.life}</b></div>`;
  };
  const phaseCard = () => {
    const st = strat();
    return `<div class="phase"><b>${t('ph_' + st.phase)}</b><p class="muted">${t('phd_' + st.phase)}</p><p class="muted">${fill('phSplit', { a: Math.round(st.foundation * 100), b: 100 - Math.round(st.foundation * 100) })}</p></div>`;
  };
  const timePicker = () => `<h2>${t('howMuch')}</h2><div class="chips c4">${C.MINUTES.map(m => btn('minutes', minutesLabel(m), m, S.minutes === m ? 'primary' : '')).join('')}</div>
    <h3>${t('perWeek')}</h3><div class="chips c5">${[3, 4, 5, 6, 7].map(n => btn('perWeek', String(n), n, S.perWeek === n ? 'primary' : '')).join('')}</div>${planText()}`;

  /* ---------- quiz engine (placement, lesson, level test, mistakes, dialog) ---------- */
  const choice = (q, a, wrong, extra = {}) => ({ type: 'choice', q, a, options: C.shuffle([a, ...wrong]), ...extra });
  function startRun(kind, items, meta = {}) { run = { kind, items, i: 0, ok: 0, answered: null, scores: {}, ...meta }; go('quiz'); }

  const lessonChoice = (L, i) => { const q = L.quiz[i]; return choice(q.q, q.a, q.wrong, { ref: [L.id, i], skill: 'grammar', topic: L.id, why: DB.why?.Q?.[L.id + '#' + i] }); };
  const wordItem = (w, pool) => {
    const meaning = x => x.def ? x.def : lang() === 'kk' ? x.kk : lang() === 'ru' ? x.ru : `${x.ru} / ${x.kk}`;
    // a word with the same meaning would be a second right answer, so it is never offered as a wrong one
    return choice(meaning(w), w.w, C.shuffle(pool.filter(x => x.w !== w.w && x.level === w.level && !C.sameMeaning(x, w))).slice(0, 3).map(x => x.w), { skill: 'vocab' });
  };
  // words already studied first; before that, the most frequent words of the current level
  function wordTest(n) {
    const pool = DB.words.filter(w => !high() || C.isHigh(w.level));
    const seen = C.shuffle(pool.filter(w => S.srs[w.id]));
    const rest = C.shuffle(pool.filter(w => !S.srs[w.id] && w.level === S.level).slice(0, 100));
    return seen.concat(rest).slice(0, n).map(w => wordItem(w, pool));
  }
  // mixed practice: items from 2+ passed lessons that are easy to confuse, shuffled, so the learner first has to spot which rule applies
  const mixLessons = () => C.mixGroup(DB.lessons.map(L => L.id), Object.keys(S.lessons).filter(id => S.lessons[id].passed), new Date().getDate()).map(id => DB.lessons.find(L => L.id === id));
  function mixedTest() {
    const ls = mixLessons();
    return C.shuffle(ls.flatMap(L => L.quiz.map((q, i) => [L, i]))).slice(0, 12).map(([L, i]) => lessonChoice(L, i));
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
    const ok = value !== null && [it.a, ...(it.alts || [])].some(v => C.normalize(value) === C.normalize(v));
    run.answered = { ok, value };
    // a second try right after the correction: no score, no stats, a small reward for getting it back
    if (it.retry) { if (ok) gain(1); save(); return render(); }
    if (!ok && RETRY_KINDS.includes(run.kind)) (run.wrongIdx ||= []).push(run.i);
    if (it.no && ['placement', 'listening'].includes(run.kind)) (run.marks ||= {})[it.no] = value === null ? '-' : ok ? 1 : 0;
    if (['placement', 'listening'].includes(run.kind) && !ok) (run.missed ||= []).push({ q: it.q, a: it.a, value, level: it.level, say: it.say, lesson: it.lesson, why: it.why });
    if (ok) { run.ok++; if (it.level) run.scores[it.level] = (run.scores[it.level] || 0) + 1; }
    run.wrong = ok ? 0 : (run.wrong || 0) + 1;
    if (run.wrong === 3 && !['placement', 'listening'].includes(run.kind) && flow?.kind !== 'mock' && window.Helper) setTimeout(() => Helper.show({ key: 'wrong3', text: t('hp_wrong3') }, helperPet()), 700);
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

  // retrieval right after the correction: the missed items come back once at the end, so the session ends on a success
  const RETRY_KINDS = ['lesson', 'weekly', 'vocab', 'mistakes', 'mixed', 'para'];
  function advance() {
    run.answered = null; run.i++;
    if (run.i >= run.items.length && !run.base && run.wrongIdx?.length && flow?.kind !== 'mock') {
      run.base = run.items.length;
      run.items.push(...run.wrongIdx.map(k => { const x = run.items[k]; return { ...x, retry: true, picked: [], bank: x.bank && C.shuffle(x.bank) }; }));
    }
    const prev = run.items[run.i - 1];
    const levelEnds = !run.items[run.i] || run.items[run.i].level !== prev.level;
    // a level that ends on 6 or 7 of 12 is too close to call: 6 more items of another kind decide it (12 of 18 passes)
    if (run.kind === 'placement' && levelEnds && !run.ext[prev.level] && [6, 7].includes(run.scores[prev.level] || 0) && run.pool?.some(x => x.level === prev.level)) {
      run.ext[prev.level] = 6; run.items.splice(run.i, 0, ...run.pool.filter(x => x.level === prev.level));
    }
    const need = run.kind === 'placement' ? (run.ext[prev.level] ? 12 : 8) : run.kind === 'listening' ? 4 : 0;
    if (need && run.items[run.i] && run.items[run.i].level !== prev.level && (run.scores[prev.level] || 0) < need) run.i = run.items.length;
    if (run.i < run.items.length) { render(); if (run.kind === 'listening') Speech.halt(); return; }
    const pct = Math.round(100 * run.ok / (run.kind === 'placement' ? Math.max(1, run.answeredCount || run.items.length) : run.base || run.items.length));
    run.pct = pct;
    if (['lesson', 'final', 'weekly', 'vocab'].includes(run.kind)) S.history = [...S.history, { date: today(), type: run.kind, id: run.id || '', pct }].slice(-60);
    if (run.kind === 'placement') { view = { name: 'listenIntro', grammar: { scores: run.scores, ext: run.ext || {}, missed: run.missed || [], pct, marks: run.marks || {}, t0: run.t0 } }; return render(); }
    if (run.kind === 'listening') return finishTest(run.grammar, { scores: run.scores, missed: run.missed || [], marks: run.marks || {} });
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
    if (run.kind === 'ielts') {
      if (pct >= 60) (S.read ||= {})[run.id] = true;
      const x = DB.ielts_sets.find(y => y.id === run.id);
      if (x) {
        const sk = x.kind === 'R' ? 'reading' : 'listening', band = C.bandFromScore(pct, x.level);
        run.band = band; logBand(sk, band, flow?.kind === 'mock' ? 'mock' : !S.start ? 'diag' : 'set', x.level); logMin(sk, x.kind === 'R' ? 20 : 15); if (S.start) mark(sk);
        if (flow?.kind === 'mock' && S.mock) { S.mock.bands[sk] = band; stopClock(sk); mark('mock'); }
      }
    }
    if (run.kind === 'text') { heardOne(); if (pct >= 60) (S.read ||= {})[run.id] = true; }
    save(); render();
  }

  // the course level comes from grammar; listening is reported next to it
  function finishTest(grammar, listening) {
    const r = C.placement(grammar.scores, 8, grammar.ext || {}), heard = listening ? C.placement(listening.scores, 4).known : null;
    // the first test sets the course; a retake only proposes, the learner decides
    if (!S.start) { S.known = r.known; S.level = S.from = r.study; }
    S.history = [...S.history, { date: today(), type: 'placement', id: r.study, pct: grammar.pct, listening: heard }].slice(-60);
    save();
    const missed = grammar.missed.concat(listening?.missed || []);
    // lessons with the most mistakes first, easier level first when equal
    const count = {};
    missed.forEach(m => { if (m.lesson) count[m.lesson] = (count[m.lesson] || 0) + 1; });
    S.weak = Object.keys(count).sort((x, y) => count[y] - count[x] || C.LEVELS.indexOf(x.slice(0, 2)) - C.LEVELS.indexOf(y.slice(0, 2)));
    if (heard !== null) logBand('listening', C.cefrBand(heard), 'diag');
    if (heard !== null) S.moreListening = C.LEVELS.indexOf(heard) < C.LEVELS.indexOf(r.known);
    S.lastTest = { scores: grammar.scores, ext: grammar.ext || {}, listening: listening && { scores: listening.scores }, heard, missed, known: r.known, study: r.study,
      d: today(), min: grammar.t0 ? Math.max(1, Math.round((Date.now() - grammar.t0) / 60000)) : null, marks: { g: grammar.marks || {}, l: listening?.marks || null } };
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
    if (Speech.say(it.say, rate())) { it.plays = (it.plays || 0) + 1; render(); } else alert(t('noVoice'));
  }

  // after a mistake: what to do next, never a verdict about the person
  const nextStep = it => {
    if (['placement', 'listening'].includes(run.kind) || flow?.kind === 'mock') return '';
    if (RETRY_KINDS.includes(run.kind) && !it.retry) return `<p class="muted nx">${t('nxRetry')}</p>`;
    return it.topic || it.lesson ? `<p class="muted nx">${t('nxTopic')}</p>` : '';
  };
  function quizView() {
    if (run.i >= run.items.length) {
      const msg = run.kind === 'lesson' ? (run.pct >= 80 ? t('passed') : t('retry')) : run.kind === 'final' && run.pct >= 75 ? t('levelPassed') : '';
      const L = run.kind === 'lesson' && DB.lessons.find(x => x.id === run.id);
      return `<h1>${t('score')}: ${run.pct}%</h1><div class="ring pop" style="--p:${run.pct}"><b>${run.pct}%</b></div><p class="center">${msg}</p><p class="center muted">${say(run.pct >= 80 ? 'passed' : 'retry')}</p>${run.guess ? `<p class="nudge calm">${fill('predWas', { g: run.guess, p: run.pct })} ${calib(run.guess, run.pct, 10)}</p>` : ''}
        ${L ? card(`<p>${esc(tx(L.task))}</p>${btn('task', t('p_speak'), L.id, 'primary')}`) : ''}${run.kind === 'final' && run.pct >= 75 ? btn('shareLevel', t('lvShare'), `${run.id}|${run.pct}`, 'soft') : ''}
        ${run.kind === 'ielts' && run.band ? card(`<h3>${t('bandFromSet')}</h3><p class="big">${run.band}</p>${hint(t('bandSetNote'))}`) : ''}
        ${run.kind === 'ielts' ? btn('iret', t('finish'), '', 'primary') : btn('nav', t('finish'), ['dialog', 'text'].includes(run.kind) ? 'speak' : 'today')}`;
    }
    const it = run.items[run.i], a = run.answered;
    let body = '';
    const set = run.kind === 'ielts' && DB.ielts_sets.find(y => y.id === run.id);
    if (set && set.kind === 'R') body = `<details class="trans"${it.head ? ' open' : ''}><summary>${t('readPassage')}</summary>${passageHtml(set)}</details>`;
    if (it.head) body += `<p class="muted">${t('headRule')}</p>`;
    if (it.type === 'choice') body += `${run.kind === 'listening' ? `<button type="button" class="btn primary huge" data-action="playListen" ${(it.plays || 0) >= 2 ? 'disabled' : ''}>${t('play')} · ${2 - (it.plays || 0)}</button>` : ''}${it.lead ? `<p class="muted">${esc(it.lead)}</p>` : ''}<p class="question">${esc(it.q)}</p><div class="stack">${it.options.map((o, i) =>
      btn('pick', (it.head ? `${ROMAN[i]}. ` : '') + esc(o), i, a ? (o === it.a ? 'good' : o === a.value ? 'bad' : '') : '')).join('')}
      ${['placement', 'listening'].includes(run.kind) ? btn('skip', t('dontKnow'), '', 'ghost') : ''}</div>${run.kind === 'listening' ? btn('listenSkip', t('listenSkip'), '', 'ghost small') : ''}`;
    if (it.type === 'build') body = `<p>${t('build')}</p><p class="muted">${esc(it.hint)}</p>
      <div class="answerline">${it.picked.map((p, n) => btn('unpick', esc(it.bank[p]), n, 'small')).join('')}</div>
      <div class="row wrap">${it.bank.map((w, n) => it.picked.includes(n) ? '' : btn('word', esc(w), n, 'small')).join('')}</div>
      ${a ? '' : btn('checkBuild', t('check'), '', 'primary')}`;
    if (it.type === 'dictation') body = `<p>${t('dictation')}</p>${sayBtns(it.a)}
      <form data-form="dictation"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false" ${a ? `disabled value="${esc(a.value)}"` : ''}>
      ${a ? '' : `<button class="btn primary">${t('check')}</button>`}</form>`;
    if (it.type === 'gap') body += `<p class="muted">${t('gapRule')}</p><p class="question">${esc(it.q).replace('____', '<span class="gap">______</span>')}</p>
      <form data-form="dictation"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t('gapRule')}" ${a ? `disabled value="${esc(a.value)}"` : ''}>
      ${a ? '' : `<button class="btn primary">${t('check')}</button>`}</form>`;
    if (it.type === 'translate') body = `<p>${t('translate')}</p><p class="question">${esc(it.hint)}</p>
      <form data-form="dictation"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false" ${a ? `disabled value="${esc(a.value)}"` : ''}>
      ${a ? '' : `<button class="btn primary">${t('check')}</button>`}</form>${a && !a.ok ? btn('accept', t('alsoRight'), '', 'ghost') : ''}`;
    return `${it.retry ? `<p class="retryHead" data-testid="retry">${t('retryHead')}</p>` : `<p class="muted">${run.i + 1} / ${run.base || run.items.length}</p>`}<progress max="${run.items.length}" value="${run.i}"></progress>
      ${card(body)}${a ? `<p class="feedback ${a.ok ? 'good' : 'bad'}" role="status">${a.ok ? say('right') || t('correct') : t('wrong') + ` <b class="ans">${esc(it.a)}</b>`}${!a.ok && say('wrong') ? `<small class="tr">${say('wrong')}</small>` : ''}${!a.ok && it.why && !S.logic ? `<span class="why">${esc(it.why[idx3()] || it.why[0])}</span>` : ''}</p>${!a.ok && it.why ? nativeHint({ ru: it.why[1], kk: it.why[2] }) : ''}${!a.ok ? nextStep(it) : ''}${aidHtml(it.why, it.topic || it.lesson)}${btn('advance', t('next'), '', 'primary')}` : ''}
      ${['placement', 'listening'].includes(run.kind) && !S.start ? '' : btn('nav', t('back'), 'today', 'ghost')}`;
  }


  /* ---------- word cards: hear it, then type it or pick it ---------- */
  const wordPool = w => {
    const all = (w.level === 'life' ? lifeItems() : DB.words).filter(x => x.level === w.level && x.id !== w.id);
    const n = x => x.w.split(' ').length, near = all.filter(x => Math.abs(n(x) - n(w)) <= (n(w) > 2 ? 2 : 0) && Math.abs(x.w.length - w.w.length) <= Math.max(6, w.w.length));
    return near.length >= 3 ? near : all;
  };
  const wordMode = w => {
    if (w.level === 'my') return 'legacy';
    const box = S.srs[w.id]?.box || 0, below = !high();
    let m;
    if (S.wmode === 'type') m = 'type';
    else if (S.wmode === 'choose') m = below && box < 2 ? 'meaning' : 'pick';
    else m = box === 0 ? (below ? 'meaning' : 'pick') : box === 1 ? 'pick' : 'type';
    if (m !== 'type' && wordPool(w).length < 3) m = 'type';
    return m;
  };
  function wordOpts(w, mode) {
    const key = w.id + mode;
    if (view.optsFor === key) return view.opts;
    const pool = wordPool(w);
    let opts;
    if (mode === 'meaning') {
      const m = meaningOf(w);
      opts = C.shuffle([m, ...C.shuffle([...new Set(pool.map(meaningOf))].filter(x => x !== m)).slice(0, 3)]); view.answer = m;
    } else {
      const score = x => Math.abs(x.w.length - w.w.length) + (x.w[0] === w.w[0] ? 0 : 2) + Math.random();
      // 'sun' and 'son' sound the same: by ear both would be right
      const same = C.soundsLike(w.w);
      opts = C.shuffle([w.w, ...pool.filter(x => !same.includes(x.w)).map(x => [score(x), x.w]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1])]); view.answer = w.w;
    }
    view.optsFor = key; view.opts = opts; return opts;
  }
  const ipaLine = w => w.p ? `<p class="ipa">(${esc(w.p)})</p>` : '';
  const wordFace = w => `<p class="wword">${esc(w.w)}</p>${ipaLine(w)}`;
  const optBtns = () => `<div class="opts">${view.opts.map((o, i) => btn('wpick', esc(o), i, 'opt ' + (view.shown ? (o === view.answer ? 'good' : i === view.picked ? 'bad' : '') : ''))).join('')}</div>`;
  function wordAfter(w) {
    const mean = esc(meaningOf(w));
    return `${view.ok !== undefined ? `<p class="feedback ${view.ok ? 'good' : 'bad'}" role="status">${view.ok ? t('correct') : t('wrong')}</p>` : ''}${wordFace(w)}${sayBtns(w.w)}
      ${w.ex ? `<p class="en">${esc(w.ex)}</p>${sayBtns(w.ex)}` : ''}
      ${high() ? `<details class="trans"><summary>${t('showMeaning')}</summary><p>${mean}</p></details>` : `<p class="muted">${mean}</p>`}
      ${btn('grade', t('next'), view.ok ? 1 : 0, 'primary huge')}`;
  }
  function wordStage(w) {
    const mode = wordMode(w);
    if (mode === 'legacy') return legacyWord(w);
    if (mode === 'pick' || mode === 'type') {
      if (!view.shown && view.autoFor !== w.id) { view.autoFor = w.id; setTimeout(() => Speech.say(w.w, rate()), 300); }
    }
    if (mode === 'type') return card(`<p class="wq">${t('wqType')}</p>${view.shown ? wordAfter(w)
      : `<button type="button" class="btn primary huge" data-action="say" data-arg="${esc(w.w)}">${t('listenWord')}</button>${C.soundsLike(w.w).length ? `<p class="muted" data-testid="soundHint">${esc(meaningOf(w))}</p>` : ''}
         <form data-form="word"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t('wqType')}"><button class="btn primary">${t('check')}</button></form>`}`, 'wstage');
    wordOpts(w, mode);
    if (mode === 'meaning') return card(`<p class="wq">${t('wqMeaning')}</p>${wordFace(w)}${sayBtns(w.w)}${optBtns()}${view.shown ? `${w.ex ? `<p class="en">${esc(w.ex)}</p>` : ''}${btn('grade', t('next'), view.ok ? 1 : 0, 'primary huge')}` : ''}`, 'wstage');
    return card(`<p class="wq">${t('wqPick')}</p>${view.shown ? '' : `<button type="button" class="btn primary huge" data-action="say" data-arg="${esc(w.w)}">${t('listenWord')}</button>`}${optBtns()}${view.shown ? wordAfter(w) : ''}`, 'wstage');
  }
  function legacyWord(w) {
    const c = S.srs[w.id], produce = c && c.box >= 2, meaning = meaningOf(w);
    if (produce) return card(`<p class="question">${esc(meaning)}</p><p>${t('typeWord')}</p>
      ${view.shown ? `<p class="feedback ${view.ok ? 'good' : 'bad'}">${view.ok ? t('correct') : t('wrong') + ` <b class="ans">${esc(w.w)}</b>`}</p>${sayBtns(w.w)}${btn('grade', t('next'), view.ok ? 1 : 0, 'primary')}`
        : `<form data-form="word"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary">${t('check')}</button></form>`}`, 'wstage');
    return card(`<p class="wword">${esc(w.w)}</p>${sayBtns(w.w)}
      ${view.shown ? `<p class="big">${esc(meaning)}</p>${w.ex ? `<p>${esc(w.ex)}</p>${sayBtns(w.ex)}` : ''}<div class="row">${btn('grade', t('forgot'), 0, 'bad')}${btn('grade', t('knew'), 1, 'good')}</div>`
        : btn('reveal', t('reveal'), '', 'primary')}`, 'wstage');
  }


  /* ---------- progress by skills: what I can do, memory, me a month ago, records, a friend ---------- */
  const doneState = x => x.state === 'done' || x.state === 'solid';
  function canDoCard() {
    const list = C.canDo(S.lessons, S.srs), top = C.LEVELS.indexOf(S.level);
    const row = x => {
      const next = x.lessons.find(id => !S.lessons[id]?.passed), L = next && unlockedLesson(next);
      const acts = doneState(x) ? btn('cdShare', t('shareBtn'), x.id, 'small') + btn('task', t('cdTry'), x.lessons[x.lessons.length - 1], 'small ghost') : L && x.state === 'part' ? btn('lesson', t('cdOpen'), L.id, 'small ghost') : '';
      return `<div class="cdrow cd-${x.state}"><span>${esc(t('cd_' + x.id))}</span><b>${x.state === 'part' ? fill('cd_part', { p: x.passed, n: x.total }) : t('cd_' + x.state)}</b><div class="cdacts">${acts}</div></div>`;
    };
    const mine = list.filter(x => C.LEVELS.indexOf(x.level) <= top || doneState(x)), later = list.filter(x => !mine.includes(x));
    const byLevel = xs => C.LEVELS.filter(l => xs.some(x => x.level === l)).map(l => `<h3 class="cdlv">${l}</h3>${xs.filter(x => x.level === l).map(row).join('')}`).join('');
    const got = list.filter(doneState).length;
    return card(`<div class="weekhead"><h2>${t('cdTitle')}</h2><b>${got} / ${list.length}</b></div>${byLevel(mine)}
      ${later.length ? `<details class="more"><summary>${t('cdMore')}</summary>${byLevel(later)}</details>` : ''}${hint(t('cdNote'))}`, 'cdcard');
  }
  function memoryCard() {
    const r7 = C.retention(S.ret, 6, 27), r30 = C.retention(S.ret, 28);
    const line = (label, r, n) => `<div class="meter"><span>${label}</span><b>${r.n >= 5 ? r.pct + '%' : '—'}</b>${r.n >= 5 ? `<progress max="100" value="${r.pct}"></progress><small class="muted">${fill('retN', { n: r.n })}</small>` : `<small class="muted">${fill('retWait', { n })}</small>`}</div>`;
    const learned = Object.keys(S.srs).filter(k => !k.startsWith('f:')).map(k => DB.words.find(w => w.id === k)?.w).filter(Boolean);
    const used = C.usedWords(learned, S.writings.map(w => w.text));
    const solid = C.solidCount(S.srs), seen = learned.length;
    return card(`<h2>${t('memTitle')}</h2><div class="pair"><div><b class="big">${solid}</b><small>${t('wSolid')}</small></div><div><b class="big">${Math.max(0, seen - solid)}</b><small>${t('wPractice')}</small></div></div>
      ${line(t('ret7'), r7, 7)}${line(t('ret30'), r30, 28)}
      <h3>${t('usedTitle')}: ${used.length}</h3><p class="muted">${used.length ? esc(used.slice(0, 12).join(', ')) + (used.length > 12 ? '…' : '') : t('usedNone')}</p>${used.length ? hint(t('usedNote')) : ''}`);
  }
  function compareCard() {
    if (!S.start) return '';
    const ago = C.addDays(today(), -30), long = S.start <= ago, p = C.periodStats(S.days, S.history, C.addDays(ago, 1), today());
    const words = Object.keys(S.srs).filter(k => !k.startsWith('f:')).length, lessons = Object.values(S.lessons).filter(x => x.passed).length;
    const snapKey = Object.keys(S.snap).filter(k => k <= ago).sort().pop(), sn = long ? S.snap[snapKey] : { s: 0, c: 0 };
    const can = C.canDo(S.lessons, S.srs).filter(doneState).length;
    const rows = [[t('rowWords'), long ? Math.max(0, words - p.words) : 0, words], [t('wSolid'), sn ? sn.s : null, C.solidCount(S.srs)],
      [t('rowLessons'), long ? Math.max(0, lessons - p.lessons) : 0, lessons], [t('rowCan'), sn ? sn.c : null, can]];
    return card(`<h2>${t(long ? 'cmpMonth' : 'cmpStart')}</h2>${rows.map(([l, a, b]) => `<div class="cmprow"><span>${l}</span><b>${a === null ? '—' : a} → ${b}</b>${a !== null && b > a ? `<i>+${b - a}</i>` : ''}</div>`).join('')}<p class="muted">${t('cmpNote')}</p>`);
  }
  function recordsCard() {
    const r = C.records(S.days, today()), text = Math.max(0, ...S.writings.map(w => (String(w.text).match(/[A-Za-z']+/g) || []).length));
    const mock = Math.max(0, ...S.mocks.map(m => Number(m.overall) || 0));
    const rows = [[t('recStreak'), r.streakBest], [t('recWeek'), r.weekBest], [t('recTalk'), S.talkBest], [t('recText'), text], [t('recMock'), mock]].filter(x => x[1] > 0);
    return rows.length ? card(`<h2>${t('recTitle')}</h2><div class="recs">${rows.map(([l, v]) => `<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`) : '';
  }
  function duoCard() {
    const d = S.duo, on = new Set(activeDays());
    let body = '';
    if (d) {
      const days = [...Array(7)].map((_, i) => C.addDays(d.start, i)), n = days.filter(x => on.has(x)).length, over = days[6] < today();
      body = `<div class="weekhead"><b>${fill('duoOn', { n })}</b></div><div class="weekdots">${days.map(x => `<i class="${on.has(x) ? 'on' : x === today() ? 'now' : x < today() ? 'past' : ''}"></i>`).join('')}</div>${over || n >= 7 ? `<p class="muted">${t('duoDone')}</p>` : ''}`;
    }
    return card(`<h2>${t('duoTitle')}</h2><p class="muted">${t('duoHint')}</p>${body}<div class="stack">${!d || C.addDays(d.start, 6) < today() ? btn('duoInvite', t('duoInvite'), '', 'primary') : ''}${btn('duoPhrase', t('duoPhrase'))}</div><p id="duoStat" class="muted" aria-live="polite"></p>`);
  }
  // the phrase of the day: an example from the last lesson passed, so the learner sends something they actually studied
  const dayPhrase = () => {
    const ids = S.history.filter(h => h.type === 'lesson' && h.pct >= 80).map(h => h.id), L = DB.lessons.find(x => x.id === ids[ids.length - 1]) || DB.lessons.find(x => x.level === S.level);
    return L.examples[dayNumber() % L.examples.length].en;
  };
  async function sendText(text) {
    if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const box = document.getElementById('duoStat');
    try { await navigator.clipboard.writeText(text); if (box) box.textContent = t('duoCopied'); }
    catch (e) { if (box) box.innerHTML = `<textarea rows="3" readonly>${esc(text)}</textarea>`; }
  }

  /* ---------- main views ---------- */
  const dayNumber = () => Math.floor((new Date(today() + 'T12:00') - new Date(S.start + 'T12:00')) / 864e5) + 1;

  /* ---------- the snow leopard ---------- */
  const activeDays = () => Object.keys(S.days).filter(d => Object.values(S.days[d].done || {}).some(Boolean)).sort();
  const daysAway = () => { const l = activeDays().pop(); return l ? Math.round((new Date(today() + 'T12:00') - new Date(l + 'T12:00')) / 864e5) : 0; };
  const petStage = () => { const r = C.rank(S.xp); return r >= 8 ? 4 : r >= 5 ? 3 : r >= 3 ? 2 : 1; };
  const petMood = () => { const d = daysAway(); return d >= 4 ? 'weak' : d >= 2 ? 'sad' : S.days[today()] && Object.values(S.days[today()].done || {}).some(Boolean) ? 'happy' : 'ok'; };
  function petSvg(st, mood) {
    // flat vector with a little depth: every solid shape gets a darker copy shifted down-right (see depth())
    const sc = [0, .8, .9, .98, 1.05][st], uid = 'p' + st + mood;
    const fur = '#f4f5fb', shade = '#d6dbeb', edge = '#aab2d0', spot = '#4f5778', soft = '#c3c9df', ink = '#262c45', pink = '#f0a9bb';
    const depth = (shape, dx = 2.5, dy = 3.5) => `<g transform="translate(${dx} ${dy})">${shape.replace(/fill="(?!none)[^"]*"/g, `fill="${edge}"`).replace(/stroke="(?!none)[^"]*"/g, `stroke="${edge}"`).replace(/ class="[^"]*"/g, '')}</g>${shape}`;
    // a snow leopard rosette is a broken ring with a slightly darker centre
    const ros = (x, y, r = 5.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${soft}" stroke="${spot}" stroke-width="2.4" stroke-dasharray="${(r * 1.25).toFixed(1)} ${(r * .45).toFixed(1)}" stroke-linecap="round"/>`;
    const ROS = [[84, 104], [104, 98], [122, 106], [94, 120], [114, 122], [72, 116], [132, 120], [100, 110], [78, 128]];
    const rosettes = ROS.slice(0, 3 + st * 1.5 | 0).map(([x, y], i) => ros(x, y, st >= 3 && i < 4 ? 5.8 : 4.8)).join('');
    const dots = `<circle cx="136" cy="62" r="1.8" fill="${spot}"/><circle cx="144" cy="58" r="2" fill="${spot}"/><circle cx="153" cy="60" r="1.8" fill="${spot}"/><circle cx="140" cy="66" r="1.3" fill="${spot}"/><circle cx="150" cy="65" r="1.3" fill="${spot}"/>`;
    const eye = (x, flip) => {
      if (mood === 'happy') return `<path d="M${x - 6} 80q6-8 12 0" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`;
      const iris = `<ellipse cx="${x}" cy="79" rx="6.4" ry="7.2" fill="#fff" stroke="${ink}" stroke-width="1.6"/><circle cx="${x + .6}" cy="80" r="4.8" fill="#9ccfb8"/><circle cx="${x + .8}" cy="80.4" r="3" fill="${ink}"/><circle cx="${x + 2.2}" cy="77.6" r="1.6" fill="#fff"/><circle cx="${x - 1.2}" cy="82.4" r=".8" fill="#fff"/>`;
      const lid = mood === 'weak' ? `<path d="M${x - 7} 79.5q7-9 14 0v-9h-14z" fill="${fur}"/><path d="M${x - 7} 79.5q7-3 14 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>` : '';
      const brow = mood === 'sad' ? `<path d="M${x - 6} ${flip ? 66 : 70}l12 ${flip ? 4 : -4}" stroke="${spot}" stroke-width="2" stroke-linecap="round"/>` : '';
      return `<g class="eye">${iris}${lid}</g>${brow}`;
    };
    const mouth = mood === 'happy' ? `<path d="M146 92q-3.5 5-8 2.5M146 92q3.5 5 8 2.5" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/><path d="M142 94.5q4 6 8 0z" fill="#e57a95"/>`
      : mood === 'ok' ? `<path d="M146 92q-3 4-7 2M146 92q3 4 7 2" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`
      : `<path d="M140 97q6-4 12 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`;
    const blush = mood === 'happy' || mood === 'ok' ? `<ellipse cx="127" cy="90" rx="5" ry="3" fill="${pink}" opacity=".45"/><ellipse cx="165" cy="90" rx="5" ry="3" fill="${pink}" opacity=".45"/>` : '';
    const ruff = st >= 3 ? depth(`<path d="M118 70q-8 8-4 16q-6 6 0 14q0 8 8 10q4 7 12 5q6 6 12 1q8 5 13-1q8 2 11-6q8-3 6-11q6-7 0-14q4-9-4-15z" fill="${shade}" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"/>`) : '';
    const chest = st >= 2 ? `<path d="M124 108q4 8 0 16l5-4 3 6 3-7 5 4q-2-9 2-15z" fill="#fff" opacity=".9"/>` : '';
    const aura = st >= 4 ? `<circle cx="100" cy="94" r="90" fill="url(#pg${uid})"/><path d="M30 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM176 30l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5zM186 96l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#cdb8ff" class="twinkle"/>` : '';
    const gem = st >= 4 ? `<path d="M146 50l5 5-5 6.5-5-6.5z" fill="#7a4bff" stroke="#fff" stroke-width="1.4"/><path d="M144.5 54.5l1.5-2.5" stroke="#fff" stroke-width="1" stroke-linecap="round"/>` : '';
    const tailD = 'M60 120C30 126 10 106 16 78C19 64 30 58 36 66';
    const leg = (x, y, h) => `<path d="M${x} ${y}q8.5-4 17 0l-1 ${h - 7}q-.5 7-7.5 7t-7.5-7z" fill="${fur}" stroke="${edge}" stroke-width="1.4"/>`;
    const toes = x => `<path d="M${x + 5.5} ${143}v4M${x + 11.5} ${143}v4" stroke="${edge}" stroke-width="1.3" stroke-linecap="round"/>`;
    return `<svg class="pet-svg" viewBox="0 20 200 140" role="img" aria-label="${esc(t('petName'))}">
      <defs><radialGradient id="pg${uid}"><stop offset="0" stop-color="#a98bff" stop-opacity=".5"/><stop offset="1" stop-color="#a98bff" stop-opacity="0"/></radialGradient>
        <linearGradient id="bg${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${fur}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
        <radialGradient id="hg${uid}" cx=".42" cy=".32" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="${fur}"/><stop offset="1" stop-color="${shade}"/></radialGradient></defs>
      ${aura}<ellipse cx="100" cy="152" rx="${50 * sc}" ry="5" fill="#6a3de8" opacity=".13"/>
      <g transform="translate(100 150) scale(${sc}) translate(-100 -150)"><g class="body">
        <g class="tail"><path d="${tailD}" transform="translate(2.5 3.5)" fill="none" stroke="${edge}" stroke-width="17" stroke-linecap="round"/><path d="${tailD}" fill="none" stroke="${fur}" stroke-width="17" stroke-linecap="round"/><path d="${tailD}" fill="none" stroke="${spot}" stroke-width="17" stroke-dasharray="4 13" stroke-dashoffset="-6" opacity=".72"/><path d="${tailD}" transform="translate(-1.5 -3)" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/><circle cx="36" cy="66" r="8.5" fill="${spot}" opacity=".85"/></g>
        ${depth(`<path d="M58 112q-6 28 8 36h16q6-2 4-8l-4-26z" fill="${shade}" stroke="${edge}" stroke-width="1.4"/>${leg(118, 110, 38)}`)}
        <g class="paw">${depth(`${leg(82, 110, 38)}${leg(130, 110, 38)}`)}${toes(82)}${toes(130)}<circle cx="90" cy="138" r="2.6" fill="none" stroke="${spot}" stroke-width="1.5"/><circle cx="139" cy="138" r="2.6" fill="none" stroke="${spot}" stroke-width="1.5"/></g>
        <g transform="translate(0 -7)">${depth(`<path d="M54 118C52 96 78 86 106 89C132 92 150 104 148 124C146 140 124 145 98 144C72 143 56 136 54 118Z" fill="url(#bg${uid})" stroke="${edge}" stroke-width="1.4"/>`)}
        <path d="M70 132q28 10 64 0q-6 9-32 9t-32-9z" fill="#fff" opacity=".75"/>${rosettes}${chest}
        <path d="M60 106q10-14 30-16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>
        <g class="head">${ruff}
          <g class="ear">${depth(`<path d="M120 70q-6-20 6-24q10 0 14 14z" fill="${fur}" stroke="${spot}" stroke-width="2.2" stroke-linejoin="round"/>`)}<path d="M124 64q-2-11 3-13q5 1 8 8z" fill="${pink}"/></g>
          <g class="ear e2">${depth(`<path d="M172 70q6-20-6-24q-10 0-14 14z" fill="${fur}" stroke="${spot}" stroke-width="2.2" stroke-linejoin="round"/>`)}<path d="M168 64q2-11-3-13q-5 1-8 8z" fill="${pink}"/></g>
          ${depth(`<path d="M146 56c18 0 30 10 30 25c0 4-1 7-3 9l6 4-7 1 3 5-8-1c-5 5-12 7-21 7s-16-2-21-7l-8 1 3-5-7-1 6-4c-2-2-3-5-3-9c0-15 12-25 30-25z" fill="url(#hg${uid})" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"/>`)}
          ${dots}<path d="M124 74q4-3 8-2M168 74q-4-3-8-2" fill="none" stroke="${spot}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
          <g class="eyes">${eye(135)}${eye(157, true)}</g>${blush}
          <ellipse cx="141" cy="92" rx="6.5" ry="5" fill="#fff"/><ellipse cx="151" cy="92" rx="6.5" ry="5" fill="#fff"/>
          <circle cx="139" cy="91" r=".9" fill="${edge}"/><circle cx="142" cy="93.5" r=".9" fill="${edge}"/><circle cx="153" cy="91" r=".9" fill="${edge}"/><circle cx="150" cy="93.5" r=".9" fill="${edge}"/>
          <path d="M141.5 86.5h9q.5 0 0 .8l-3.8 4.2q-.7.7-1.4 0l-3.8-4.2q-.5-.8 0-.8z" fill="#d9849a"/><path d="M143.5 87.5h3" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".8"/>${mouth}
          <path d="M132 91l-17-3M132 95l-16 3M160 91l17-3M160 95l16 3" stroke="${edge}" stroke-width="1.3" stroke-linecap="round"/>
          ${gem}
        </g>
      </g></g></svg>`;
  }
  function petCard(big) {
    const st = petStage(), mood = petMood(), r = C.rank(S.xp), next = [0, 3, 5, 8][st];
    const bar = next ? `<div class="meter"><span>${t('petGrow')}</span><b>${S.xp - C.rankStart(r)}/${C.rankStart(r + 1) - C.rankStart(r)} XP</b><progress max="${C.rankStart(next) - C.rankStart([0, 1, 3, 5][st])}" value="${Math.min(S.xp - C.rankStart([0, 1, 3, 5][st]), C.rankStart(next) - C.rankStart([0, 1, 3, 5][st]))}"></progress></div>` : '';
    return card(`<div class="pet pet-${mood} ${big ? 'large' : ''}" data-action="petPoke">${petSvg(st, mood)}<div class="petText"><h3>${t('petName')} · ${t('petSt' + st)}</h3><p class="muted">${t('petM_' + mood)}</p></div></div>${big ? bar + hint(t('petFood')) : ''}`);
  }
  const petCall = () => S.start && daysAway() >= 2 && S.petSeen !== today()
    ? card(`<div class="pet pet-${daysAway() >= 4 ? 'weak' : 'sad'}">${petSvg(petStage(), daysAway() >= 4 ? 'weak' : 'sad')}<div class="petText"><h3>${t('petCall')}</h3><p>${t('petCallText')}</p></div></div>${btn('startStep', t('startSession'), (daySteps()[0] || {}).id || 'lesson', 'primary')}${btn('petLater', t('petLater'), '', 'ghost')}`, 'focus') : '';

  const idx3 = () => ({ en: 0, ru: 1, kk: 2 })[lang()] ?? 0;
  const aidHtml = (why, topic) => {
    const parts = [];
    if (S.logic) {
      if (why) parts.push(`<h3>${t('whyTitle')}</h3><p>${esc(why[idx3()] || why[0])}</p>`);
      else { const L = DB.lessons.find(x => x.id === topic); if (L) parts.push(`<h3>${t('ruleTitle')}</h3><p>${esc(tx(L.rule))}</p><p class="formula">${esc(L.formula)}</p>`); }
    }
    const sm = S.simple && topic && DB.simple?.[topic];
    if (sm) parts.push(`<h3>${t('plainTitle')}</h3><p>${esc(sm[idx3()] || sm[0])}</p>`);
    return parts.length ? card(parts.join(''), 'focus') : '';
  };
  const topBar = () => `<div class="topbar"><button type="button" class="btn ghost iconbtn" data-action="nav" data-arg="library" aria-label="${esc(t('library'))}" data-testid="top-library">${ICONS.library}<span>${t('library')}</span></button>
    <button type="button" class="btn ghost iconbtn" data-action="nav" data-arg="me" aria-label="${esc(t('me'))}" data-testid="top-streak">${ICONS.flame}<b>${C.streak(S.days, today())}</b></button>
    <button type="button" class="btn ghost iconbtn" data-action="nav" data-arg="settings" aria-label="${esc(t('settings'))}" data-testid="top-settings">${ICONS.gear}</button></div>`;
  const bandBar = (sk, info) => { const pct = x => Math.max(0, Math.min(100, (x - 2.5) / 6.5 * 100)); return `<div class="bandrow"><span>${t('it_' + sk)}</span><b>${info.band}${info.guess ? '~' : ''}</b><div class="bar"><i style="width:${pct(info.band)}%"></i><u style="left:${pct(S.goal.target)}%"></u></div></div>`; };
  function planLine() {
    const bn = bandNums(), pl = C.plan(S.goal, bn, S, today());
    if (pl.done) return `<p>${t('goalReached')}</p>`;
    const money = { h: pl.hours, w: pl.perWeek, date: fmtMonth(pl.finish) };
    let out = `<p>${fill('finishAbout', money)}</p>`;
    if (S.goal.date) {
      if (pl.onTrack) out += `<div class="nudge calm"><p>${fill('onTrackMsg', { need: pl.needPerWeek, have: pl.perWeek })}</p></div>`;
      else { const f = new Date(pl.finish + 'T12:00:00');
        out += `<div class="nudge warm"><p>${fill('behindMsg', { need: Math.ceil(pl.needPerWeek), have: pl.perWeek })}</p><p>${pl.reachable ? fill('reachMsg', { band: pl.reachable }) : t('noReach')}</p>${btn('goalMonth', fill('fitDate', { date: fmtMonth(pl.finish) }), monthEnd(f.getFullYear(), f.getMonth()), 'small soft')}</div>`; }
    }
    const bt = pl.done ? null : C.bottleneck(S.goal, bn);
    if (bt) out += `<div class="nudge grow"><p>${fill('weakLink', { skill: t('it_' + bt.skill), band: bt.band, floor: bt.floor })}</p></div>`;
    return out;
  }
  // the next practice set for a skill: the level the current band calls for, not yet done
  function nextSet(sk) {
    const kind = sk === 'reading' ? 'R' : 'L', all = (DB.ielts_sets || []).filter(x => x.kind === kind), lv = C.practiceLevel(bandNums()[sk], S.goal.target);
    return all.find(x => x.level === lv && !S.read?.[x.id]) || all.find(x => !S.read?.[x.id]) || all.find(x => x.level === lv) || all[0];
  }
  const hub = () => `<div class="hub">${btn('nav', t('cards'), 'cards')}${btn('nav', t('writing'), 'writing')}${btn('nav', t('talk'), 'talk')}${btn('nav', t('tasksDaily'), 'challenges')}${btn('nav', t('awards'), 'awards')}${btn('nav', t('teacher'), 'teacher')}${btn('nav', t('shareTitle'), 'share')}${btn('nav', t('core'), 'core')}${btn('nav', t('tests'), 'tests')}${btn('nav', t('resources'), 'res')}</div>`;
  const meter = (name, pct) => `<div class="meter"><span>${name}</span><b>${pct === null ? '—' : pct + '%'}</b><progress max="100" value="${pct || 0}"></progress></div>`;

  // the streak forgives one missed day a week (C.streak); showing it turns fear of losing the streak into calm
  const shieldState = () => {
    const n = C.streak(S.days, today()); if (!n) return null;
    const act = d => S.days[d] && Object.values(S.days[d].done || {}).some(Boolean);
    let after = act(today()) ? 1 : 0;
    for (let k = 1; k <= 6; k++) { const d = C.addDays(today(), -k); if (!act(d) && n > after) return { used: true, back: 7 - k }; if (act(d)) after++; }
    return { used: false };
  };
  // first week as a short, reachable goal: seven dots, filled by study days
  const firstWeek = () => {
    if (!S.start || dayNumber() > 7) return '';
    const days = [...Array(7)].map((_, i) => C.addDays(S.start, i)), on = new Set(activeDays()), n = days.filter(d => on.has(d)).length;
    return card(`<div class="weekhead"><h3>${t('fwTitle')}</h3><b>${fill('fwCount', { n })}</b></div><div class="weekdots">${days.map(d => `<i class="${on.has(d) ? 'on' : d === today() ? 'now' : d < today() ? 'past' : ''}"></i>`).join('')}</div><p class="muted">${t(n >= 7 ? 'fwDone' : 'fwNote')}</p>`, 'week');
  };
  // a zero streak reads as a loss; an invitation reads as a start
  const streakText = () => { const n = C.streak(S.days, today()); return n ? `${n} ${t('streak')}` : t('streak0'); };
  // three rows are read at a glance; the rest wait behind one tap instead of a long wall of buttons
  const weakRows = pr => {
    const row = ([a, b]) => { const m = /^(.*) \((.+)\)$/.exec(a); return `<div class="mockrow"><span>${m ? m[1] : a}</span><b>${m ? m[2] : ''}</b>${b}</div>`; };
    return pr.slice(0, 3).map(row).join('') + (pr.length > 3 ? `<details class="more"><summary>${t('moreTopics')} (${pr.length - 3})</summary>${pr.slice(3).map(row).join('')}</details>` : '');
  };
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
    const sh = shieldState();
    return `<div class="meter player"><span>${t('rank')} ${r} · ${S.xp} XP</span><b>${streakText()}</b><progress max="${to - from}" value="${S.xp - from}"></progress></div>${sh ? `<p class="shield ${sh.used ? 'used' : ''}">${ICONS.shield}<span>${sh.used ? fill('shieldUsed', { n: sh.back }) : t('shieldReady')}</span></p>` : ''}`;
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
    lessons: Object.values(S.lessons).filter(x => x.passed).length, words: Object.keys(S.srs).filter(k => !k.startsWith('f:')).length, solid: C.solidCount(S.srs), rules: Object.entries(S.srs).filter(([k, c]) => k.startsWith('f:') && (c.box || 0) >= 4).length,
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
    const show = () => { const el = document.getElementById('clock'); if (el) el.textContent = left > 0 ? clock(left) : t('mockUp'); };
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
  const ieltsLevel = () => ({ A1: 'A2', A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', C2: 'C1' })[S.level] || 'B1';
  const gearBtn = () => `<button type="button" class="btn gear" data-action="nav" data-arg="settings" aria-label="${esc(t('settings'))}">${ICONS.gear}</button>`;
  const princBtn = mod => btn('principle', t('princBtn'), mod, 'small princ');
  const lessonList = l => `<div class="stack">${ordered(l).map((x, i) => btn('lesson', `<span class="num">${i + 1}</span><span class="grow">${esc(tx(x.title))}</span><span class="tags">${C.isCore(x.id) ? `<b class="badge">${t('coreTag')}</b>` : ''}${S.lessons[x.id]?.passed ? '<b class="ok">✓</b>' : ''}</span>`, x.id, 'item rich')).join('')}</div>`;
  const textBtn = x => btn('text', `<span class="num">${ICONS.text}</span><span class="grow">${esc(tx(x.title))}</span><small>${S.read?.[x.id] ? '✓ ' : ''}${x.level}</small>`, x.id, 'item rich');
  const dialogBtn = d => btn('dialog', `<span class="num">${ICONS.dialog}</span><span class="grow">${esc(tx(d.title))}</span><small>${S.read?.[d.id] ? '✓ ' : ''}${d.level}</small>`, d.id, 'item rich');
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
  const APP_LINK = 'taimas8marrrat.github.io/Englishka';
  const lvName = l => (l === 'zero' ? 'Pre-A1' : l);
  // the story picture of growth over a period: '7', '30' or 'all' (since the start)
  function storyData(per, kicker) {
    const to = today(), all = per === 'all', from = all ? (S.start || to) : C.addDays(to, -(Number(per) - 1));
    const p = C.periodStats(S.days, S.history, from, to), st = myStats(), info = bandInfo();
    const guess = C.IELTS_SKILLS.some(k => info[k].guess);
    return { kicker: kicker || t('stKicker'), period: all ? t('stAll').replace('{n}', dayNumber()) : t('st' + per),
      hero: `+${all ? st.words : p.words}`, heroLabel: t('stWords'),
      tiles: [[`+${all ? st.lessons : p.lessons}`, t('stLessons')], [String(all ? activeDays().length : p.active), t('stDays')], [String(st.streak), t('streakDays')], [String(st.solid), t('stSolid')]],
      level: [t('courseLevel'), S.from && S.from !== S.level ? `${S.from} → ${S.level}` : S.level], band: C.IELTS_SKILLS.every(k => info[k].guess) ? [t('stGoal'), String(S.goal.target)] : [t('stBand'), `${guess ? '~' : ''}${C.overall(info)}`],
      footer: t('stFooter'), link: APP_LINK, note: t('stNote'), pet: petSvg(petStage(), 'happy') };
  }
  // one skill or one passed level as a picture: what the learner can do now, not how long they sat in the app
  function milestoneStory() {
    const base = storyData('all'), st = myStats(), cds = C.canDo(S.lessons, S.srs), got = cds.filter(x => x.state === 'done' || x.state === 'solid').length;
    const x = view.cd && cds.find(c => c.id === view.cd);
    return { ...base, kicker: x ? t('cdKicker') : t('lvKicker'), period: today(), hero: x ? x.level : view.lv,
      heroLabel: x ? t('cd_' + x.id) : fill('lvLabel', { p: view.p }),
      tiles: [[String(st.lessons), t('stLessons')], [String(st.solid), t('stSolid')], [String(got), t('cdCount')], st.streak ? [String(st.streak), t('streakDays')] : [String(st.words), t('rowWords').toLowerCase()]] };
  }
  // the placement result as a picture to post
  function resultStory(r) {
    const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
    return { kicker: t('rsKicker'), period: r.d || today(), hero: lvName(r.known), heroLabel: t('rsConfirmed'),
      tiles: [[r.study, t('rsCourse')], [r.listening ? lvName(r.heard) : '—', t('rsListen')], [String(sum(r.scores) + sum(r.listening?.scores)), t('rsRight')], [r.min ? `${r.min} ${t('min')}` : '—', t('rsTime')]],
      level: [t('rsIelts'), C.reference('ielts', r.known)], band: ['', ''],
      footer: t('rsFooter'), link: APP_LINK, note: t('rsNote'), pet: petSvg(3, 'happy') };
  }
  const shareRow = () => `<div class="row wrap">${navigator.share ? btn('shareCard', t('shareBtn'), '', 'primary') : ''}${btn('saveCard', t('savePhoto'), '', navigator.share ? '' : 'primary')}</div>`;
  let cardBlob = null;
  async function showCard() {
    const canvas = document.createElement('canvas');
    cardBlob = null;
    cardBlob = await ProgressCard.story(canvas, view.name === 'result' ? resultStory(view) : view.name === 'day' ? storyData('all', `${t('day')} ${dayNumber()}: ${t('dayDone')}`) : view.cd || view.lv ? milestoneStory() : storyData(view.per || 'all'));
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


  // item types: multiple choice, matching headings (fixed list, one paragraph each), completion (typed, word limit)
  const LETTER = n => String.fromCharCode(64 + n), ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'];
  function isetStart(x, ret) {
    const skill = x.kind === 'R' ? 'reading' : 'listening';
    const item = q => q.t === 'head' ? { type: 'choice', head: true, q: `${t('paragraph')} ${LETTER(q.p)}`, a: q.a, options: x.heads, skill }
      : q.t === 'gap' ? { type: 'gap', q: q.q, a: q.a, alts: q.alts || [], skill } : choice(q.q, q.a, q.wrong, { skill });
    startRun('ielts', x.questions.map(item), { id: x.id, tab: skill, lv: x.level, ret });
  }
  // the placement result as plain text: the tester sends it to the author, who checks the pass rule (docs/audits/placement_sim.py)
  function resultText(r, who) {
    const items = (src, marks) => C.LEVELS.map(l => [l, C.itemString(marks || {}, src, l)]).filter(([, x]) => x && /[01-]/.test(x)).map(([l, x]) => `  ${l} ${x}`);
    const ext = r.ext || {}, top = (l, of) => (of === 12 && ext[l] ? 18 : of), pass = (l, of) => (of === 12 ? (ext[l] ? 12 : 8) : 4);
    const sc = (scores, of) => C.LEVELS.filter((l, i) => !i || (scores[C.LEVELS[i - 1]] || 0) >= pass(C.LEVELS[i - 1], of)).map(l => `${l} ${scores[l] || 0}/${top(l, of)}`).join(', ');
    return ['Englishka placement test', `Date: ${r.d || today()}${r.min ? ` · ${r.min} min` : ''} · UI: ${lang()}`,
      `Tester: ${who.name || '-'} · own level: ${who.level || '?'} · IELTS: ${who.ielts || '-'}`,
      `Grammar: ${sc(r.scores, 12)} -> known ${r.known}, course ${r.study}`, ...items(DB.test, r.marks?.g),
      r.listening ? `Listening: ${sc(r.listening.scores, 6)} -> ${r.heard}` : 'Listening: skipped', ...(r.listening ? items(DB.listen, r.marks?.l) : []),
      ...(who.note ? [`Note: ${who.note}`] : []), 'Key: 1 right, 0 wrong, - "don\'t know", . not reached'].join('\n');
  }
  function sendBlock() {
    const w = S.tester || {};
    return card(`<h3>${t('sendTitle')}</h3><p class="muted">${t('sendHint')}</p><form data-form="tester">
      <label>${t('tName')}<input name="name" maxlength="40" value="${esc(w.name || '')}"></label>
      <label>${t('tLevel')}<select name="level"><option value="">${t('tUnknown')}</option>${C.LEVELS.map(l => `<option ${w.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label>${t('tIelts')}<input name="ielts" type="number" min="1" max="9" step="0.5" inputmode="decimal" value="${esc(w.ielts || '')}"></label>
      <label>${t('tNote')}<input name="note" maxlength="200" value="${esc(w.note || '')}"></label>
      <button class="btn primary">${t('sendBtn')}</button></form><div id="sent"></div>`);
  }
  // writing and speaking: repeating mistakes per question type, from the learner's own ticks
  function errCard(sk) {
    const parts = sk === 'writing' ? ['w1', 'w2'] : sk === 'speaking' ? ['sp1', 'sp2', 'sp3'] : [];
    const rows = parts.map(p => { const st = C.errorStats(S.errlog, p);
      return st.top.length ? `<p><b>${t(p[0] === 'w' ? 'wt' + p.slice(1) : p)}</b> · ${t('errAttempts')}: ${st.attempts}</p><ul>${st.top.slice(0, 3).map(x => `<li>${t('er_' + x.code)} · ${x.n}/${st.attempts}</li>`).join('')}</ul>` : ''; }).join('');
    return rows ? card(`<h3>${t('errLog')}</h3>${rows}${hint(t('errLogHint'))}`) : '';
  }
  // optional exam time for the running mock part
  function tickClock() {
    const el = document.getElementById('mockClock'), ck = S.mock?.clock;
    if (!el || !ck) return;
    const left = Math.round(C.partMinutes(ck.sk, view.part) * 60 - (Date.now() - ck.at) / 1000);
    el.classList.toggle('over', left <= 0);
    el.textContent = left > 0 ? `${t('timeLeft')} ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : t('mockUp');
  }
  // a mock part is saved: note whether it took longer than the exam allows
  function stopClock(sk) {
    const ck = S.mock?.clock;
    if (!ck || ck.sk !== sk) return;
    (S.mock.over ||= {})[sk] = Date.now() - ck.at > C.partMinutes(sk, view.part) * 60000;
    delete S.mock.clock;
  }
  const passageHtml = x => x.paras ? x.paras.map((p, i) => `<p class="en passage"><b class="plabel">${LETTER(i + 1)}</b> ${esc(p)}</p>`).join('') : `<p class="en passage">${esc(x.body)}</p>`;
  function rateForm(sk, part) {
    const cr = DB.criteria?.[sk] || [];
    if (!cr.length) return '';
    if (view.rated) return card(`<h3>${t('yourBand')}</h3><p class="big">${view.rated}</p><p class="muted">${t('ratingSaved')}</p>${!S.start ? btn('nav', t('continueBtn'), 'today', 'primary') : flow ? btn('nav', t('continueBtn'), 'mock', 'primary') : ''}`, 'focus');
    return `<form data-form="irate" class="card"><input type="hidden" name="sk" value="${sk}"><h3>${t('rateTitle')}</h3><p class="muted">${t('rateHint')}</p>
      ${cr.map(c => `<label>${esc(tx(c.t))}<select name="${c.id}" required><option value="">—</option>${[4, 5, 6, 7, 8, 9].map(b => `<option value="${b}">${b === 4 ? t('below5') : b === 9 ? '9' : b}</option>`).join('')}</select></label>
        <details class="hint"><summary><i>?</i>${t('whatBands')}</summary><div><ul>${[4, 5, 6, 7, 8, 9].map(b => (c.b[b] ? `<li><b>${b}</b> ${esc(tx(c.b[b]))}</li>` : '')).join('')}</ul></div></details>`).join('')}
      <label>${t('aiBand')}<input name="ai" type="number" min="3" max="9" step="0.5" inputmode="decimal"></label>
      ${C.ERROR_TYPES[part] ? `<fieldset class="errs"><legend>${t('errTitle')}</legend><p class="muted">${t('errHint')}</p>${C.ERROR_TYPES[part].map(c => `<label class="tick"><input type="checkbox" name="er_${c}"> ${t('er_' + c)}</label>`).join('')}<input type="hidden" name="part" value="${part}"></fieldset>` : ''}
      <button class="btn primary">${t('rateSave')}</button></form>`;
  }
  function practice(sk, lv) {
    const I = DB.ielts || {};
    const hasP = l => ['sp1', 'sp2', 'sp3', 'w1', 'w2'].some(p => (I[p]?.[l] || []).length);
    const levels = sk === 'reading' || sk === 'listening' ? ['A2', 'B1', 'B2', 'C1'] : ['A2', 'B1', 'B2', 'C1'].filter(hasP);
    if (!levels.includes(lv)) lv = levels.includes('B2') && C.LEVELS.indexOf(lv) > C.LEVELS.indexOf('B2') ? 'B2' : levels[0];
    const chips = `<div class="chips c${Math.min(levels.length, 4)}">${levels.map(l => btn('ilevel', l, l, l === lv ? 'primary small' : 'small')).join('')}</div>`;
    if (sk === 'reading' || sk === 'listening') {
      const kind = sk === 'reading' ? 'R' : 'L', sets = (DB.ielts_sets || []).filter(x => x.kind === kind && x.level === lv), nx = sets.find(x => !S.read?.[x.id]);
      return `${chips}${nx ? btn('iset', `${t('nextSet')}: ${esc(tx(nx.title))}`, nx.id, 'primary huge') : ''}
        <div class="stack">${sets.length ? sets.map(x => btn('iset', `<span class="num">${ICONS[sk]}</span><span class="grow">${esc(tx(x.title))}</span><small>${S.read?.[x.id] ? '✓ ' : ''}${x.level} · ${x.questions.length}</small>`, x.id, 'item rich')).join('') : `<p class="muted">${t('noItems')}</p>`}</div>${hint(t('setsHint'))}`;
    }
    const parts = sk === 'speaking' ? ['sp1', 'sp2', 'sp3'] : ['w1', 'w2'];
    const avail = parts.filter(p => (I[p]?.[lv] || []).length), part = avail.includes(view.part) ? view.part : avail[0];
    const list = part ? I[part][lv] : [], item = list.length ? list[(view.i || 0) % list.length] : null;
    if (!item) return `${chips}<p class="muted">${t('noItems')}</p>`;
    if (sk === 'writing') { view.ptext = tx(item); view.wpart = part; }
    const res = view.result;
    return `${chips}<div class="chips c${Math.min(avail.length, 3)}">${avail.map(p => btn('ipart', t(p[0] === 'w' ? 'wt' + p.slice(1) : p), p, p === part ? 'primary small' : 'small')).join('')}</div>
      ${card(`<p class="question">${esc(tx(item))}</p><p class="muted">${t(sk === 'speaking' ? 'spRec' + part.slice(2) : 'wRec' + part.slice(1))}</p>
        ${sk === 'speaking' ? `${btn('inext', t('nextPrompt'), '', 'primary')}${btn('nav', t('toLab'), 'lab')}`
          : `<form data-form="iwriting"><textarea name="text" rows="10" maxlength="6000" lang="en">${esc(view.text || '')}</textarea><button class="btn primary">${t('check')}</button></form>${btn('inext', t('nextPrompt'), '', 'ghost small')}`}`, 'focus')}
      ${sk === 'writing' && res ? card(`<h3>${res.words} / ${res.minWords} ${t('wordsCount')}</h3><p>${t('linkersUsed')}: ${res.linkers.length ? esc(res.linkers.join(', ')) : '—'}</p>
        ${res.issues.length ? `<ul>${res.issues.map(x => `<li>${t('w_' + x.code)}${x.sample ? ` <b>${esc(x.sample)}</b>` : ''}</li>`).join('')}</ul>` : `<p class="feedback good">${t('noIssues')}</p>`}${hint(t('checkLimit'))}${btn('copyAi', t('copyAi'), '', 'primary')}<div id="copied"></div>`) : ''}
      ${sk === 'writing' && res ? modelCard(part, lv) : ''}
      ${part === 'sp2' ? linked(lv, (view.i || 0) % list.length) : ''}
      ${sk === 'speaking' || res ? rateForm(sk, part) : ''}`;
  }
  // Part 3 questions that follow the Part 2 topic, as in the exam
  function linked(lv, idx) {
    const qs = DB.ielts?.sp3l?.[lv]?.[idx] || [];
    return qs.length ? card(`<h3>${t('p3linked')}</h3><ul>${qs.map(q => `<li class="question">${esc(tx(q))}</li>`).join('')}</ul>${hint(t('p3linkHint'))}`) : '';
  }
  // deadline: presets first, a month strip only on request; no raw date field, no OK button
  function whenPicker(g) {
    const preset = [3, 6, 12].find(n => g.date === inMonthsDate(n)), own = (g.date && !preset) || view.ownDate;
    const now = new Date(today() + 'T12:00:00'), months = Array.from({ length: 24 }, (_, i) => monthEnd(now.getFullYear(), now.getMonth() + 1 + i));
    const sel = g.date && g.date.slice(0, 7);
    const left = g.date ? Math.max(1, Math.round((new Date(g.date + 'T12:00:00') - now) / 2629746000)) : 0;
    return `<div class="chips two">${btn('noDate', t('noDate'), '', !g.date ? 'primary small' : 'small')}${[3, 6, 12].map(n => btn('inMonths', n === 12 ? `1 ${t('yr')}` : `${n} ${t('mon')}`, n, preset === n ? 'primary small' : 'small')).join('')}</div>
      ${own ? `<div class="monthstrip" role="listbox" aria-label="${t('ownDate')}">${months.map(d => btn('goalMonth', monPill(d), d, d.slice(0, 7) === sel ? 'mpill on' : 'mpill')).join('')}</div>` : btn('ownDate', t('ownDate'), '', 'ghost small linkish')}
      <p class="whenpill">${g.date ? `${t('goalBy')} <b>${fmtMonth(g.date)}</b> · ${left < 12 ? fill('leftMon', { n: left }) : fill('leftYr', { n: String(Math.round(left / 6) / 2).replace('.', lang() === 'en' ? '.' : ',') })}` : t('noDateNote')}</p>`;
  }
  function goalHtml(onboarding) {
    const g = S.goal, bn = bandNums();
    return `${onboarding ? '' : btn('nav', t('back'), 'today', 'ghost')}<h1>${t('goalTitle')}</h1>
      <h2>${t('goalTarget')}</h2><div class="chips c5">${C.TARGETS.map(n => btn('target', String(n), n, g.target === n ? 'primary small' : 'small')).join('')}</div>
      <h2>${t('goalWhen')}</h2>${whenPicker(g)}
      ${timePicker()}${card(planLine() + phaseCard(), 'focus')}
      ${onboarding ? btn('goalDone', t('next'), '', 'primary huge') : ''}`;
  }

  const Views = {
    listenIntro() {
      return `<h1>${t('listenPart')}</h1>${card(`<p>${t('listenIntro')}</p>${hint(t('listenMore'), t('more_info'))}`)}
        ${card(charPicker() + speedPicker())}${voicePicker()}
        ${btn('listenStart', t('start'), '', 'primary huge')}${btn('listenSkip', t('listenSkip'), '', 'ghost')}`;
    },
    result() {
      const same = view.study === S.level;
      return `<h1>${t('testDone')}</h1>
        ${card(`<p>${t('confirmed')}</p><p class="big">${view.known === 'zero' ? t('belowA1') : view.known}</p><p>${t('courseStarts')}: <b>${view.study}</b></p>`, 'focus')}
        ${card(C.LEVELS.map(l => { const n = view.scores[l], ext = view.ext || {}, of = l => (ext[l] ? 18 : 12), pass = l => (ext[l] ? 12 : 8);
          const prev = C.LEVELS[C.LEVELS.indexOf(l) - 1], reached = !prev || (view.scores[prev] || 0) >= pass(prev);
          return `<div class="meter ${!reached ? 'off' : (n || 0) >= pass(l) ? 'good' : 'bad'}"><span>${l}</span><b>${reached ? `${n || 0} / ${of(l)}` : '—'}</b><progress max="${of(l)}" value="${n || 0}"></progress></div>`; }).join('') + `${hint(t('passRule'))}`)}
        ${card(`<p>${t('listenResult')}</p><p class="big">${!view.listening ? t('notTaken') : view.heard === 'zero' ? t('belowA1') : view.heard}</p>${view.listening ? hint(C.LEVELS.filter((l, i) => !i || (view.listening.scores[C.LEVELS[i - 1]] || 0) >= 4).map(l => `${l}: ${view.listening.scores[l] || 0} / 6`).join('<br>'), t('details')) : ''}${S.moreListening ? `<p><b>${t('moreListenNote')}</b></p>` : ''}`)}
        ${card(`<h3>${t('rsShare')}</h3>${shareRow()}<div id="cardBox"></div>`)}
        ${sendBlock()}
        ${weakBlock(view.missed)}
        ${!S.start ? btn('toPlan', t('next'), '', 'primary huge')
          : same ? btn('nav', t('finish'), 'today', 'primary huge')
          : `${btn('setLevel', `${t('applyLevel')} ${view.study}`, view.study, 'primary huge')}${btn('nav', `${t('keepLevel')} ${S.level}`, 'today')}`}
        ${view.missed.length ? `<details class="card"><summary>${t('mistakesShow')} (${view.missed.length})</summary>${view.missed.map(m =>
          `<div class="miss"><small>${esc(m.level)}</small>${m.say ? `<p class="muted">${esc(m.say)}</p>` : ''}<p>${esc(m.q)}</p><p class="bad">${t('yours')}: ${m.value === null ? t('dontKnow') : esc(m.value)}</p><p class="good">${t('rightIs')}: ${esc(m.a)}</p>${aidHtml(m.why, m.lesson)}${S.start && unlockedLesson(m.lesson) ? btn('openWeak', t('openLesson'), m.lesson, 'small') : ''}</div>`).join('')}</details>` : ''}
        ${card(`<p><b>${t('grammarOnly')}</b></p>${hint(t('grammarOnlyMore'), t('more_info'))}<a class="btn" href="https://www.efset.org" target="_blank" rel="noopener">${t('efset')}</a>`)}
        ${levelPicker()}`;
    },
    day() {
      return `<h1>${t('dayDone')}</h1><p class="lead">${say('done') || t('allDone')}</p>${lateNote()}<div id="cardBox"></div>
        <div class="row">${btn('saveCard', t('savePhoto'), '', 'primary')}${navigator.share ? btn('shareCard', t('shareBtn')) : ''}</div>
        ${btn('nav', t('finish'), 'today', 'ghost')}`;
    },
    library() {
      return `${btn('nav', t('back'), 'today', 'ghost')}<div class="top"><h1>${t('library')}</h1>${princBtn('library')}</div>${hint(t('libraryHint'))}<div class="hub">${btn('nav', t('words'), 'words')}${btn('nav', t('speak'), 'speak')}${btn('nav', t('me'), 'me')}${btn('nav', t('more'), 'more')}</div>` + BLOCKS.map(([id, lv, focus]) => {
        const ls = DB.lessons.filter(x => lv.includes(x.level)), done = ls.filter(x => S.lessons[x.id]?.passed).length;
        const tn = DB.texts.filter(x => lv.includes(x.level)).length, dn = DB.dialogs.filter(x => lv.includes(x.level)).length;
        return `<button type="button" class="shelf shelf-${id.toLowerCase()} ${focus ? 'focusShelf' : ''}" data-action="shelf" data-arg="${id}">
          <span class="shelfTop"><span class="shelfName">${lv.join('–')}</span><span class="shelfBadges">${focus ? `<b class="badge">${t('mainFocus')}</b>` : ''}${lv.includes(S.level) ? `<b class="badge solid">${t('youHere')}</b>` : ''}</span></span>
          <span class="shelfTitle">${t('l_' + id)}</span>
          <span class="pills"><i>${ICONS.lesson}${ls.length} ${t('lessonsN')}</i><i>${ICONS.text}${tn} ${t('textsN')}</i><i>${ICONS.dialog}${dn} ${t('dialogsN')}</i></span>
          <span class="shelfProg"><progress max="${ls.length}" value="${done}"></progress><b>${done}/${ls.length}</b></span></button>`;
      }).join('') + `<h2>${t('lifeTitle')}</h2><div class="tiles">${PACKS.map(p => btn('pack', `<b class="pct">${packPct(p)}%</b><span class="grow">${esc(tx(p))}</span><progress max="100" value="${packPct(p)}"></progress>`, p.id, 'tile')).join('')}</div>
        <h2>${t('tools')}</h2>${hint(t('toolsHint'))}${hub()}`;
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
        ${pr.length ? card(`<h3>${t('weak')}</h3>${weakRows(pr.slice(0, 1))}`, 'warm') : ''}
        <div class="hub">${btn('nav', t('course'), 'course')}${btn('nav', t('tests'), 'tests')}</div>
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
      const per = view.per || 'all';
      if (view.cd || view.lv) return `${btn('nav', t('back'), 'me', 'ghost')}<h1>${t('shareTitle')}</h1>${shareRow()}<div id="cardBox"></div>`;
      return `${back()}<h1>${t('shareTitle')}</h1>${hint(t('shareHint'))}
        <div class="chips fluid">${['7', '30', 'all'].map(p => btn('per', t(p === 'all' ? 'prAll' : 'pr' + p), p, p === per ? 'primary small' : 'small')).join('')}</div>
        ${shareRow()}<div id="cardBox"></div>`;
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
        <div class="hub">${C.badges(myStats()).map(b => `<div class="card badgecard ${b.got ? 'got' : ''}">${b.got ? '✓ ' : ''}${t('b_' + b.id)}</div>`).join('')}</div><p class="muted">${t('badgeNote')}</p>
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
        ${paraCard()}
        ${(() => { const ls = mixLessons(); return card(`<h3>${t('mixTitle')}</h3><p>${ls.length ? fill('mixHint', { topics: ls.map(L => esc(tx(L.title))).join(' · ') }) : t('mixLocked')}</p>${ls.length ? btn('mixed', t('start'), '', 'primary') : ''}`); })()}
        ${card(`<h3>${t('vocabTest')}</h3><p>${t('vocabHint')}</p>${btn('vocab', t('start'), '', 'primary')}`)}
        ${card(`<h3>${t('levelTest')} ${S.level}</h3><p>${t('levelHint')}</p>${ready ? btn('final', t('start'), S.level, 'primary') : ''}`)}
        ${card(`<h3>${t('takeTest')}</h3><p>${t('retakeHint')}</p>${btn('test', t('start'))}${S.lastTest ? btn('lastResult', t('lastResult'), '', 'ghost') : ''}`)}
        <h2>${t('history')}</h2>${last.length ? card(`<ul>${last.map(h => `<li>${esc(h.date)} · ${name(h)} · <b>${Number(h.pct) || 0}%</b></li>`).join('')}</ul>`) : `<p class="muted">${t('noData')}</p>`}`;
    },
    res() {
      const types = ['site', 'channel', 'video', 'text', 'other'];
      const shown = S.res.filter(r => !view.type || r.type === view.type);
      const link = (url, title) => { const u = C.safeUrl(url); return u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>` : esc(title); };
      const G = DB.guide || [];
      return `${back()}<h1>${t('resources')}</h1>${hint(t('resHint'))}
        ${DB.ielts || DB.ielts_sets.length ? btn('nav', `<span class="grow"><b>${t('ieltsPractice')}</b><small>${t('ieltsCardText')}</small></span>`, 'ielts', 'item rich primary') : ''}
        ${G.length ? `<h2>${t('recommend')}</h2><div class="stack">${G.map(sec => btn('guide', `<span class="grow"><b>${esc(tx(sec.title))}</b><small>${esc(tx(sec.summary))}</small></span>`, sec.id, 'item rich')).join('')}</div>` : ''}
        <h2>${t('starter')}</h2>${card(`<ul>${STARTER.map(([n, u, k]) => `<li>${link(u, n)}<br><span class="muted">${t(k)}</span></li>`).join('')}</ul>`)}
        <details class="card"><summary>${t('myLinks')}${S.res.length ? ` (${S.res.length})` : ''}</summary>
        <form data-form="res"><label>${t('title')}<input name="title" required maxlength="100"></label>
          <label>${t('link')}<input name="url" inputmode="url" autocapitalize="off" maxlength="500" placeholder="https://"></label>
          <label>${t('kind')}<select name="type">${types.map(k => `<option value="${k}">${t('r_' + k)}</option>`).join('')}</select></label>
          <label>${t('note')}<textarea name="note" rows="3" maxlength="2000"></textarea></label><button class="btn primary">${t('add')}</button></form>
        <div class="row wrap">${['', ...types].map(k => btn('filter', t(k ? 'r_' + k : 'all'), k, (view.type || '') === k ? 'primary small' : 'small')).join('')}</div>
        ${shown.map(r => card(`<h3>${link(r.url, r.title)}</h3><p class="muted">${types.includes(r.type) ? t('r_' + r.type) : ''}</p>${r.note ? `<p class="note">${esc(r.note)}</p>` : ''}${btn('delRes', t('del'), r.id, 'small ghost')}`)).join('')}</details>`;
    },
    guide() {
      const sec = (DB.guide || []).find(x => x.id === view.id);
      if (!sec) return `${btn('nav', t('guideBack'), 'res', 'ghost')}`;
      return `${btn('nav', t('guideBack'), 'res', 'ghost')}<h1>${esc(tx(sec.title))}</h1>${card(`<p>${esc(tx(sec.summary))}</p>`, 'focus')}
        ${sec.items.map((it, n) => `<details class="card guideItem" ${n === 0 ? 'open' : ''}><summary><span class="grow">${esc(tx(it.title))}</span>${it.min ? `<b class="badge">${it.min} ${t('min')}</b>` : ''}</summary><p>${esc(tx(it.body))}</p></details>`).join('')}
        ${sec.links.length ? `<h2>${t('resources')}</h2>${card(`<ul>${sec.links.map(l => `<li><a href="${esc(C.safeUrl(l.url) || '#')}" target="_blank" rel="noopener noreferrer">${esc(l.name)}</a><br><span class="muted">${esc(tx(l.note))}</span></li>`).join('')}</ul>`)}` : ''}`;
    },
    ielts() {
      const I = DB.ielts || {}, tab = view.tab || 'speaking', lv = view.lv || ieltsLevel();
      const tabs = ['speaking', 'writing', 'reading', 'listening', 'tips'];
      let body = '';
      if (tab === 'speaking' || tab === 'writing') {
        const parts = tab === 'speaking' ? ['sp1', 'sp2', 'sp3'] : ['w1', 'w2'];
        const avail = parts.filter(p => (I[p]?.[lv] || []).length);
        const part = avail.includes(view.part) ? view.part : avail[0];
        const list = part ? I[part][lv] : [], item = list.length ? list[(view.i || 0) % list.length] : null;
        body = !item ? `<p class="muted">${t('noItems')}</p>` : `<div class="chips c${Math.min(avail.length, 3)}">${avail.map(p => btn('ipart', t(p[0] === 'w' ? 'wt' + p.slice(1) : p), p, p === part ? 'primary small' : 'small')).join('')}</div>
          ${card(`<p class="question">${esc(tx(item))}</p><p class="muted">${t(tab === 'speaking' ? 'spRec' + part.slice(2) : 'wRec' + part.slice(1))}</p>
            ${tab === 'speaking' ? `${btn('inext', t('nextPrompt'), '', 'primary')}${btn('nav', t('toLab'), 'lab')}`
            : `<form data-form="iwriting"><textarea name="text" rows="10" maxlength="6000" lang="en">${esc(view.text || '')}</textarea><button class="btn primary">${t('check')}</button></form>${btn('inext', t('nextPrompt'), '', 'ghost small')}`}`, 'focus')}
          ${tab === 'writing' && view.result ? card(`<h3>${view.result.words} / ${view.result.minWords} ${t('wordsCount')}</h3><p>${t('linkersUsed')}: ${view.result.linkers.length ? esc(view.result.linkers.join(', ')) : '—'}</p>
            ${view.result.issues.length ? `<ul>${view.result.issues.map(x => `<li>${t('w_' + x.code)}${x.sample ? ` <b>${esc(x.sample)}</b>` : ''}</li>`).join('')}</ul>` : `<p class="feedback good">${t('noIssues')}</p>`}${hint(t('checkLimit'))}${btn('copyAi', t('copyAi'), '', 'primary')}<div id="copied"></div>`) : ''}${tab === 'writing' && view.result ? modelCard(part, lv) : ''}`;
        if (tab === 'writing' && item) { view.ptext = tx(item); view.wpart = part; }
      } else if (tab === 'reading' || tab === 'listening') {
        const kind = tab === 'reading' ? 'R' : 'L', sets = (DB.ielts_sets || []).filter(x => x.kind === kind && (x.level === lv));
        body = `${hint(t('setsHint'))}${kind === 'R' ? paraCard() : ''}<div class="stack">${sets.length ? sets.map(x => btn('iset', `<span class="num">${ICONS[kind === 'R' ? 'text' : 'dialog']}</span><span class="grow">${esc(tx(x.title))}</span><small>${S.read?.[x.id] ? '✓ ' : ''}${x.level} · ${x.questions.length}</small>`, x.id, 'item rich')).join('') : `<p class="muted">${t('noItems')}</p>`}</div>`;
      } else {
        const tips = [...Object.keys(I.tip || {}).flatMap(sk => (I.tip[sk]?.[lv] || []).map(x => [sk, x]))];
        body = `${card(`<h3>${t('examTips')}</h3>${['listening', 'reading', 'writing', 'speaking'].map(sk => { const l = tips.filter(x => x[0] === sk); return l.length ? `<h3>${t('it_' + sk)}</h3><ul>${l.map(x => `<li>${esc(tx(x[1]))}</li>`).join('')}</ul>` : ''; }).join('')}`)}
          ${(I.cl?.[lv] || []).length ? card(`<h3>${t('selfCheck')}</h3><ul>${I.cl[lv].map(x => `<li>${esc(tx(x))}</li>`).join('')}</ul>`) : ''}`;
      }
      return `${btn('nav', t('guideBack'), 'res', 'ghost')}<h1>IELTS</h1>${hint(t('ieltsHint'))}
        <div class="chips c4">${['A2', 'B1', 'B2', 'C1'].map(l => btn('ilevel', l, l, l === lv ? 'primary small' : 'small')).join('')}</div>
        <div class="tabs">${tabs.map(k => btn('itab', t('it_' + k), k, k === tab ? 'primary small' : 'small')).join('')}</div>${body}`;
    },
    iset() {
      const x = (DB.ielts_sets || []).find(y => y.id === view.id);
      if (!x) return btn('iback', t('back'), '', 'ghost');
      const R = x.kind === 'R', left = 2 - (view.plays || 0);
      return `${btn('iback', t('back'), '', 'ghost')}<h1>${esc(tx(x.title))}</h1><p class="muted">${x.level} · ${x.questions.length}</p>
        ${R ? card(passageHtml(x)) : `<button type="button" class="btn primary huge" data-action="iplay" ${left <= 0 ? 'disabled' : ''}>${t('playScript')} · ${Math.max(0, left)} ${t('playsLeft')}</button>`}
        ${btn('isetQuiz', t('startSet'), x.id, 'primary huge')}`;
    },
    quiz: quizView,
    today() {
      const d = dayRec(), steps = daySteps(), at = steps.findIndex(s => !d.done[s.id]), step = steps[at];
      const info = bandInfo(), ov = C.overall(info), last = S.mocks[0];
      const gd = S.goal.date ? ` · ${fmtMonth(S.goal.date)}` : '';
      return `${petCall()}${topBar()}
        ${card(`<div class="goalHead"><div><small>${t('target')}</small><b class="big">${S.goal.target}</b></div><div><small>${t('nowBand')}</small><b class="big">${ov}</b></div><div class="grow"><small>${t('day')} ${dayNumber()}${gd}</small></div></div>
          ${planLine()}${phaseCard()}${btn('nav', t('editGoal'), 'goal', 'ghost small')}`)}
        ${card(`<h3>${t('bandsTitle')}</h3>${C.IELTS_SKILLS.map(k => bandBar(k, info[k])).join('')}${C.IELTS_SKILLS.some(k => info[k].guess) ? hint(t('estNote')) : ''}`)}
        ${firstWeek()}
        ${installCard(true)}
        ${cueCard()}
        ${(() => { const miss = repairList(); return miss.length && !dayComplete() ? `<div class="nudge calm" data-testid="repair"><p><b>${t('repairTitle')}</b></p><p>${fill('repairMsg', { n: C.streak(S.days, C.addDays(miss[0], -1)) })}</p></div>` : d.repaired ? `<p class="nudge calm">${t('repairDone')}</p>` : ''; })()}
        ${isLate() && step ? `<p class="nudge calm">${t('lateStart')}</p>` : ''}
        ${d.comeback && !dayComplete() ? `<div class="nudge calm"><p>${t('cbMsg')}</p>${btn('fullDay', t('cbFull'), '', 'ghost small')}</div>` : ''}
        ${card(`<h3>${t('todayPlan')}</h3><div class="ring" style="--p:${Math.round(100 * steps.filter(s => d.done[s.id]).length / steps.length)}"><b>${steps.filter(s => d.done[s.id]).length}/${steps.length}</b></div>
          <ol class="steps">${steps.map((s, i) => `<li class="${d.done[s.id] ? 'is-done' : i === at ? 'current' : ''}">${stepName(s.id)} <small>${s.minutes} ${t('min')}</small></li>`).join('')}</ol>
          ${step ? `${btn('planGo', `${at === 0 ? t('startSession') : t('continueS')}: ${stepName(step.id)}`, step.id, 'primary huge')}${btn('done', t('skipDone'), step.id, 'ghost small')}`
            : `<p class="feedback good">${t('allDone')}</p>${lateNote()}${btn('nav', t('openDayCard'), 'day', 'primary')}`}${hint(t('planNote'))}`, 'focus')}
        ${card(`<h3>${t('mockTitle')}</h3>${last ? `<p>${t('mockLast')}: <b>${last.overall}</b> · ${last.d}</p>` : ''}${btn('nav', S.mock ? t('continueBtn') : t('mockStart'), 'mock', 'primary')}`)}
        ${activeDays().length ? (() => { const p = C.periodStats(S.days, S.history, C.addDays(today(), -6), today());
          return card(`<h3>${t('stKicker')}</h3><p>${t('stWeek').replace('{w}', p.words).replace('{l}', p.lessons)}</p>${btn('nav', t('stShareNow'), 'share', 'primary')}`); })() : ''}
        ${petCard(false)}
        ${card(`<p>${cheer()}</p>${S.why ? `<p class="muted">${t('myWhy')}: ${esc(S.why)}</p>` : ''}${btn('toneNext', `${t('tone')}: ${t('tone_' + S.tone)}`, '', 'ghost small')}`)}`;
    },
    skill() {
      const sk = view.skill, info = bandInfo()[sk], lv = view.lv || C.practiceLevel(info.band, S.goal.target);
      const hist = S.bandLog.filter(x => x.skill === sk).slice(-5).reverse();
      const head = !S.start ? btn('nav', t('back'), 'today', 'ghost') : flow ? btn('nav', t('back'), 'mock', 'ghost') : topBar();
      return `${head}<h1>${t('it_' + sk)}</h1>
        ${card(`<div class="goalHead"><div><small>${t('nowBand')}</small><b class="big">${info.band}${info.guess ? '~' : ''}</b></div><div><small>${t('target')}</small><b class="big">${S.goal.target}</b></div></div>${info.guess ? hint(t('estNote')) : ''}`)}
        ${practice(sk, lv)}
        ${errCard(sk)}
        ${hist.length ? card(`<h3>${t('bandHistory')}</h3><ul>${hist.map(x => `<li>${x.d} · <b>${x.band}</b> · ${t('src_' + x.src)}</li>`).join('')}</ul>`) : ''}`;
    },
    goal() {
      return goalHtml(false);
    },
    predict() {
      return `${btn('nav', t('back'), 'today', 'ghost')}<h1>${t('weekly')}</h1>${card(`<h3>${t('predQ')}</h3><div class="stack">${[40, 60, 80, 95].map(n => btn('predict', t('pr_' + n), n)).join('')}</div>${btn('predict', t('predSkip'), 'skip', 'ghost small')}<p class="muted">${t('predNote')}</p>`, 'focus')}`;
    },
    mock() {
      const m = S.mock, last = S.mocks[0];
      const tm = card(`${btn('mockTimer', S.mockTimer ? t('timerOn') : t('timerOff'), '', 'small' + (S.mockTimer ? ' primary' : ''))}<p class="muted">${t('timerHint')}</p>`);
      if (!m) return `${btn('nav', t('back'), 'today', 'ghost')}<h1>${t('mockTitle')}</h1>${card(`<p>${t('mockText')}</p><h3>${t('predBand')}</h3><div class="chips">${predBands().map(b => btn('mockStart', String(b), b, 'small')).join('')}</div><p class="muted">${t('predBandNote')}</p>${btn('mockStart', t('mockStart'), '', 'primary huge')}`)}${tm}
        ${S.mocks.length ? card(`<h3>${t('mockLast')}</h3>${S.mocks.slice(0, 5).map(x => `<p>${x.d} · ${t('mockOverall')} <b>${x.overall}</b> · ${C.IELTS_SKILLS.map(k => `${t('it_' + k)[0]} ${x.bands[k]}`).join(' · ')}${x.guess ? ` · ${t('predShort')} ${x.guess}` : ''}</p>`).join('')}${S.mocks[0].guess ? `<p class="nudge calm">${calib(S.mocks[0].guess, S.mocks[0].overall, 0.5)}</p>` : ''}`) : ''}`;
      const done = Object.keys(m.bands).length;
      return `${btn('nav', t('back'), 'today', 'ghost')}<h1>${t('mockTitle')}</h1>${hint(t('mockText'))}
        ${card(C.IELTS_SKILLS.map(k => `<div class="mockrow"><span>${t('it_' + k)}</span><b>${m.bands[k] ?? t('mockTodo')}${m.over?.[k] ? ` <small class="bad">${t('overTime')}</small>` : ''}</b>${btn('mockGo', m.bands[k] ? t('mockRedo') : t('mockDo'), k, 'small' + (m.bands[k] ? ' ghost' : ' primary'))}</div>`).join(''))}
        ${done >= 2 ? btn('mockFinish', t('mockFinish'), '', 'primary huge') : `<p class="muted">${t('mockNeed')}</p>`}${tm}`;
    },
    course() {
      return `<div class="top"><h1>${t('course')}</h1>${princBtn('course')}</div>${hint(t('coreNote'))}` + C.LEVELS.map(l => {
        const ls = levelLessons(l), done = ls.filter(x => S.lessons[x.id]?.passed).length;
        return `<h2>${l} <small>${done}/${ls.length}</small></h2>` + (unlocked(l)
          ? `${lessonList(l)}${done === ls.length ? btn('final', t('levelTest') + (S.finals[l] ? ` ✓ ${S.finals[l]}%` : ''), l, 'primary') : ''}`
          : `<p class="muted">—</p>`);
      }).join('');
    },
    lesson() {
      const L = DB.lessons.find(x => x.id === view.id);
      return `${view.back === 'result' ? btn('reviewTest', t('back'), '', 'ghost') : btn('nav', t('back'), 'course', 'ghost')}<h1>${esc(tx(L.title))}</h1>
        ${S.simple && DB.simple?.[L.id] ? card(`<h3>${t('plainTitle')}</h3><p>${esc(DB.simple[L.id][idx3()] || DB.simple[L.id][0])}</p>`, 'focus') : ''}
        ${card(`<h2>${t('rule')}</h2><p>${esc(tx(L.rule))}</p><p class="formula">${esc(L.formula)}</p>${nativeHint(L.rule)}`)}
        <h2>${t('examples')}</h2>${L.examples.map(e => card(`<p class="en">${esc(e.en)}</p>${sayBtns(e.en)}
          ${lang() !== 'en' ? `<details><summary>${t('showTr')}</summary><p>${esc(e[lang()])}</p></details>` : ''}`)).join('')}
        ${btn('quizLesson', t('exercises'), L.id, 'primary')}`;
    },
    words() {
      const q = queue();
      const solid = C.solidCount(S.srs), started = Object.keys(S.srs).filter(k => !k.startsWith('f:')).length;
      const head = `${btn('nav', t('back'), 'library', 'ghost')}<div class="top"><h1>${t('words')}</h1>${princBtn('words')}</div>
        <div class="chips">${['mix', 'type', 'choose'].map(k => btn('wmode', t('wm_' + k), k, S.wmode === k ? 'primary small' : 'small')).join('')}</div>
        <p class="muted">${t('wSolid')}: <b>${solid}</b> · ${t('wPractice')}: ${started - solid} · ${t('wToday')}: ${q.length}</p><p><small>${t("wSolidNote")}</small></p>`;
      const w = q[0];
      let body;
      if (!w) body = card(t('doneWords'));
      else body = wordStage(w);
      return head + body + `<div class="hub">${btn('nav', t('formulaCards'), 'cards')}</div><details class="card"><summary>${t('addWord')}</summary><form data-form="add">
        <label>${t('word')}<input name="w" required maxlength="60"></label><label>${t('meaning')}<input name="m" required maxlength="160"></label><button class="btn">${t('add')}</button></form></details>`;
    },
    speak() {
      const ls = DB.lessons.filter(x => unlocked(x.level) && x.level === S.level);
      const ds = DB.dialogs.filter(x => unlocked(x.level)).sort(nextFirst), readList = DB.texts.filter(x => unlocked(x.level)).sort(nextFirst);
      // a short list: the next recordings to do, the rest on request
      const short = list => (view.all ? list : list.slice(0, 5));
      return `${btn('nav', t('back'), 'library', 'ghost')}<div class="top"><h1>${t('speak')}</h1>${princBtn('speak')}</div>${btn('nav', t('lab'), 'lab', 'primary huge')}${hint(t('speakHow'))}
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
      const info = bandInfo();
      return `${btn('nav', t('back'), 'today', 'ghost')}<div class="top"><h1>${t('me')}</h1>${gearBtn()}</div>${canDoCard()}${memoryCard()}${compareCard()}${recordsCard()}${duoCard()}${card(`<h3>${t('bandsTitle')}</h3>${C.IELTS_SKILLS.map(k => bandBar(k, info[k])).join('')}`)}${playerBar()}${petCard(true)}${btn('nav', t('skills'), 'skills', 'primary huge')}
        ${card(`<h2>${t('current')}</h2>${C.SKILLS.map(k => meter(t('sk_' + k), C.accuracy(S.skill[k]))).join('')}
          ${hint(t('currentNote'))}<p>${t('learned')}: ${learned} · ${t('week')}: ${C.lastDays(S.days, today())}/7</p>`)}
        ${S.lastTest ? btn('reviewTest', t('reviewLast')) : ''}
        ${card(`<h2>${t('weak')}</h2>${pr.length ? weakRows(pr) : `<p>${t('noWeak')}</p>`}`, pr.length ? 'warm' : '')}
        ${card(`<h2>${t('stats')}</h2><p>${t('lessonsDone')}: ${passed}/${DB.lessons.length}</p><p>${t('words')}: ${Object.keys(S.srs).filter(k => !k.startsWith('f:')).length}/${allWords().length}</p>
          <p>${streakText()}</p><p>${t('forecast')}: <b>${f.level}</b></p>${hint(t('forecastNote'))}`)}`;
    },
    settings() {
      return `${btn('nav', t('back'), 'today', 'ghost')}<h1>${t('settings')}</h1>
        ${installCard(false)}
        ${card(`<h2>${t('goalTitle')}: ${S.goal.target}</h2>${btn('nav', t('editGoal'), 'goal')}`)}
        ${card(`<h2>${t('secListen')}</h2>${charPicker()}${speedPicker()}<label class="switch"><input type="checkbox" data-toggle="moreListening" ${S.moreListening ? 'checked' : ''}> ${t('moreListenToggle')}</label>`)}
        ${voicePicker()}
        ${!NATIVE && Array.isArray(DB.audio) && DB.audio.length && 'caches' in window ? card(`<h2>${t('audioTitle')}</h2><p class="muted">${fill('audioNote', { mb: AUDIO_MB })}</p><p id="audioStat" class="muted" aria-live="polite"></p>${btn('audioAll', t('audioGet'), '', 'primary')}`) : ''}
        ${card(`<h2>${t('secAids')}</h2>${toggle('simple', 'simpleToggle', 'simpleNote')}${toggle('logic', 'logicToggle', 'logicNote')}${tonePicker()}`)}
        ${card(timePicker())}
        ${card(`<h2>${t('language')}</h2><div class="row">${[['ru', 'Русский'], ['kk', 'Қазақша'], ['en', 'English']].map(([k, n]) => btn('lang', n, k, lang() === k ? 'primary' : '')).join('')}</div>${high() ? `<p class="muted">${t('langHigh')}</p>` : ''}`)}
        ${card(`<h2>${t('yourLevel')}: ${S.level}</h2>${btn('test', t('retake'))}${levelPicker()}`)}
        ${card(`<h2>${t('secData')}</h2><div class="stack">${btn('export', t('exportP'))}<label class="btn file">${t('importP')}<input type="file" accept=".json,application/json" data-file="import" hidden></label>${btn('reset', t('reset'), '', 'bad')}</div>`)}
        ${window.Intro ? card(`<h2>${t('themeTitle')}</h2><div class="chips fluid">${['light', 'dark'].map(k => btn('theme', t('theme_' + k), k, Intro.theme() === k ? 'primary small' : 'small')).join('')}</div>`) : ''}
        ${card(`<h2>${t('introTitle')}</h2><p class="muted">${t('introNote')}</p><div class="stack">${btn('intro', t('introOpen'))}${window.Helper ? btn('tour', t('tourOpen')) : ''}${window.Helper ? btn('helperOff', Helper.isOff() ? t('hp_on') : t('hp_offBtn'), '', 'ghost') : ''}</div>`)}
        ${apkCard()}
        ${NATIVE ? '' : `<details class="card"><summary>${t('install')}</summary><p>${t('installIos')}</p><p>${t('installAndroid')}</p><p class="muted">${t('installNote')}</p></details>`}
        <details class="card"><summary>${t('netTitle')}</summary><p><b>${t('netOffline')}</b></p><p>${t('netOfflineList')}</p><p><b>${t('netOnline')}</b></p><p>${t('netOnlineList')}</p></details>
        <p class="muted">${t('about')}</p><p class="muted">${t('version')}: ${version}</p>${NATIVE ? `<a class="btn ghost" href="${RELEASE}" target="_blank" rel="noopener">${t('apkUpdate')}</a>` : ''}`;
    },
    principle() {
      const mods = ['test', 'course', 'words', 'speak', 'library', 'today'];
      return `${btn('nav', t('back'), ['today', 'course', 'words', 'speak', 'library'].includes(view.from) ? view.from : 'today', 'ghost')}<h1>${t('princTitle')}</h1>
        ${card(`<p>${t('princIntro')}</p>`, 'focus')}` + mods.map(m => card(`<h3>${t('pr_' + m)}</h3><p><b>${t('prLess')}:</b> ${t('pr_' + m + '_a')}</p><p><b>${t('prGain')}:</b> ${t('pr_' + m + '_b')}</p>`, view.mod === m || (view.mod === 'speak' && m === 'speak') ? 'focus' : '')).join('');
    }
  };
  const recorder = () => `<div class="card recorder">${btn('rec', t('record'), '', 'primary')}<div id="playback"></div></div>`;

  /* ---------- actions ---------- */
  const actions = {
    nav: a => go(a),
    intro: () => window.Intro && Intro.open(lang(), petSvg),
    audioAll: () => { audioAll(); },
    install: () => { const e = installEvt; if (!e) return; e.prompt(); e.userChoice.then(c => { if (c.outcome === 'accepted') installEvt = null; render(); }).catch(() => {}); },
    installLater: () => { localStorage.setItem('englishka-install-hide', '1'); render(); },
    theme: a => { Intro.setTheme(a); render(); },
    tour: () => { go('today'); setTimeout(startTour, 400); },
    helperOff: () => { Helper.setOff(!Helper.isOff()); render(); },
    // from B1 English is the default; choosing Russian or Kazakh there switches the interface back, English switches it to English again
    lang: a => { if (high() && S.start) { S.enHigh = a === 'en'; if (a !== 'en') S.ui = a; } else S.ui = a; save(); render(); },
    zero: () => { S.known = 'zero'; S.level = S.from = 'A1'; save(); render(); },
    test: () => { const all = DB.test.map((q, i) => choice(q.q === '@' ? t('pickCorrect') : q.q, q.a, q.wrong, { no: i + 1, level: q.level, lesson: q.lesson, why: DB.why?.T?.[i + 1], extra: !!q.extra }));
      startRun('placement', all.filter(x => !x.extra), { t0: Date.now(), pool: all.filter(x => x.extra), ext: {} }); },
    minutes: a => { S.minutes = Number(a); view.sim = null; resetPlan(); render(); },
    perWeek: a => { S.perWeek = Number(a); resetPlan(); render(); },
    target: a => { S.goal.target = Number(a); resetPlan(); render(); },
    noDate: () => { S.goal.date = null; view.ownDate = false; resetPlan(); render(); },
    inMonths: a => { S.goal.date = inMonthsDate(a); view.ownDate = false; resetPlan(); render(); },
    ownDate: () => { view.ownDate = true; render(); setTimeout(() => document.querySelector('.mpill.on, .mpill')?.scrollIntoView({ inline: 'center', block: 'nearest' }), 0); },
    goalMonth: a => { if (a <= today()) return; S.goal.date = a; view.ownDate = true; resetPlan(); render(); setTimeout(() => document.querySelector('.mpill.on')?.scrollIntoView({ inline: 'center', block: 'nearest' }), 0); },
    goalDone: () => { S.goal.set = true; save(); render(); },
    skill: a => go('skill', { skill: a }),
    planGo: a => {
      if (a === 'review') return go('words');
      if (a === 'mock') {
        if (!S.mock) { S.mock = { d: today(), bands: {} }; save(); }
        const bn = bandNums(), next = C.IELTS_SKILLS.filter(k => S.mock.bands[k] == null).sort((x, y) => bn[x] - bn[y])[0];
        return next ? actions.mockGo(next) : go('mock');
      }
      if (a === 'lesson') { const L = nextLesson(); return L ? go('lesson', { id: L.id }) : go('library'); }
      if (a === 'listening' || a === 'reading') { const x = nextSet(a); if (x) return go('iset', { id: x.id, ret: { name: 'today' } }); }
      go('skill', { skill: a });
    },
    mockTimer: () => { S.mockTimer = !S.mockTimer; if (!S.mockTimer && S.mock) delete S.mock.clock; save(); render(); },
    per: a => { view.per = a; render(); },
    lastResult: () => { if (S.lastTest) go('result', { ...S.lastTest }); },
    mockStart: a => { S.mock = { d: today(), bands: {}, ...(a ? { guess: Number(a) } : {}) }; save(); go('mock'); },
    mockGo: a => {
      flow = { kind: 'mock' };
      if (S.mockTimer && S.mock) { S.mock.clock = { sk: a, at: Date.now() }; save(); }
      if (a === 'reading' || a === 'listening') { const x = nextSet(a); if (x) return go('iset', { id: x.id, ret: { name: 'mock' } }); }
      go('skill', { skill: a, lv: C.practiceLevel(bandNums()[a], S.goal.target) });
    },
    mockFinish: () => {
      const m = S.mock, bn = bandNums(), bands = {};
      C.IELTS_SKILLS.forEach(k => { bands[k] = m.bands[k] ?? bn[k]; });
      S.mocks = [{ d: m.d, bands, overall: C.overall(bands), ...(m.over ? { over: m.over } : {}), ...(m.guess ? { guess: m.guess } : {}) }, ...S.mocks].slice(0, 20); S.mock = null; flow = null; resetPlan(); gain(30); go('mock');
    },
    diagGo: a => {
      if (a === 'reading') {
        const had = S.bandLog.filter(x => x.skill === 'reading' && x.src === 'diag').slice(-1)[0], lv = had ? C.levelForBand(had.band + (had.band >= 5 ? .5 : 0)) : 'B1';
        const x = (DB.ielts_sets || []).find(y => y.kind === 'R' && y.level === lv && !S.read?.[y.id]) || (DB.ielts_sets || []).find(y => y.kind === 'R' && y.level === lv);
        if (x) return isetStart(x, { name: 'today' });
      }
      go('skill', { skill: a, lv: 'B1' });
    },
    diagDone: () => { S.diagDone = true; save(); render(); },
    iback: () => { const r = view.ret || { name: 'ielts' }; go(r.name, r); },
    iret: () => { const r = run?.ret || { name: 'ielts' }; run = null; go(flow?.kind === 'mock' ? 'mock' : r.name, flow?.kind === 'mock' ? {} : r); },
    shelf: a => go('shelf', { id: a }),
    pack: a => go('pack', { id: a }),
    startStep: a => go(...[stepTarget(a)].map(([n, id]) => [n, id ? { id } : {}])[0]),
    sim: a => { view.sim = Number(a); render(); },
    months: a => { view.months = Number(a); render(); },
    accent: a => { S.accent = a; S.voice = ''; Speech.prefer('', a); save(); render(); },
    recoPhrase: a => listen(a),
    recoFree: () => listen(null),
    toPlan: () => go('today'),
    listenStart: () => startRun('listening', DB.listen.map((q, i) => choice(q.q, q.a, q.wrong, { no: i + 1, level: q.level, say: q.say, skill: 'listening', why: DB.why?.L?.[i + 1] })), { grammar: view.grammar }),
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
      link.href = url; link.download = `englishka-${view.name === 'result' ? 'level' : 'progress'}-${today()}.png`; link.click();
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
    // a guess first, then the check: comparing the two shows where self-estimates run high or low
    cue: a => { S.cue = a; save(); render(); },
    fullDay: () => { const d = dayRec(); d.comeback = false; d.plan = null; save(); render(); },
    mixed: () => startRun('mixed', mixedTest()),
    para: () => startRun('para', paraItems()),
    weekly: () => go('predict', { kind: 'weekly' }),
    predict: a => startRun('weekly', weeklyTest(), a === 'skip' ? {} : { guess: Number(a) }),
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
    accept: () => { const it = run.items[run.i]; if (!run.answered || run.answered.ok) return; if (it.retry) { run.answered.ok = true; return render(); } run.answered.ok = true; run.ok++; C.record(S, it.skill, it.topic, true); save(); render(); },
    word: a => { if (!run.answered) { run.items[run.i].picked.push(Number(a)); render(); } },
    unpick: a => { if (!run.answered) { run.items[run.i].picked.splice(Number(a), 1); render(); } },
    checkBuild: () => { const it = run.items[run.i]; answer(it.picked.map(n => it.bank[n]).join(' ')); },
    say: a => speakText(a, 1),
    slow: a => speakText(a, .7),
    done: a => { mark(a); render(); },
    reveal: () => { view.shown = true; render(); },
    gradeF: a => {
      const L = formulaQueue()[0]; if (!L) return;
      S.srs['f:' + L.id] = { ...C.srsAnswer(S.srs['f:' + L.id], a === '1', today()), last: today() }; gain(a === '1' ? 2 : 1); save();
      // a missed card goes to the back of the deck
      if (a !== '1') DB.lessons.push(...DB.lessons.splice(DB.lessons.indexOf(L), 1));
      view = { name: 'cards' }; render();
    },
    prompt: a => { view = { name: 'writing', p: Number(a) }; render(); },
    copyAi: async () => {
      // a structured examiner-style request: bands by the 4 IELTS criteria, recurring errors, one next step, and a band to paste back
      const task = view.ptext || EXTRAS.writing[S.level][view.p || 0], tnum = view.wpart === 'w1' ? 'Task 1' : view.wpart === 'w2' ? 'Task 2' : 'a writing task';
      const reply = { ru: 'Russian', kk: 'Kazakh' }[S.ui] || 'English';
      const msg = `Act as a strict but kind IELTS Writing examiner. My English level is about ${S.level}, my target band is ${S.goal.target}. This is my answer to ${tnum}.
Task: ${task}

Please answer in ${reply} (keep English examples in English):
1. A band (0-9, in 0.5 steps) for each criterion: Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy, with one sentence of reason each. Then the overall band.
2. My 3 most frequent or most costly mistakes: quote my words, give the fix, and explain the rule in one line.
3. My text rewritten at about band ${Math.min(9, S.goal.target + 0.5)}, keeping my ideas.
4. One concrete thing to practise next.
Say clearly that this is an estimate, not an official score, and do not invent mistakes that are not in my text.

My text:
${view.text}`;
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
      const gap = C.gapOf(S.srs[w.id], today());
      if (gap >= 6) S.ret = [...S.ret, [gap, a === '1' ? 1 : 0]].slice(-400);   // memory after a week or a month, the real measure of learning
      S.srs[w.id] = { ...C.srsAnswer(S.srs[w.id], a === '1', today()), last: today() };
      C.record(S, 'vocab', null, a === '1'); gain(a === '1' ? 2 : 1);
      // a missed word goes to the end of the queue
      if (a !== '1' && w.level !== 'life') { const list = w.level === 'my' ? S.custom : DB.words; list.push(...list.splice(list.indexOf(w), 1)); }
      view = { name: 'words' };
      if (!queue().length || dayRec().graded >= C.profile(S.minutes).blocks.review * 4) mark('review'); else save();
      render();
    },
    showAll: () => { view.all = true; render(); },
    char: a => { S.char = a; S.voice = ''; if (a === 'uk') S.accent = 'en-GB'; Speech.prefer('', S.accent); Speech.setStyle(a); save(); render(); actions.voiceTest(); },
    speed: a => { S.speed = a; save(); render(); actions.voiceTest(); },
    guide: a => go('guide', { id: a }),
    itab: a => { view.tab = a; view.i = 0; view.part = null; view.result = null; view.text = ''; render(); },
    ilevel: a => { view.lv = a; view.i = 0; view.part = null; view.rated = null; view.result = null; view.text = ''; render(); },
    ipart: a => { view.part = a; view.i = 0; view.result = null; view.rated = null; view.text = ''; render(); },
    inext: () => { view.i = (view.i || 0) + 1; view.result = null; view.rated = null; view.text = ''; render(); },
    iset: a => go('iset', { id: a, ret: view.ret || { name: view.name, skill: view.skill, tab: view.tab, lv: view.lv } }),
    iplay: () => { const x = DB.ielts_sets.find(y => y.id === view.id); if ((view.plays || 0) >= 2) return; if (Speech.say(x.body, rate() * .95)) { view.plays = (view.plays || 0) + 1; render(); } else alert(t('noVoice')); },
    isetQuiz: a => { isetStart(DB.ielts_sets.find(y => y.id === a), view.ret); },
    petPoke: (a, el) => { const p = el && el.closest ? el.closest('.pet') : document.querySelector('.pet'); if (!p || p.classList.contains('poke') || window._petBusy) return; window._petBusy = true; p.classList.add('poke'); setTimeout(() => { p.classList.remove('poke'); window._petBusy = false; }, 800); },
    petLater: () => { S.petSeen = today(); save(); render(); },
    principle: a => go('principle', { mod: a, from: view.name }),
    wmode: a => { S.wmode = a; save(); view = { name: 'words' }; render(); },
    wpick: a => { if (view.shown) return; view.picked = Number(a); view.ok = view.opts[view.picked] === view.answer; view.shown = true; render(); },
    text: a => go('text', { id: a }),
    textQuiz: a => startRun('text', DB.texts.find(x => x.id === a).questions.map(q => choice(q.q, q.a, q.wrong, { skill: 'reading' })), { id: a }),
    dialog: a => go('dialog', { id: a }),
    dialogQuiz: a => { const q = DB.dialogs.find(x => x.id === a).question; startRun('dialog', [choice(q.q, q.a, q.wrong, { skill: 'listening' })]); },
    task: a => go('task', { id: a }),
    cdShare: a => go('share', { cd: a }),
    shareLevel: a => { const [lv, p] = a.split('|'); go('share', { lv, p }); },
    duoInvite: () => { S.duo = { start: today() }; save(); render(); sendText(fill('duoMsg', { link: 'https://' + APP_LINK })); },
    duoPhrase: () => sendText(fill('phraseMsg', { p: dayPhrase() })),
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
    reset: () => { if (confirm(t('sure'))) { S = migrate(fresh()); save(); Intro.reset(); window.Helper && (Helper.reset(), Helper.tour.reset()); go('today'); } }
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
  const RATES = { slow: .9, normal: 1.1, fast: 1.25 };
  const rate = () => RATES[S.speed] || 1.1;
  function speakText(text, mult = 1) { if (!Speech.say(text, rate() * mult)) alert(t('noVoice')); }

  const forms = {
    dictation: f => { const v = f.v.value.trim(); if (v) answer(v); },
    word: f => { const w = queue()[0]; const v = f.v.value.trim(); if (!v) return; view.shown = true; view.ok = C.normalize(v) === C.normalize(w.w); render(); },
    add: f => { const w = f.w.value.trim(), m = f.m.value.trim(); if (!w || !m) return; S.custom.push({ id: 'my:' + Date.now(), level: 'my', w, meaning: m }); save(); render(); },
    self: f => { ['c1', 'c2', 'c3'].forEach(k => C.record(S, 'speaking', null, f[k].checked)); mark('speak'); go('today'); },
    tester: async f => {
      S.tester = { name: f.name.value.trim(), level: f.level.value, ielts: f.ielts.value.trim(), note: f.note.value.trim() }; save();
      const text = resultText(view, S.tester), box = document.getElementById('sent');
      if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(text); box.textContent = t('copied'); }
      catch (e) { box.innerHTML = `<textarea rows="10" readonly>${esc(text)}</textarea>`; }
    },
    irate: f => {
      const sk = f.sk.value, cr = DB.criteria?.[sk] || [];
      if (!cr.length) return;
      const part = f.part?.value;
      if (C.ERROR_TYPES[part]) S.errlog = [...S.errlog, { d: today(), sk, part, tags: C.ERROR_TYPES[part].filter(c => f['er_' + c]?.checked) }].slice(-150);
      let b = cr.reduce((a, c) => a + Number(f[c.id].value), 0) / cr.length;
      const ai = parseFloat(String(f.ai.value).replace(',', '.'));
      if (ai >= 2 && ai <= 9) b = (b + ai * 1.5) / 2.5; else b -= .5;   // self-ratings run high
      if (sk === 'writing' && view.result && view.result.words < view.result.minWords * .8) b -= .5;
      b = C.clampBand(b);
      logBand(sk, b, flow?.kind === 'mock' ? 'mock' : !S.start ? 'diag' : 'self'); logMin(sk, sk === 'writing' ? 25 : 15); if (S.start) { mark(sk); gain(15); }
      if (flow?.kind === 'mock' && S.mock) { S.mock.bands[sk] = b; stopClock(sk); mark('mock'); }
      view.rated = b; save(); render();
    },
    iwriting: f => {
      const text = f.text.value.trim(); if (!text) return;
      const lv = view.lv || ieltsLevel(), prompt = view.ptext || '';
      view.text = text; view.rated = null; view.result = C.checkWriting(text, lv);
      if (view.result.words >= view.result.minWords) {
        const i = S.writings.findIndex(w => w.date === today() && w.prompt === prompt);
        if (i >= 0) S.writings.splice(i, 1); else gain(15);
        S.writings = [{ date: today(), prompt, text }, ...S.writings].slice(0, 30); mark('write');
      }
      save(); render();
    },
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
  // press and drag on the leopard: it turns a little (limited angle) and the layers shift for depth
  let tilt = null;
  const tiltSet = (el, e) => {
    const r = el.getBoundingClientRect(), x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width / 2))), y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (r.height / 2)));
    el.style.setProperty('--ry', (x * 14).toFixed(1) + 'deg'); el.style.setProperty('--rx', (-y * 9).toFixed(1) + 'deg');
    el.style.setProperty('--tx', (x * 7).toFixed(1)); el.style.setProperty('--ty', (y * 5).toFixed(1));
  };
  document.addEventListener('pointerdown', e => { const el = e.target.closest?.('.pet'); if (el) { tilt = el; el.classList.add('drag'); tiltSet(el, e); } });
  document.addEventListener('pointermove', e => { if (tilt) tiltSet(tilt, e); });
  const tiltEnd = () => { if (!tilt) return; tilt.classList.remove('drag'); ['--ry', '--rx', '--tx', '--ty'].forEach(k => tilt.style.removeProperty(k)); tilt = null; };
  document.addEventListener('pointerup', tiltEnd); document.addEventListener('pointercancel', tiltEnd);
  document.addEventListener('submit', e => { e.preventDefault(); forms[e.target.dataset.form]?.(e.target.elements); });
  // an unfinished text survives a redraw (the network coming back or an update redraws the screen)
  document.addEventListener('input', e => { if (e.target.matches?.('textarea[name="text"]')) view.text = e.target.value; });
  document.addEventListener('change', async e => {
    if (e.target.dataset.pick === 'voice') { S.voice = e.target.value; S.char = 'own'; Speech.prefer(S.voice, S.accent); Speech.setStyle('own'); save(); actions.voiceTest(); return; }
    if (['showTr', 'moreListening', 'simple', 'logic'].includes(e.target.dataset.toggle)) { S[e.target.dataset.toggle] = e.target.checked; save(); render(); return; }
    if (e.target.dataset.file !== 'import' || !e.target.files[0]) return;
    try { const o = migrate(JSON.parse(await e.target.files[0].text())); if (!valid(o)) throw 0; S = o; Speech.prefer(S.voice, S.accent); Speech.setStyle(S.char); save(); go('today'); }
    catch (err) { alert(t('badFile')); }
  });

  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('focusout', () => setTimeout(() => window.scrollTo(0, 0), 50));
  // phones deliver the voice list late
  Speech.onVoices(() => { if (DB.test && ['me', 'settings', 'listenIntro'].includes(view.name)) render(); });
  window.addEventListener('online', () => { if (DB.test && view.name !== 'quiz') render(); });
  window.addEventListener('offline', () => { if (DB.test && view.name !== 'quiz') render(); });

  setInterval(tickClock, 1000);
  Promise.all(['simple', 'why', 'guide', 'ielts', 'ielts_sets', 'audio', 'criteria'].map(n => fetch(`data/${n}.json`).then(r => r.ok ? r.json() : {}).then(j => DB[n] = j).catch(() => DB[n] = {})).concat(['lessons', 'words', 'dialogs', 'texts', 'test', 'listen'].map(n => fetch(`data/${n}.json`).then(r => { if (!r.ok) throw new Error(n); return r.json(); }).then(j => DB[n] = j))))
    .then(() => { Speech.setClips(Array.isArray(DB.audio) ? DB.audio : []); if (!Array.isArray(DB.guide)) DB.guide = []; if (!Array.isArray(DB.ielts_sets)) DB.ielts_sets = []; if (!DB.ielts || !DB.ielts.sp1) DB.ielts = null; if (!DB.criteria || Array.isArray(DB.criteria)) DB.criteria = {}; })
    .then(render)
    .catch(() => { $app.innerHTML = '<p>Could not load the lessons. Open the app once with internet, then it works offline.</p>'; });
  if (window.Helper) Helper.init(() => { const tip = helperTip(); return tip && { tip, pet: helperPet() }; }, () => ({ show: t('hp_show'), ok: t('hp_ok'), close: t('introClose') }));
  // Android Chrome offers a real install: keep the event and show our own button (Settings and a card on the Plan)
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (DB.test && ['today', 'settings'].includes(view.name)) render(); });
  window.addEventListener('appinstalled', () => { installEvt = null; if (DB.test) render(); });
  // the phone's "back" in the APK; false = nothing to go back to, the app is minimised
  window.appBack = () => {
    if (window.Helper?.tour.active()) { Helper.tour.end(); return true; }
    if (document.querySelector('.intro')) { Intro.close(); return true; }
    if (view.name === 'quiz' && run && run.i < run.items.length) { if (confirm(t('leaveQuiz'))) go('today'); return true; }
    if (view.name === 'today') return false;
    // the screen's own back button knows where it leads; without one, back means the plan
    const b = [...$app.querySelectorAll('[data-action="nav"].ghost')].find(x => x.textContent.trim() === t('back'));
    if (b) b.click(); else go('today');
    return true;
  };
  if (NATIVE) version = NATIVE.version;   // files come from the APK, no service worker needed
  else if ('serviceWorker' in navigator) {
    const hadOld = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
    // a new version that arrives in the first seconds is applied at once, before the person starts doing anything
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadOld && performance.now() < 8000 && view.name !== 'quiz') return location.reload(); if (hadOld) { updateReady = true; if (DB.test && view.name !== 'quiz') render(); } });
    navigator.serviceWorker.ready.then(() => caches.keys()).then(ks => { version = (ks.find(k => k.startsWith('englishka-')) || '').slice(10); }).catch(() => {});
  }
})();
