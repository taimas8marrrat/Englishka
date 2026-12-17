# IELTS audit - panel of three examiners (read-only; no project file edited)

Scope read: content/ielts.txt (168 lines), ielts_sets.txt + ielts_sets_more.txt (36 sets), ielts_criteria.txt (32 descriptors), guide.txt (IELTS items), app/js/core.js 178-254, app.js (logBand, irate, isetStart, logMin).

## 0. Inventory
- Reading sets 16 (A2 4, B1 6, B2 6) = 128 Qs. Listening sets 20 (A2 6, B1 7, B2 7) = 154 Qs. Total 282 Qs: 232 multiple choice, 50 T/F/NG (16 T, 18 F, 16 NG, balanced).
- Prompts: Speaking P1 36, P2 18, P3 12 (P3 has no A2); Writing T1 12, T2 12; tips 60 (15 per skill); self-check lines 18; criteria 4 bands (5-8) x 8 criteria.
- Word counts. Reading: A2 168-177 (mean 171), B1 339-367 (352), B2 508-567 (527); real IELTS passage is 700-1000. Listening: A2 148-180, B1 196-239, B2 246-266; real section is about 500-800 words. Questions per set 6-8; real is 13-14 per passage / 10 per section.
- Readability (own calc): A2 10-13 words/sentence, 3.8-4.4 letters/word; B1 13-17, 4.1-4.8; B2 14-22, 4.0-5.4. Real Academic text is about 22-25 words/sentence, 5.2+ letters/word. Only "Microplastics" and "Fifteen-Minute City" approach real difficulty.

## 1. Defect table - Reading / Listening items
Sev: H = wrong or exploitable, M = exam-unrealistic, L = polish.

| # | File / location | Problem | Exact replacement |
|---|---|---|---|
| 1 | ielts_sets_more.txt l.214 "Choosing a Presentation Topic" | Questions ask "Why does Ben...", "What will Ben cover/do", but the script never names Ben (only "Sofia"). Answer unknowable. H | Replace opening with: `Hi Sofia, it is Ben. We have to choose a topic for the geography presentation by Friday. Any ideas?` Also add turn labels or at least keep the turn order as is. |
| 2 | Same set, slides turn | Who makes slides depends on unlabelled turn order ("Fine. I will do ... And who makes the slides?" / "I will make the slides if you collect the photos"). Defensible but fragile. M | `... "Fine. I will do the economic effects and the conclusion. Who will make the slides, Sofia?" "I will make the slides, Ben, if you collect the photos."` |
| 3 | ielts_sets_more.txt l.125 Microplastics T/F/NG 2 "have been proven to cause serious illness in humans" | Text says only "evidence of direct harm ... remains limited"; "serious illness" is an extra claim, so a strong learner can argue NG. H | `Scientists have clear evidence that microplastics directly harm human health.|False|True|Not Given` |
| 4 | ielts_sets_more.txt l.91 Volunteering T/F/NG 2 "Most of the fee ... always goes to the local community" | "Most" + "always" is self-contradictory wording; text says "some organisations ... only a small part". M | `Every volunteering organisation passes most of its fees to the local community.|False|True|Not Given` |
| 5 | ielts_sets.txt l.53 Language T/F/NG 2 "Children always learn grammar more quickly" | Text: "gap ... much smaller", adults "often progress faster" early. False is OK but only by implication. L | `In the first months of study, adults never progress faster than children.|False|True|Not Given` |
| 6 | ielts_sets_more.txt l.8 A2 Grandmother T/F/NG 2 | "his grandmother": writer's gender not given in text. L | `The writer made bread with the grandmother many times before last Sunday.` |
| 7 | ielts_sets.txt l.13, 28, 43, 57, 73, 87 (6 Qs: "sleep is not a luxury", replacement, fragile, plateau, modest, complacency) | Vocabulary-in-context MCQ is not an IELTS Reading item type; time spent on non-exam skill. M | Replace with exam types. Example l.43: `? According to paragraph 2, why was early graphite hard to use?|It was dirty and broke easily|It was too expensive|It was very heavy|It could not make marks` ; l.57: `? According to paragraph 3, why do many adult learners stop improving?|They repeat the same safe sentences|They have no free time|They forget the grammar|They study too much` |
| 8 | 15 "best heading for paragraph N" Qs (all sets) | Real task is matching a list of 6-9 headings (more headings than paragraphs) to 4-6 paragraphs; a single 4-option heading is much easier and distractors are absurd ("Why parents dislike sport", "Teachers who fall asleep", "Cheaper tyres for everyone"). M | Add one shared heading list per passage (e.g. 7 headings for 5 paragraphs, 2 unused) and make distractors plausible, e.g. Sleep para 3: `Starting school later: results and objections` vs `Teachers' views on late arrivals` vs `Why bus timetables must change`. |
| 9 | All 232 MCQs (answer-length leak) | Correct option is the strictly longest in 99/232 = 43% (chance about 29%). Reading B2: 25 of 29 (86%); Reading B1: 18/29 (62%); Listening B2: 21/56 (38%). Guessing "longest" scores about 8-10/10 on B2 reading MCQ. H | Rule: distractors within +-15% length of the key; key never longest in more than 35% of items. Examples (ielts_sets.txt l.72 Trees main idea): key `Tree-planting helps cities only if it is planned and looked after well`; distractors `Trees are the most effective way for cities to cope with climate change and heat`, `Cities should plant fewer trees because the problems outweigh the benefits`, `Tree-planting is a popular policy that has little effect on city temperatures`. Same for l.11, 26, 41, 56, 86 and the 'attitude' Qs l.58, 74, 88 (keys are all "X, although/but Y" and longest). |
| 10 | 13 of 16 reading sets: T/F/NG always in order True, False, Not Given (others FTN, TFFN, FTFN) | After one set the learner knows Q3 = NG. app.js isetStart does not shuffle question order. H | Data: reorder to varied sequences (e.g. F,NG,T / NG,T,F / T,T,NG / F,F,T). Code (app.js isetStart): shuffle only the T/F/NG slots among themselves, keep headings/MCQ in order. Add 1 more NG per B2 passage (real tests have 3-5 per 13). |
| 11 | Listening B2 "Booking a Conference Room" (266 w, 4.02 letters/word, 16.6 w/sent) and "Booking a Walking Holiday" (267 w, 4.14) | Vocabulary is A2/B1 Section-1 form-filling; "B2" difficulty comes only from self-corrections. Label overstates level; inflates band (B2 range 5.5-7.5). M | Relabel both B1, or add genuine B2 load: paraphrase (key says "forty-two", question says "attendees" / "party size"), a second distractor per Q, and a 380+ word script. |
| 12 | Listening A2 "Penguins" | Vocabulary krill, Antarctica, emperor, lays an egg, temperature: B1. "Little penguin about forty centimetres" - typical 30-33 cm (up to 43). L | Move to B1; change to `...only about thirty-five centimetres tall.` and Q option set `About 1.1 metres|About 40 centimetres|About 2 metres` unchanged. |
| 13 | Listening B1 "Early History of the Bicycle" (32% off-list words: baron, boneshaker, penny-farthing, pedestrians) | B2 lecture labelled B1. M | Relabel B2 or glossary-free simplification (remove "baron", "pedestrians"). |
| 14 | Reading B1 "Story of the Pencil", B1 "Chocolate" | graphite, shepherds, fragile, mineral, cacao, Olmec: B2 lexis; 24% and 23% off-list. Chocolate: solid bar was 1847 (Fry), "a few years later" after 1828 is wrong. L | Chocolate para 3: `About twenty years later, in 1847, chocolate makers found that ...` |
| 15 | Microplastics para 2 | "the material never truly disappears. A significant amount, however, comes from ..." - "however" is illogical. L | `... but the material never truly disappears. A significant amount also comes from an unexpected place: clothing.` |
| 16 | Listening Conference Room Q4 option 3 "A room for fifty people with a stage" | Not mentioned anywhere; Maple holds fifty, so option is semi-true. L | `The largest room in the centre` |
| 17 | All listening sets (36 total) | Only MCQ; no form/note/table completion, map/plan labelling, matching, multi-select; no Section 3 four-person discussion; all one accent (TTS). Section 1 style is 14 of 20 sets. M | See section 5. |
| 18 | app.js l.281 `logMin(sk, 20/15)` | A 350-520 word passage + 8 Qs takes about 8-12 min; a 200-260 word audio set about 5-7 min. App credits 20/15 min, so dayTasks believes the weekly quota is done about twice as fast. M | Use `logMin(sk, x.kind==='R' ? 10 : 7)` or measure real elapsed time. |

Answer validity result: all 282 first-option keys are the single defensible answer in the text, except #3 (borderline), #4 (sloppy), #5 (implication only), and the Ben/slides ambiguity (#1, #2). No listening script lacks information a question needs. Dates and weekdays check out (13 Nov = Monday, 16 June = Friday, 2023 calendar). Phone digit endings, spellings, prices and times were all verified against the scripts. T/F/NG: 50 items, 47 clean.

## 2. Defect table - Speaking / Writing / Tips (ielts.txt)

| # | Location | Problem | Exact replacement |
|---|---|---|---|
| 21 | SP2 B2 "difficult decision" (l.49), RU line | EN says "how you felt about the result", RU says "что вы думаете о результате" (opinion, not feeling). L | RU: `...и объясните, что вы почувствовали по поводу результата.` |
| 22 | SP3 (12 items) | Part 3 is never linked to a Part 2 card; in the real test Part 3 follows the Part 2 topic. No A2 Part 3 (acceptable). M | Add field `topic` to each SP2 and 2-3 SP3 per card (e.g. card "a trip" -> "Why do people travel more now than 50 years ago?", "Should tourism be limited?"). |
| 23 | No rounding-off question | Real Part 2 ends with 1-2 short questions ("Do you still ...?"). L | Add one per card, e.g. `Would you do it again?` |
| 24 | SP1 B2 "Would you rather work for a big company or run your own business?", "If you could change one thing about your home..." | Part 3 level of abstraction; Part 1 is familiar, concrete. L | Move to SP3 or rephrase `Do you work for a company or on your own?` |
| 25 | W1 B1/B2 letters | Real General Training format has bullet points and the line "You do NOT need to write any addresses. Begin your letter: Dear ...". Academic Task 1 is chart/process/map. B2 mixes GT letters with Academic charts without telling the learner which track. M | Add: `In your letter: - explain ... - say ... - suggest ...  Write at least 150 words. You do not need to write any addresses. Begin your letter: Dear Sir or Madam,` and tag each prompt [GT] or [Academic]. |
| 26 | W1 B2 chart and process prompts | Data/stages given in prose; the process one lists all six stages, so the learner copies. Real prompt: "Summarise the information by selecting and reporting the main features, and make comparisons where relevant." No image. M | Chart: end with the official sentence above. Process: remove the stage list, supply a picture or a table (Stage / Action) and keep `Write at least 150 words.` |
| 27 | W2 B2 "International tourism ... To what extent do the benefits ... outweigh" | Mixes "to what extent" with "outweigh"; real "extent" prompts say agree/disagree. L | `Do the benefits of international tourism outweigh the problems it creates for local communities?` |
| 28 | W2 set | No agree/disagree at B2, no two-part question with opinion at B1, no "advantages/disadvantages + opinion". M | Add: `To what extent do you agree or disagree that governments should ban cars from city centres?` and `Some people think children should start school at a later age. What are the advantages and disadvantages?` |
| 29 | TIP reading A2 "Read the title and look at the pictures" | IELTS Reading rarely has pictures. L | `Read the title and the first sentence of each paragraph first. This helps you guess what the text is about.` |
| 30 | TIP listening B2 "Practise with British and American accents" | Test uses British, Australian, New Zealand, American, Canadian. L | `Practise with British, Australian, New Zealand, American and Canadian accents.` |
| 31 | TIP reading B1 Yes/No/NG | Yes/No/NG is about the writer's VIEWS or claims; True/False/NG about facts. Tip blurs them. L | `Yes means the writer's view agrees with the statement, No means it contradicts it, Not given means the writer does not say. Use True/False/Not given for facts, Yes/No/Not given for opinions.` |
| 32 | TIP writing B2 time split (correct) / Task 2 weight (correct) | Accurate: 20/40 min, Task 2 counts twice as much. No change. | - |
| 33 | guide.txt "How long does a jump take" | Says 90 h "realistic: one level". The planner needs 156 h for A2->B1 (3.5->4.5). Internal contradiction. M | `90 hours give about half a band overall (roughly 0.5 band at B1); one CEFR level needs 150-250 hours.` |
| 34 | guide.txt "Test-day tactics" | Omits the 10-minute transfer (paper) vs 2-minute check (computer) in Listening; Reading has no transfer time. L | Add: `Paper Listening: 10 minutes to copy answers. Computer: 2 minutes. Reading: no extra time.` |

Verified correct against official format: Listening 30 min / 40 Q; Reading 60 min / 40 Q; Writing 60 min (20+40, Task 1 >=150, Task 2 >=250 words); Speaking 11-14 min, Part 1 4-5 min, Part 2 3-4 min (1 min prep, 1-2 min talk), Part 3 4-5 min; four equal criteria; overall = mean rounded to nearest 0.5; no negative marking; CEFR map 4.0-5.0 B1, 5.5-6.5 B2, 7.0-8.0 C1. Raw-score anchors (16/23/30/35 for 5/6/7/8) match the public table for Listening and are +-1 for Reading (Reading 5.0 = 15).

## 3. Band descriptors (ielts_criteria.txt)
Overall: the 32 first-person descriptors are faithful paraphrases of the public descriptors at 5-8 (task, coherence, lexis, grammar, fluency, lexis, grammar, pronunciation). Gaps and distortions:
| # | Issue | Fix |
|---|---|---|
| 41 | Only bands 5,6,7,8 exist. App ranges start at 3.0 (A2) and go to 9. The rate form offers "below 5" = 4 and "8+" (8 and 9 merged). A2 learners (3.0-4.0) cannot express their level; self-ratings floor at 4. H | Add band 4 and band 9 rows (and 3 for speaking). Band 4 TA: `I answer only some parts of the task; my ideas are unclear or not developed.` Band 9 TA: `I answer every part fully, with fully developed and relevant ideas.` Add `3` option in the dropdown. |
| 42 | `rateForm` pre-selects 6 for every criterion (`b === 6 ? 'selected'`), anchoring. Self-assessment overrates by typically 0.5-1.0 band. Self ratings enter estimateBand with weight 1 like a test score. H | No default (placeholder "choose"), and subtract 0.5 from self-only ratings (or weight self 0.6, AI-checked 1.0). |
| 43 | Writing Task Achievement lacks Task 1 content: overview, key features, accurate data, tone/purpose for letters. | Add per band: 6 `I give an overview and some key features, but some details are wrong or missing.` 7 `I give a clear overview and report key features with accurate figures.` 8 `I select and compare key features well; every figure is correct.` |
| 44 | Band 6 CC omits "faulty or mechanical" cohesion; band 7 omits "some under-/over-use" of linkers; band 7/8 GRA omit punctuation (public descriptor includes it). | Band 6 CC: add `... linking can be mechanical`. Band 7 GRA: add `Punctuation is good.` |
| 45 | Speaking FC 6/7: omits "may lose coherence at times" (6); FC 5 and pron 5 text is closer to public band 4 for pronunciation ("listeners sometimes struggle"). | FC 6: `...sometimes I lose the thread because of pauses or repeating myself.` Pron 5: `People can usually understand me, but some sounds and stress are wrong, so a few words are unclear.` |
| 46 | No penalty rules: under length, off-topic, memorised answers, no clear position (cap at TR 5), unclear overview Task 1 (cap TA 5). App deducts a flat 0.5 under 80% length. | Add a note under the form: `Under 150/250 words, off topic, or learned answers: TA/TR and Speaking cannot be above 5.` |

## 4. Planner / band mapping (core.js) - numbers
### 4.1 bandFromScore + SET_RANGE (A2 3.0-4.5, B1 4.0-5.5, B2 5.5-7.5)
Linear in raw % with no chance correction, 0% maps to the floor. Results (round to 0.5):
| % correct | A2 | B1 | B2 | real IELTS (Academic R, raw/40) |
|---|---|---|---|---|
| 0 | 3.0 | 4.0 | 5.5 | <2.5 |
| 30 (blind guessing) | 3.5 | 4.5 | **6.0** | 4.0 |
| 50 | 4.0 | 5.0 | **6.5** | 5.5 |
| 60 | 4.0 | 5.0 | 6.5 | 6.0 |
| 75 | 4.0 | 5.0 | 7.0 | 7.0 |
| 100 | 4.5 | 5.5 | **7.5** | 9.0 |
Problems: (a) a random guesser scores band 6.0 on B2; (b) B2 at 50% = 6.5 is a full band above the real raw table (5.5); (c) A2 and B1 ranges overshoot the CEFR map (A2 = below 4.0; B1 = 4.0-5.0): 100% on an A2 set certifies 4.5; (d) B2 ceiling 7.5 is unprovable with 520-word MCQ-only sets; and C1 [7, 8.5] exists in the code but there is no C1 content, so levelForBand tops out at B2 and a 7+ learner can never be measured; (e) 8 Qs per set means one Q = 12.5% = 0.25-0.3 band of noise (95% CI about +-0.7 band).
Change (numbers): `c = max(0, (pct-30)/70)`; ranges A2 [3.0, 4.0], B1 [4.0, 5.5], B2 [5.0, 7.0], new C1 [6.5, 8.5] (needs content); band = lo + (hi-lo)*c.
Resulting B2 by correct/8: 0-3 -> 5.0, 4 -> 5.5, 5 -> 6.0, 6 -> 6.5, 7 -> 6.5, 8 -> 7.0 (old: 6.0, 6.5, 6.5, 7.0, 7.5, 7.5). B1: 0-3 -> 4.0, 4-5 -> 4.5, 6-7 -> 5.0, 8 -> 5.5. A2: 3.0 / 3.5 / 3.5 / 4.0 / 4.0. Also require at least 2 sets at the same level before reporting a band above that level's midpoint, and in estimateBand use only the last 3 same-level rows (current window of 8 mixes levels).

### 4.2 CEFR_BAND { zero 2.5, A1 3, A2 3.5, B1 4.5, B2 6, C1 7.5, C2 8.5 }
Defensible: midpoints of the official map (B1 4.0-5.0, B2 5.5-6.5, C1 7.0-8.0). Tweaks: A1 3.0 -> 2.5 and zero 2.5 -> 2.0 (clampBand floor 2.5 -> 2.0) so A1 < A2 by a full step; C2 8.5 -> 9.0. It is applied to all four skills; placement is grammar-based, so for Writing/Speaking subtract 0.5 for the guess (produce skills lag receptive skills at self-study level).

### 4.3 Hours: halfBandHours = 16*(1+0.3*(b-5)), skill factors L 1.0, R 0.9, W 1.25, S 1.1, plus 15%
Computed totals for all four skills (incl. 15%):
| Step | Hours | per 0.5 overall |
|---|---|---|
| 3.5 -> 4.5 | 156 | 78 |
| 4.5 -> 5.5 | 156 | 78 |
| 4.5 -> 6.0 | 246 | 82 |
| 5.0 -> 6.0 | 168 | 84 |
| 6.0 -> 7.0 | 215 | 108 |
| 6.0 -> 7.5 | 340 | 113 |
| 6.5 -> 7.5 | 239 | 119 |
| 7.0 -> 8.0 | 262 | 131 |
Judgement: A2->B1 156 h and B1->B2 about 246 h sit inside the guide's own "150-250 h per CEFR level"; the slope 0.3 above band 5 (x1.6 at 7, x1.9 at 8) is a reasonable plateau model; skill order W > S > L > R matches published test-taker means (Writing lowest). Weak points: (1) constant 16 h below band 5 ignores that vocabulary base is the bottleneck at A2 (use 18 h below 4.5); (2) foundation factor 1.15 contradicts dayTasks, which spends 5-10 min review + 10-15 min lesson per day = 33% of a 45-min day, 25-33% at 30-60 min (skills get only about 67-72%, plan assumes 87%): finish dates are about 25-30% too early. Set factor to 1.35 (or reduce lesson time to 15%). (3) Writing/Speaking factors do not grow with band; above 6.0 both need external feedback the app cannot give: use W 1.25 -> 1.25*(1+0.1*max(0,b-6)), S likewise 1.1. (4) Plan requires every skill to reach target; overall band is the mean, and universities usually set min per skill. Add a `minPerSkill` input; compute need for overall target and for the minimum separately and show the larger. (5) `guide.txt` says 90 h = one level; planner says 156 h (see #33).
Example: 4.5 -> 6.0 at 5 h/week = 246 h -> 49 weeks; with 1.35 factor 289 h -> 58 weeks.

### 4.4 shares and dayTasks (80/20)
- shares = deficit*hardness + 0.35, floor 12%. Allocation proportional to hours still needed: sound as an 80/20 rule. Failure cases: bands L6 R6.5 W5.5 S5.5, target 7 -> L 21%, R 13%, W 35%, S 31% (fine). But bands R7 L7 S7 W5.5 -> W about 64%, others 12% each: other skills decay and Writing also needs input. Change: floor 12% -> 15%, cap 40%, redistribute remainder.
- dayTasks deficit term uses `doneMin / (minutes*7)`; study.perWeek (e.g. 5 days) is ignored, so a learner who meets 100% of plan on 5 days shows 71% done. Replace `minutes*7` with `minutes*perWeek`.
- At 30 min (odd days) `left = 25` -> `round(25/20) = 1` skill: one skill per day; at 45 min -> 2 skills. Sensible. At >=90 min (4 skills) fine.
- `review` 5-10 min and `lesson` 10-15 min are fixed, not tied to the 1.15 factor (see 4.3).
- Task times log 20/15 min per set (see #18).
- Writing/Speaking bands come only from a self-rating form (+ optional AI band at weight 60%) - no objective anchor; combined with default 6 this biases estimates upward (see #42).

## 5. Missing for a learner aiming at band 7+
1. C1 reading/listening sets (code has C1 range 7-8.5, content has none): 700-900 word academic passages, 13 Qs, inference, writer's views (Yes/No/NG), 40+ min.
2. Reading question types absent: matching headings (list), matching information (which paragraph), matching features, sentence/summary/table completion, short answer, diagram labelling, multi-select. Only TF/NG and MCQ exist.
3. Listening: form/note/table completion, map/plan/diagram labelling, matching, multi-select; Section 3 (2-4 speakers, academic) and Section 4 (lecture 600+ words); non-British accents; one-play enforcement; full 40-Q 30-min timed test.
4. Writing: band 7 and 8 model answers per prompt with examiner comments; Academic Task 1 with real visuals (line, table, pie, multiple charts, map, process); common error lists; discussion/opinion/problem-solution/two-part Task 2 balanced; a Task 2 two-times weighting in the estimate; paraphrase and introduction templates; cohesion beyond "linkers" (referencing, substitution); automated check only counts words and linkers (no task-response or grammar-range check).
5. Speaking: Part 2 follow-up questions; Part 3 linked to cue card; sample answers at band 6/7/8 for calibration (examples of idiom, collocation, hedging, conditional use); pronunciation: connected speech, intonation; recording playback against descriptors; interruption/rounding-off.
6. Descriptors for bands 4 and 9; penalty rules; Task 1 criteria; speaking "memorised answer" warning.
7. Band-7 skill content: paraphrase banks (30 pairs), academic collocations (AWL), complex-structure drills (inversion, mixed conditionals, participle clauses), 'Not Given vs False' training, distractor analysis with explanations (no per-question explanations exist in sets).
8. Mock test: per-skill raw to band tables for Academic Reading / GT Reading (GT tables differ: GT 30/40 = 6.0), a full-length mock combining 3 passages, and score-confidence statement (+-0.5).
9. Error log tied to question types (T/F/NG accuracy, heading accuracy), so that 80/20 targets the weakest type, not just the weakest skill.

## 6. Priority list (what to do first)
1. Fix bandFromScore (chance correction + ranges A2 3-4, B1 4-5.5, B2 5-7) and cap at 7.0 until C1 sets exist.
2. Remove answer-length and T,F,NG order leaks (#9, #10).
3. Name Ben (#1); fix three weak T/F/NG items (#3-#5).
4. Add band 4/9 descriptors, remove the default 6 and reduce self-rating by 0.5.
5. Change plan foundation factor 1.15 -> 1.35, fix `minutes*7` -> `minutes*perWeek`, set minutes logged to 10/7.
