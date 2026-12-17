# Kazakh audit (teacher view, A1-A2 learner, Kazakhstan) - READ-ONLY, no project files changed

Severity: H = wrong/misleading for learner, M = unnatural/non-standard, L = polish.
Paths: I = /home/claude/englishka/app/js/i18n.js, E = .../app/js/extras.js, P = .../app/js/packs.js, C = /home/claude/englishka/content/.

## A. Cross-cutting issues (apply everywhere)

| # | Sev | Problem | Proposed rule |
|---|---|---|---|
| G1 | M | "не" used as "or" (not "what"): about 17 places (I: checkLimit, copyAi, shareHint, allDone, recoFail, partnerHint, m_und, simple `Used to`; E: B2 talk "дос не әріптес"; C/a1 K can "қабілет не рұқсат"; C/a2 K perfect "тәжірибе не қазіргі", infinitive title, s: lines "Екі қаланы не екі телефонды", "Оқу не жұмыстағы", "қиын, не жеткілікті"). Colloquially it reads as "what", beginners will misparse. | Replace "не" (= or) with "немесе" everywhere. |
| G2 | M | Register mix: UI and E use "сіз" but a1/a2 `x:` examples and half the `s:` tasks use "сен" (and a2 `s:` mixes both inside one list). Rude mode also flips to "сің". | Pick one. Suggest: UI + tasks = "сіз"; short example sentences may stay "сен" but all `s:` lines = "сіз" (see rows below). |
| G3 | M | Skill names do not follow the Kazakhstani school set: Тыңдалым / Айтылым / Оқылым / Жазылым. App has Тыңдалым but Сөйлеу, Жазу, and uses "Айтылым" for PRONUNCIATION (cr_pronunciation, checkPhrase), which is the school word for SPEAKING. | Speaking = Айтылым (tab `speak`, sk_speaking, p_speak?, cr_speaking), Writing = Жазылым (writing, p_write, cr_writing), Reading = Оқылым (sk_reading), pronunciation = Айтылуы/Дыбыстауы. Keep verbs on buttons (Сөйлеу, Жазу) only where it is an action. |
| G4 | M | One concept, three words: progress = Нәтиже (tab `me`) / Прогресс (shareTitle, openProg, resetAsk, goal) / Көрсеткіш. "Нәтиже" is also `score`, `results`, `testDone`. A beginner cannot tell tab "Нәтиже" from "Нәтижелер". | Tab `me` and all "progress" = "Үлгерім" (school word for progress/achievement). Keep "Нәтиже" only for test/score. Use "көрсеткіш" only for indicators. |
| G5 | L | Delete/reset wording differs: resetAsk "Барлық прогресті жою керек пе?" vs sure "Барлық нәтиже өшірілсін бе?"; del = "Өшіру". | Use "Өшіру" / "жою" consistently: "Барлық үлгерім өшірілсін бе?" for both keys. |
| G6 | L | Quote styles differ: C/a1 K uses «», simple/why use "" and ''. | Use «...» in Kazakh prose; English examples stay in "..." Optional. |
| G7 | M | "ЖИ" (AI) is unfamiliar to many 18-year-olds; in KZ people say "жасанды интеллект" or keep "AI/ChatGPT". | First mention: "жасанды интеллект (ЖИ)"; or keep "AI". |
| G8 | M | "істейді / істемейді" alone for "works" (netOffline, offlineNow, netOfflineList "дыбыстау істейді") is a Russian calque. | "жұмыс істейді / жұмыс істемейді". |
| G9 | M | Level word list `words_a2` contains abstract C-level words (committee, chairman, military, intelligence, architecture, impact, indicate...), no kk fix, but unsuitable for an A2 beginner; kk glosses are bookish (зерде, таным, ықпал, ауқым). | Content decision: move to B1+; or give simple glosses (see words rows). |

## B. Terminology (school terms)

| File | Location | Problem | Exact proposed replacement |
|---|---|---|---|
| C/a1.txt | line 17 `@pronouns` title kk | "Тәуелдік есімдіктері" is not the school name for my/your/his (possessive pronouns = меншіктеу есімдіктері; "тәуелдік" is the possessive ending -ым/-ің). | `Меншіктеу есімдіктері` |
| C/a1.txt | line 100 K present | "Дағды" = skill, not habit | `Әдет пен ақиқат үшін. he/she/it болса -s жалғанады. Болымсыз бен сұрақ do/does арқылы жасалады.` |
| C/a1.txt | line 97 `@present` title kk | `Present Simple: дағды` | `Present Simple: әдеттегі іс` |
| C/a2.txt | line 4 K pscont | "дағды мен дерек" | `Simple - әдет пен ақиқат. Continuous - қазір немесе уақытша. know, like, want әдетте -ing алмайды.` |
| C/a1.txt | line 212 K pastsimple | "Дұрыс етістік / Бұрыс" (right/wrong verb) is wrong terminology | `Ережелі етістікке -ed қосылады. Ерекше етістіктер: go-went, see-saw, have-had. Болымсыз/сұрақ: did + етістіктің жай түрі.` |
| C/a1.txt | line 148 K imperative, line 36 K articles | "Please сыпайылық қосады" ok; K articles: "a/an - көптің бірі" is unclear | `a/an - кез келген бір зат (дауысты дыбыс алдында an). the - екеуімізге белгілі нақты зат.` |
| C/a1.txt | line 52 K plurals | "this/that - біреу" fine | keep |
| C/a1.txt | line 241 title kk | "Ұнату: like + -ing" fine | keep |
| C/a2.txt | line 36 K perfect | "3-форма" ok; "не" | `have/has + етістіктің 3-формасы: тәжірибе немесе қазіргі нәтиже. «Кеше» сияқты нақты уақытпен Past Simple қолданылады.` |
| C/a2.txt | line 161 title kk, line 164 | "Етістік + to не -ing" | `Етістік + to немесе -ing` |
| C/a2.txt | line 193 title | "Who, which, where" ok | keep |
| C/a2.txt | line 209 title | "Ырықсыз етіс (бастау)" correct term but unknown to many; add English | `Ырықсыз етіс (Passive): is made, was built` |
| C/a2.txt | line 305 title kk | "When, before, after: келер шақ" misleading (it teaches PRESENT after when) | `When, before, after: болашақ туралы осы шақ` |
| C/a2.txt | line 308 K timeclauses | "кейін келер шақ Present Simple арқылы беріледі" garbled | `when, before, after, until, as soon as-тан кейін болашақ іс Present Simple арқылы айтылады.` |
| C/a2.txt | line 65 K goingto: "жоспар не айқын белгі" | `going to - жоспар немесе айқын белгі. will - сол сәттегі шешім, уәде, болжам.` |
| C/a2.txt | line 132 K should | "кеңес" ok | keep |
| C/a2.txt | line 145 K haveto "mustn't - болмайды" | `have to / must - керек. don't have to - міндетті емес. mustn't - тыйым (болмайды).` |
| C/simple.txt | A2-comparative, A2-superlative kk | terms ok (салыстырмалы/күшейтпелі шырай used in a2 titles) | keep |
| C/simple.txt | A1-plurals kk | "жақын тұрған біреу" ok | keep |
| C/why.txt | T22 kk | "'whose' тиесілілікке" | `'Whose' кімдікі екенін сұрайды.` |
| C/why.txt | T3 kk | "'Like' - әдеттегі етістік" (reads as "usual verb") | `'Like' - негізгі етістік (көмекші емес), сондықтан 'you' бар сұрақта 'do' керек.` |
| C/why.txt | T47 kk | "Өткен сәттен бұрынғы 'all day' (көзі ауырды)" unclear | `'All day' - өткен сәтке дейін ұзақ созылған әрекет: 'had been looking'. 'Was looked' - қате passive.` |

## C. Wrong or misleading Kazakh translations in lessons (a1.txt / a2.txt `x:`)

| File | Location | Problem | Exact proposed replacement |
|---|---|---|---|
| C/a1.txt | line 38 `x: She eats an apple.` | "жеп отыр" = is eating (Continuous), teaches wrong tense | `Ол алма жейді.` |
| C/a1.txt | line 40 `x: Open the door, please.` | "please" lost; "ашшы" non-standard | `Өтінемін, есікті ашыңыз.` |
| C/a1.txt | line 22 `His car is new.` | "(ер)" unclear; Kazakh has no gender, learner needs a hint | `Оның көлігі жаңа. (his = ер адамның)` |
| C/a1.txt | line 23 `Her brother...` | same | `Оның бауыры студент. (her = әйелдің)` |
| C/a1.txt | line 69 `I have a sister.` | әпке = elder only | `Менің әпкем бар.` OK for teaching; add note or use `қарындасым/әпкем` - keep, L |
| C/a1.txt | line 246 `She loves dancing.` | "билегенді" awkward | `Ол билеуді жақсы көреді.` |
| C/a1.txt | line 121 `How often do you play football?` | "қаншалықты жиі" stiff | `Футболды қаншалықты жиі ойнайсың?` -> `Футболды жиі ойнайсың ба?` is a different question, so keep original; L only |
| C/a1.txt | line 137 `You can sit here.` | switches to "сіз" form, not tied to can | `Мұнда отыра аласыз.` or `Осында отыруға болады.` |
| C/a1.txt | line 199 `Where were you last night?` | OK | keep |
| C/a2.txt | `x: I like people that tell the truth.` | subject "маған" missing | `Маған шынын айтатын адамдар ұнайды.` |
| C/a2.txt | `x: Would you like some bread?` | "Нан алыңыз?" is an imperative with ? | `Нан алғыңыз келе ме?` |
| C/a2.txt | `x: You should sleep more.` | "керек" = must, loses should | `Көбірек ұйықтағаның жөн.` |
| C/a2.txt | `x: What are you going to study?` | "оқымақшысың" bookish | `Не оқуды жоспарлап отырсың?` |
| C/a2.txt | `x: The test was extremely easy.` | "Сынақ" = trial/test of strength | `Тест өте оңай болды.` |
| C/a2.txt | `x: She has worked there since May.` | "істейді" alone | `Ол онда мамырдан бері жұмыс істейді.` |
| C/a2.txt | `x: Wait until the light is green.` | "Жасыл" alone ambiguous | `Жасыл шам жанғанша күт.` |
| C/a2.txt | `x: She is the youngest in the team.` | "ең жасы" odd | `Ол команданың ең кішісі.` |
| C/a2.txt | `x: He is the tallest in the class.` | ok-ish | `Ол сыныптағы ең ұзын бойлы.` (L) |
| C/a2.txt | `x: English is spoken all over the world.` | active "сөйлейді" hides passive | `Ағылшынша бүкіл әлемде сөйленеді.` |
| C/a2.txt | `x: Can I have a receipt?` | "түбіртек" is formal, in a shop people say "чек" | `Чек бере аласыз ба?` (also P: receipt) |
| C/a2.txt | `x: Keep practising every day.` | ok | `Күн сайын жаттығуды жалғастыр.` (L) |
| C/a2.txt | `s:` "Ісіңді бірдеңе бөлген сәтті сипатта." | unclear | `Істеп жатқан ісіңді бір нәрсе бөлген сәтті сипатта.` |
| C/a2.txt | `s:` "Келесі айға жоспарың мен екі болжамың." | no verb | `Келесі айға жоспарыңды және екі болжамыңды айт.` |
| C/a2.txt | `s:` "Жылдың ең жақсы және ең жаман сәттері." | no verb | `Жылдың ең жақсы және ең жаман сәттерін айт.` |
| C/a2.txt | `s:` "Екі қаланы не екі телефонды салыстыр." | не | `Екі қаланы немесе екі телефонды салыстыр.` |
| C/a2.txt | `s:` "Оқу не жұмыстағы міндеттер мен ережелер." | no verb, не | `Оқудағы немесе жұмыстағы міндеттер мен ережелерді айт.` |
| C/a2.txt | `s:` "Мақсаттарың туралы айт." | OK | keep |
| C/a2.txt | last 4 `s:` lines use "сіз" | register switch | change to сен or all to сіз: `Саған не тым қиын, не жеткілікті жеңіл екенін айт.` etc. |
| C/a1.txt | line 256 `s:` "Хоббиің" | spelling | `Хоббиіңді айт, сусынға сыпайы тапсырыс бер.` |

## D. i18n.js (key | kk now -> proposal)

| File | Key | Problem | Exact proposed replacement |
|---|---|---|---|
| I | me (tab) kk "Нәтиже" | see G4 | `Үлгерім` |
| I | speak, p_speak, cr_speaking, sk_speaking | see G3 | `Айтылым` (tab); `Дауыстап айту` for p_speak |
| I | writing, p_write, cr_writing | G3 | `Жазылым` |
| I | sk_reading "Мәтінді түсіну" | | `Оқылым` |
| I | cr_pronunciation, checkPhrase | "Айтылым" = speaking | `Айтылуы` / `Айтылуымды тексеру` |
| I | speakFree "Сөзді мәтінге" | | `Сөйлеуді мәтінге айналдыру` |
| I | recoNet/recoOffline/recoNone/recoFail/recoTitle "сөзді тану" | "word recognition" | `сөйлеуді тану` |
| I | tapCard "аудару үшін басыңыз" | "аудару" = to translate! (should be flip) | `айналдыру үшін басыңыз` |
| I | k1 "сөздерді жатқа еске түсіріңіз" | "жатқа еске түсіру" unnatural | `Күн сайын: сөздерді жатқа айтып көріңіз.` |
| I | focus "бір сабақ өтіңіз" | "сабақ өту" = to teach | `бір сабақты аяқтаңыз` |
| I | passed "Сабақ өтілді", lessonsDone "Өтілген сабақ", levelPassed/b_level1 "Деңгей өтілді", pt "өтіледі" | same issue | `Сабақ аяқталды`, `Аяқталған сабақ`, `Деңгей аяқталды. Келесісі ашылды.`, `Деңгей аяқталды` |
| I | todayTask "Күн тапсырмасы", pr_today "Күн сабағы", dayDone "Күн орындалды" | day-calque | `Бүгінгі тапсырма`, `Бүгінгі сабақ`, `Бүгінгі жоспар орындалды` |
| I | freezeNote "күн қалдыру серияны үзбейді" | қалдыру = leave | `Аптасына бір күнді жіберіп алсаңыз, серия үзілмейді.` |
| I | pt3 "бір жетістік пен бір түзетерді" | ungrammatical | `Әрқайсысы бір жақсы жағын және бір түзететін жағын айтады.` |
| I | pt2 "Рөл ауыстырыңыз." | | `Рөлдеріңізбен алмасыңыздар.` |
| I | m_und "Британдық не америкалық сізді түсінуі" | no noun, "не" | `Ана тілі ағылшын болатын адам сізді түсінеді` |
| I | note "Жазба немесе жоба" (draft) | жоба = project | `Жазба немесе нобай` ; resHint "Жоба үшін атауы жеткілікті" -> `Нобай үшін атауы жеткілікті` |
| I | resHint "бекітіңіз" | | `Сайт, арна, бейне мен мәтінді сақтап қойыңыз.` |
| I | l_C "Жоғары және академиялық" | "жоғары" = higher-ed | `Күрделі және академиялық` |
| I | l_A "Негіз: тұрмыстық тіркестер" | | `Негізгі деңгей: күнделікті тіркестер` |
| I | noData "Әзірге дерек жоқ" | | `Әзірге мәлімет жоқ.` |
| I | netOffline/offlineNow/netOfflineList | G8 | `Интернетсіз жұмыс істейді`, `...жұмыс істемейді`, `дыбыстау жұмыс істейді` |
| I | netOnlineList "қосымша жаңартулары" | | `қосымшаны жаңарту` |
| I | tone_rude "Өткір" | "sharp" not "cheeky" | `Тілі өткір` |
| I | petSt1 "Күшік" | puppy | `Бөбек` |
| I | levelTest "Деңгей сынағы" vs pr_test "Деңгей тесті" | inconsistent | `Деңгей тесті` |
| I | w_double, w_compare "Қос салыстыру" | jargon | `Салыстыру екі рет қолданылған:` |
| I | linkersUsed "жалғаулықтар" | = conjunctions only | `Байланыстырғыш сөздер` |
| I | noIssues/"Техникалық қате" | | `Жазу қатесі табылмады.` |
| I | finish "Дайын" | = ready | `Аяқтау` |
| I | partner "Серіктеспен" | formal | `Жұбыңызбен / досыңызбен` (L) |
| I | selfHint "Аудармаға тоқтамай" | | `Аударып отырмай, қарапайым айтыңыз.` |
| I | cheerGo "бір іс жеткілікті" | | `бір тапсырма жеткілікті` |
| I | disclaimer, fine | | keep |
| I | wqPick OK, xpLabel "Тәжірибе (XP)" | | `Тәжірибе ұпайы (XP)` (L) |
| I | shadow "Диктордан кейін қайталау" ok | | keep |
| I | recordHint "Тоқтамай мүмкіндігінше ұзақ" | | `Тоқтамай, қалағанша ұзақ сөйлеңіз.` (L) |
| I | levelHint "Өту балы: 75%" | correct school term | keep |
| I | CEFR names | UI shows only A1..C2 with no kk label | add `A1 - бастапқы, A2 - базалық` in lockedAt/youHere (L) |

## E. extras.js

| File | Location | Problem | Exact proposed replacement |
|---|---|---|---|
| E | calm.today[0] | "айналысып үлгердіңіз" | `Бүгін оқып үлгердіңіз. Бұл жақсы.` |
| E | calm.right[2] "Жақсы жұмыс." | English calque | `Тамаша!` |
| E | calm.done[1] "Баяу ілгерілеу де ілгерілеу." | repetition | `Бәрі бітті. Аз да болса, алға қадам - қадам.` |
| E | rude.done[0] "нағыз от болып тұрсың ғой" | switches to сен | `...нағыз от болып тұрсыз ғой!` |
| E | rude.right[0] "Мәссаған" | slangy but ok for rude mode; keep | keep |
| E | rude.wrong[0] "Тимеді." | | `Болмады.` |
| E | rude.today[1] "ақылды боп кетерсіз" | | `ақылды болып кетерсіз` |
| E | talkTr B2 "Жақсы дос не әріптес қандай болады?" | не | `Жақсы дос немесе әріптес қандай болуы керек?` |
| E | startersTr A2 "Мен ... -мақшымын" | stiff | `Мен ... ойым бар` |
| E | startersTr B1 "Мен біраздан бері ..." | | `Мен баяғыдан бері ...` |
| E | habits[1] "Ағылшынша 3 арнаға жазылу" ok; habits[5] "серіктес" | | `Сөйлесетін адам табу` |
| E | tasks[5] "ойланыңыз: не істеп жатқаныңызды сипаттаңыз" | | `5 минут ағылшынша ойлаңыз: не істеп жатқаныңызды сипаттаңыз.` |
| E | tasks[6] "бейненің соңынан 3 рет қайталаңыз" | | `2 минуттық бейнені 3 рет дикторға қосылып қайталаңыз.` |

## F. packs.js (vocabulary and phrases)

| File | Item | Problem | Exact proposed replacement |
|---|---|---|---|
| P | title `shop` "Дүкен" | | `Супермаркет` |
| P | title `cafe` "Дәмхана" | | `Кафе және мейрамхана` |
| P | title `job` "Сұхбат" | | `Жұмысқа сұхбат` |
| P | cafe bill=счёт=есеп; "Can we have the bill?" | "есеп" = calculation; waiters say "шот" (also words_a2 bill=шот) | `bill=счёт=шот`; `Шотты әкеле аласыз ба?` |
| P | cafe takeaway=өзімен алып кету | | `өзімен алып кетуге` |
| P | cafe starter=тіскебасар | rare word | `тіскебасар (закуска)` |
| P | health fever=жар=қызу | ru "жар" odd; kk | `fever=температура=қызба` |
| P | health "Қаншалықты жиі ішу керек?" | calque | `Күніне неше рет ішуім керек?` |
| P | travel single/return ticket=бір жаққа/екі жаққа билет | | `бір бағытқа билет` / `барып-қайтатын билет` |
| P | travel departure=ұшып кету / arrival=келу | | `ұшу` / `келу (ұшып келу)` |
| P | bank "Картам істемей тұр." | G8 | `Картам жұмыс істемей тұр.` |
| P | health emergency=шұғыл жағдай vs words_a2 emergency=төтенше жағдай; delay=кешігу vs кідіріс | inconsistent | choose `шұғыл жағдай`, `кешігу` in both |
| P | shop receipt=түбіртек | | `чек` (see a2) |
| P | shop change=қайтарым ақша | | `қайтарым ақша` -> `қайтарым (сдача)` L |

## G. words_a1.txt (word=ru=kk) - 646 entries

| File | Entry | Problem | Exact proposed replacement |
|---|---|---|---|
| C/words_a1.txt | `mom=...` | апа = elder sister/older woman | `mom=мама, ана` |
| C/words_a1.txt | `dad=...=әке (көке)` | | `dad=әке, папа` |
| C/words_a1.txt | `uncle=...=нағашы, аға` | нағашы = mother's side only | `uncle=ағай, нағашы (шешесінің ағасы)` |
| C/words_a1.txt | `husband=...=күйеу` | күйеу = groom/son-in-law | `husband=ері, күйеуі, жұбайы` |
| C/words_a1.txt | `is=...=болып табылады` | bureaucratic and wrong for learner | `is=болу: ол -ды/-ді (He is = Ол ...-ды)` e.g. `is=ол болады (-ды, -ді)` |
| C/words_a1.txt | `are=...=болып табылады (көпше)` | | `are=сіз/біз/олар болады (-сыз, -мыз, -ды)` |
| C/words_a1.txt | `will=...=болады (келер шақ)` | wrong | `will=келер шақ белгісі (-ады, -мын)` |
| C/words_a1.txt | `should=...=керек` | loses advice vs must | `should=керек, жөн (кеңес)` |
| C/words_a1.txt | `must=...=тиіс` | | `must=керек, тиіс (міндетті)` |
| C/words_a1.txt | `of=...=-дың, -дің (тәуелдік)` | -дың = ілік септік | `of=-дың, -дің, -ның, -нің (ілік септік)` |
| C/words_a1.txt | `to=...=-ға, -ге; тұйық етістік белгісі` | | `to=-ға, -ге; инфинитив белгісі` |
| C/words_a1.txt | `there=...=анда` | archaic | `there=онда` |
| C/words_a1.txt | `those=...=аналар` | | `those=анау, анаулар` |
| C/words_a1.txt | `morning=...=таң` | таң = dawn | `morning=таңертең` |
| C/words_a1.txt | `evening=...=кешкі уақыт` | | `evening=кеш` |
| C/words_a1.txt | `watch=...=тамашалау; сағат` | bookish | `watch=қарау, көру; қол сағаты` |
| C/words_a1.txt | `want=...=қалау` | | `want=қалау, -ғысы келу` |
| C/words_a1.txt | `hard=...=қиын; тырысып` | "тырысып" nonsense | `hard=қиын; қатты` |
| C/words_a1.txt | `kitchen=асүй` | spelling | `kitchen=ас үй` |
| C/words_a1.txt | `bathroom=жуынатын бөлме` | | `bathroom=ванна бөлмесі` |
| C/words_a1.txt | `hat=...=бас киім` | = headwear in general | `hat=қалпақ, шляпа` |
| C/words_a1.txt | `drop=...=түсіріп алу` | = photograph/take down | `drop=түсіріп жіберу, тамшы` |
| C/words_a1.txt | `cup=...=шыныаяқ` | a1 uses "кесе" | `cup=кесе, шыныаяқ` |
| C/words_a1.txt | `exciting=...=әсерлі` | | `exciting=қызықты, толқытатын` |
| C/words_a1.txt | `hello=сәлеметсіз бе` | formal only | `hello=сәлем, сәлеметсіз бе` |
| C/words_a1.txt | `test=сынақ` | | `test=тест, сынақ` |
| C/words_a1.txt | `spend=жұмсау` | time | `spend=жұмсау, өткізу` |
| C/words_a1.txt | `enjoy=ләззат алу` | literary | `enjoy=ұнату, ләззат алу` |
| C/words_a1.txt | `teach=оқыту` | | `teach=үйрету, сабақ беру` |
| C/words_a1.txt | `sale=жеңілдікпен сату` | | `sale=жеңілдік, арзандатылған баға` |
| C/words_a1.txt | `reading=оқылым` | skill name only | `reading=оқу` |
| C/words_a1.txt | `sad=көңілсіз` | | `sad=мұңды, көңілсіз` |

## H. words_a2.txt - 685 entries

| File | Entry | Problem | Exact proposed replacement |
|---|---|---|---|
| C/words_a2.txt | `decide=...=шешу` | шешу = to solve/untie | `decide=шешім қабылдау` |
| C/words_a2.txt | `background=...=ая; өмірбаян` | ая meaningless; өмірбаян=biography | `background=фон; өткені, негізі` |
| C/words_a2.txt | `grateful=...=ризашылықты` | not a word form | `grateful=ризашылық білдірген, риза` |
| C/words_a2.txt | `unlike=...=қарағанда өзгеше` | | `unlike=-дан өзгеше` |
| C/words_a2.txt | `crazy=...=есуас`, `mad=есуас, ашулы` | есуас = foolish/archaic | `crazy=ессіз, жынды (ауызекі)`, `mad=ашулы; ессіз` |
| C/words_a2.txt | `around=...=айнала` | | `around=айналасында; шамамен` |
| C/words_a2.txt | `report=есеп; хабарлау` | | `report=есеп беру; баяндама` |
| C/words_a2.txt | `seem=көріну` | | `seem=көріну, сияқты болу` |
| C/words_a2.txt | `lose=жоғалту` | lose a game | `lose=жоғалту; ұтылу` |
| C/words_a2.txt | `wet=дымқыл` | = damp | `wet=су, ылғалды` |
| C/words_a2.txt | `anniversary=мерейтой` | jubilee | `anniversary=жылдық (мерейтой)` |
| C/words_a2.txt | `knowledge=білім, таным` | | `knowledge=білім` |
| C/words_a2.txt | `intelligence=зерде` | bookish | `intelligence=ақыл-ой` |
| C/words_a2.txt | `impact=ықпал`, `scale=ауқым; таразы` | hard for A2 | `impact=әсер`, `scale=масштаб; таразы` |
| C/words_a2.txt | `fail=құлау (емтиханнан)` | | `fail=құлау (емтиханнан), сәтсіздікке ұшырау` |
| C/words_a2.txt | `machine=құрылғы` | | `machine=машина, құрылғы` |
| C/words_a2.txt | `lead=басқару, бастау`, `manager=басқарушы` | | `manager=менеджер, басқарушы` |

## I. UI flow: what confuses a Kazakh-speaking beginner

1. Tabs "Бүгін / Курс / Сөздер / Сөйлеу / Нәтиже": "Нәтиже" does not say "my progress" and clashes with "Нәтижелер" and test "Нәтиже" (G4). Use "Үлгерім".
2. Level names are bare A1..C2 (plus "Негіз", "Еркін сөйлесу", "Жоғары және академиялық"). A beginner does not know A1/A2. Add Kazakh gloss: "A1 - бастапқы", "A2 - базалық" at least on the level test result ("Курс мына деңгейден басталады").
3. "Мына деңгейде ашылады:" and "Мынаған ауысу:", "Осында қалу:", "Мақсат:" end with a colon and rely on a following value - reads as broken in kk when the level code is appended; use "Ашылады: B1 деңгейінде" style.
4. "сабақ өту/өтілді" (G, above) = "to teach", used for passing a lesson on the main CTA path ("бір сабақ өтіңіз").
5. "Серия" for streak, "Дәреже" for rank and "Тәжірибе (XP)" - game words with no school equivalents; first use needs a short hint: `Серия - қатарынан оқыған күндер`.
6. The first screen offers three languages, fine; kk label "Қазақша" correct. After choosing, `welcome` "Нәтиженің басым бөлігін беретін ағылшынның 20%-ы" is long: `Нәтиженің көбін беретін ағылшынның 20%-ы.`
7. "Тест" explanations: testHint says "Тест деңгейіңізде тоқтайды" fine; passRule "Бөлім 12-ден 9 дұрыс жауаппен өтеді" - "өтеді" intransitive passes; fine.
8. Mixed brand words in kk lines (Safari-де, iPhone-да, Chrome-да) are fine, but "iPhone-да ... «Басты экранға қосу»" must match the exact iOS Kazakh menu text "Үй экранына қосу"; iOS kk UI uses "Негізгі экранға қосу". Check on a real device; use quoted menu strings as the OS shows them.
9. Examples with "сен" (a1/a2) vs buttons with "сіз": confusing which one the learner should use when answering (G2).
10. Word cards: when UI=kk, packs `def` (English definition) is shown instead of kk in `meaning()` (app.js:172, 497) - beginners at A1/A2 get an English definition without a Kazakh gloss when `x.def` exists. Verify; for A1-A2 show kk gloss first.

## Counts
Entries reviewed: i18n.js ~330 keys (kk), extras.js 14 tasks + 6 habits + 24 mode phrases + 6 cando + 66 talkTr/startersTr, packs.js 9 packs (~140 items), a1.txt 16 units, a2.txt 20 units (x: 180+, s:, K:), simple.txt 94 (focus A1-A2 = 36), why.txt 102, words_a1 646, words_a2 685.
