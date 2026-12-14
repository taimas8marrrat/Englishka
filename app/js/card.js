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
      g.fillStyle = '#f6f7f9'; g.fillRect(0, 0, W, canvas.height);
      g.fillStyle = '#1f4bd8'; g.fillRect(0, 0, W, 210);
      text('Englishka', PAD, 100, 64, '#ffffff', 800); text(d.title, PAD, 165, 36, '#dbe4ff', 500);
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
          text(value, W - PAD, top + 44, 36, '#1f4bd8', 800, 'right');
          y += 6;
        }
      }
      if (d.quote) { y += 20; lines(d.quote, 40, '#1f4bd8', 1.35, 800); }
      for (const [title, body] of d.sections || []) { y += 34; lines(title, 36, '#111827', 1.35, 800); lines(body, 32, '#444b57', 1.4); }
      if (d.bars.length) heading(d.barsTitle);
      for (const [label, pct] of d.bars) {
        y += 46; text(label, PAD, y, 30, '#444b57'); text(`${pct}%`, W - PAD, y, 30, '#111827', 800, 'right');
        y += 12; g.fillStyle = '#e2e5ea'; g.fillRect(PAD, y, W - PAD * 2, 12);
        g.fillStyle = '#1f4bd8'; g.fillRect(PAD, y, (W - PAD * 2) * pct / 100, 12); y += 12;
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
  return { draw };
})();
