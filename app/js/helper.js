/* Irbis the helper: peeks out over the app with a short tip and can light up the button to press.
   The app decides what to say (see helperTip in app.js); this file only shows it and keeps the rules:
   one tip per key per day, nothing while the tour is open, can be switched off in Settings. */
window.Helper = (() => {
  const KEY = 'englishka-helper', IDLE = 20000;
  let st = { off: false, seen: {} }, box = null, ring = null, idleT = null, ask = null, labels = {};
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const day = () => new Date().toISOString().slice(0, 10);
  const busy = () => !!document.querySelector('.intro');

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

  return {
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
