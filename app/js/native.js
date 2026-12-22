/* Only inside the Android APK (android/): gives the page what a WebView lacks compared with Chrome. On the site this file does nothing. */
(() => {
  const A = window.AndroidApp;
  if (!A) return;
  const own = (o, k, value) => Object.defineProperty(o, k, { value, configurable: true });
  window.NativeApp = { version: A.version() };

  /* phone voice */
  const synth = {
    onvoiceschanged: null,
    getVoices: () => JSON.parse(A.voices()).map(v => ({ name: v.name, voiceURI: v.name, lang: v.lang, localService: v.local, default: false })),
    speak: u => A.speak(String(u.text), u.voice ? u.voice.name : '', u.lang || 'en-GB', u.rate, u.pitch),
    cancel: () => A.stopSpeaking()
  };
  own(window, 'speechSynthesis', synth);
  own(window, 'SpeechSynthesisUtterance', class { constructor(text) { Object.assign(this, { text, voice: null, lang: '', rate: 1, pitch: 1 }); } });

  /* speech recognition: the same shape as the browser's, one phrase at a time */
  let live = null, count = 0;
  if (A.canRecognise()) own(window, 'webkitSpeechRecognition', class {
    start() { live = this; this.id = ++count; A.recoStart(this.id, this.lang || 'en-GB'); }
    stop() { A.recoStop(); }
    abort() { A.recoAbort(); if (live === this) { live = null; this.onend?.(); } }
  });
  window.fromAndroid = (event, d) => {
    if (event === 'voices') return synth.onvoiceschanged?.();
    const r = live;
    if (!r || r.id !== d.id) return;
    if (event === 'recoReady') r.onstart?.();
    if (event === 'recoText') {
      const one = [{ transcript: d.text }]; one.isFinal = d.last;
      if (d.text) r.onresult?.({ resultIndex: 0, results: [one] });
    }
    if (event === 'recoError' && d.error !== 'no-speech') r.onerror?.({ error: d.error });
    if (event === 'recoError' || d.last) { live = null; r.onend?.(); }
  };

  /* copy, share, save */
  const base64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.slice(f.result.indexOf(',') + 1)); f.onerror = () => no(f.error); f.readAsDataURL(blob); });
  own(navigator, 'clipboard', { writeText: async text => A.copy(String(text)) });
  own(navigator, 'canShare', () => true);
  own(navigator, 'share', async ({ text, files }) => {
    if (!files) return A.shareText(String(text));
    if (!A.shareFile(files[0].name, files[0].type, await base64(files[0]))) throw new Error('share');
  });
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (!this.download || !this.href.startsWith('blob:')) return click.call(this);
    const name = this.download;
    fetch(this.href).then(r => r.blob()).then(async b => {
      const path = A.saveFile(name, b.type || 'application/octet-stream', await base64(b));
      A.note(path ? '✓ ' + path : '✕ ' + name);
    }).catch(() => A.note('✕ ' + name));
  };

  /* system bars follow the theme */
  const root = document.documentElement;
  const bars = () => { const dark = root.classList.contains('dark'); A.bars(dark ? '#120e1f' : '#6a3de8', dark ? '#1d1730' : '#ffffff', !dark); };
  new MutationObserver(bars).observe(root, { attributes: true, attributeFilter: ['class'] });
  bars();
})();
