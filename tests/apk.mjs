// Test of the Android app on an emulator or a phone in USB debugging mode, fully offline.
// Run: npm i playwright-core@1.63.0 && node tests/apk.mjs android/out/Englishka-debug.apk <folder for screenshots>
import { _android } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const [apk, out = 'apk-screens'] = process.argv.slice(2), pkg = 'io.github.taimas8marrrat.englishka';
mkdirSync(out, { recursive: true });
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1e8 }).toString();
const sh = c => adb('shell', c), wait = ms => new Promise(r => setTimeout(r, ms));
const shot = n => writeFileSync(`${out}/${n}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 1e8 }));
const step = s => console.log('ok:', s);
const top = () => sh('dumpsys activity activities').match(/(?:topResumedActivity|mResumedActivity)[^\n]*/)?.[0] || '';
const until = async (what, f, ms = 20000) => { for (const end = Date.now() + ms; Date.now() < end; await wait(500)) { const v = await f(); if (v) return v; } shot('failed'); throw new Error('timeout: ' + what + ' | top: ' + top()); };
const tapText = async re => {
  const node = await until('on screen: ' + re, () => { sh('uiautomator dump /sdcard/ui.xml || true'); return (sh('cat /sdcard/ui.xml || true').match(/<node [^>]*>/g) || []).find(x => re.test((x.match(/ text="([^"]*)"/) || [])[1] || '')); });
  const [, a, b, c, d] = node.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).map(Number); sh(`input tap ${(a + c) >> 1} ${(b + d) >> 1}`);
};

try { adb('uninstall', pkg); } catch {}
adb('install', apk);
sh('svc wifi disable; svc data disable'); await wait(3000);
let device;
const errors = [];
async function open() {
  await device?.close(); [device] = await _android.devices();   // a new connection: the old one remembers the stopped process
  sh(`am start -W -n ${pkg}/.MainActivity`);
  const page = await (await device.webView({ pkg })).page();
  page.on('pageerror', e => errors.push(String(e))); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.waitForFunction(() => document.querySelector('#app')?.children.length);
  return page;
}
let page = await open();
const act = (a, arg) => page.locator(`[data-action="${a}"]` + (arg === undefined ? '' : `[data-arg="${arg}"]`)).first().click();
const text = s => page.innerText(s);
console.log('browser:', await page.evaluate(() => navigator.userAgent));
assert.equal(await page.evaluate(() => navigator.onLine), false); step('phone is offline');
await page.waitForSelector('[data-testid="intro"]'); await wait(1500); shot('1-intro');
await page.click('[data-intro="skip"]'); await page.click('[data-theme="light"]'); await page.click('[data-intro="next"]');
await act('lang', 'ru'); await act('goalDone'); await act('zero'); await act('diagDone'); await act('begin');
await page.waitForSelector('[data-testid="tour"]'); sh('input keyevent BACK'); await page.waitForSelector('[data-testid="tour"]', { state: 'detached' }); step('back closes the tour');
await wait(1000); shot('2-plan'); step('first start and plan');

const audio = await page.evaluate(async () => {
  const ids = await (await fetch('data/audio.json')).json(), play = (id, at) => new Promise(ok => {
    const a = new Audio(`audio/${id}.mp3`); a.onerror = () => ok('error ' + a.error.message); a.onended = () => ok('ended');
    a.onloadedmetadata = () => { if (at) a.currentTime = a.duration * at; a.playbackRate = 2; a.play().catch(e => ok(String(e))); }; setTimeout(() => ok('no end'), 20000);
  });
  let bad = 0; for (const id of ids) { const r = await fetch(`audio/${id}.mp3`); if (!r.ok || (await r.arrayBuffer()).byteLength < 500) bad++; }
  return { n: ids.length, bad, first: await play(ids[0]), middle: await play(ids[1], .5) };
});
console.log(audio); assert.ok(audio.n > 3700 && !audio.bad && audio.first === 'ended' && audio.middle === 'ended'); step('all voices are inside and play');
const range = await page.evaluate(async () => { const id = (await (await fetch('data/audio.json')).json())[0], full = new Uint8Array(await (await fetch(`audio/${id}.mp3`)).arrayBuffer()), r = await fetch(`audio/${id}.mp3`, { headers: { Range: 'bytes=1000-' } }), part = new Uint8Array(await r.arrayBuffer()); return { status: r.status, same: part.length === full.length - 1000 && part.every((x, i) => x === full[i + 1000]) }; });
console.log('range', range);
console.log('phone voices:', await page.evaluate(() => speechSynthesis.getVoices().length), '| recognition:', await page.evaluate(() => Speech.canRecognise));

await act('nav', 'settings'); await page.waitForSelector('[data-action="export"]');
assert.equal(await page.locator('[data-action="audioAll"]').count(), 0); assert.match(await text('#app'), /Версия: 1\./);
await act('theme', 'dark'); await wait(800); shot('3-settings-dark'); await act('theme', 'light');
await act('export'); await until('saved file', () => sh('ls /sdcard/Download || true').includes('englishka-')); step('progress saved to Downloads');
const xp = await page.evaluate(() => { const s = JSON.parse(localStorage['englishka-v1']); return s.start; }); assert.ok(xp);
const chooser = page.locator('label.file'); await chooser.scrollIntoViewIfNeeded();
// a real tap: the file window opens only for a person's touch
const box = await chooser.boundingBox(), dpr = await page.evaluate(() => devicePixelRatio), bar = Number(sh('dumpsys window displays').match(/statusBars[^\n]*frame=\[0,0\]\[\d+,(\d+)\]/)?.[1] || 0);
sh(`input tap ${Math.round((box.x + box.width / 2) * dpr)} ${Math.round((box.y + box.height / 2) * dpr) + bar}`);
await until('file window', () => /documentsui/i.test(top())); await wait(2500); shot('4-file-window');
await tapText(/^englishka-.*\.json/); await until('back in the app', () => top().includes(pkg)); await page.waitForSelector('[data-testid="nav-today"]'); await wait(1000);
assert.equal(await page.locator('[data-action="export"]').count(), 0, 'import opens the plan'); step('progress loaded from the file');

await act('nav', 'library'); sh('input keyevent BACK'); await until('plan', () => page.evaluate(() => !document.querySelector('.focusShelf'))); step('back returns to the plan');
sh('input keyevent BACK'); await until('minimised', () => !top().includes(pkg)); sh(`am start -n ${pkg}/.MainActivity`); await until('returned', () => top().includes(pkg)); step('back on the plan minimises the app');

sh(`pm grant ${pkg} android.permission.RECORD_AUDIO`);
const rec = await page.evaluate(() => new Promise((ok, no) => { Speech.toggle(r => ok({ size: r.blob.size, type: r.blob.type })).then(() => setTimeout(() => Speech.toggle(), 2500)).catch(e => no(e)); }));
console.log(rec); assert.ok(rec.size > 1000); step('voice recording');

await page.evaluate(() => navigator.share({ text: 'Englishka test' })); await until('share window', () => /chooser|resolver|intentresolver/i.test(top())); await wait(1000); shot('5-share'); sh('input keyevent BACK'); await until('back from share', () => top().includes(pkg));
await page.evaluate(async () => { const c = document.createElement('canvas'); c.width = c.height = 300; const b = await new Promise(r => c.toBlob(r)); await navigator.share({ files: [new File([b], 'englishka-progress-x.png', { type: 'image/png' })] }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'englishka-progress-x.png'; a.click(); });
await until('picture share window', () => /chooser|resolver|intentresolver/i.test(top())); await until('picture saved', () => sh('ls /sdcard/Pictures/Englishka || true').includes('englishka-progress-x')); sh('input keyevent BACK'); await until('back from share', () => top().includes(pkg)); step('share text and picture, picture saved');
await page.evaluate(() => navigator.clipboard.writeText('copied')); step('copy');

await act('nav', 'library'); await act('nav', 'more'); await act('nav', 'course'); await act('lesson', 'A1-be'); await wait(700); shot('6-lesson'); await act('quizLesson'); await page.waitForSelector('.question');
sh('input keyevent BACK'); await wait(1500); shot('7-leave'); await tapText(/^(cancel|отмена)$/i); await wait(500); assert.equal(await page.locator('.question').count(), 1); step('back in an exercise asks first');

const before = await page.evaluate(() => localStorage['englishka-v1']); await wait(6000);
sh(`am force-stop ${pkg}`); adb('install', '-r', apk); page = await open();
assert.equal(JSON.parse(await page.evaluate(() => localStorage['englishka-v1'])).start, JSON.parse(before).start); await page.waitForSelector('[data-testid="nav-today"]'); step('progress survives a restart and an update');
await page.evaluate(() => { const a = document.createElement('a'); a.href = 'https://example.com/'; a.target = '_blank'; a.textContent = 'x'; document.body.append(a); a.click(); }); await until('link leaves the app', () => !top().includes(pkg)); step('links open outside');
assert.deepEqual(errors, []); await device.close(); console.log('APK OK');
process.exit(0);
