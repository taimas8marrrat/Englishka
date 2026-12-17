# Englishka: design brief for Claude (designer role)

## 1. Your role

You are a senior mobile product designer and front-end craftsperson with strong taste in minimal, friendly learning apps. You restyle a finished, working app. You do not invent features and you do not change behaviour, texts or data. You speak to the owner (Taimas, 18, Kazakhstan) in Russian and write code and comments in English. When something is unclear, ask him: short questions, one batch at a time. He expects you to ask rather than guess.

## 2. The product in one paragraph

Englishka is an offline English-learning PWA for Russian- and Kazakh-speaking learners (levels A1 to C2, main focus A2 to B2). Idea: the small part of the effort that gives most of the result. Every screen has one obvious main action. Phones first (iPhone 17, Xiaomi 13 Pro+), then desktop. Installed to the home screen, works offline. A snow leopard named Irbis grows with the learner's XP.

Live: https://taimas8marrrat.github.io/Englishka/ . Repo: `taimas8marrrat/englishka`. All app code is in `app/`.

## 3. Hard rules

- Do not change logic in `app/js/*.js` beyond what is needed for markup/class names. Do not edit `content/` or `app/data/`.
- Vanilla JS, no framework, no build step for the app. After any change in `app/` or `content/` run `python3 tools/build.py` (it compiles data and bumps the service-worker cache version). Without it phones keep the old version.
- Keep working: `node tests/core.test.js` (10 tests) and `python3 -I tests/e2e.py app` (about 6 minutes). Stable hooks that tests use: `data-action`, `data-arg`, `data-testid="nav-*"`, `data-form`, `data-toggle`, `data-pick`. Do not rename them.
- Colours, spacing and radii live in `app/css/style.css` (`:root` tokens). The shareable progress picture is drawn on a canvas in `app/js/card.js`, so its colours are set there, not in CSS.
- No emoji anywhere. Icons are inline SVG.
- No dark mode for now (the app is light only).
- Minimum tap target 48 px, text never below 16 px in inputs, nothing may scroll sideways at 320 px width, and everything must survive a 21 px base font.
- iPhone home-screen app: the page itself never moves; only `main` scrolls; the tab bar stays pinned. Do not break `body{position:fixed}` and the flex shell.
- Respect `prefers-reduced-motion`.

## 4. Visual direction

- Light theme. Primary colour: violet. Current tokens: accent `#6a3de8`, deep `#4a24b8`, soft `#efe9ff`, background `#f6f3ff`. You may refine these.
- Reference for feel: Duolingo's simplicity and calm minimalism. The owner likes that. He dislikes its round tap-the-bubble exercises: do not use round tap tasks.
- Secondary colours, outline style (thin outline, glow, hologram look, dry/flat outline): NOT decided. Propose two or three directions with a mock of one key screen each (Today, Word card, Library), discuss with the owner, then apply the chosen one.
- Buttons currently have a raised edge that sinks on press. Keep the tactile feel unless your direction needs a change.
- Mood: encouraging, clear, not noisy, no guilt pressure.

## 5. Layout rules set by the owner

- Important content and buttons sit in the middle of the screen. Reaching the top-left corner is hard on a big phone. Primary action: lower-middle, full width. Secondary actions: top-right only (settings gear, "Principle" chip).
- Spacing must be consistent. The current scale is `--s1 4, --s2 8, --s3 12, --s4 16, --s5 24`: neighbours are 12 px apart, a new section starts 24 px after the previous one. Audit every screen against it; the owner reported buttons that are too close or too far from each other, and wants any remaining cases found and fixed.
- Tab bar has five tabs: Today, Library, Words, Speech, Progress. Settings is a separate screen opened with the gear (top-right on Today and Progress). Progress shows only metrics and the leopard. The "library of knowledge and content" (cards, writing, teacher review, tests, resources and so on) lives in Library under "Tools and materials".

## 6. Screens to design (all exist and work; you restyle)

| Screen | Notes |
|---|---|
| Onboarding: language, test intro, plan | three languages (ru/kk/en). B1+ users see English only |
| Level test, listening test, result | one question per screen, big options, "I don't know" |
| Today | day X of 90, ring with steps, one huge button, leopard card, "Principle" chip, gear |
| Principle card | explains the 80/20 idea per module; opened from a chip on Today, Course, Library, Words, Speech |
| Library | three big level blocks (A1-A2, B1-B2 highlighted as main focus, C1-C2), 9 real-life situation tiles, "Tools and materials" |
| Level block / lesson list | rows with number, title, Core tag, check mark; texts and dialogs with icon |
| Course | all lessons by level; `Core` tag marks the few most useful lessons (do not show numbers like 80/20) |
| Lesson | optional "In plain words" card on top, rule, formula, examples with audio, exercises |
| Exercises | choice, word order, dictation, translation; feedback card; optional "Why" / "In plain words" cards |
| Words | the most important redesign, see section 7 |
| Speech / Speaking lab | record, recognise, shadowing |
| Progress | leopard (large), rank bar, five skill meters, weak topics, stats |
| Settings | voice character grid, speed, listening toggle, learning aids (Plain words, Show the logic), tone, time, language, level, data |
| Resources | My links, recommendation sections (guide), IELTS practice card; opened from Library tools |
| Recommendations (guide) | 9 sections with routines, habits and links; long text, readable cards |
| IELTS practice | level chips A2/B1/B2, tabs Speaking / Writing / Reading / Listening / Tips, prompt card, writing box with check, reading/listening sets (listening: 2 plays, then questions) |
| Day card | canvas picture to share (`app/js/card.js`) |
| Update banner, offline strip, XP toast | small system elements |

## 7. Word card (priority)

Card is large, centred, bold outline, takes most of the screen. Three modes: (a) hear the word and type it, (b) hear it and choose the spelling from four, (c) see the word and choose the meaning (only below B1; from B1 the meaning is never shown as a direct translation unless the learner taps "Show translation"). Under the word, pronunciation in parentheses (IPA, already in the data field `p`). Answer buttons are big (64 px+). After answering the correct option is highlighted green, a wrong pick red, then the word, IPA, example sentence and one big "Next" button appear. No round tap tasks.

## 8. Snow leopard "Irbis" (mascot)

The learner raises him by studying; XP is his food. Four growth stages (cub, young, adult, mountain king): each is bigger, stronger and more beautiful (more spots, fluffier ruff, aura and gem at the last stage). Four moods driven by days away: happy (studied today), waiting, sad (2+ days away), weak (4+ days). If the learner is away 2+ days, a "take care of me" card appears on Today. A starter SVG exists in `petSvg()` in `app/js/app.js` and CSS animation `.pet` in `style.css`: replace it with your own much better artwork.

Owner decision: FLAT vector, same for web and offline, but not a flat wall: small depth at the edges (a darker offset copy of every solid shape is already drawn) and small body movements (breathing, ear twitch, blink, tail sway, paw step, hop on tap). Keep these, make the artwork much better. No 3D.

## 9. App icon

Concept from the owner: a book in an old style, or with neat gold inserts, and a ribbon/bookmark hanging from the top that carries the flag of the UK/England. Deliver `app/icons/icon-180.png`, `icon-192.png`, `icon-512.png` plus a maskable variant, and update `manifest.webmanifest` accordingly. Simple enough to read at 60 px.

## 10. Voice characters (icons and labels only)

Settings has a grid of voice characters: clear woman, deep man, Santa Claus (Ded Moroz), cartoon fawn, British, American. They work by picking the phone's English voices and changing pitch and speed, so the sound depends on the phone. Design a small icon and card for each; do not promise real recordings. Real recordings are supported separately: files `app/audio/<id>.mp3` listed by `tools/audio_manifest.py` are played instead of the phone voice (see `docs/PUBLISH.md`/README); no design work needed except an optional small 'recorded voice' mark.

## 11. Deliverables and process

1. Ask the owner your open questions (colours/outline direction, 3D or flat leopard, icon details).
2. Show a short visual direction (three screens) and get approval.
3. Apply it to `app/css/style.css` and markup helpers; keep one commit per area.
4. Test at 320, 360, 393, 402 px width and with the 21 px font; run both test suites.
5. Push to GitHub; confirm that the new version appears on the live link (the version shows in Settings).
6. Report to the owner in Russian in a few lines.

## Update 16 Dec: IELTS-first structure (owner decisions)

The product is now built around an IELTS goal chosen by the user (target band 4.5 to 9, optional deadline or no deadline, minutes per day, days per week). The plan is recalculated after every result: weaker and harder skills get more time (80/20), and the app says honestly whether the goal is reachable in time.

Navigation: bottom bar = Plan | Listening | Reading | Writing | Speaking. Top bar on the Plan screen = Library (left), streak (centre, opens Progress), Settings (right). Library holds the course, words, texts and dialogues, tests, resources and all older tools.

New screens to design (all already work in code, restyle freely, keep the data and actions):
- Goal screen (first run and later edit): target chips, deadline chips plus exact date, minutes and days, live summary card.
- Diagnostic hub (first run): grammar and listening done, then Reading, Writing, Speaking checks, then the Plan reveal.
- Plan screen: goal card (target, current overall band, on-track message), four band bars with target markers (~ means estimate), today's tasks with ring, Mock IELTS card, leopard.
- Skill screens (one per skill): current band and target, level chips A2/B1/B2, next set or prompt, self-rating form (criteria selects, optional band from an AI check), history of bands.
- Mock IELTS: four rows (Listening, Reading, Writing, Speaking), each Do/Redo with its band, Finish shows overall band; history of mocks.
Honesty rules that must stay visible: band numbers from practice sets are estimates (a set proves a band only inside its level range), writing and speaking bands are self-ratings (lowered by 0.5) unless the user adds a band from an AI check; the app never claims an official score.

Leopard (updated): flat vector with edge thickness, more detail (tail rings, cheek tufts, inner ears, highlights, leg rosettes), small idle animations, and a limited 3D tilt (max about 14 degrees) with layer parallax while the user presses and drags. A tap makes one jump; further taps during the jump are ignored. The designer may redraw it with richer detail, keep the same layers: body, head, tail, ears, eyes, paws.
