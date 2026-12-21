/* Draws the progress card as a picture. Everything stays on the phone. */
window.ProgressCard = (() => {
  const W = 1080, PAD = 64, FONT = 'system-ui, -apple-system, Roboto, "Segoe UI", Arial, sans-serif';
  function wrap(g, text, width) {
    const out = [''];
    for (const word of String(text).split(' ')) {
      const next = out[out.length - 1] ? `${out[out.length - 1]} ${word}` : word;
      if (g.measureText(next).width > width && out[out.length - 1]) out.push(word); else out[out.length - 1] = next;
    }
    return out;
  }
  // d: {title, sub, stats: [[label, value]], rowsTitle, rows: [[label, value]], barsTitle, bars: [[label, pct]], badgesTitle, badges: [text], note}
  function draw(canvas, d) {
    const g = canvas.getContext('2d');
    let y = 0;
    const font = (size, weight = 400) => { g.font = `${weight} ${size}px ${FONT}`; };
    const text = (s, x, yy, size, color, weight, align = 'left') => { font(size, weight); g.fillStyle = color; g.textAlign = align; g.fillText(s, x, yy); };
    const lines = (s, size, color, gap = 1.35, weight = 400) => {
      font(size, weight);
      for (const l of wrap(g, s, W - PAD * 2)) { y += size * gap; text(l, PAD, y, size, color, weight); }
    };
    const paint = () => {
      g.fillStyle = '#f6f3ff'; g.fillRect(0, 0, W, canvas.height);
      g.fillStyle = '#6a3de8'; g.fillRect(0, 0, W, 210);
      text('Englishka', PAD, 100, 64, '#ffffff', 800); text(d.title, PAD, 165, 36, '#e6dcff', 500);
      y = 225; lines(d.sub, 34, '#444b57');
      y += 30;
      const col = (W - PAD * 2 - 30) / 2;
      d.stats.forEach(([label, value], i) => {
        const x = PAD + (i % 2) * (col + 30), top = y + Math.floor(i / 2) * 160;
        g.fillStyle = '#ffffff'; g.fillRect(x, top, col, 140);
        text(value, x + 24, top + 68, 54, '#111827', 800);
        font(27); text(wrap(g, label, col - 48)[0], x + 24, top + 113, 27, '#5b6472');
      });
      y += Math.ceil(d.stats.length / 2) * 160 + 10;
      const heading = s => { y += 62; text(s, PAD, y, 38, '#111827', 800); y += 8; };
      if (d.rows.length) {
        heading(d.rowsTitle);
        for (const [label, value] of d.rows) {
          font(36, 800);
          const vw = g.measureText(value).width;
          font(30);
          const ls = wrap(g, label, W - PAD * 2 - vw - 30);
          const top = y;
          for (const l of ls) { y += 44; text(l, PAD, y, 30, '#444b57'); }
          text(value, W - PAD, top + 44, 36, '#6a3de8', 800, 'right');
          y += 6;
        }
      }
      if (d.quote) { y += 20; lines(d.quote, 40, '#6a3de8', 1.35, 800); }
      for (const [title, body] of d.sections || []) { y += 34; lines(title, 36, '#111827', 1.35, 800); lines(body, 32, '#444b57', 1.4); }
      if (d.bars.length) heading(d.barsTitle);
      for (const [label, pct] of d.bars) {
        y += 46; text(label, PAD, y, 30, '#444b57'); text(`${pct}%`, W - PAD, y, 30, '#111827', 800, 'right');
        y += 12; g.fillStyle = '#e2e5ea'; g.fillRect(PAD, y, W - PAD * 2, 12);
        g.fillStyle = '#6a3de8'; g.fillRect(PAD, y, (W - PAD * 2) * pct / 100, 12); y += 12;
      }
      if (d.badges.length) { heading(d.badgesTitle); lines(d.badges.join(' · '), 30, '#14663a', 1.45, 600); }
      y += 24; lines(d.note, 24, '#5b6472');
      return y + PAD;
    };
    canvas.width = W; canvas.height = 3000;
    const height = Math.ceil(paint());
    canvas.height = height; paint();
    return new Promise(ok => canvas.toBlob(ok, 'image/png'));
  }
  // a 9:16 story picture: one big number, four tiles, the level, the mascot and the app link
  // d: {kicker, period, hero, heroLabel, tiles: [[value, label] x4], level: [label, value], band: [label, value], footer, link, note, pet: svg string}
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function loadSvg(svg) {
    return new Promise(ok => {
      if (!svg) return ok(null);
      const img = new Image();
      img.onload = () => ok(img); img.onerror = () => ok(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" '));
    });
  }
  async function story(canvas, d) {
    const H = 1920, g = canvas.getContext('2d'), pet = await loadSvg(d.pet);
    canvas.width = W; canvas.height = H;
    const font = (size, weight = 400) => { g.font = `${weight} ${size}px ${FONT}`; };
    const text = (s, x, y, size, color, weight = 400, align = 'left') => { font(size, weight); g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y); };
    const fit = (s, size, max, weight) => { font(size, weight); while (g.measureText(s).width > max && size > 20) font(--size, weight); return size; };
    const bg = g.createLinearGradient(0, 0, W * .4, H);
    bg.addColorStop(0, '#7b4dff'); bg.addColorStop(.55, '#5a2fd6'); bg.addColorStop(1, '#2f1680');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // geometry: soft rings and a dot grid
    g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 3;
    [[930, 160, 260], [930, 160, 180], [120, 1560, 220]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); });
    g.fillStyle = 'rgba(255,255,255,.12)';
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(760 + i * 44, 1090 + j * 44, 4, 0, Math.PI * 2); g.fill(); }
    text('Englishka', PAD, 150, 60, '#ffffff', 800);
    font(30, 700); const pw = g.measureText(d.period).width + 48;
    rr(g, W - PAD - pw, 104, pw, 62, 31); g.fillStyle = 'rgba(255,255,255,.18)'; g.fill();
    text(d.period, W - PAD - pw / 2, 146, 30, '#ffffff', 700, 'center');
    text(d.kicker, PAD, 290, fit(d.kicker, 46, W - PAD * 2, 600), '#e6dcff', 600);
    text(d.hero, PAD - 8, 560, fit(d.hero, 250, W - PAD * 2, 800), '#ffffff', 800);
    // a short label stays on one line; a long one (a skill statement) wraps to two smaller lines
    font(58, 700);
    if (g.measureText(d.heroLabel).width <= W - PAD * 2) text(d.heroLabel, PAD, 650, 58, '#ffffff', 700);
    else { font(46, 700); wrap(g, d.heroLabel, W - PAD * 2).slice(0, 2).forEach((l, k) => text(l, PAD, 625 + k * 58, 46, '#ffffff', 700)); }
    const tw = (W - PAD * 2 - 32) / 2, th = 220;
    d.tiles.forEach(([v, l], i) => {
      const x = PAD + (i % 2) * (tw + 32), y = 730 + Math.floor(i / 2) * (th + 32);
      rr(g, x, y, tw, th, 36); g.fillStyle = '#ffffff'; g.fill();
      text(v, x + 36, y + 112, fit(v, 92, tw - 72, 800), '#2a1a6e', 800);
      font(32, 500); const ls = wrap(g, l, tw - 72).slice(0, 2);
      ls.forEach((t, k) => text(t, x + 36, y + 162 + k * 38, 32, '#5f5878', 500));
    });
    const py = 1240;
    rr(g, PAD, py, W - PAD * 2, 210, 36); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill();
    const half = (W - PAD * 2) / 2;
    [d.level, d.band].forEach(([l, v], i) => {
      if (!l) return;
      const x = PAD + 40 + i * half;
      text(l, x, py + 70, 32, '#e6dcff', 600);
      text(v, x, py + 160, fit(v, 76, half - 70, 800), '#ffffff', 800);
    });
    if (pet) g.drawImage(pet, W - 540, 1450, 540, 378);
    font(34, 700); wrap(g, d.footer, 450).slice(0, 4).forEach((l, k) => text(l, PAD, 1560 + k * 46, 34, '#ffffff', 700));
    text(d.link, PAD, 1800, fit(d.link, 30, W - PAD * 2, 600), '#d9ccff', 600);
    font(22); text(d.note, PAD, 1860, fit(d.note, 22, W - PAD * 2, 400), 'rgba(255,255,255,.7)', 400);
    return new Promise(ok => canvas.toBlob(ok, 'image/png'));
  }
  return { draw, story };
})();
