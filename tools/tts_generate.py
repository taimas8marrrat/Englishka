"""Generate app/audio/<id>.mp3 from audio_todo CSV with Kokoro-82M (sherpa-onnx, CPU).
Usage: [VOICES=map.json] python3 tools/tts_generate.py audio_todo/P1.csv app/audio   (skips existing clips; map.json = {id: voice})
import csv, sys, os, subprocess, tempfile, re
import numpy as np, soundfile as sf

from kokoro_onnx import Kokoro
DEFAULT = 'bf_emma'
SPEED = float(os.environ.get('SPEED', '0.9'))
import json
VMAP = json.load(open(os.environ['VOICES'])) if os.environ.get('VOICES') else {}
def tts(): return Kokoro(os.environ.get('TTS_DIR', 'tts') + '/kokoro-v1.0.onnx', os.environ.get('TTS_DIR', 'tts') + '/voices-v1.0.bin')

def trim(x, sr, thr=0.02, pad=0.1):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return None
    a, b = max(0, idx[0] - int(0.01 * sr)), min(len(x), idx[-1] + int(0.02 * sr))
    y = x[a:b].copy(); f = min(len(y), int(0.06 * sr)); y[-f:] *= np.linspace(1, 0, f) ** 2
    p = np.zeros(int(pad * sr), dtype=np.float32)
    return np.concatenate([p, y, p])

def main():
    src, out = sys.argv[1], sys.argv[2]; lim = int(sys.argv[3]) if len(sys.argv) > 3 else None
    os.makedirs(out, exist_ok=True); t = tts(); failed = []
    rows = list(csv.reader(open(src, encoding='utf-8')))[:lim]
    for i, (cid, text, where) in enumerate(rows):
        dst = f'{out}/{cid}.mp3'
        if os.path.exists(dst): continue
        voice = VMAP.get(cid, DEFAULT)
        try: samples, sr = t.create(text, voice=voice, speed=SPEED, lang='en-us' if voice[0] == 'a' else 'en-gb')
        except Exception as e: failed.append(cid); continue
        x = trim(np.asarray(samples, dtype=np.float32), sr)
        if x is None or len(x) < sr * 0.3: failed.append(cid); continue
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            sf.write(w.name, x, sr)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', w.name, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
                            '-ac', '1', '-ar', '24000', '-b:a', '48k', dst], check=True)
        if i % 50 == 0: print(i, len(rows), flush=True)
    print('done', len(rows), 'failed', failed)

main()
