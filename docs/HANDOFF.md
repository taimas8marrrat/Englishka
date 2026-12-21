# Englishka: handoff to the final assembly AI

You take over a working but unpolished product and bring it to a published, designed, tested final. Read this file first, then `docs/DESIGN_BRIEF.md` (design), `docs/VOICE_TZ.md` (voices), `docs/PUBLISH.md` and `docs/INSTALL.md` (publishing), `docs/audits/` (reports of earlier reviews).

## 0. Owner and ground rules
- Owner: Taimas, 18, Kazakhstan, writes Russian. Reply to him in Russian: short, correct, no emoji, no fluff. If data is missing, ask him (he asked for this explicitly), but batch questions.
- He will not record voices himself and will not pay for any service (no paid TTS, no paid hosting). Everything must be free.
- You may push to GitHub yourself (standing consent). One commit per area, clear messages.
- Fix things completely, "without creases": verify by running the tests, not by reading code.

## 1. Product
Englishka is an offline PWA for learning English for IELTS with the 80/20 principle (the 20% of material that gives 80% of the result). UI languages: Russian, Kazakh, English (from B1 everything learner-facing is English only). Levels A1-C2. The final aim: a high IELTS band, simple and convenient (Duolingo-like minimalism, violet light theme, snow leopard mascot "Irbis").

Core idea (owner's words, keep it): the user chooses the target band (4.5-9) and the deadline (any date or none), minutes per day and days per week. The goal is not a formality: it must steer the learning. It is a dynamic plan, not static study.

## 2. What is already built (verified by tests)
- Onboarding: language, goal, placement test (A1-C2, 12 questions per level, pass 8/12) + listening check, diagnostics for Reading, Writing, Speaking (each can be skipped), plan reveal.
- Navigation: bottom bar Plan | Listening | Reading | Writing | Speaking. Top bar: Library, streak (opens Progress), Settings.
- Plan screen: goal card, band bars (4 skills, target marker, `~` marks a guess), phase card, today's steps, mock card, leopard.
- Planner in `app/js/core.js` (pure functions, unit tested): `estimateBand`, `plan` (hours, finish date, on-track), `shares`, `strategy` (phase build/train/exam from gap and days left), `dayTasks` (review, lesson, skill blocks, short mock part every 2 days in exam phase and every 4 days in train phase), `practiceLevel` (one level above the current band, never above the target), `bottleneck` (weakest skill below target-0.5 by 1+).
- Mock IELTS: parts per skill (15-25 min each), results add up to an estimate; Finish needs 2+ parts.
- Content (built by `tools/build.py` from `content/*.txt` into `app/data/*.json`): 107 grammar lessons, 2862 words with IPA, 62 dialogs, 70 texts, 72 placement questions, 36 listening-check items, 52 IELTS reading/listening sets (A2-C1; 8 C1 reading + 8 C1 listening), speaking prompts (parts 1-3) and writing tasks (1-2) for A2/B1/B2/C1, 8 self-rating criteria (bands 4-9, EN/RU/KK).
- Mechanics: spaced repetition, mistake review, XP/ranks/streak, custom words, recorder (IndexedDB), progress card image, backup export/import, plain-words and show-logic toggles, three tones (normal/calm/rude), voice characters (clear woman, deep man, Santa, fawn, British, American) and speed.
- Tests: `node tests/core.test.js` (15 pass), `python3 -I tests/e2e.py app` (Playwright, ~9 minutes, prints `E2E OK`), `python3 tools/build.py` must be run after ANY change in `app/` or `content/` (it also bumps `VERSION` in `app/sw.js`).

## 3. Architecture (short)
- Vanilla JS, no framework, no app build. Files: `app/index.html`, `app/js/{core,app,i18n,extras,packs,speech,store,card}.js`, `app/css/style.css`, `app/sw.js` (cache-first; every data file must be in its FILES list), `app/manifest.webmanifest`, `app/icons`.
- State: localStorage key `englishka-v1` (object S; `migrate()` adds new fields; never break old saves). IndexedDB `englishka-rec` for recordings.
- Key state: `S.goal {target,date,set}`, `S.bandLog [{d,skill,band,src: set|diag|self|mock}]`, `S.skillMin`, `S.mock`, `S.mocks`, `S.minutes`, `S.perWeek`, `S.level`, `S.known`, `S.days[date].plan/done`.
- UI is rendered by `Views.*` in `app.js`; actions are in `actions` (data-action / data-arg attributes), forms in `forms`. All strings in `i18n.js` as `key: [en, ru, kk]`.
- Content formats are described at the top of each `content/*.txt` and in `tools/build.py`. IELTS sets: `@R|level|title en|ru|kk`, passage lines, `? question|correct|wrong1|wrong2`.
- Additive content files: `*_more.txt`, `more_<level>.txt`, `ielts_sets_c1.txt`, `ielts_sets_c1l.txt`.

## 4. Honesty rules (must stay visible in the UI)
- Reading and listening bands come from practice sets and are estimates (chance-corrected, a set proves a band only inside its level range).
- Writing and speaking bands are self-ratings by IELTS criteria (lowered by 0.5 unless the user adds a band from an AI check). The app must never claim an official score.
- The placement test and band formulas have not been validated on real learners.

## 5. Work to do (in this order)
1. Repository hygiene and publishing. The repo must contain everything: `app/`, `content/`, `tools/`, `tests/`, `docs/`, `.github/workflows/pages.yml`, `README.md`, `index.html`, `audio_todo/`. Remote: `github.com/taimas8marrrat/Englishka` (the old name redirects). Pages is published from the branch (main, root; root index.html redirects to app/); the workflow "Test" only builds and runs unit tests. Check it is green and the https link opens. The owner said earlier that GitHub showed only the `app` folder: make the repository root complete and tell him the exact link.
2. Design. Apply `docs/DESIGN_BRIEF.md` (and its 16 Dec update about the IELTS structure). Do not change data, actions or ids; `data-testid` values are used by tests (`nav-today`, `nav-listening`, `top-library`, `top-streak`, `top-settings`). Check widths 320, 360, 393, 402 px and large fonts. Owner's remarks to satisfy: no cramped or unevenly spaced buttons, settings tidy (voice buttons show names only), short structured descriptions, bottom bar evenly spaced.
3. Leopard Irbis. Owner wants: flat but with volume at the edges, more detail, "alive", small limited tilts, small idle body animations. Known fixed bug: a tap during a jump must not start another jump (`_petBusy`). Keep this behaviour when restyling.
4. Voices. Follow `docs/VOICE_TZ.md` exactly (free open-licence TTS only, no real-person cloning, offline mp3 clips `app/audio/<id>.mp3`, manifest `tools/audio_manifest.py`, lists in `audio_todo/P1-P3.csv`; P1 = first priority list of 561 clips). After adding clips run `python3 tools/build.py`, check the offline cache size, and test on a phone.
5. Content QA with real people. The owner has friends and a Kazakh native speaker (Kazakh strings rated 9/10; the newest C1 and criteria strings are not reviewed by a human yet). Run the placement test on 3-5 real learners of known level, compare with their level and adjust `content/test.txt` pass rule if needed (`tests` and `docs/audits/placement_sim.py` show the model).
6. Product gaps (from earlier reviews, in priority order): a) reading/listening materials cover up to band ~8.5 but need more sets per level so that practice does not repeat; b) writing and speaking have self-rating only: keep it, but consider a structured error log by question type; c) mock is parts, not a full-length timed exam: add an optional timer per part; d) topic linking for Speaking part 3; e) matching-headings and completion item types (the engine supports multiple choice only); f) per-level windowing in `estimateBand`.
7. Real-device test: iPhone Safari (add to Home Screen) and Android Chrome (install), offline in airplane mode, speech, recording, backup/restore, update to a new version (SW cache bump).
8. Final report to the owner in Russian, a few lines: link, version, what was changed, what remains.

## 5a. Status (21 Dec 2026)
- Done and verified (build, unit tests, e2e, CI, live site): 1 publishing, 2 design (320-402 px, 21 px font), 3 Irbis redraw, 4 voices (3772 Kokoro clips, "Download all voices" in Settings for airplane mode), 6a-f (76 IELTS sets with headings and gap items, error log, mock timer, Part 3 linked to Part 2, per-level estimateBand).
- Added after the plan: 30-second first-launch intro, Irbis helper tips, share pictures, learning-science pack (why-explanations, comeback mode, if-then cue, mixed practice, RU/KK hints on B1+, mastery badges, Writing model answers, paraphrase trainer), app icon (old book, UK flag 2:1 hanging below).
- Open: 5 placement QA needs the "Send result" texts from the owner and his girlfriend (both got A2; owner feels B1). 7 real-device test (airplane mode, install, recording, backup, update) is the owner's.
- Open questions answered: testers = owner, girlfriend, one more friend; AI check stays copy-to-AI; name and icon approved.

## 6. Do not
- No server, accounts, analytics, external CDN, paid services.
- No changes to the meaning of saved data without a `migrate()` step.
- Do not remove tests; extend them. Do not weaken the honesty rules.
- Do not copy copyrighted IELTS or Cambridge materials: all texts here are original.

## 7. Acceptance
`python3 tools/build.py` OK; `node tests/core.test.js` all pass; `python3 -I tests/e2e.py app` prints `E2E OK` with `errors: []`; CI "Test" green; app opens from the Home Screen icon and works in airplane mode; no layout overflow at 320 px; changing the goal, the deadline or minutes visibly changes the plan (phase card, example day, today's steps).

## 8. Open questions for the owner (ask once, in one message)
- Which friends take the placement test, and when.
- Whether to keep the writing/speaking AI-check as copy-to-AI only or add a built-in free option (none available offline).
- Final app name and icon approval (name is Englishka; icon concept: old book with a UK ribbon bookmark).
