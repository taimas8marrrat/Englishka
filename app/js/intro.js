/* First-launch presentation (~30 s) and a short "how to start" screen. Plain SVG + CSS motion, no libraries.
   Intro.open(lang, petSvg) shows it; it marks itself seen in localStorage. Re-open from Settings. */
window.Intro = (() => {
  const SEEN = 'englishka-intro';
  /* key: [en, ru, kk] */
  const T = {
    close: ['Close', 'Закрыть', 'Жабу'], next: ['Next', 'Дальше', 'Әрі қарай'], start: ['Start', 'Начать', 'Бастау'], again: ['Watch again', 'Смотреть снова', 'Қайта көру'],
    s0a: ['Not a word game.', 'Не игра в слова.', 'Сөз ойыны емес.'],
    s0b: ['A path to IELTS 7+.', 'Путь к IELTS 7+.', 'IELTS 7+ жолы.'],
    s1t: ['What you get here', 'Что ты получаешь', 'Мұнда не аласың'],
    s1l: ['Usual apps', 'Обычные приложения', 'Әдеттегі қосымшалар'],
    s1r: ['Englishka', 'Englishka', 'Englishka'],
    c1a: ['Everyday phrases', 'Бытовые фразы', 'Тұрмыстық фразалар'], c1b: ['Academic English up to C1', 'Академический английский до C1', 'C1-ге дейін академиялық ағылшын'],
    c2a: ['Points and streaks', 'Очки и серии', 'Ұпай мен серия'], c2b: ['IELTS band for each skill', 'Балл IELTS по каждому навыку', 'Әр дағды бойынша IELTS балы'],
    c3a: ['One course for all', 'Один курс для всех', 'Бәріне бір курс'], c3b: ['Level test and your own plan', 'Тест уровня и личный план', 'Деңгей тесті және жеке жоспар'],
    c4a: ['Subscription, internet', 'Подписка, интернет', 'Жазылым, интернет'], c4b: ['Free and offline', 'Бесплатно и офлайн', 'Тегін және офлайн'],
    s2t: ['Starts from your level', 'Старт с твоего уровня', 'Өз деңгейіңнен бастау'],
    s2p: ['The test finds your level in grammar and listening. Then a plan for every day, built around your target band and exam date.', 'Тест определит уровень по грамматике и аудированию. Дальше план на каждый день под твой целевой балл и дату экзамена.', 'Тест грамматика мен тыңдалым бойынша деңгейіңді анықтайды. Содан кейін мақсатты балл мен емтихан күніне арналған күнделікті жоспар.'],
    s3t: ['Four IELTS skills', 'Четыре навыка IELTS', 'IELTS-тің төрт дағдысы'],
    s3p: ['76 sets in IELTS format and a mock exam with a timer. You see your band grow.', '76 наборов в формате IELTS и пробный экзамен с таймером. Ты видишь, как растёт балл.', 'IELTS форматында 76 жинақ және таймері бар сынақ емтихан. Балың қалай өсетінін көресің.'],
    sk1: ['Listening', 'Аудирование', 'Тыңдалым'], sk2: ['Reading', 'Чтение', 'Оқылым'], sk3: ['Writing', 'Письмо', 'Жазылым'], sk4: ['Speaking', 'Речь', 'Айтылым'],
    s4t: ['Voices without internet', 'Голоса без интернета', 'Интернетсіз дауыстар'],
    s4p: ['3,700+ recordings of British and American neural voices. 2,800+ words, 107 lessons, 62 dialogues.', '3 700+ записей британских и американских нейроголосов. 2 800+ слов, 107 уроков, 62 диалога.', 'Британ және америка нейродауыстарының 3 700+ жазбасы. 2 800+ сөз, 107 сабақ, 62 диалог.'],
    s5t: ['Irbis grows with you', 'Ирбис растёт вместе с тобой', 'Ілбіс сенімен бірге өседі'],
    s5p: ['Study every day and your snow leopard grows up. Miss days and he gets sad.', 'Занимайся каждый день, и твой снежный барс вырастет. Пропустишь дни, и он загрустит.', 'Күн сайын оқысаң, қар барысың өседі. Күн жіберсең, ол мұңаяды.'],
    s5f: ['Free. No ads. No subscription.', 'Бесплатно. Без рекламы. Без подписки.', 'Тегін. Жарнамасыз. Жазылымсыз.'],
    h0: ['How to start', 'Как начать', 'Қалай бастау'],
    h1t: ['Set a goal', 'Поставь цель', 'Мақсат қой'], h1p: ['Target band and exam date.', 'Целевой балл и дату экзамена.', 'Мақсатты балл мен емтихан күні.'],
    h2t: ['Take the level test', 'Пройди тест уровня', 'Деңгей тестін тапсыр'], h2p: ['About 20 minutes, no dictionary.', 'Около 20 минут, без словаря.', 'Шамамен 20 минут, сөздіксіз.'],
    h3t: ['Follow the Plan tab', 'Занимайся по вкладке «План»', '«Жоспар» қойындысымен оқы'], h3p: ['Steps for today, from top to bottom. Voices and minutes per day are in Settings.', 'Шаги на сегодня сверху вниз. Голоса и минуты в день меняются в настройках.', 'Бүгінгі қадамдар жоғарыдан төмен. Дауыс пен күнделікті минут баптауда.']
  };
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const DUR = [4000, 6500, 5000, 5500, 4500, 5000];
  let el = null, i = 0, timer = null, L = 1, pet = null, onClose = null;
  const t = k => T[k][L];
  const seen = () => { try { return !!localStorage.getItem(SEEN); } catch (e) { return true; } };
  const mark = () => { try { localStorage.setItem(SEEN, '1'); } catch (e) {} };
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // background geometry: rings, triangle, dotted grid; each scene shifts it via a class on the root
  const geo = `<svg class="ix-geo" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><pattern id="ixdots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".18"/></pattern>
      <linearGradient id="ixg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9a2ff"/><stop offset="1" stop-color="#ffcf6b"/></linearGradient></defs>
    <rect width="400" height="800" fill="url(#ixdots)"/>
    <g class="g1"><circle cx="330" cy="120" r="120" fill="none" stroke="url(#ixg)" stroke-width="2" stroke-dasharray="6 10" opacity=".55"/><circle cx="330" cy="120" r="78" fill="none" stroke="#fff" stroke-width="1" opacity=".25"/></g>
    <g class="g2"><path d="M40 640 L150 470 L260 640 Z" fill="none" stroke="#fff" stroke-width="1.5" opacity=".22"/></g>
    <g class="g3"><rect x="-40" y="300" width="140" height="140" rx="18" fill="#fff" opacity=".05" transform="rotate(18 30 370)"/></g>
    <g class="g4"><circle cx="360" cy="700" r="60" fill="#ffcf6b" opacity=".12"/></g>
  </svg>`;

  const ICON = {
    l: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z',
    r: 'M4 5.5C6 4 9 4 12 6c3-2 6-2 8-.5V19c-2-1.5-5-1.5-8 .5-3-2-6-2-8-.5zM12 6v13.5',
    w: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
    s: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7'
  };
  const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

  function scenes() {
    const row = n => `<li style="--d:${.5 + n * .55}s"><span class="ix-old"><s>${t('c' + n + 'a')}</s></span><b>${t('c' + n + 'b')}</b></li>`;
    return [
      `<div class="ix-hero"><div class="ix-badge"><span class="ix-orbit"></span><img src="icons/icon-192.png" alt=""></div>
        <h1 class="ix-word">${'Englishka'.split('').map((c, k) => `<span style="--d:${.15 + k * .06}s">${c}</span>`).join('')}</h1>
        <p class="ix-up" style="--d:1.1s">${t('s0a')}</p><p class="ix-up ix-gold" style="--d:1.6s">${t('s0b')}</p></div>`,
      `<h2 class="ix-up">${t('s1t')}</h2><div class="ix-vs ix-up" style="--d:.2s"><span>${t('s1l')}</span><span>${t('s1r')}</span></div>
        <ul class="ix-cmp">${[1, 2, 3, 4].map(row).join('')}</ul>`,
      `<h2 class="ix-up">${t('s2t')}</h2><div class="ix-ladder">${LV.map((l, k) => `<div style="--d:${.2 + k * .15}s;--h:${28 + k * 13}%" class="${k === 2 ? 'me' : ''}">${k === 2 ? '<em class="ix-pin"></em>' : ''}<i></i><span>${l}</span></div>`).join('')}</div>
        <p class="ix-up" style="--d:1.2s">${t('s2p')}</p>`,
      `<h2 class="ix-up">${t('s3t')}</h2><div class="ix-skills"><div class="ix-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><b data-count>5.0</b><small>IELTS</small></div>
        ${['l', 'r', 'w', 's'].map((k, n) => `<div class="ix-tile t${n}" style="--d:${.25 + n * .2}s">${ico(ICON[k])}<span>${t('sk' + (n + 1))}</span></div>`).join('')}</div>
        <p class="ix-up" style="--d:1.3s">${t('s3p')}</p>`,
      `<h2 class="ix-up">${t('s4t')}</h2><div class="ix-wave" aria-hidden="true">${Array.from({ length: 23 }, (_, k) => `<i style="--k:${k};--a:${(0.35 + Math.abs(Math.sin(k * 1.7)) * .65).toFixed(2)}"></i>`).join('')}</div>
        <div class="ix-plane ix-up" style="--d:.6s"><span>UK</span><span>US</span><span class="off">Wi-Fi</span></div>
        <p class="ix-up" style="--d:.9s">${t('s4p')}</p>`,
      `<h2 class="ix-up">${t('s5t')}</h2><div class="ix-pet">${pet ? [1, 2, 3, 4].map(s => `<div class="st st${s}">${pet(s, 'happy')}</div>`).join('') : ''}</div>
        <p class="ix-up" style="--d:.4s">${t('s5p')}</p><p class="ix-up ix-gold ix-free" style="--d:2.6s">${t('s5f')}</p>`,
      `<h2 class="ix-up">${t('h0')}</h2><ol class="ix-how">${[1, 2, 3].map(n => `<li style="--d:${.2 + n * .25}s"><b>${t('h' + n + 't')}</b><span>${t('h' + n + 'p')}</span></li>`).join('')}</ol>
        <div class="ix-end ix-up" style="--d:1.1s"><button type="button" class="btn primary huge" data-intro="close">${t('start')}</button><button type="button" class="btn ghost" data-intro="again">${t('again')}</button></div>`
    ];
  }

  function show(n) {
    clearTimeout(timer);
    i = Math.max(0, Math.min(n, 6));
    el.className = 'intro s' + i + (reduced() ? ' still' : '');
    el.querySelectorAll('.ix-scene').forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    el.querySelectorAll('.ix-bars i').forEach((b, k) => { b.className = k < i ? 'done' : k === i ? 'now' : ''; b.style.setProperty('--t', (DUR[k] || 0) + 'ms'); });
    if (i === 3) count(el.querySelector('[data-count]'));
    if (i < 6) timer = setTimeout(() => show(i + 1), DUR[i]);
    else setTimeout(() => { const b = el && el.querySelector('[data-intro="close"]'); if (b) b.focus({ preventScroll: true }); }, 50);
  }
  function count(b) {
    if (!b) return;
    const t0 = performance.now(), from = 5, to = 7, delay = 600, len = 2200;
    const step = now => {
      if (!el || i !== 3) return;
      const p = Math.min(1, Math.max(0, (now - t0 - delay) / len)), v = from + (to - from) * (1 - Math.pow(1 - p, 3));
      b.textContent = (Math.round(v * 2) / 2).toFixed(1);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function close() {
    clearTimeout(timer); mark();
    if (!el) return;
    const x = el; el = null; x.classList.add('out');
    document.removeEventListener('keydown', key);
    setTimeout(() => x.remove(), reduced() ? 0 : 320);
    if (onClose) onClose();
  }
  function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(i + 1); else if (e.key === 'ArrowLeft') show(i - 1); }

  function open(lang, petSvg, done) {
    if (el) return;
    L = { en: 0, ru: 1, kk: 2 }[lang] ?? 1; pet = petSvg; onClose = done;
    el = document.createElement('div');
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Englishka'); el.dataset.testid = 'intro';
    el.innerHTML = `${geo}<div class="ix-top"><div class="ix-bars">${DUR.map(() => '<i></i>').join('')}</div>
      <button type="button" class="ix-x" data-intro="close" aria-label="${t('close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div>
      <div class="ix-stage">${scenes().map(s => `<section class="ix-scene">${s}</section>`).join('')}</div>
      <div class="ix-tap" aria-hidden="true"><span data-intro="prev"></span><span data-intro="next"></span></div>`;
    el.addEventListener('click', e => {
      const a = e.target.closest('[data-intro]'); if (!a) return;
      const k = a.dataset.intro;
      if (k === 'close') close(); else if (k === 'again') show(0);
      else if (k === 'next' && i < 6) show(i + 1); else if (k === 'prev') show(i - 1);
    });
    document.addEventListener('keydown', key);
    document.body.append(el);
    show(0);
  }
  const reset = () => { try { localStorage.removeItem(SEEN); } catch (e) {} };
  return { open, seen, close, reset };
})();
