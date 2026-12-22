/* Pure logic, no DOM. Tested by tests/core.test.js */
(function (root) {
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const isHigh = l => LEVELS.indexOf(l) >= 2;   // B1 and above: English only
  const INTERVALS = [0, 1, 3, 7, 16, 35];
  // what a study day looks like for each amount of time the user can give
  const MINUTES = [15, 30, 45, 60, 90, 120, 180];
  const PROFILES = {
    15: { words: 5, life: 2, lessons: .5, blocks: { review: 5, lesson: 5, speak: 5 } },
    30: { words: 8, life: 3, lessons: 1, blocks: { review: 8, lesson: 12, speak: 10 } },
    45: { words: 12, life: 4, lessons: 1, blocks: { review: 10, lesson: 15, listen: 10, speak: 10 } },
    60: { words: 15, life: 5, lessons: 1, blocks: { review: 12, lesson: 18, listen: 12, speak: 18 } },
    90: { words: 20, life: 6, lessons: 1, blocks: { review: 18, lesson: 25, listen: 15, speak: 22, write: 10 } },
    120: { words: 25, life: 8, lessons: 2, blocks: { review: 20, lesson: 35, listen: 25, speak: 25, write: 15 } },
    180: { words: 30, life: 10, lessons: 2, blocks: { review: 30, lesson: 45, listen: 35, speak: 35, write: 20, outside: 15 } }
  };
  const profile = m => PROFILES[m] || PROFILES[60];
  // in the shortest plan lessons and listening take turns
  // moreListening: the test showed listening behind grammar; the total time stays the same
  function session(minutes, dayNo, moreListening = false) {
    const steps = Object.entries(profile(minutes).blocks).map(([id, min]) => ({ id: minutes === 15 && id === 'lesson' && dayNo % 2 === 0 ? 'listen' : id, minutes: min }));
    if (!moreListening) return steps;
    let listen = steps.find(s => s.id === 'listen');
    if (minutes === 15) {   // listening every day: it takes the speaking slot on lesson days
      if (!listen) steps.find(s => s.id === 'speak').id = 'listen';
      return steps;
    }
    const extra = Math.max(4, Math.round(minutes / 10));
    const donor = steps.filter(s => s.id !== 'listen').reduce((a, b) => (b.minutes > a.minutes ? b : a));
    donor.minutes -= extra;
    if (listen) listen.minutes += extra;
    else steps.splice(steps.findIndex(s => s.id === 'lesson') + 1, 0, { id: 'listen', minutes: extra });
    return steps;
  }   // new words per day for 1, 2, 3 hours
  // 80/20: the lessons that carry most everyday communication are studied first
  const CORE_LESSONS = ['be', 'present', 'thereis', 'can', 'pastsimple', 'questions', 'pronouns', 'continuous',
    'pscont', 'perfect', 'goingto', 'haveto', 'countable', 'comparative',
    'perfsimple', 'future', 'cond2', 'passive', 'modals2', 'indirect',
    'mixedcond', 'narrative', 'reportverbs', 'modalspast', 'preposverbs', 'phrasal2',
    'hedging', 'discourse', 'collocations', 'registers', 'participle', 'inversion',
    'precision', 'academic', 'negotiation', 'concise'];
  const isCore = id => CORE_LESSONS.includes(id.split('-')[1]);
  const BASE_HOURS = { zero: 0, A1: 95, A2: 190, B1: 375, B2: 550, C1: 750, C2: 1100 };   // approx. guided hours (Cambridge)

  const dayStr = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return dayStr(d); };

  // a word is known for sure once it was recalled after a gap of a week or more (box 4+); before that it is in practice
  const solidCount = srs => Object.entries(srs).filter(([k, c]) => !k.startsWith('f:') && (c.box || 0) >= 4).length;
  // topics that are easy to mix up; mixing them pays off only after each one was learned on its own
  const CONFUSABLE = [
    ['present', 'continuous', 'pscont'], ['pastsimple', 'pastcont', 'perfect', 'perfsimple', 'perfcont', 'pastperfect', 'narrative'],
    ['goingto', 'future', 'futureperf'], ['conditional1', 'cond2', 'cond3', 'mixedcond', 'wishes', 'hypothetical'],
    ['articles', 'articlesclinic', 'articlesgen', 'articlesadv', 'countable', 'someany', 'uncountable'],
    ['should', 'haveto', 'modals2', 'modalspast'], ['likes', 'infinitive', 'gerund'],
    ['comparative', 'superlative', 'toomuch', 'quantifiers', 'exclaim'], ['passive1', 'passive', 'passivereport', 'advpassive'],
    ['relative', 'relative2', 'relativeadv'], ['prepositions', 'prepsdep', 'prepcolloc', 'preposverbs']];
  // the group with the most passed lessons (2+ needed); ties go to the day of the month so groups take turns
  function mixGroup(lessonIds, passed, day = 1) {
    const groups = CONFUSABLE.map(g => lessonIds.filter(id => g.includes(id.split('-')[1]) && passed.includes(id))).filter(g => g.length >= 2);
    if (!groups.length) return [];
    const top = Math.max(...groups.map(g => g.length)), best = groups.filter(g => g.length === top);
    return best[day % best.length];
  }
  function srsAnswer(card, ok, today) {
    // a miss steps the word back two boxes, not to the start: a word known for weeks needs a refresh, not a restart
    const box = ok ? Math.min((card?.box || 0) + 1, 5) : Math.max(1, (card?.box || 0) - 2);
    return { box, due: ok ? addDays(today, INTERVALS[box]) : today };
  }

  // scores: {A1: correct, A2: correct, B1: correct}, 12 questions each, pass = 8
  // ext: levels that ended on 6-7 of 12 got 6 extra items; there the pass mark is 12 of 18 (same 2/3 share, half the noise)
  function placement(scores, need = 8, ext = {}) {
    let known = 'zero';
    for (const l of LEVELS) { if ((scores[l] || 0) >= (ext[l] ? need + Math.round(ext[l] * need / 12) : need)) known = l; else break; }
    const study = known === 'zero' ? 'A1' : LEVELS[Math.min(LEVELS.indexOf(known) + 1, LEVELS.length - 1)];
    return { known, study };
  }

  const levelFor = total => total >= 1000 ? 'C2' : total >= 700 ? 'C1' : total >= 500 ? 'B2' : total >= 350 ? 'B1' : total >= 180 ? 'A2' : total >= 90 ? 'A1' : '<A1';
  function forecast(known, minutes, perWeek = 7, days = 90) {
    const total = Math.round(BASE_HOURS[known] + minutes / 60 * days * perWeek / 7);
    return { total, level: levelFor(total) };
  }
  // what keeping the plan for some months would add
  function project(known, minutes, perWeek, months) {
    const days = months * 30, studyDays = Math.round(days * perWeek / 7), p = profile(minutes);
    return { studyDays, hours: Math.round(studyDays * minutes / 60), words: studyDays * p.words, life: studyDays * p.life,
      lessons: Math.floor(studyDays * p.lessons), level: forecast(known, minutes, perWeek, days).level };
  }
  // rough reference points per level, A1..C2 (index -1 = beginner). Estimates, not measurements.
  const REFERENCE = { talk: [5, 15, 30, 60, 120, 240, 400], chars: [0, 200, 400, 800, 1200, 1600, 2000], understood: [1, 3, 5, 6, 7, 8, 9],
    ielts: ['—', '< 3.0', '3.0–3.5', '4.0–5.0', '5.5–6.5', '7.0–8.0', '8.5–9.0'] };
  const reference = (key, level) => REFERENCE[key][LEVELS.indexOf(level) + 1];
  // share of the target words that were heard, in the same order (longest common subsequence)
  function matchWords(target, heard) {
    const a = normalize(target).split(' '), b = normalize(heard).split(' ');
    const row = new Array(b.length + 1).fill(0);
    for (const w of a) { let diag = 0; for (let j = 1; j <= b.length; j++) { const up = row[j]; row[j] = w === b[j - 1] ? diag + 1 : Math.max(row[j], row[j - 1]); diag = up; } }
    return row[b.length] / a.length;
  }

  const normalize = s => String(s).toLowerCase().replace(/[.,!?;:"]/g, '').replace(/[’]/g, "'").replace(/\s+/g, ' ').trim();

  function shuffle(a, rnd = Math.random) {
    const x = a.slice();
    for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
    return x;
  }

  // words that sound the same: a listening task cannot tell them apart without the meaning
  const HOMOPHONES = ("their there|see sea|meet meat|son sun|by buy bye|right write|two too to|hear here|no know|new knew|hour our|wear where|four for|red read|week weak|piece peace|wait weight|wood would|steal steel|plain plane|whether weather|cell sell|principal principle|role roll|root route|sauce source|eye i|one won|blue blew|flour flower|whole hole|mail male|sail sale|tail tale|way weigh|road rode|break brake|fair fare|pair pear|bear bare|which witch|board bored|cent sent scent|dear deer|scene seen|site sight cite|warn worn|allowed aloud|be bee|ate eight|past passed|threw through|knight night|waste waist|key quay|check cheque|court caught|current currant|council counsel|affect effect|accept except|complement compliment|stationary stationery|coarse course|die dye|heal heel|higher hire|idle idol|lead led|loan lone|made maid|pause paws|pole poll|pray prey|rain reign rein|raise rays|soul sole|stair stare|vary very|wave waive|draft draught|censor sensor|serial cereal|profit prophet|patience patients|presence presents|aid aide|assistance assistants|bread bred|cue queue|guest guessed|hi high|sum some|sweet suite|seam seem|sew so sow|tide tied|toe tow|vain vein|wine whine|mind mined|morning mourning").split('|').map(g => g.split(' '));
  const soundsLike = w => { const x = String(w).toLowerCase(), out = new Set(); HOMOPHONES.filter(g => g.includes(x)).forEach(g => g.forEach(y => { if (y !== x) out.add(y); })); return [...out]; };
  const sameMeaning = (a, b) => ['ru', 'kk', 'def'].some(k => a[k] && a[k] === b[k]);

  function wordQueue(words, srs, levels, newLimit, today) {
    const due = words.filter(w => srs[w.id] && srs[w.id].due <= today).slice(0, 60);
    const fresh = words.filter(w => !srs[w.id] && (levels.includes(w.level) || w.level === 'my')).slice(0, Math.max(0, newLimit));
    return due.concat(fresh);
  }

  // one missed day in any seven is forgiven, so a single bad day does not erase the habit
  function streak(days, today) {
    const active = d => days[d] && (days[d].fixed || Object.values(days[d].done || {}).some(Boolean));
    let n = 0, d = active(today) ? today : addDays(today, -1), sinceMiss = 7;
    for (;;) {
      if (active(d)) { n++; sinceMiss++; }
      else if (n > 0 && sinceMiss >= 6 && active(addDays(d, -1))) sinceMiss = 0;
      else break;
      d = addDays(d, -1);
    }
    return n;
  }
  const rank = xp => Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1;
  const rankStart = r => 50 * (r - 1) * (r - 1);
  function badges(s) {
    return [
      ['lesson1', s.lessons >= 1], ['lesson10', s.lessons >= 10], ['lesson40', s.lessons >= 40],
      ['words50', (s.solid ?? s.words) >= 50], ['words500', (s.solid ?? s.words) >= 500], ['rules5', (s.rules || 0) >= 5], ['rules20', (s.rules || 0) >= 20], ['streak7', s.streak >= 7], ['streak30', s.streak >= 30],
      ['write1', s.writings >= 1], ['write10', s.writings >= 10], ['task10', s.tasks >= 10], ['level1', s.finals >= 1]
    ].map(([id, got]) => ({ id, got }));
  }
  // simple mechanical checks only: they cannot judge meaning or most grammar
  function checkWriting(text, level) {
    const t = String(text).replace(/[’]/g, "'").trim();
    const words = (t.match(/[A-Za-z']+/g) || []).length;
    const issues = [];
    const add = (code, re, txt = t) => { const m = txt.match(re); if (m) issues.push({ code, sample: m[0].trim() }); };
    // no lookbehind here: old iPhones cannot even load a file that has one
    const plain = t.replace(/\b(e\.g|i\.e|a\.m|p\.m|etc|vs|mrs?|ms|dr)\./gi, m => m.replace(/\./g, ''));   // the dot in "5 p.m." does not end a sentence
    const told = t.replace(/\b(do|does|did|can|could|will|would|shall|should|may|might|must|let|make|makes|made|help|helps|helped|see|saw|hear|heard|watch|watched|[a-z]+n't|not)\s+(he|she|it)\b/gi, '$1');   // "does he have", "made it do" are right
    add('cap', /(^|[.!?]\s+)[a-z][a-z']*/, plain);
    add('i', /(^|\s)i(?=\s|'|$|[.,!?])/, plain);
    add('double', /\b(?!(?:had|that)\b)([A-Za-z]+)\s+\1\b/i);   // had had, that that can be right
    add('agree', /\b(he|she|it) (don't|are)\b/i);
    add('agree', /\b(he|she|it) (have|do)\b/i, told);
    add('agree', /\b(i|you|we|they) (has|does|is)\b/i);
    add('article', /\ba (apple|egg|hour|idea|old|easy|important|interesting|example|answer|honest|umbrella)\b/i);
    add('compare', /\b(more|most) (better|worse|bigger|easier|faster|best|worst)\b/i);
    add('cyrillic', /[\u0400-\u04FF]+/);
    if (t && !/[.!?]["')]?$/.test(t)) issues.push({ code: 'end', sample: t.slice(-20) });
    const LINK = ['and', 'but', 'because', 'so', 'then', 'when', 'if', 'although', 'however', 'moreover', 'therefore', 'whereas', 'despite', 'nevertheless', 'consequently', 'firstly', 'finally', 'for example', 'on the other hand', 'admittedly', 'furthermore', 'in conclusion'];
    const low = ' ' + t.toLowerCase().replace(/[^a-z' ]+/g, ' ') + ' ';
    const linkers = LINK.filter(l => low.includes(' ' + l + ' '));
    const minWords = [30, 50, 90, 140, 200, 250][LEVELS.indexOf(level)] || 50;
    const sentences = t.split(/[.!?]+/).filter(s => s.trim());
    if (sentences.some(s => (s.match(/[A-Za-z']+/g) || []).length > 40)) issues.push({ code: 'long', sample: '' });
    return { words, minWords, linkers, issues, sentences: sentences.length };
  }

  /* ---------- indicators ---------- */
  const SKILLS = ['grammar', 'vocab', 'listening', 'reading', 'speaking'];
  function record(S, skill, topic, ok) {
    const v = ok ? 1 : 0;
    if (skill) S.skill[skill] = [...(S.skill[skill] || []), v].slice(-50);
    if (topic) S.topic[topic] = [...(S.topic[topic] || []), v].slice(-12);
  }
  const accuracy = a => (a && a.length ? Math.round(100 * a.reduce((x, y) => x + y, 0) / a.length) : null);
  // topics under 70% with at least 4 answers, weakest first
  const weakTopics = topic => Object.entries(topic).filter(([, a]) => a.length >= 4 && accuracy(a) < 70)
    .map(([id, a]) => ({ id, pct: accuracy(a) })).sort((a, b) => a.pct - b.pct);
  // lessons expected by today if the remaining course is spread over 90 days
  function pace(totalLessons, passed, dayNo) {
    const expected = Math.floor(totalLessons * Math.min(Math.max(dayNo - 1, 0), 90) / 90);
    return { expected, passed, behind: Math.max(0, expected - passed) };
  }
  function lastDays(days, today, n = 7) {
    let active = 0;
    for (let i = 0; i < n; i++) if (Object.values(days[addDays(today, -i)]?.done || {}).some(Boolean)) active++;
    return active;
  }
  // only real web addresses may become links
  function safeUrl(s) {
    const v = String(s || '').trim();
    if (!v) return '';
    try { const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : 'https://' + v); return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.href : null; }
    catch (e) { return null; }
  }


  /* ---------- IELTS goal, band estimates and the adaptive plan ---------- */
  const IELTS_SKILLS = ['listening', 'reading', 'writing', 'speaking'];
  const TARGETS = [4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
  const roundHalf = x => Math.round(x * 2) / 2;
  const clampBand = x => Math.min(9, Math.max(2.5, roundHalf(x)));
  // a score on a set of a given level only proves a band inside that level's range (approximate)
  const SET_RANGE = { A2: [3, 4], B1: [4, 5.5], B2: [5, 7], C1: [6.5, 8.5] };
  // blind guessing gives about 30 percent, so the scale starts there
  const bandFromScore = (pct, level) => { const r = SET_RANGE[level] || SET_RANGE.B1; return clampBand(r[0] + (r[1] - r[0]) * Math.min(1, Math.max(0, (pct - 30) / 70))); };
  const CEFR_BAND = { zero: 2.5, A1: 3, A2: 3.5, B1: 4.5, B2: 6, C1: 7.5, C2: 8.5 };
  const cefrBand = known => CEFR_BAND[known] ?? 3;
  // a set row at the top (or bottom) of its level's range only says "at least" (or "at most") that band:
  // it is dropped when a set of a higher (lower) level gives a real reading
  const SET_MID = lv => (SET_RANGE[lv][0] + SET_RANGE[lv][1]) / 2;
  function windowRows(rows) {
    const L = ['A2', 'B1', 'B2', 'C1'], set = rows.filter(x => SET_RANGE[x.lv]);
    // only the last 3 sets of each level count (the window must not mix stale results of one level)
    const keep = new Set();
    L.forEach(lv => set.filter(x => x.lv === lv).slice(-3).forEach(x => keep.add(x)));
    const has = (cmp, x) => set.some(y => keep.has(y) && cmp(L.indexOf(y.lv), L.indexOf(x.lv)));
    return rows.filter(x => {
      if (!SET_RANGE[x.lv]) return true;
      if (!keep.has(x)) return false;
      const [lo, hi] = SET_RANGE[x.lv];
      if (x.band >= hi && has((a, b) => a > b, x)) return false;
      if (x.band <= lo && has((a, b) => a < b, x)) return false;
      return true;
    }).map(x => {
      // one set is not enough to claim the upper half of a level: it needs two sets of that level
      if (SET_RANGE[x.lv] && set.filter(y => keep.has(y) && y.lv === x.lv).length < 2) return { ...x, band: Math.min(x.band, SET_MID(x.lv)) };
      return x;
    });
  }
  // recent evidence counts more; exams and diagnostics count more than single practice sets
  function estimateBand(log, skill, known) {
    const rows = windowRows((log || []).filter(x => x.skill === skill).slice(-12)).slice(-8);
    if (!rows.length) return { band: clampBand(cefrBand(known) - (skill === 'writing' || skill === 'speaking' ? .5 : 0)), guess: true };
    let w = 0, sum = 0;
    rows.forEach((x, i) => { const k = (1 + i * .5) * (x.src === 'mock' || x.src === 'diag' ? 1.5 : 1); w += k; sum += k * x.band; });
    return { band: clampBand(sum / w), guess: false };
  }
  function bandsOf(log, known) {
    const out = {}; IELTS_SKILLS.forEach(k => { out[k] = estimateBand(log, k, known); }); return out;
  }
  const overall = bands => roundHalf(IELTS_SKILLS.reduce((a, k) => a + (bands[k].band ?? bands[k]), 0) / 4);
  const SKILL_HARD = { listening: 1, reading: .9, writing: 1.25, speaking: 1.1 };
  const halfBandHours = b => 16 * (1 + .3 * Math.max(0, b - 5));
  function hoursFor(from, to, skill) {
    let h = 0; for (let b = from; b < to - 1e-9; b += .5) h += halfBandHours(b) * SKILL_HARD[skill]; return h;
  }
  const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
  // goal: {target, date|null}; bands: {skill: number}; study: {minutes, perWeek}
  function plan(goal, bands, study, today) {
    const need = {}; let total = 0;
    IELTS_SKILLS.forEach(k => { need[k] = hoursFor(bands[k], goal.target, k); total += need[k]; });
    total *= 1.35;   // grammar and vocabulary take about a third of every study day
    const perWeek = study.minutes / 60 * study.perWeek;
    const weeksNeeded = total / perWeek;
    const out = { need, hours: Math.round(total), perWeek: Math.round(perWeek * 10) / 10, weeksNeeded: Math.ceil(weeksNeeded), done: total < .5 };
    out.finish = addDays(today, Math.ceil(weeksNeeded * 7));
    if (goal.date) {
      const days = Math.max(1, daysBetween(today, goal.date)), weeks = days / 7;
      out.daysLeft = days; out.needPerWeek = Math.round(total / weeks * 10) / 10;
      out.onTrack = weeksNeeded <= weeks + .01;
      // the highest target the current effort reaches by the date
      let best = null;
      for (const tg of TARGETS) { let h = 0; IELTS_SKILLS.forEach(k => { h += hoursFor(bands[k], tg, k); }); if (h * 1.35 / perWeek <= weeks) best = tg; }
      out.reachable = best;
    } else out.onTrack = true;
    return out;
  }
  // share of the study time per skill: the weakest and the hardest skills get more, nobody gets less than 12 percent
  function shares(goal, bands) {
    const raw = {}; let sum = 0;
    IELTS_SKILLS.forEach(k => { raw[k] = Math.max(0, goal.target - bands[k]) * SKILL_HARD[k] + .35 + Math.max(0, goal.target - .5 - bands[k]) * .4; sum += raw[k]; });
    const out = {}; let fixed = 0, free = 0;
    IELTS_SKILLS.forEach(k => { out[k] = raw[k] / sum; });
    for (let n = 0; n < 4; n++) {
      fixed = 0; free = 0;
      IELTS_SKILLS.forEach(k => { if (out[k] < .12) { out[k] = .12; fixed += .12; } else free += out[k]; });
      IELTS_SKILLS.forEach(k => { if (out[k] > .12) out[k] = out[k] / free * (1 - fixed); });
    }
    return out;
  }
  // weakest skill when it holds the overall back: only reported for targets 6+ and a gap of 1+ band to the floor
  function bottleneck(goal, bands) {
    if (goal.target < 6) return null;
    let w = null; IELTS_SKILLS.forEach(k => { if (!w || bands[k] < bands[w]) w = k; });
    const floor = goal.target - .5, gap = floor - bands[w];
    return gap >= 1 ? { skill: w, band: bands[w], floor, gap } : null;
  }
  const round5 = x => Math.max(5, Math.round(x / 5) * 5);
  // the phase of preparation follows the gap to the target and the days left: build the base, train the skills, rehearse the exam
  function strategy(goal, bands, study, today) {
    const ov = overall(bands), gap = Math.max(0, goal.target - ov);
    const daysLeft = goal.date && today ? Math.max(1, daysBetween(today, goal.date)) : null;
    const phase = gap < .25 ? 'done' : (gap <= .5 || (daysLeft !== null && daysLeft <= 21)) ? 'exam' : gap <= 1 ? 'train' : 'build';
    const pl = study && today ? plan(goal, bands, study, today) : null;
    return { phase, gap, daysLeft, foundation: phase === 'exam' || phase === 'done' ? .1 : Math.round(Math.min(.45, .1 + .12 * gap) * 100) / 100, mockEvery: { build: 0, train: 4, exam: 2, done: 7 }[phase], behind: !!(pl && goal.date && !pl.onTrack) };
  }
  // one study day: words and a lesson first (the foundation, its size set by the phase), then the skills with the biggest deficit this week
  // doneMin: minutes already spent per skill in the last 7 days
  function dayTasks(minutes, goal, bands, doneMin = {}, dayNo = 1, perWeek = 7, strat = null) {
    const st = strat || strategy(goal, bands), sh = shares(goal, bands);
    const fm = Math.max(5, Math.round(minutes * st.foundation / 5) * 5);
    const review = Math.min(10, Math.max(5, round5(fm * .4)));
    let lessonMin = Math.min(20, fm - review);
    if (lessonMin < 10 && minutes >= 30 && dayNo % 2 === 0 && st.phase !== 'exam') lessonMin = 10;
    if (minutes < 30 && lessonMin < 10) lessonMin = 0;
    const tasks = [{ id: 'review', skill: 'words', minutes: review }];
    if (lessonMin >= 10 && minutes - review - lessonMin >= 10) tasks.push({ id: 'lesson', skill: 'grammar', minutes: lessonMin });
    let left = minutes - tasks.reduce((a, x) => a + x.minutes, 0);
    // a short mock part (one skill, 20-25 minutes) often, instead of one long exam: the parts add up to a full estimate
    if (st.mockEvery && minutes >= 30 && dayNo % st.mockEvery === 0 && left >= 30) { const m = Math.min(25, round5(left - 10)); tasks.push({ id: 'mock', skill: 'mock', minutes: m }); left -= m; }
    const order = IELTS_SKILLS.slice().sort((a, b) => (sh[b] - (doneMin[b] || 0) / (minutes * perWeek)) - (sh[a] - (doneMin[a] || 0) / (minutes * perWeek)));
    const pick = order.slice(0, Math.max(1, Math.min(4, Math.round(left / 20))));
    const tot = pick.reduce((a, k) => a + sh[k], 0);
    pick.forEach((k, i) => {
      const m = i === pick.length - 1 ? left : Math.min(left, Math.max(10, round5(left * sh[k] / tot)));
      if (m > 0) { tasks.push({ id: k, skill: k, minutes: m }); left -= m; }
    });
    return tasks;
  }
  // writing and speaking: the mistakes a learner ticks after a self-rating, kept per question type (w1, w2, sp1, sp2, sp3)
  const ERROR_TYPES = {
    w1: ['overview', 'data', 'compare', 'para', 'link', 'vocab', 'gram', 'spell', 'length'],
    w2: ['position', 'task', 'idea', 'para', 'link', 'vocab', 'gram', 'spell', 'length'],
    sp1: ['short', 'pause', 'vocab', 'gram', 'pron'],
    sp2: ['cover', 'time', 'pause', 'vocab', 'gram', 'pron'],
    sp3: ['reason', 'example', 'short', 'pause', 'vocab', 'gram']
  };
  // how often each mistake came up in the last n attempts of one question type, most frequent first
  function errorStats(log, part, n = 10) {
    const rows = (log || []).filter(x => x.part === part).slice(-n), count = {};
    rows.forEach(x => x.tags.forEach(c => { count[c] = (count[c] || 0) + 1; }));
    return { attempts: rows.length, top: Object.entries(count).map(([code, k]) => ({ code, n: k })).sort((a, b) => b.n - a.n || ERROR_TYPES[part].indexOf(a.code) - ERROR_TYPES[part].indexOf(b.code)) };
  }
  // optional exam timing for one mock part, in minutes (writing: task 1 is 20, task 2 is 40)
  const PART_MIN = { listening: 15, reading: 20, w1: 20, w2: 40, speaking: 14 };
  const partMinutes = (skill, part) => PART_MIN[skill === 'writing' ? (part === 'w2' ? 'w2' : 'w1') : skill];
  // what a placement run sends back: one character per item (1 right, 0 wrong, - "don't know", . not reached)
  function itemString(marks, items, level) {
    return items.map((it, i) => (it.level === level ? (marks[i + 1] === undefined ? '.' : marks[i + 1]) : '')).join('');
  }
  // growth over a period (dates inclusive), for the share picture: new words, lessons passed, active days, XP
  function periodStats(days, history, from, to) {
    let words = 0, active = 0, xp = 0;
    for (const [d, r] of Object.entries(days || {})) {
      if (d < from || d > to) continue;
      words += (r.newWords || 0) + (r.newLife || 0); xp += r.xp || 0;
      if (Object.values(r.done || {}).some(Boolean)) active++;
    }
    const lessons = new Set((history || []).filter(h => h.type === 'lesson' && h.pct >= 80 && h.date >= from && h.date <= to).map(h => h.id)).size;
    return { words, active, xp, lessons };
  }

  /* ---------- progress by what the learner can do ---------- */
  // each "I can" statement is backed by the lessons that teach it; learned = lessons passed, solid = their rules recalled after a week+
  const CAN_DO = [
    ['me', 'A1', ['be', 'pronouns', 'havegot']], ['day', 'A1', ['present', 'frequency']], ['ability', 'A1', ['can']],
    ['yesterday', 'A1', ['was', 'pastsimple']], ['ask', 'A1', ['questions']], ['likes', 'A1', ['likes']],
    ['plans', 'A2', ['goingto']], ['experience', 'A2', ['perfect', 'forsince']], ['compare', 'A2', ['comparative', 'superlative']],
    ['advice', 'A2', ['should', 'haveto']], ['polite', 'A2', ['polite']], ['story', 'A2', ['pastcont', 'timeclauses']],
    ['imagine', 'B1', ['cond2', 'wishes']], ['regret', 'B1', ['cond3']], ['retell', 'B1', ['reported']],
    ['connect', 'B1', ['linkers']], ['guess', 'B1', ['modals2']], ['process', 'B1', ['passive']],
    ['essay', 'B2', ['task2', 'cohesion']], ['chart', 'B2', ['task1']], ['careful', 'B2', ['cautious']], ['narrate', 'B2', ['narrative']],
    ['register', 'C1', ['registers']], ['longtalk', 'C1', ['speaking23']], ['academic', 'C1', ['nominalisation', 'hedging']]];
  // lessons: {id: {passed}}, srs: rule cards are 'f:' + lesson id
  function canDo(lessons, srs) {
    return CAN_DO.map(([id, level, parts]) => {
      const ids = parts.map(p => level + '-' + p), passed = ids.filter(x => lessons[x]?.passed).length;
      const solid = passed === ids.length && ids.every(x => (srs['f:' + x]?.box || 0) >= 4);
      return { id, level, lessons: ids, passed, total: ids.length, state: solid ? 'solid' : passed === ids.length ? 'done' : passed ? 'part' : 'none' };
    });
  }
  // memory check: share of words recalled when they came back after a gap of min..max days; log rows are [gapDays, ok 1|0]
  function retention(log, min, max = Infinity) {
    const rows = (log || []).filter(([g]) => g >= min && g <= max);
    return { n: rows.length, pct: rows.length ? Math.round(100 * rows.filter(r => r[1]).length / rows.length) : null };
  }
  // days since the word was last answered (stored as card.last; older cards: worked out from the interval)
  function gapOf(card, today) {
    if (!card) return null;
    const last = card.last || (card.box >= 1 ? addDays(card.due, -INTERVALS[card.box]) : null);
    return last ? daysBetween(last, today) : null;
  }
  // learned words the learner used in their own writing: use in a new context, not just recognition
  function usedWords(words, texts) {
    const set = new Set(String(texts.join(' ')).toLowerCase().replace(/[’]/g, "'").match(/[a-z']+/g) || []);
    return words.filter(w => /^[a-z']{4,}$/i.test(w) && set.has(w.toLowerCase()));
  }
  // personal records from the day log
  function records(days, today) {
    const keys = Object.keys(days || {}).sort();
    const active = d => days[d] && Object.values(days[d].done || {}).some(Boolean);
    let streakBest = 0, weekBest = 0;
    for (const d of keys) {
      if (active(d)) streakBest = Math.max(streakBest, streak(days, d));
      if (d <= today) { let w = 0; for (let i = 0; i < 7; i++) { const r = days[addDays(d, -i)]; if (r) w += (r.newWords || 0) + (r.newLife || 0); } weekBest = Math.max(weekBest, w); }
    }
    return { streakBest, weekBest };
  }
  // a broken streak can be won back: 1-3 missed days after a run of 2+, at most once in 30 days; returns the missed days or []
  function repairable(days, today, lastRepair) {
    if (lastRepair && daysBetween(lastRepair, today) < 30) return [];
    const active = d => days[d] && (days[d].fixed || Object.values(days[d].done || {}).some(Boolean));
    let last = null;
    for (let i = 1; i <= 4; i++) if (active(addDays(today, -i))) { last = addDays(today, -i); break; }
    if (!last || last === addDays(today, -1)) return [];
    const before = streak(days, last);
    if (before < 2) return [];
    const withToday = { ...days, [today]: { done: { x: true } } };
    if (streak(withToday, today) > before) return [];   // the shield already covers the gap
    const out = []; for (let d = addDays(last, 1); d < today; d = addDays(d, 1)) out.push(d);
    return out;
  }
  // which practice level a band calls for
  const levelForBand = b => (b < 4.5 ? 'A2' : b < 5.5 ? 'B1' : b < 6.5 ? 'B2' : 'C1');
  // practice one step above the current band, but never above the target: this is how the goal pulls the material up
  const practiceLevel = (band, target) => levelForBand(Math.max(band, Math.min(target, band + 1)));

  const api = { soundsLike, sameMeaning, CAN_DO, canDo, retention, gapOf, usedWords, records, repairable, periodStats, ERROR_TYPES, errorStats, partMinutes, itemString, IELTS_SKILLS, TARGETS, bandFromScore, cefrBand, estimateBand, bandsOf, overall, plan, shares, dayTasks, strategy, practiceLevel, levelForBand, bottleneck, clampBand, hoursFor, daysBetween, isHigh, rank, rankStart, badges, checkWriting, SKILLS, record, accuracy, weakTopics, pace, lastDays, safeUrl, LEVELS, CORE_LESSONS, isCore, dayStr, addDays, srsAnswer, solidCount, mixGroup, CONFUSABLE, placement, forecast, project, reference, levelFor, matchWords, MINUTES, profile, session, normalize, shuffle, wordQueue, streak };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(this);
