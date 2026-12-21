/* First-launch intro: 7 full-screen slides, one thought each (pain, why, honest comparison, what we do, what we can't do,
   slogan, light or dark theme with live previews). Shown on first launch and after a reset; re-open from Settings.
   Also owns the theme: html.dark, stored in localStorage (the early script in index.html applies it before paint). */
window.Intro = (() => {
  const SEEN = 'englishka-intro', THEME = 'englishka-theme';
  /* key: [en, ru, kk] */
  const T = {
    skip: ['Skip', 'Пропустить', 'Өткізу'], next: ['Next', 'Дальше', 'Әрі қарай'], start: ['Start', 'Начать', 'Бастау'], back: ['Back', 'Назад', 'Артқа'],
    s1h: ['Years of English, and your band <em>doesn’t move</em>.', 'Годами учишь английский, а&nbsp;балл <em>не растёт</em>.', 'Ағылшынды жылдар бойы оқисың, ал балл <em>өспейді</em>.'],
    s1p: ['You know words, you have apps. The exam score stays the same.', 'Слова есть, приложения есть. Результата на экзамене нет.', 'Сөз бар, қосымша бар. Емтиханда нәтиже жоқ.'],
    s2h: ['Apps teach holiday phrases. IELTS tests <em>academic</em> English.', 'Приложения учат фразам для отпуска. IELTS проверяет <em>академический</em> английский.', 'Қосымшалар демалыс фразаларын үйретеді. IELTS <em>академиялық</em> ағылшынды тексереді.'],
    s2a: ['Apps', 'Приложения', 'Қосымшалар'],
    s3h: ['An honest comparison.', 'Честно сравним.', 'Адал салыстырайық.'],
    c1: [['Word apps', 'fun, little academic English'], ['Приложения со словами', 'весело, но мало академического'], ['Сөз қосымшалары', 'қызық, бірақ академиялығы аз']],
    c2: [['A tutor', 'stronger than us, but costly'], ['Репетитор', 'сильнее нас, но дорого'], ['Репетитор', 'бізден мықты, бірақ қымбат']],
    c3: [['Cambridge books', 'complete, but no plan'], ['Учебник Cambridge', 'полно, но без плана'], ['Cambridge оқулығы', 'толық, бірақ жоспарсыз']],
    c4: [['Englishka', 'a plan to your goal, free'], ['Englishka', 'план до цели, бесплатно'], ['Englishka', 'мақсатқа дейін жоспар, тегін']],
    s4h: ['Level test. A plan for every day. A <em>band</em> for 4 skills.', 'Тест уровня. План на&nbsp;каждый день. <em>Балл</em> по&nbsp;4&nbsp;навыкам.', 'Деңгей тесті. Күнделікті жоспар. 4 дағды бойынша <em>балл</em>.'],
    s4a: [['Find your level', 'Study by the plan', 'Watch your band grow'], ['Узнаёшь свой уровень', 'Занимаешься по плану', 'Видишь, как растёт балл'], ['Деңгейіңді білесің', 'Жоспармен оқисың', 'Балың өскенін көресің']],
    s4p: ['Works offline.', 'Работает без интернета.', 'Интернетсіз жұмыс істейді.'],
    s5h: ['What we <em>can’t</em> do.', 'Чего мы <em>не умеем</em>.', 'Біз <em>не істей алмаймыз</em>.'],
    s5a: [['No live examiner checks your writing and speaking. There is a “Copy for teacher or AI” button.', 'The band here is an estimate, not an official score.', 'The voices are synthetic, though they sound natural.'],
      ['Письмо и речь не проверяет живой экзаменатор. Есть кнопка «Скопировать для учителя или ИИ».', 'Балл здесь оценка, а не официальный результат.', 'Голоса синтезированы, хоть и звучат естественно.'],
      ['Жазылым мен айтылымды тірі емтихан алушы тексермейді. «Мұғалімге немесе ЖИ-ге көшіру» батырмасы бар.', 'Мұндағы балл — болжам, ресми нәтиже емес.', 'Дауыстар синтезделген, бірақ табиғи естіледі.']],
    slogan: ['To your IELTS band, one step a day.', 'До своего балла IELTS по шагу в день.', 'IELTS балыңа дейін күніне бір қадам.'],
    s7h: ['Light or dark?', 'Светлая или тёмная?', 'Ашық па, әлде қараңғы ма?'],
    light: ['Light', 'Светлая', 'Ашық'], dark: ['Dark', 'Тёмная', 'Қараңғы'], change: ['You can change it later in Settings.', 'Поменять можно в настройках.', 'Кейін баптауда өзгертуге болады.'],
    // live previews of three main screens
    pv: [['Target', 'Now', 'Today', 'Review words', 'New lesson', 'Writing', 'min', 'Continue: New lesson', 'Rule', 'Action in the past, result matters now.', 'I finished my essay.', 'Exercises', 'Words', 'B2 · academic', 'important', 'Forgot', 'Hard', 'Remember'],
      ['Цель', 'Сейчас', 'Сегодня', 'Повторить слова', 'Новый урок', 'Письмо', 'мин', 'Продолжить: Новый урок', 'Правило', 'Действие в прошлом, результат важен сейчас.', 'Я закончил эссе.', 'Упражнения', 'Слова', 'B2 · академическое', 'значительный', 'Не помню', 'С трудом', 'Помню'],
      ['Мақсат', 'Қазір', 'Бүгін', 'Сөздерді қайталау', 'Жаңа сабақ', 'Жазылым', 'мин', 'Жалғастыру: Жаңа сабақ', 'Ереже', 'Өткендегі әрекет, нәтижесі қазір маңызды.', 'Мен эссені бітірдім.', 'Жаттығулар', 'Сөздер', 'B2 · академиялық', 'маңызды', 'Есімде жоқ', 'Қиын', 'Есімде']]
  };
  let el = null, i = 0, L = 1, onClose = null;
  const t = k => T[k][L];
  const seen = () => { try { return !!localStorage.getItem(SEEN); } catch (e) { return true; } };
  const mark = () => { try { localStorage.setItem(SEEN, '1'); } catch (e) {} };

  /* ---------- theme ---------- */
  const theme = () => document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  function setTheme(v) {
    document.documentElement.classList.toggle('dark', v === 'dark');
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = v === 'dark' ? '#120e1f' : '#6a3de8';
    try { localStorage.setItem(THEME, v); } catch (e) {}
    if (el) el.querySelectorAll('[data-theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === v)));
  }
  const nav = '<div class="pv-nav"><i></i><i></i><i></i><i></i><i></i></div>';
  function previews() {
    const p = T.pv[L], li = (a, m, c = '') => `<div class="pv-li ${c}"><span>${a}</span><span>${m} ${p[6]}</span></div>`;
    return `<div class="pv-phone"><div class="pv-scr">
        <div class="pv-card"><div class="pv-row"><div><small>${p[0]}</small><b class="pv-big">6.5</b></div><div><small>${p[1]}</small><b class="pv-big">5.0</b></div></div></div>
        <div class="pv-card f"><b>${p[2]}</b>${li(p[3], 10, 'd')}${li(`<b>${p[4]}</b>`, 15)}${li(p[5], 20)}<div class="pv-btn">${p[7]}</div></div></div>${nav}</div>
      <div class="pv-phone"><div class="pv-scr"><p class="pv-h">Present Perfect</p>
        <div class="pv-card"><b>${p[8]}</b><p class="pv-m">${p[9]}</p><p class="pv-f">have / has + V3</p></div>
        <div class="pv-card"><p>I have finished my essay.</p><p class="pv-m">${p[10]}</p></div><div class="pv-btn">${p[11]}</div></div>${nav}</div>
      <div class="pv-phone"><div class="pv-scr"><p class="pv-h">${p[12]}</p><div class="pv-bar"><i></i></div>
        <div class="pv-card c"><small>${p[13]}</small><b class="pv-big">significant</b><small>${p[14]}</small></div>
        <div class="pv-opt">${p[15]}</div><div class="pv-opt">${p[16]}</div><div class="pv-btn">${p[17]}</div></div>${nav}</div>`;
  }
  function slides() {
    const row = (k, me) => `<div class="${me ? 'me' : ''}"><b>${T[k][L][0]}</b><span>${T[k][L][1]}</span></div>`;
    return [
      `<div class="ix-art rise"><svg class="ix-flat" viewBox="0 0 300 140" aria-hidden="true"><line x1="10" y1="130" x2="290" y2="130"/><path class="path" d="M15 70 C60 40 80 95 120 72 S190 50 220 78 S270 62 285 70"/><circle cx="285" cy="70" r="7"/></svg></div>
        <h1 class="rise2">${t('s1h')}</h1><p class="rise3">${t('s1p')}</p>`,
      `<div class="ix-art rise"><svg class="ix-gap" viewBox="0 0 300 156" aria-hidden="true"><rect class="lo grow" x="20" y="90" width="50" height="40" rx="10"/><rect class="lo grow d2" x="85" y="70" width="50" height="60" rx="10"/>
        <rect class="hi grow d3" x="165" y="30" width="50" height="100" rx="10"/><rect class="hi grow d4" x="230" y="10" width="50" height="120" rx="10"/><text x="77" y="152">${t('s2a')}</text><text x="222" y="152">IELTS</text></svg></div>
        <h1 class="rise2">${t('s2h')}</h1>`,
      `<h1 class="rise">${t('s3h')}</h1><div class="ix-cmp rise2">${row('c1')}${row('c2')}${row('c3')}${row('c4', true)}</div>`,
      `<h1 class="rise">${t('s4h')}</h1><div class="ix-steps">${T.s4a[L].map((s, k) => `<div><small>${k + 1}</small>${s}</div>`).join('')}</div><p class="rise3">${t('s4p')}</p>`,
      `<h1 class="rise">${t('s5h')}</h1><div class="ix-minus rise2">${T.s5a[L].map((s, k) => `<div><i>${k + 1}</i><span>${s}</span></div>`).join('')}</div>`,
      `<div class="ix-brand rise"><img src="icons/icon-192.png" alt=""><b>Englishka</b></div><h1 class="rise2">${t('slogan')}</h1>`,
      `<h1 class="rise">${t('s7h')}</h1><div class="ix-themes rise2">
        <button type="button" data-theme="light" aria-pressed="${theme() === 'light'}"><span class="sw l"></span>${t('light')}</button>
        <button type="button" data-theme="dark" aria-pressed="${theme() === 'dark'}"><span class="sw d"></span>${t('dark')}</button></div>
        <div class="ix-previews rise3">${previews()}</div><p class="ix-small rise3">${t('change')}</p>`
    ];
  }

  function show(n) {
    const last = el.querySelectorAll('.ix-slide').length - 1;
    i = Math.max(0, Math.min(n, last));
    el.querySelectorAll('.ix-slide').forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('past', k < i); s.setAttribute('aria-hidden', String(k !== i)); });
    el.querySelectorAll('.ix-dots i').forEach((d, k) => d.classList.toggle('on', k === i));
    el.querySelector('[data-intro="back"]').hidden = i === 0;
    el.querySelector('[data-intro="skip"]').style.visibility = i === last ? 'hidden' : 'visible';
    el.querySelector('[data-intro="next"]').textContent = i === last ? t('start') : t('next');
  }
  function close() {
    mark();
    if (!el) return;
    const x = el; el = null; x.classList.add('out');
    document.removeEventListener('keydown', key);
    setTimeout(() => x.remove(), 300);
    if (onClose) onClose();
  }
  function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(i + 1); else if (e.key === 'ArrowLeft') show(i - 1); }

  function open(lang, _pet, done) {
    if (el) return;
    L = { en: 0, ru: 1, kk: 2 }[lang] ?? 1; onClose = done;
    // before a theme was ever chosen, the picker starts from the system setting
    try { if (!localStorage.getItem(THEME) && matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark'); } catch (e) {}
    el = document.createElement('div');
    el.className = 'intro'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Englishka'); el.dataset.testid = 'intro';
    const ss = slides();
    el.innerHTML = `<div class="ix-top"><div class="ix-dots">${ss.map(() => '<i></i>').join('')}</div><button type="button" class="ix-skip" data-intro="skip">${t('skip')}</button></div>
      <div class="ix-stage">${ss.map(s => `<section class="ix-slide">${s}</section>`).join('')}</div>
      <div class="ix-foot"><button type="button" class="btn ix-back" data-intro="back" aria-label="${t('back')}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" class="btn primary huge ix-next" data-intro="next">${t('next')}</button></div>`;
    el.addEventListener('click', e => {
      const a = e.target.closest('[data-intro],[data-theme]'); if (!a) return;
      if (a.dataset.theme) return setTheme(a.dataset.theme);
      const k = a.dataset.intro, last = el.querySelectorAll('.ix-slide').length - 1;
      if (k === 'skip') show(last); else if (k === 'back') show(i - 1);
      else if (k === 'next') { if (i === last) close(); else show(i + 1); }
    });
    // swipe between slides, but not while scrolling the previews
    let x0 = null;
    el.addEventListener('touchstart', e => { x0 = e.target.closest('.ix-previews') ? null : e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
    document.addEventListener('keydown', key);
    document.body.append(el);
    show(0);
  }
  const reset = () => { try { localStorage.removeItem(SEEN); } catch (e) {} };
  return { open, seen, close, reset, theme, setTheme };
})();
