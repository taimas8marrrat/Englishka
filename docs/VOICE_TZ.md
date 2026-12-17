# Englishka: voice replacement task (technical brief for another AI)

## Context
Englishka is an offline English-learning PWA (vanilla JS, no framework) for Russian and Kazakh speakers preparing for IELTS. Today every English phrase is spoken by the phone's built-in speechSynthesis voice. These sound robotic, and pitch changes for "characters" add artefacts. The owner will NOT record voices himself and will NOT pay for any service. The replacement must use free, open-licence, locally runnable tools only.

## Goal
Generate natural-sounding English audio clips (mp3) for the app's phrases and put them in `app/audio/`. The app already plays a clip when it exists and falls back to the phone voice otherwise. No app code change is needed.

## Hard constraints
1. Free only: open-source model with a licence that allows redistribution of the generated audio inside an app (e.g. Piper voices with CC0 / MIT / CC-BY, Kokoro-82M Apache-2.0, MeloTTS MIT). Record the model name, voice and licence in `app/audio/LICENSES.txt`. Do not use voices whose licence forbids this.
2. Runs offline on a normal computer CPU (no paid GPU, no API keys, no cloud). If the environment has no internet access to the model host, say so and stop; do not try other hosts.
3. Do not clone a real person's voice.
4. Output size: total app size should stay below about 120 MB. Mono, 24 kHz or lower, mp3 at 48 to 64 kbps.
5. Natural pronunciation of: contractions, numbers, "I'd", abbreviations like "Mr." and "a.m.", British spelling in text.

## Inputs
Run `python3 tools/audio_manifest.py` in the project. It writes `audio_todo/P1.csv`, `P2.csv`, `P3.csv` with columns `id,text,where`.
- P1 (about 560 clips, about 20,500 characters): lesson examples and listening sentences. Highest priority, do first.
- P2 (about 2,650 clips, about 27,000 characters): dialogue lines and A1 to B1 words.
- P3 (about 560 clips, about 27,000 characters): B2 to C2 words and texts.
Target file for each row: `app/audio/<id>.mp3`. The `id` is a hash of the exact text; never change the text or the id.

## Voices wanted (in this order of priority)
- One clear neutral British voice (default for all lessons).
- One American voice, one male British voice, one female voice, for dialogues (use `where` to alternate speakers if a dialogue has several lines).
- Speed: generate at natural speed (about 150 words per minute). The app slows or speeds playback itself.

## Quality checks before delivery
1. Count: number of mp3 files equals rows in the CSV for each finished tier; list missing ids.
2. Listen to or measure a sample of 30 clips per tier: no clipped starts or ends, no long silence (trim silence over 300 ms at both ends, add 100 ms padding), loudness normalised to about -16 LUFS, no digital noise.
3. Word-level check: transcribe 100 random clips with an open speech recogniser (e.g. Whisper tiny/base) and report the word error rate; flag clips above 10 percent for regeneration.
4. Do not leave clips for text that failed to synthesise; delete and report them.

## Delivery
- Folder `app/audio/*.mp3` plus `app/audio/LICENSES.txt`.
- Then `python3 tools/build.py` (it rebuilds `data/audio.json` and the service-worker version) and `python3 tests/e2e.py app`.
- Report: tier finished, count, total size in MB, WER result, voice names and licences.

## Facts the owner can provide if asked
Preferred accent (default British), which tier first (default P1 then P2), whether size above 120 MB is acceptable.
