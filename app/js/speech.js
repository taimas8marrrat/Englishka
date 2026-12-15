window.Speech = (() => {
  const synth = window.speechSynthesis;
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let style = 'clear', voice = null, rec = null, reco = null, watchdog = null, wanted = '', accent = 'en-US', changed = () => {};
  // joke and robotic voices that iPhone lists next to the normal ones
  const ODD = /\b(albert|fred|junior|ralph|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
  const CLEAR = [/samantha/i, /\bava\b/i, /allison/i, /google us english/i, /google uk english female/i, /karen/i, /susan/i, /daniel/i];
  // phone voices have no gender field: it is guessed from the well known voice names
  const FEM = /(samantha|\bava\b|allison|karen|susan|moira|tessa|fiona|kate|serena|victoria|zira|hazel|jenny|aria|emma|libby|sonia|female|nicky|joana|catherine|siri.*female|martha|stephanie|amy|joanna|salli|kimberly)/i;
  const MAL = /(daniel|\balex\b|oliver|thomas|arthur|rishi|david|\bmark\b|guy|ryan|aaron|gordon|male|fred|lee|george|brian|matthew|justin|joey|russell|james|ryan|eric)/i;
  // each character: wanted gender, pitch, speed multiplier (honest: only pitch and speed change, the timbre is the phone's)
  const STYLES = { clear: { g: 'f', pitch: 1, rate: 1 }, deepman: { g: 'm', pitch: .92, rate: 1 }, santa: { g: 'm', pitch: .8, rate: .9 }, fawn: { g: 'f', pitch: 1.2, rate: 1.03 }, uk: { g: 'f', pitch: 1, rate: 1, lang: 'en-GB' }, us: { g: 'm', pitch: 1, rate: 1, lang: 'en-US' } };
  const gender = v => (MAL.test(v.name || '') && !/female/i.test(v.name || '')) ? 'm' : FEM.test(v.name || '') ? 'f' : '?';
  const rank = v => { const i = CLEAR.findIndex(r => r.test(v.name || '')); return i < 0 ? CLEAR.length : i; };
  const tag = v => String(v.lang).replace('_', '-').toLowerCase();
  // best first: works offline, then the chosen accent, then a known clear voice
  function voices() {
    if (!synth) return [];
    const en = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang));
    const normal = en.filter(v => !ODD.test(v.name || ''));
    return (normal.length ? normal : en).sort((a, b) => !!b.localService - !!a.localService || (tag(b) === accent.toLowerCase()) - (tag(a) === accent.toLowerCase()) || rank(a) - rank(b));
  }
  function pick() {
    const v = voices(), st = STYLES[style] || STYLES.clear;
    if (wanted) { voice = v.find(x => x.voiceURI === wanted) || null; if (voice) return; }
    const lang = (st.lang || accent).toLowerCase();
    const fit = v.filter(x => gender(x) === st.g), pool = (fit.length ? fit : v);
    voice = pool.find(x => tag(x) === lang && x.localService) || pool.find(x => tag(x) === lang) || pool[0] || null;
  }
  const setStyle = k => { style = STYLES[k] ? k : 'clear'; pick(); };
  const styles = () => Object.keys(STYLES);
  const prefer = (uri, lang) => { wanted = uri || ''; accent = lang || accent; pick(); };
  const onVoices = fn => { changed = fn; };
  const current = () => { pick(); return voice?.voiceURI; };
  pick(); if (synth) synth.onvoiceschanged = () => { pick(); changed(); };
  // optional real recordings: app/audio/<id>.mp3, listed in data/audio.json; the phone voice is the fallback
  let clips = new Set(), clip = null;
  const clipId = text => {
    let a = 0x811c9dc5, b = 0x1b873593; const t = String(text).trim();
    for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = Math.imul(b + c, 2246822519) >>> 0; b ^= b >>> 13; }
    return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0');
  };
  const setClips = list => { clips = new Set(list || []); };
  function playClip(text, rate) {
    const id = clipId(text);
    if (!clips.has(id)) return false;
    if (clip) { clip.pause(); clip = null; }
    const a = clip = new Audio(`audio/${id}.mp3`);
    a.playbackRate = Math.min(2, Math.max(.5, rate)); a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true;
    a.play().catch(() => { clips.delete(id); if (synth && clip === a) { clip = null; const u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.lang = voice ? voice.lang : 'en-US'; u.rate = rate; synth.speak(u); } });
    return true;
  }
  function say(text, rate = 1) {
    if (playClip(text, rate)) return true;
    if (!synth) return false;
    pick(); synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : 'en-US'; if (voice) u.voice = voice; u.rate = rate * (STYLES[style] || STYLES.clear).rate; u.pitch = wanted ? 1 : (STYLES[style] || STYLES.clear).pitch;
    synth.speak(u);
    return synth.getVoices().length === 0 || !!voice;
  }
  // measures the longest stretch of talking without a pause longer than 1.5 s
  function meter(stream) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx(); ctx.resume();
      const an = ctx.createAnalyser(); an.fftSize = 1024;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      let floor = 0.01, start = null, last = null, best = 0;
      const id = setInterval(() => {
        an.getByteTimeDomainData(buf);
        const rms = Math.sqrt(buf.reduce((s, v) => s + ((v - 128) / 128) ** 2, 0) / buf.length);
        const now = performance.now();
        if (rms > Math.max(0.025, floor * 2.5)) { if (start === null || now - last > 1500) start = now; last = now; best = Math.max(best, last - start); }
        else floor = floor * 0.95 + rms * 0.05;
      }, 100);
      return () => { clearInterval(id); ctx.close(); return Math.round(best / 1000); };
    } catch (e) { return () => null; }
  }
  // toggles recording; calls onDone({blob, seconds, longest}) after stop
  async function toggle(onDone) {
    if (rec && rec.state === 'recording') { rec.stop(); return false; }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [], began = Date.now(), stopMeter = meter(stream);
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const longest = stopMeter();
      onDone({ blob: new Blob(chunks, { type: rec.mimeType }), seconds: Math.round((Date.now() - began) / 1000), longest });
    };
    rec.cancelMeter = stopMeter;
    rec.start();
    return true;
  }
  const canRecognise = !!Rec;
  // Speech to text. Usually needs the internet; on some phones it never answers, hence the watchdog.
  function recognise(accent, { onText, onEnd, onError }) {
    if (!Rec) return onError('unsupported');
    if (reco) { reco.stop(); return; }
    let finalText = '', failed = false;
    const r = reco = new Rec();
    r.lang = accent; r.continuous = true; r.interimResults = true;
    const alive = () => clearTimeout(watchdog);
    r.onstart = () => { alive(); watchdog = setTimeout(() => { if (!finalText) r.stop(); }, 30000); };
    r.onresult = e => {
      let part = '';
      for (let i = e.resultIndex; i < e.results.length; i++) e.results[i].isFinal ? (finalText += e.results[i][0].transcript + ' ') : (part += e.results[i][0].transcript);
      onText((finalText + part).trim());
    };
    r.onerror = e => { failed = true; alive(); onError(e.error); };
    r.onend = () => { alive(); reco = null; if (!failed) onEnd(finalText.trim()); };
    watchdog = setTimeout(() => { failed = true; r.abort(); reco = null; onError('silent'); }, 7000);
    try { r.start(); } catch (e) { alive(); reco = null; onError('start'); }
  }
  function halt() {
    if (synth) synth.cancel();
    if (clip) { clip.pause(); clip = null; }
    clearTimeout(watchdog);
    if (reco) { reco.onend = reco.onerror = reco.onresult = null; reco.abort(); reco = null; }
    if (rec && rec.state === 'recording') { rec.cancelMeter(); rec.onstop = null; rec.stream.getTracks().forEach(t => t.stop()); rec.stop(); }
  }
  return { say, setClips, clipId, setStyle, styles, voices, prefer, current, onVoices, toggle, halt, recognise, canRecognise };
})();
