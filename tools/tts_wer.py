"""Whisper WER check of clips (sherpa-onnx + whisper base.en from k2-fsa/sherpa-onnx releases in $TTS_DIR).
Usage: python3 tools/tts_wer.py audio_todo/P1.csv app/audio 100"""
import csv, sys, os, random, re, subprocess, numpy as np, sherpa_onnx
W = os.environ.get('TTS_DIR', 'tts') + '/sherpa-onnx-whisper-base.en/base.en-'
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx', decoder=W+'decoder.int8.onnx', tokens=W+'tokens.txt', num_threads=4)
NUM = {'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten'}
def norm(s):
    s = s.lower().replace("’", "'").replace('-', ' ')
    s = re.sub(r"[^a-z0-9' ]", ' ', s)
    return [NUM.get(w, w) for w in s.split()]
def dist(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j-1] + 1, p + (x != y))
    return d[-1]
rows = list(csv.reader(open(sys.argv[1], encoding='utf-8'))); random.seed(1)
sample = random.sample(rows, min(int(sys.argv[3]) if len(sys.argv) > 3 else 100, len(rows)))
E = N = 0; bad = []
for cid, text, _ in sample:
    pcm = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{sys.argv[2]}/{cid}.mp3', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    s = r.create_stream(); s.accept_waveform(16000, np.frombuffer(pcm, dtype=np.float32)); r.decode_stream(s)
    hyp = s.result.text; a, b = norm(text), norm(hyp); e = dist(a, b); E += e; N += len(a)
    if e / max(1, len(a)) > 0.1: bad.append((cid, text, hyp))
print(f'WER {100*E/N:.1f}% on {len(sample)} clips; over 10%: {len(bad)}')
for b in bad: print(' |', *b, sep=' | ')
