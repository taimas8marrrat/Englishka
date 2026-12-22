const test = require('node:test'), assert = require('node:assert');
const C = require('../app/js/core.js');
const data = n => require(`../app/data/${n}.json`);

test('placement', () => {
  assert.deepStrictEqual(C.placement({}), { known: 'zero', study: 'A1' });
  assert.strictEqual(C.placement({ A1: 10, A2: 3, B1: 12 }).study, 'A2');
  assert.strictEqual(C.placement({ A1: 12, A2: 9 }).study, 'B1');
  assert.strictEqual(C.placement({ A1: 12, A2: 12, B1: 9 }).study, 'B2');
  assert.strictEqual(C.placement({ A1: 12, A2: 12, B1: 12, B2: 12, C1: 12, C2: 12 }).study, 'C2');
  // a borderline level with 6 extra items passes at 12 of 18
  assert.strictEqual(C.placement({ A1: 11, A2: 12 }, 8, { A2: 6 }).known, 'A2');
  assert.strictEqual(C.placement({ A1: 11, A2: 11 }, 8, { A2: 6 }).known, 'A1');
});
test('forecast', () => {
  assert.strictEqual(C.forecast('zero', 180).level, 'A2');
  assert.strictEqual(C.forecast('A1', 180).level, 'B1');
  assert.strictEqual(C.forecast('B1', 120).level, 'B2');
});
test('spaced repetition', () => {
  let c = C.srsAnswer(undefined, true, '2026-12-31');
  assert.deepStrictEqual(c, { box: 1, due: '2027-01-01' });
  c = C.srsAnswer(c, true, '2027-01-01'); assert.strictEqual(c.due, '2027-01-04');
  assert.deepStrictEqual(C.srsAnswer(c, false, '2027-01-04'), { box: 1, due: '2027-01-04' });
  assert.deepStrictEqual(C.srsAnswer({ box: 5, due: '2027-01-04' }, false, '2027-01-04'), { box: 3, due: '2027-01-04' });
  assert.deepStrictEqual(C.mixGroup(['A1-present', 'A2-pscont', 'A1-be', 'A1-articles'], ['A1-present', 'A2-pscont', 'A1-articles']), ['A1-present', 'A2-pscont']);
  assert.deepStrictEqual(C.mixGroup(['A1-present', 'A1-articles'], ['A1-present', 'A1-articles']), []);
  assert.strictEqual(C.solidCount({ a: { box: 4 }, b: { box: 3 }, 'f:x': { box: 5 }, c: { box: 5 } }), 2);
});
test('extra listening keeps the total time and every day has listening', () => {
  for (const m of C.MINUTES) for (const day of [1, 2]) {
    const s = C.session(m, day, true);
    assert.strictEqual(s.reduce((a, p) => a + p.minutes, 0), m);
    assert.strictEqual(s.filter(p => p.id === 'listen').length, 1);
    assert.strictEqual(new Set(s.map(p => p.id)).size, s.length);
    assert.ok(s.every(p => p.minutes > 0));
  }
});

test('session fits the time and streak counts', () => {
  for (const m of C.MINUTES) assert.strictEqual(C.session(m, 1).reduce((s, p) => s + p.minutes, 0), m);
  assert.strictEqual(C.session(15, 2).some(p => p.id === 'listen'), true);
  assert.strictEqual(C.streak({ '2026-01-01': { done: { a: true } }, '2026-01-02': { done: { a: true } } }, '2026-01-03'), 2);
});
test('content is consistent', () => {
  assert.strictEqual(data('lessons').length, 107);
  for (const l of data('lessons')) for (const q of l.quiz) { assert.ok(q.q.includes('___') || q.q.includes('?'), l.id + ' ' + q.q); assert.ok(!q.wrong.includes(q.a)); }
  assert.strictEqual(new Set(data('words').map(w => w.id)).size, data('words').length);
  for (const l of C.LEVELS) { assert.strictEqual(data('test').filter(q => q.level === l && !q.extra).length, 12); assert.strictEqual(data('test').filter(q => q.level === l && q.extra).length, 6); }
  assert.ok(data('test').slice(0, 72).every(q => !q.extra), 'extra items come after the 72 main ones (item numbers stay)');
});

test('80/20: core lessons exist and new words follow the studied levels', () => {
  const ids = data('lessons').map(l => l.id.split('-')[1]);
  for (const c of C.CORE_LESSONS) assert.ok(ids.includes(c), c);
  const words = [{ id: 'a', level: 'A1' }, { id: 'b', level: 'A2' }, { id: 'c', level: 'B1' }, { id: 'm', level: 'my' }];
  assert.deepStrictEqual(C.wordQueue(words, {}, ['A1', 'A2'], 9, '2026-01-01').map(w => w.id), ['a', 'b', 'm']);
});
test('indicators, pace and safe links', () => {
  const S = { skill: {}, topic: {} };
  [true, false, false, false].forEach(ok => C.record(S, 'grammar', 'A1-be', ok));
  assert.strictEqual(C.accuracy(S.skill.grammar), 25);
  assert.deepStrictEqual(C.weakTopics(S.topic), [{ id: 'A1-be', pct: 25 }]);
  assert.strictEqual(C.pace(48, 0, 1).behind, 0);
  assert.strictEqual(C.pace(48, 10, 46).behind, 14);
  assert.strictEqual(C.safeUrl('bbc.co.uk/learningenglish'), 'https://bbc.co.uk/learningenglish');
  assert.strictEqual(C.safeUrl(''), '');
  for (const bad of ['javascript:alert(1)', 'data:text/html,x', 'hello']) assert.strictEqual(C.safeUrl(bad), null, bad);
});

test('streak forgives one missed day, badges and writing checks', () => {
  const on = { done: { a: true } };
  assert.strictEqual(C.streak({ '2026-01-01': on, '2026-01-02': on, '2026-01-04': on }, '2026-01-04'), 3);
  assert.strictEqual(C.streak({ '2026-01-01': on, '2026-01-04': on }, '2026-01-04'), 1);
  assert.strictEqual(C.rank(0), 1); assert.strictEqual(C.rank(200), 3);
  const bad = C.checkWriting("i has a a apple. she don't like it", 'A1').issues.map(i => i.code);
  for (const c of ['cap', 'i', 'double', 'agree', 'end']) assert.ok(bad.includes(c), c + ' ' + bad);
  assert.deepStrictEqual(C.checkWriting('I have an apple because I like fruit. She does not like it.', 'A1').issues, []);
  // correct sentences are not marked as mistakes
  for (const ok of ['Does he have a car?', 'Did she have time?', "Doesn't it have a name?", 'Can he do it?', 'They made it do more work.', 'I had had enough.', 'I know that that is true.', 'Fruit, e.g. apples, is good.', 'We met at 5 p.m. and went home.', 'Many sports, i.e. football, are fun.'])
    assert.deepStrictEqual(C.checkWriting(ok, 'A1').issues, [], ok);
  for (const wrong of ['He have a car.', 'She do it well.', 'I think it have a name.', "He don't know."])
    assert.deepStrictEqual(C.checkWriting(wrong, 'A1').issues.map(i => i.code), ['agree'], wrong);
});

test('time changes forecast and projection, word match', () => {
  assert.ok(C.forecast('A2', 120).total > C.forecast('A2', 30).total);
  assert.ok(C.forecast('A2', 60, 3).total < C.forecast('A2', 60, 7).total);
  const a = C.project('A2', 30, 7, 1), b = C.project('A2', 120, 7, 1);
  assert.ok(b.words > a.words && b.life > a.life && b.lessons > a.lessons);
  assert.strictEqual(C.matchWords('I have been here', 'i have been here'), 1);
  assert.strictEqual(C.matchWords('I have been here', 'I been there'), 0.5);
});

test('IELTS bands: chance correction, ranges and plan', () => {
  assert.equal(C.bandFromScore(30, 'B2'), 5);
  assert.equal(C.bandFromScore(100, 'B2'), 7);
  assert.equal(C.bandFromScore(100, 'A2'), 4);
  assert.equal(C.overall({ listening: 6, reading: 6.5, writing: 5.5, speaking: 6 }), 6);
  assert.equal(C.overall({ listening: 6, reading: 6, writing: 6.5, speaking: 6.5 }), 6.5);   // 6.25 rounds up
});
test('plan: more time means a sooner finish, a close date is flagged', () => {
  const bands = { listening: 5, reading: 5, writing: 4.5, speaking: 5 };
  const a = C.plan({ target: 6.5, date: null }, bands, { minutes: 60, perWeek: 5 }, '2026-12-16');
  const b = C.plan({ target: 6.5, date: null }, bands, { minutes: 120, perWeek: 5 }, '2026-12-16');
  assert.ok(b.weeksNeeded < a.weeksNeeded);
  const c = C.plan({ target: 7.5, date: '2027-02-01' }, bands, { minutes: 30, perWeek: 3 }, '2026-12-16');
  assert.equal(c.onTrack, false);
  assert.equal(C.plan({ target: 4.5, date: null }, bands, { minutes: 30, perWeek: 3 }, '2026-12-16').done, true);
});
test('day tasks: weakest skill gets time, minutes add up', () => {
  const bands = { listening: 6, reading: 6.5, writing: 4.5, speaking: 6 }, g = { target: 7, date: null };
  for (const m of [15, 30, 45, 60, 90, 120, 180]) {
    const tasks = C.dayTasks(m, g, bands, {}, 1, 5);
    assert.equal(tasks.reduce((x, y) => x + y.minutes, 0), m, 'minutes ' + m);
    assert.equal(new Set(tasks.map(x => x.id)).size, tasks.length);
  }
  assert.ok(C.dayTasks(60, g, bands, {}, 1, 5).some(x => x.id === 'writing'));
});

test('bottleneck: reported only for a high target and a big gap; C1 sets for 6.5+', () => {
  const b = { listening: 7, reading: 7, writing: 5, speaking: 6.5 };
  assert.strictEqual(C.bottleneck({ target: 7 }, b).skill, 'writing');
  assert.strictEqual(C.bottleneck({ target: 5.5 }, b), null);
  assert.strictEqual(C.bottleneck({ target: 7 }, { listening: 6.5, reading: 6.5, writing: 6, speaking: 6 }), null);
  assert.strictEqual(C.levelForBand(6.5), 'C1'); assert.strictEqual(C.levelForBand(6), 'B2');
  const sh = C.shares({ target: 7 }, b); assert.ok(sh.writing > sh.reading);
});

test('strategy: the goal changes the phase and the shape of the day', () => {
  const b = x => ({ listening: x, reading: x, writing: x, speaking: x });
  const far = C.strategy({ target: 7 }, b(4.5)), near = C.strategy({ target: 5 }, b(4.5)), mid = C.strategy({ target: 6 }, b(5));
  assert.equal(far.phase, 'build'); assert.equal(near.phase, 'exam'); assert.equal(mid.phase, 'train');
  assert.ok(far.foundation > mid.foundation && mid.foundation > near.foundation);
  const fday = C.dayTasks(60, { target: 7 }, b(4.5), {}, 2, 5, far), nday = C.dayTasks(60, { target: 5 }, b(4.5), {}, 2, 5, near);
  const fnd = d => d.filter(x => x.id === 'review' || x.id === 'lesson').reduce((a, x) => a + x.minutes, 0);
  assert.ok(fnd(fday) > fnd(nday));
  assert.equal(C.dayTasks(60, { target: 6.5 }, b(6), {}, 8, 5).some(x => x.id === 'mock'), true);
  assert.equal(C.strategy({ target: 8, date: '2027-01-01' }, b(5), null, '2026-12-17').phase, 'exam');
  assert.equal(C.practiceLevel(5, 8), 'B2'); assert.equal(C.practiceLevel(5, 5), 'B1');
  [15, 30, 45, 90, 180].forEach(m => assert.equal(C.dayTasks(m, { target: 7 }, b(5), {}, 3, 5).reduce((a, x) => a + x.minutes, 0), m));
});

test('estimateBand: per-level windows, censored ends and two sets for the upper half', () => {
  const r = (band, lv, src = 'set') => ({ skill: 'reading', band, src, lv });
  // one B2 set at its top cannot claim more than the B2 midpoint (6); two can
  assert.equal(C.estimateBand([r(7, 'B2')], 'reading', 'B1').band, 6);
  assert.equal(C.estimateBand([r(7, 'B2'), r(7, 'B2')], 'reading', 'B1').band, 7);
  // an A2 result at its ceiling (4) says nothing once B2 sets give a real reading
  assert.equal(C.estimateBand([r(4, 'A2'), r(4, 'A2'), r(6.5, 'B2'), r(6.5, 'B2')], 'reading', 'B1').band, 6.5);
  // a B2 result at its floor (5) is dropped when a lower level measured the learner
  assert.equal(C.estimateBand([r(4.5, 'B1'), r(4.5, 'B1'), r(5, 'B2')], 'reading', 'B1').band, 4.5);
  // only the last 3 sets of a level count
  assert.equal(C.estimateBand([r(5, 'B2'), r(5, 'B2'), r(5, 'B2'), r(6.5, 'B2'), r(6.5, 'B2'), r(6.5, 'B2')], 'reading', 'B1').band, 6.5);
  // old rows without a level and self-ratings work as before
  assert.equal(C.estimateBand([{ skill: 'writing', band: 6, src: 'self' }], 'writing', 'B1').band, 6);
});

test('error log by question type, part timing, placement item string', () => {
  const log = [{ part: 'w2', tags: ['position', 'gram'] }, { part: 'w1', tags: ['overview'] }, { part: 'w2', tags: ['gram'] }, { part: 'w2', tags: [] }];
  const st = C.errorStats(log, 'w2');
  assert.equal(st.attempts, 3);
  assert.deepStrictEqual(st.top, [{ code: 'gram', n: 2 }, { code: 'position', n: 1 }]);
  assert.equal(C.errorStats(log, 'sp3').attempts, 0);
  for (const p of Object.keys(C.ERROR_TYPES)) assert.equal(new Set(C.ERROR_TYPES[p]).size, C.ERROR_TYPES[p].length);
  assert.equal(C.partMinutes('writing', 'w2'), 40); assert.equal(C.partMinutes('writing'), 20); assert.equal(C.partMinutes('reading'), 20);
  const items = [{ level: 'A1' }, { level: 'A1' }, { level: 'A1' }, { level: 'A2' }];
  assert.equal(C.itemString({ 1: 1, 2: '-' }, items, 'A1'), '1-.');
  assert.equal(C.itemString({ 4: 0 }, items, 'A2'), '0');
});

test('every Speaking Part 2 card has linked Part 3 questions', () => {
  const I = data('ielts');
  for (const [lv, cards] of Object.entries(I.sp2)) {
    assert.equal(I.sp3l[lv].length, cards.length, lv);
    I.sp3l[lv].forEach((qs, i) => { assert.ok(qs.length >= 2, lv + ' ' + (i + 1)); qs.forEach(q => assert.ok(q.en.endsWith('?') && q.ru && q.kk)); });
  }
});

test('IELTS sets: headings and completion items are well formed', () => {
  const sets = data('ielts_sets'), ids = new Set(sets.map(x => x.id));
  assert.strictEqual(ids.size, sets.length);
  assert.ok(sets.slice(0, 52).every((x, i) => x.id === `I${i + 1}`), 'old ids keep their meaning');
  const qs = sets.flatMap(x => x.questions.map(q => [x, q]));
  assert.ok(qs.some(([, q]) => q.t === 'head') && qs.some(([, q]) => q.t === 'gap'));
  for (const [x, q] of qs) {
    if (q.t === 'head') { assert.ok(x.kind === 'R' && x.heads.includes(q.a) && q.p <= x.paras.length, x.id); }
    else if (q.t === 'gap') {
      assert.strictEqual(q.q.split('____').length, 2, x.id);
      assert.ok(q.a.split(' ').length <= 3 && C.normalize(x.body).includes(C.normalize(q.a).split(' ')[0]), `${x.id}: ${q.a}`);
    } else assert.ok(q.wrong.length >= 2 && !q.wrong.includes(q.a), x.id);
  }
  for (const lv of ['A2', 'B1', 'B2', 'C1']) for (const k of 'RL') assert.ok(sets.filter(x => x.level === lv && x.kind === k).length >= 7, lv + k);
});

test('period stats for the share picture', () => {
  const days = { '2026-12-01': { newWords: 5, newLife: 2, xp: 30, done: { review: true } }, '2026-12-10': { newWords: 8, xp: 10, done: {} }, '2026-11-20': { newWords: 50, done: { a: true } } };
  const hist = [{ type: 'lesson', id: 'A1-be', pct: 90, date: '2026-12-02' }, { type: 'lesson', id: 'A1-be', pct: 100, date: '2026-12-03' }, { type: 'lesson', id: 'A1-can', pct: 50, date: '2026-12-03' }];
  assert.deepStrictEqual(C.periodStats(days, hist, '2026-12-01', '2026-12-31'), { words: 15, active: 1, xp: 40, lessons: 1 });
});

test('progress by skills: can-do, retention, records, streak repair', () => {
  const ids = new Set(data('lessons').map(l => l.id));
  for (const [, lv, parts] of C.CAN_DO) for (const p of parts) assert.ok(ids.has(lv + '-' + p), lv + '-' + p);
  const cd = C.canDo({ 'A1-be': { passed: true }, 'A1-pronouns': { passed: true }, 'A1-havegot': { passed: true }, 'A1-can': { passed: true }, 'A1-present': { passed: true } }, { 'f:A1-can': { box: 4 } });
  const st = id => cd.find(x => x.id === id).state;
  assert.strictEqual(st('me'), 'done'); assert.strictEqual(st('ability'), 'solid'); assert.strictEqual(st('day'), 'part'); assert.strictEqual(st('plans'), 'none');
  assert.deepStrictEqual(C.retention([[7, 1], [8, 0], [2, 1], [35, 1]], 6, 27), { n: 2, pct: 50 });
  assert.strictEqual(C.retention([], 28).pct, null);
  assert.strictEqual(C.gapOf({ box: 3, due: '2027-01-10' }, '2027-01-10'), 7);
  assert.strictEqual(C.gapOf({ box: 1, due: '2027-01-01', last: '2026-12-20' }, '2027-01-01'), 12);
  assert.deepStrictEqual(C.usedWords(['weather', 'go', 'beautiful', 'run'], ['The Weather was beautiful.']), ['weather', 'beautiful']);
  const on = { done: { a: true } };
  const days = { '2027-01-01': { ...on, newWords: 5 }, '2027-01-02': { ...on, newWords: 7 }, '2027-01-03': on };
  assert.deepStrictEqual(C.records(days, '2027-01-03'), { streakBest: 3, weekBest: 12 });
  // run of 3, then 2 missed days: the shield covers only one, so the streak is repairable
  assert.deepStrictEqual(C.repairable(days, '2027-01-06'), ['2027-01-04', '2027-01-05']);
  assert.deepStrictEqual(C.repairable(days, '2027-01-05'), []);   // one missed day: the shield covers it
  assert.deepStrictEqual(C.repairable(days, '2027-01-06', '2026-12-20'), []);   // used less than 30 days ago
  const fixed = { ...days, '2027-01-04': { fixed: true }, '2027-01-05': { fixed: true }, '2027-01-06': on };
  assert.strictEqual(C.streak(fixed, '2027-01-06'), 6);
});

test('word cards never offer a second right answer', () => {
  assert.deepStrictEqual(C.soundsLike('son'), ['sun']); assert.deepStrictEqual(C.soundsLike('two').sort(), ['to', 'too']); assert.deepStrictEqual(C.soundsLike('table'), []);
  const words = data('words'), w = x => words.find(y => y.w === x);
  assert.ok(C.sameMeaning(w('mistake'), w('error')));       // the same translation
  assert.ok(C.sameMeaning(w('furthermore'), w('moreover')));  // the same English definition
  assert.ok(!C.sameMeaning(w('mother'), w('father')));
});
