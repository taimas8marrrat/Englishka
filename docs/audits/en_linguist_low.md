# English linguist audit (read-only). Scope: a1/a2/b1, formulas, test, listen, words_a1/a2/b1

Severity: M = medium (a second option is defensible, or a rule/definition is misleading), L = low (stylistic, POS or example mismatch, minor over-generalisation).

| file | line / lesson id | sev | problem | exact proposed replacement text |
|---|---|---|---|---|
| test.txt | line 15 (A2 pastcont) | M | "had" is also acceptable: "At eight last night I had a shower when the phone rang." | `A2|At eight last night I ___ a shower when the phone rang.|was having|has had|have had|am having|pastcont` |
| test.txt | line 47 (B2 narrative) | M | "looks" (habit) and "has looked" are both acceptable after present "hurt". | `B2|His eyes were red because he ___ at the screen all day.|had been looking|looks|has looked|was looked|narrative` |
| a1.txt | line 45 (articles) | M | "She is the teacher." is acceptable (the teacher of our class), so "the" is a second correct option. | `q: She is ___ teacher.|a|an|—` |
| test.txt | line 9 (A1 questions) | L | "Which is the station?" is acceptable when choosing among buildings, and "Over there" answers it. | `A1|___ is the station? Over there.|Where|Who|When|Why|questions` |
| a2.txt | line 258 (toomuch, E) | M | "enough comes after an adjective and before a noun" reads as if both at once. | `E: very makes a word stronger; too means more than is good; enough goes after an adjective (tall enough) but before a noun (enough time).` |
| a2.txt | line 306 (timeclauses, E) | L | "After when, before, after, ..." is confusing because "after" is in the list. | `E: After when, before, after, until and as soon as, use the Present Simple for the future.` |
| b1.txt | line 206 (phrasal) | L | "Who looks at your little sister while you work?" is grammatical, so "at" is a plausible wrong option. | `q: Who looks ___ your little sister while you work?|after|forward|through` |
| b1.txt | line 153 (linkers) | L | "Although being tired, she finished" is attested in careful usage, so "Although" is not clearly wrong. | `q: ___ being tired, she finished the task.|Despite|Because|But` |
| test.txt | line 42 (B2 modalspast) | L | "You can't have told me; I could have helped" is not impossible logically. Replace the distractor. | `B2|You ___ told me; I could have helped.|should have|must have|needn't have|would rather|modalspast` |
| b1.txt | line 52 (future) | L | "write an exam" is American/Canadian. British usage is "sit/take an exam". | `q: Do not call at nine. I ___ an exam.|will be taking|take|am take` (key = first option) |
| a1.txt | line 61 (plurals) | L | "___ is my phone here." is unnatural. | `q: ___ is my phone, here in my hand.|This|These|Those` |
| a1.txt | line 226 (questions, E) | L | Over-general: "who/what" as subject take no do/did ("Who called?"). | `E: what, where, when, who, why, how + do/does/did/is + subject. (When who or what is the subject: Who called?)` |
| a1.txt | line 242 (likes, E) | L | Under-generalised: like/love/hate also take to-infinitive; only enjoy is -ing only. | `E: enjoy + verb-ing; like/love/hate + verb-ing (or to + verb). would like + to + verb = a polite want.` |
| a2.txt | lines 12, 15 (pscont) | L | "am liking" and "am understanding" are marked wrong, but "I'm liking it" is common informally. Acceptable for teaching, but note the rule is "usually". | no change needed unless strictness is wanted. Optional: `q: I ___ this song. It is my favourite.|like|am liking|likes` |
| words_b1.txt | line 38 movement | L | "a movement" is unnatural in the example. | `movement=a change of position=The camera detected movement near the door.` |
| words_b1.txt | line 24 loss | L | The definition does not fit the example (financial loss). | `loss=the fact of having less than before, or money lost=The company reported a loss.` |
| words_b1.txt | line 158 recover | L | The definition is about people, the example about a market. | `recover=to become well or normal again=The market will recover next year.` |
| words_b1.txt | line 226 mass | M | POS mismatch: the definition is a noun but the example uses "mass" as an adjective. | `mass=a large amount or number of something=A mass of dark clouds covered the sky.` |
| words_b1.txt | line 254 bet | M | The example is the idiom "I bet" (= I am sure), not the defined sense. | `bet=to risk money on a result=They bet ten dollars on the match.` |
| words_b1.txt | line 340 advance | M | The example uses "in advance", not the defined senses (progress / to move forward). | `advance=progress; to move forward=Technology advances very fast.` |
| words_b1.txt | line 369 stream | M | Example uses the verb (to watch online) but the definition lists a river and data. | `stream=a small river; to watch or listen online=We sat by a small stream.` |
| words_b1.txt | line 386 switch | M | "to change" does not fit the example "switch off". | `switch=to change from one thing to another=I switched to a cheaper phone plan.` |
| words_b1.txt | line 470 suspect | L | The definition ("guilty") and the example ("he is right") do not match. | `suspect=to think someone may be guilty=I suspect he took the money.` |
| words_b1.txt | line 614 frequency | L | Example "Study with high frequency" is not natural English. | `frequency=how often something happens=The frequency of trains has increased.` |
| words_b1.txt | line 766 strain | L | The definition is a noun, the example a verb. | `strain=pressure on body or mind=Too much work puts a strain on your body.` |
| words_b1.txt | line 840 overnight | M | "Success does not happen overnight" is the figurative sense (quickly), not "during the night". | `overnight=during the night=We stayed overnight in a small hotel.` |
| words_b1.txt | line 859 forecast | M | POS mismatch: the definition is a verb but the example is a noun. | `forecast=to say what will probably happen=Experts forecast heavy snow tomorrow.` |
| words_b1.txt | line 916 pause | L | The definition is a noun, the example a verb. | `pause=a short stop=Take a short pause after each sentence.` |
| words_b1.txt | line 969 continually | L | "Keep continually improving" is awkward. | `continually=again and again=The phone rang continually all morning.` |
| words_b1.txt | line 867 permanently | L | "for ever" is a rare variant spelling. | `permanently=in a way that does not change=The shop closed permanently.` |
| words_b1.txt | line 897 abandon | L | Definition ("leave and not return") does not fit "abandon your goal". | `abandon=to leave and not return; to give up=Do not abandon your goal.` |
| words_b1.txt | line 310 vice | L | "vice" alone is not "second in rank"; the prefix is vice-. | `vice=a bad habit; (vice-) second in rank=He is the vice-president.` |
| words_b1.txt | line 796 neighbor, line 1005 favorable | L | Spelling variety is mixed: the files use British (neighbourhood, favourite in examples, analyse, defence, practising). | `neighbour=a person who lives near you=My neighbour is friendly.` and `favourable=good for something=The conditions are favourable.` |
| words_a1.txt | line 288 favorite; also mom, movie, store, math | L | The A1 list is American, but the lessons and B1 words are mostly British. A policy decision is needed, not a defect. | Pick one variety. |
| words_a1.txt | line 306 self; line 17 any=любой | L | "self" is not a normal A1 word. "any" = "любой" is only one sense (usual: "какой-нибудь, сколько-нибудь"). | `any=какой-нибудь, любой` |

## Checked with no defect found
- a1: 16 lessons, 96 quiz items.
- a2: 20 lessons, 120 quiz items.
- b1: 20 lessons, 120 quiz items.
- test.txt: 72 items.
- listen.txt: 30 items. All keys are correct and no second option is acceptable.
- formulas.txt: 94 lines. All accurate.
- words_a1: 646 entries.
- words_a2: 685 entries.
- words_b1: 1038 entries. No duplicate headwords across the three files.
