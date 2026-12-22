# Englishka placement calibration audit (read-only; no project file edited)

Files: content/test.txt (72 items, format `level|question|correct|w1|w2|w3|lessonKey`, 7 fields), content/listen.txt (30 items, format `level|spoken text|question|correct|w1|w2|w3`).
Method: my per-item judgement of difficulty (CEFR units, RU/KK-L1 adjusted) fed into a Monte-Carlo model (20k simulated learners per cell; logistic item model, 3-option guess floor 0.2, 3% slip rate, correlated "construct" effects for inversion/subjunctive/idiom clusters). All probabilities are expert estimates, not field data. Scripts: /tmp/aud/sim.py, sim2.py; per-item table: /tmp/aud/items.txt.

## 1. How the app actually behaves (tools/build.py, app/js/core.js, app/js/app.js)
- build.py asserts 7 fields, 4 distinct options, and that the lessonKey resolves to exactly one lesson at the item's level or lower. Item order = file order, so levels are served A1 to C2 in sequence. Options are shuffled (choice()).
- core.placement(scores, need=9): known = highest level in an UNBROKEN chain of levels with >= 9/12; study = known + 1 (zero -> study A1).
- advance() (app.js ~l.253): at each level boundary, if score(level) < 9 the run is cut short (run.i = items.length). That is the only stop rule. It is a hard stop on the first level below 9, with no tolerance and no look-ahead.
- "Don't know" (skip) is scored wrong, there is no Back button, and answers advance on tap (a 350 ms lock only). Mis-taps are therefore final.
- Listening: same logic with need=4 of 5, in a separate run after grammar. The passage is NOT shown, only the spoken TTS text (2 plays) plus the written question and options. So it is genuine listening, with reading only for question and options. Result: `heard`; `moreListening` is switched on when heard < known, which is a consequential decision made from only 5 items per level.
- The 9/12 pass mark is 75%. For a learner who is right 75-80% of the time on that level (a typical "at level" learner), P(>= 9/12) is only about 55-70%, so the cut rejects roughly a third of the learners it should accept. That is the structural cause of under-placement.

## 2. Grammar test: expected scores (model, current items, need 9)
Expected correct out of 12 on each test level A1..C2. Strong = true level +0.35, average = at level, weak = -0.35.

| Learner | A1 | A2 | B1 | B2 | C1 | C2 | P(placed exactly X) | under | over |
|---|---|---|---|---|---|---|---|---|---|
| A1 strong | 10.6 | 6.5 | 3.5 | 2.6 | 2.4 | 2.4 | .85 | .04 | .10 |
| A1 avg | 9.6 | 5.0 | 3.0 | 2.5 | 2.4 | 2.4 | .79 | .19 | .01 |
| A1 weak | 8.3 | 3.9 | 2.7 | 2.5 | 2.4 | 2.4 | .46 | .54 | 0 |
| A2 strong | 11.6 | 10.3 | 6.6 | 3.6 | 2.6 | 2.5 | .81 | .07 | .12 |
| A2 avg | 11.4 | 9.3 | 5.3 | 3.1 | 2.5 | 2.5 | .70 | .29 | .02 |
| A2 weak | 11.1 | 7.8 | 4.2 | 2.8 | 2.5 | 2.4 | .35 | .65 | 0 |
| B1 strong | 11.7 | 11.5 | 10.2 | 7.0 | 3.6 | 2.8 | .75 | .09 | .16 |
| B1 avg | 11.7 | 11.3 | 9.2 | 5.6 | 3.1 | 2.7 | .68 | .29 | .03 |
| B1 weak | 11.6 | 10.9 | 7.9 | 4.4 | 2.8 | 2.6 | .36 | .64 | 0 |
| B2 strong | 11.7 | 11.7 | 11.4 | 10.4 | 6.7 | 4.0 | .80 | .06 | .14 |
| B2 avg | 11.7 | 11.7 | 11.2 | 9.5 | 5.3 | 3.4 | .74 | .23 | .03 |
| B2 weak | 11.7 | 11.6 | 10.8 | 8.2 | 4.3 | 3.1 | .43 | .56 | 0 |
| C1 strong | 11.7 | 11.7 | 11.7 | 11.5 | 10.1 | 6.6 | .77 | .12 | .12 |
| C1 avg | 11.7 | 11.7 | 11.6 | 11.3 | 9.1 | 5.5 | .65 | .32 | .03 |
| C1 weak | 11.7 | 11.7 | 11.5 | 10.9 | 7.9 | 4.6 | .35 | .64 | .01 |
| C2 strong | 11.7 | 11.7 | 11.7 | 11.7 | 11.4 | 9.5 | .77 | .23 | 0 |
| C2 avg | 11.7 | 11.7 | 11.7 | 11.6 | 11.1 | 8.6 | .53 | .47 | 0 |
| C2 weak | 11.7 | 11.7 | 11.7 | 11.6 | 10.7 | 7.5 | .28 | .72 | 0 |

"Placed exactly X" means known == X (the learner is certified at their own level). The average learner is placed exactly in 53-79% of cases (mean about 68%); under-placement is 19-47% and over-placement is 1-3%. The error is strongly one-directional, which matches the owner's complaint.

Population view (learner's true ability uniform inside the level band, 3% slip): exact 61.5%, within one level 99%, under-placed 34%, over-placed 4.4%. With 8% slip (tired, mobile mis-taps, no Back): exact 54%, under-placed 43%.

### The owner's specific complaint (A2-B1 learner told "study A1")
By the model, an average A2 learner scores about 11.4/12 on A1, so P(fail A1 at 9/12) is only 0.3% (1.6% with 8% slips, 8% with 15% slips). So item difficulty at A1 does NOT explain it. More likely causes, in order: (1) the learner's self-estimate was above their real level (A1 items 7, 10, 12 hit typical RU/KK weak spots: articles, can't/don't, past simple; two or three slips plus "Don't know" clicks are enough to fall to 8); (2) accidental taps with no Back; (3) the app converting "<9 at A1" straight to "study A1" without showing the 6-8 score band as "A1 borderline". Under-placement elsewhere (A2 to B2, 29-32% for average learners) is due to the 9/12 cut and the hard stop. Check the real log (S.lastTest.scores) of the complaining user before attributing it.

## 3. Item-level flags (full per-item P(correct) for strong/avg/weak own-level learners in /tmp/aud/items.txt)
Labelled grammar of a different CEFR level than its label:
- #12 A1 "went" (past simple irregular = A2 in CEFR; course teaches it at A1, so it matches the course but not CEFR; avg A1 0.59).
- #21 A2 "when I ___ home" (present for future after time conjunction = B1; RU/KK transfer makes "will get" attractive; avg A2 0.55; real B1 content).
- #26 B1 superlative ("the most boring") = A2; avg B1 0.93, no discrimination.
- #28 B1 "book ___ you lent me" relative = A2, same key family as #22, avg 0.93.
- #42 B2 "You should have told me" = B1; avg 0.92.
- #43 B2 "It was my brother who called" = A2 difficulty (just a relative pronoun); avg 0.94; the key says inversionintro but nothing is inverted.
- #54 C1 "needs sweeping" = B2 (and the option "being swept up to" is junk); avg 0.94.
- #61 C2 "So severe was the storm" = C1, the same pattern as #58 directly before it (cued); avg 0.93.
- #63 C2 "might as well" = B2 idiom; avg 0.88; also the same answer ("might") as #62.
- #66 C2 "fell short of" = B2 collocation; avg 0.89.
- #14, #17 A2 comparatives and "much" = A1/A2 border, avg 0.90.

Two defensible answers or ambiguity:
- #10 A1 "I ___ swim, but I want to learn": "don't swim" (= I do not swim) is defensible.
- #30 B1 "He ___ be at work; his car is outside the office": "outside" can be read as "he left", so can't/must is ambiguous in context.
- #40 B2 "admitted ___ the message": "to have read" is accepted by some speakers (prescriptive grammars prefer "having read/reading").
- #56 C1 "No sooner ... ___": "when" is widespread even if prescriptively wrong.
- #64 C2 "comprises" vs the very common "is comprised of" (prescriptive trap, only "from" offered, fine) and "consists" is rejected only because "of" is missing.
- #62 C2 "Try as I might": "would" is attested; only "would have" is offered, so OK.

Trick or trap items: #24 (mustn't vs don't have to, a classic L1 trap; legitimate but a trap), #33 and #23 (be used to vs used to cross-cue each other), #43/#45/#52 (cue by form), #3 etc. are fine.

Implausible wrong options (so guessing is higher than 25%): #2 "having/am", #5 "is go", #14 "as long", #17 "lot", #24 "haven't/aren't", #38 "will finish already", #39 "repair" (maybe), #41 "that she is", #54 "being swept up to", #55 "opposite/objected", #58 "large amount", #60 "is being", #64 "composes of", #48 "so less".

Depends on one rare word/phrase (vocabulary/idiom knowledge rather than grammar): #35 (put off), #44 (succeed in), #57 (on the grounds that), #59 (make a case), #62 (try as I might), #64 (comprise), #65 (square with), #67 (on the fence), #69 (be that as it may), #70 (far be it from me), #71 (inasmuch as). C2 is 9 of 12 fixed phrases/idioms/rare words, so it measures memorisation of phrases more than grammar.

Construct redundancy (items fail together, so effective length is shorter than 12):
- C1: 5 of 12 are inversion (#49, 52, 53, 56, 58) and 2 are mandative subjunctive (#50, 60).
- C2: #61 and #68 inversion, #69/#70/#60/#50 subjunctive "be" fixed forms.
- #62 and #63 have the same answer.

## 4. Replacements (11 lines; keep line numbers; each validated against build.py rules, i.e. 7 fields, 4 distinct options, lesson key at level or lower)
Replace the file line with the new line (line = item number):
```
10: A1|My little brother is five. He ___ read yet.|can't|can|don't|isn't|can
21: A2|I always brush my teeth ___ I go to bed.|before|after|during|while|timeclauses
26: B1|I wish I ___ more free time.|had|have|would have|will have|wishes
28: B1|You haven't seen my keys, ___?|have you|haven't you|do you|did you|tags
30: B1|The lights are on, so someone ___ be at home.|must|can't|shouldn't|mustn't|modals2
42: B2|She looks really tired. She ___ up all night.|must have been|should have been|would have been|can have been|modalspast
43: B2|The company, ___ employees are mostly students, is hiring.|whose|who|which|whom|relativeadv
54: C1|He hates ___ like a child.|being treated|treating|to treat|be treated|advpassive
60: C1|It would ___ that the figures were wrong.|appear|appears|to appear|appearing|hedging
61: C2|It was not until the results were published ___ the scale of the problem became clear.|that|when|did|which|cleftadv
63: C2|He ___ well be right, but I still do not trust him.|may|must|should|can|nuancemodal
```
Caveats: (a) content/why.txt holds explanations by index (`T|n|...`), so lines T|10, 21, 26, 28, 30, 42, 43, 54, 60, 61, 63 must be rewritten to match; (b) check tests/core.test.js and tests/e2e.py for hard-coded item text; (c) not replaced but still recommended for the next pass: #12, #65, #66, #70, #35 (rare/idiom/mislabel), and #14/#17 are ok but trivially easy.

## 5. Effect of changes (model, population view, 3% slip)
| Scenario | exact | under | over |
|---|---|---|---|
| Current items, 9/12 | 61.5% | 34% | 4.4% |
| Current items, 8/12 | 70.4% | 18% | 11.6% |
| Replaced items, 9/12 | 60.4% | 36% | 3.3% |
| Replaced items, 8/12 | 70.4% | 20% | 9.2% |
| Replaced items, 8/12, 8% slip | 66.8% | 25.7% | 7.5% |

Key finding: fixing items alone does not raise accuracy (it lowers over-placement but the cut is still too tight, and the replaced items are truly at-level, so average scores drop by 0.5-0.9). The pass mark is the main lever. Average learner at own level, replaced items + 8/12: A1 .86, A2 .89, B1 .79, B2 .79, C1 .79, C2 .69; under 5-16%, over 5-8% (C2 under 31%: a C2 test of 12 MCQs cannot be reliable).
Exact accuracy cannot go much above about 70-75% with 12 items per level (binomial noise); within-one-level is about 100%.

## 6. Recommendations: threshold, stop rule, ordering
1. Pass mark 8/12 (67%) for A1-C1. Keep 9/12 only for C2 certification (or make C2 informational: "C1 + ready for C2 material").
2. Stop rule: the current "stop at first level below the mark" is fine for efficiency but risky with a 12-item level. Better: early decision inside a level, i.e. pass as soon as 8 are right, fail as soon as 5 are wrong. Same decision as the full 8/12 rule, about 20% fewer items (expected 9-10 items per level instead of 12). Add a level-7 "borderline" band: show "A1 borderline (7/12)" and let the user choose A1 or A2 start (the look-ahead variant improved exactness by only about 1 pt in the model, so use the UI choice rather than a hidden rule).
3. Adaptive ordering is not needed for 72 items (the sequence already is adaptive via the stop). Optionally begin at A2 for users who self-declare "not a beginner" and keep A1 as a safety net (if A2 < 6 go back to A1). Randomise items inside a level (not across levels) to reduce memorised order. Add a Back button (or an Undo within 3 s) and a one-line "don't guess if you do not know" notice; count "Don't know" as wrong but record it separately.
4. Output change: never report "zero -> study A1" to someone with 7-8 correct; report "A1 solid / borderline", plus the per-level scores.
5. Composition: cap one inversion item per level, one fixed phrase/idiom per level at most, and keep C2 content grammar/discourse-based, not idioms.

## 7. Listening (30 items, 5 per level, pass 4/5)
Do they test listening? Yes, structurally: the text is not displayed (TTS only, 2 plays), and the question is written. Issues:
- Reading load: the written options at C1/C2 are long full sentences (e.g. "They hid problems without solving them"), so reading ability matters at those levels; at A1/A2 options are single phrases, fine.
- Test-wise cues without audio at B2-C2: the correct option is the only hedged/nuanced one (probably, do not seem, overstatement) while distractors are extreme or absurd ("doubled", "made the buildings safer", "certainly pass", "have been approved"). I judge blind guessing at C2 to be about 45% per item and at C1 about 40% (A1/A2 about 25%).
- Keyword matching: B1-15 (bank), B1-14 (umbrella), A2-9 (bank), A1-4, A1-5 have the answer as a word literally in the passage and the question, so a partial listener passes.
- Level labels: B1-14 (umbrella) and B2-18 (talking about his travels) are A2/B1 difficulty; B2-17, C1-25 are B1/B2. True B2-C1 items: B2-19 (needn't have), C1-21, C1-23, C1-24, C2-26, C2-28.
- Idiom dependence: C2-29 (paper over the cracks), C2-30 (hard pressed), C2-27 (knack).
- Test length: 5 items with a 4/5 mark is noisy. Model (population view): exact 45%, under-placed 47%, over 8%. Under-placement is aggravated because the listening result triggers `moreListening` (extra practice) when heard < known. Options: 6 items per level with a 4/6 mark: exact 56%, under 30%, over 14% (model, with the cue fixes); 3/5 mark: exact 55%, under 20%, over 25%. I recommend 6 items per level, pass 4/6, plus rewriting C1/C2 distractors so all four options are equally nuanced and similar in length (cuts blind pass rate from 13% to about 3% at C2), and speaking each recording at a slower rate for A1/A2 where TTS speed hurts L2 listeners.
- A1 L3 (I have two brothers and one sister, question about sisters) is a legitimate trap for attention but numbers (six/seven, nine/five) can be mis-heard in TTS, so those two items (A1-2, A1-3) also test TTS clarity.

## 8. Summary numbers
- Expected placement accuracy (exact level, population model): before 61.5% (under-placed 34%, over 4%); after replacing 11 items and moving to 8/12: 70% (under 20%, over 9%); within one level about 100% in both.
- Listening: before 45% exact (47% under); with 6 items/level, 4/6 and neutral distractors: about 56% exact.

## Update 22 Dec 2026: borderline extension
Real case: the same learner got A2 confirmed once and A1 the next time (A2 section 7/12, listening B1 both times). With 12 items a 1-item swing flips the level.
Rule now: a section that ends on 6 or 7 of 12 gets 6 extra items of another kind ("Which sentence is correct?", content/test_extra.txt, items 73-108) and passes at 12 of 18.
Model (placement_sim.py, items "after", uniform learners): exact 70.5% -> 74.6%, under-placed 20.3% -> 14.6%, over-placed 9.2% -> 10.8%, about 2 more items on average (3% slips). Other rules tried (soft carry-over to the next level, sum of two levels) gave less or over-placed too much.
