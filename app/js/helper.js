/* Irbis the helper: peeks out over the app with a short tip and can light up the button to press.
   The app decides what to say (see helperTip in app.js); this file only shows it and keeps the rules:
   one tip per key per day, nothing while the tour is open, can be switched off in Settings. */
window.Helper = (() => {
  const KEY = 'englishka-helper', IDLE = 20000;
  let st = { off: false, seen: {} }, box = null, ring = null, idleT = null, ask = null, labels = {};
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const day = () => new Date().toISOString().slice(0, 10);
  const busy = () => !!document.querySelector('.intro, .tour-wall');

  function hide() {
    if (ring) { ring.remove(); ring = null; }
    if (!box) return;
    const b = box; box = null; b.classList.add('out'); setTimeout(() => b.remove(), 250);
  }
  // spotlight: a ring around the target whose huge shadow dims everything else; clicks still reach the target
  function light(sel) {
    const el = sel && document.querySelector(sel);
    hide();
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    ring = document.createElement('div'); ring.className = 'hp-ring';
    document.body.append(ring);
    // follows the target while the page scrolls to it
    const me = ring, place = () => {
      if (ring !== me) return;
      const r = el.getBoundingClientRect();
      Object.assign(me.style, { left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: r.height + 12 + 'px' });
      requestAnimationFrame(place);
    };
    place();
    const off = () => { if (ring === me) { ring.remove(); ring = null; } document.removeEventListener('pointerdown', off, true); };
    setTimeout(() => document.addEventListener('pointerdown', off, true), 50);
    setTimeout(off, 6000);
  }
  // tip = { key, text, sel?, force? }; key decides "once a day"; force ignores that (used by the manual call)
  function show(tip, pet) {
    if (!tip || st.off || busy() || box) return false;
    if (!tip.force && (tip.once ? st.seen[tip.key] : st.seen[tip.key] === day())) return false;
    st.seen[tip.key] = day(); save();
    const lb = typeof labels === 'function' ? labels() : labels;
    const nav = document.getElementById('nav'), bottom = nav && !nav.hidden ? nav.getBoundingClientRect().height : 0;
    box = document.createElement('div'); box.className = 'helper'; box.setAttribute('role', 'status'); box.dataset.testid = 'helper';
    box.style.bottom = `calc(${bottom + 10}px + ${bottom ? '0px' : 'env(safe-area-inset-bottom)'})`;
    box.innerHTML = `<div class="hp-bubble"><button type="button" class="hp-x" data-hp="x" aria-label="${lb.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
      <p>${tip.text}</p><div class="hp-btns">${tip.sel && document.querySelector(tip.sel) ? `<button type="button" class="btn primary small" data-hp="show">${lb.show}</button>` : ''}<button type="button" class="btn small" data-hp="ok">${lb.ok}</button></div></div>
      <div class="hp-pet" aria-hidden="true">${pet || ''}</div>`;
    box.addEventListener('click', e => {
      const a = e.target.closest('[data-hp]'); if (!a) return;
      if (a.dataset.hp === 'show') light(tip.sel); else hide();
    });
    document.body.append(box);
    return true;
  }
  function poke() {
    clearTimeout(idleT);
    if (st.off || !ask) return;
    idleT = setTimeout(() => { const r = ask(); if (r) show(r.tip, r.pet); }, IDLE);
  }
  ['pointerdown', 'keydown', 'scroll', 'input'].forEach(ev => document.addEventListener(ev, e => { if (!(box && box.contains(e.target))) poke(); }, { capture: true, passive: true }));

  /* ---------- interface tour: one highlighted element and one line per step ---------- */
  const TOUR = 'englishka-tour';
  let tour = null;
  function tourStep() {
    const T = tour; if (!T) return;
    const step = T.steps[T.i], el = document.querySelector(step.sel);
    if (!el) { if (T.i < T.steps.length - 1) { T.i++; return tourStep(); } return tourEnd(); }
    if (!el.closest('nav')) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const lb = T.labels, last = T.i === T.steps.length - 1;
    T.card.innerHTML = `<small>${T.i + 1} / ${T.steps.length}</small><p>${step.text}</p><div class="hp-btns">${last ? '' : `<button type="button" class="btn ghost small" data-tour="skip">${lb.skip}</button>`}<button type="button" class="btn primary small" data-tour="next">${last ? lb.done : lb.next}</button></div>`;
    T.el = el;
  }
  // ring and card follow the element while the page scrolls
  function tourPlace() {
    const T = tour; if (!T) return;
    if (T.el && document.contains(T.el)) {
      const r = T.el.getBoundingClientRect(), pad = 6;
      // kept inside the screen, so the outline of the top bar or the tab bar is not cut off
      const x1 = Math.max(4, r.left - pad), y1 = Math.max(4, r.top - pad), x2 = Math.min(innerWidth - 4, r.right + pad), y2 = Math.min(innerHeight - 4, r.bottom + pad);
      Object.assign(T.ring.style, { left: x1 + 'px', top: y1 + 'px', width: x2 - x1 + 'px', height: y2 - y1 + 'px' });
      const below = r.top + r.height / 2 < innerHeight / 2, ch = T.card.offsetHeight;
      T.card.style.top = (below ? Math.min(r.bottom + 16, innerHeight - ch - 12) : Math.max(12, r.top - ch - 16)) + 'px';
    }
    requestAnimationFrame(tourPlace);
  }
  function tourEnd() {
    const T = tour; tour = null;
    if (T) { T.ring.remove(); T.card.remove(); T.wall.remove(); }
    try { localStorage.setItem(TOUR, '1'); } catch (e) {}
    poke();
  }
  function tourStart(steps, labels) {
    if (tour || busy() || !steps.length) return;
    hide(); clearTimeout(idleT);
    const wall = document.createElement('div'); wall.className = 'tour-wall'; wall.dataset.testid = 'tour';
    const ring = document.createElement('div'); ring.className = 'hp-ring tour-ring';
    const card = document.createElement('div'); card.className = 'tour-card'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-live', 'polite');
    card.addEventListener('click', e => {
      const a = e.target.closest('[data-tour]'); if (!a) return;
      if (a.dataset.tour === 'skip' || tour.i === tour.steps.length - 1) tourEnd(); else { tour.i++; tourStep(); }
    });
    document.body.append(wall, ring, card);
    tour = { steps, labels, i: 0, wall, ring, card, el: null };
    tourStep(); tourPlace();
  }

  return {
    tour: { start: tourStart, end: tourEnd, active: () => !!tour, done: () => { try { return !!localStorage.getItem(TOUR); } catch (e) { return true; } }, reset: () => { try { localStorage.removeItem(TOUR); } catch (e) {} } },
    // asker() returns { tip, pet } for the current screen, or null when Irbis should keep quiet
    init(asker, words) { ask = asker; labels = words; poke(); },
    show, hide, poke,
    // called after every screen change: an old tip no longer fits
    screen() { hide(); poke(); },
    isOff: () => st.off,
    setOff(v) { st.off = !!v; save(); if (v) { hide(); clearTimeout(idleT); } else poke(); },
    reset() { st.seen = {}; save(); }
  };
})();
