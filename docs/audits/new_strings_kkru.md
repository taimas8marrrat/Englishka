# Review of new RU/KK strings (read-only; no project file edited)

Scope covered in full: app/js/i18n.js (all 63 keys), content/ielts_criteria.txt (40 lines), the 20 @R/@L titles, content/ielts.txt (168 lines), content/guide.txt (82 lines).
Placeholders {date} {h} {w} {need} {have} {band} are intact in every i18n string. No case-ending or placeholder breakage found.

## A. Systemic problems (fix first)

| # | file | where | problem | rule |
|---|------|-------|---------|------|
| S1 | i18n.js | line 40 and line 231, key `history` | DUPLICATE KEY. The later one ('History') overrides 'Recent results', so app.js:881 (recent results list) now shows 'History/История/Тарих'. | Rename the line-231 key to `bandHistory` and use it in app.js:967. Texts: en 'Band history' / ru 'История баллов' / kk 'Балдар тарихы'. Line 40 stays unchanged. |
| S2 | guide.txt | ru col 7 / kk col 8, about 48 ru lines and 52 kk lines | Formal вы/сіз (вы, ваш, -йте/-ьте, -ете; сіз, -ыңыз/-іңіз, -ыңыз, -ңыз) against the ты/сен standard. | Convert all to ты/сен. Imperatives: уберите->убери, выберите->выбери, делайте->делай, возьмите->возьми; -ыңыз/-іңіз/-ңыз -> -ың/-іңіз->-ің/-ң (алыңыз->ал, жазыңыз->жаз, қолданыңыз->қолдан, тексеріңіз->тексер, сіз->сен, сіздің->сенің, ана тіліңіз->ана тілің, бүгінгі деңгейіңізді->деңгейіңді, өзіңізді->өзіңді). |
| S3 | ielts.txt | TIP lines 91-150 (ru and kk) and CL lines 151-168 | TIP lines use вы/сіз. CL (self-check) ru lines use masculine forms (я ответил, я написал, я проверил, я использовал, я говорил, я отвечал, я произносил) on 13 lines: 151-160, 163, 166, 167. The app is for boys and girls. | TIP: same rule as S2. CL ru: use present tense or neutral wording: 'я ответил на каждый пункт' -> 'я ответил(а) на каждый пункт'. |
| S4 | ielts.txt | SP1/SP2/SP3/W1/W2 lines 1-90 (ru and kk) | Exam prompts use вы/сіз (118 ru lines and 136 kk lines in the file match, together with the tips). | Judgement call. This is examiner voice, so I would leave lines 1-90 and say so in the UI, OR convert for consistency (Расскажи, Опиши, Напиши около 40 слов / Айтып бер, Сипатта, Шамамен 40 сөз жаз). Decide once; do not mix. |
| S5 | ielts_criteria.txt, ielts.txt, guide.txt | kk | Skill names are Тыңдау/Оқу/Жазу/Сөйлеу (about 66 occurrences in guide.txt) instead of Тыңдалым/Оқылым/Жазылым/Айтылым; and 'Айтылым' is used for PRONUNCIATION (ielts_criteria line 36 and 37, ielts.txt 149/162/168, guide.txt 27, 59), which clashes with Айтылым = Speaking. | Skill names -> Тыңдалым/Оқылым/Жазылым/Айтылым ('Сөйлеу:' in CL lines 154-155, 160, 162, 167-168 -> 'Айтылым:'; guide titles Тыңдау/Оқу/Жазу/Сөйлеу -> Тыңдалым/Оқылым/Жазылым/Айтылым). Pronunciation -> 'Дыбыстау' (noun) / 'дыбыстау' (in text). Verbs like 'тыңдаңыз', 'оқыңыз' stay as they are. |
| S6 | guide.txt | ru lines 66-68, 71 and kk lines 66-68, 71 | band = 'бэнд' (ru) and 'банд' (kk): 14 occurrences. Standard says балл. | ru: бэнд -> балл (declined): 'Общий бэнд' -> 'Общий балл'; 'в бэнд' -> 'в балл'; 'бэнд 4.0-5.0' -> 'балл 4.0-5.0'; 'высокого бэнда' -> 'высокого балла'; 'округления бэндов' -> 'округления баллов'; 'по бэнду' -> 'по баллу'; '0,5 бэнда' -> '0,5 балла'. kk: банд -> балл ('бандқа' -> 'баллға', 'Жалпы банд' -> 'Жалпы балл', '4.0-5.0 банд' -> '4.0-5.0 балл', 'банд мақсатын' -> 'балл мақсатын', 'жоғары бандқа' -> 'жоғары баллға', '0,5 бандқа' -> '0,5 баллға', '0,5-1,0 банд' -> '0,5-1,0 балл'). Also 'Бандтар мен CEFR' -> 'Баллдар мен CEFR'. |
| S7 | ielts_criteria.txt, ielts.txt, guide.txt | kk | 'жалғаулық' (= conjunction) is used for linking words/connectors. | -> 'байланыстырғыш сөздер' (criteria 8, 10, 22, 23; ielts.txt 147, 158, 164; guide.txt 'жалғаулық' where present). |

## B. i18n.js (kk and ru only; key | lang | current | problem | exact replacement)

| key | lang | current | problem | exact replacement |
|---|---|---|---|---|
| history (line 231) | kk | Тарих | Means 'History' as a school subject. Also duplicate key (S1). | Балдар тарихы (key bandHistory) |
| history (line 231) | ru | История | Ambiguous, duplicate key. | История баллов |
| estNote | ru | Знак ~ значит прикидку по твоему уровню. Пройди практику или пробный экзамен, чтобы измерить настоящий балл. | 'значит прикидку' is ungrammatical; 'измерить балл' is stiff. | Знак ~ означает, что балл примерный и взят по твоему уровню. Пройди практику или пробный экзамен, чтобы узнать настоящий балл. |
| estNote | kk | ~ белгісі деңгейіңе қарай болжам дегенді білдіреді. Нақты баллды өлшеу үшін жаттығу немесе сынақ емтиханын тапсыр. | 'болжам дегенді' clumsy; 'жаттығу немесе ... емтиханын тапсыр' mixes objects. | ~ белгісі балл деңгейіңе қарай шамаланғанын білдіреді. Нақты баллды білу үшін жаттығуды немесе сынақ емтиханын тапсыр. |
| goalReached | ru | Ты уже на этой цели. | Not Russian idiom. | Ты уже достигаешь этого балла. Держи навыки в тонусе и проходи пробный экзамен раз в две недели. |
| goalReached | kk | Сен бұл мақсатқа жеттің. Дағдыларыңды сақта және екі аптада бір сынақ емтиханын тапсыр. | 'екі аптада бір' needs 'рет'; 'дағдыны сақта' calques 'keep warm'. | Сен бұл мақсатқа қазірдің өзінде жеттің. Дағдыңды жоғалтпа, екі аптада бір рет сынақ емтиханын тапсыр. |
| finishAbout | ru | В таком темпе цель достигается примерно: {date}. Всего около {h} часов, {w} ч в неделю. | Colon before date, passive, bare '{w} ч'. | В таком темпе ты достигнешь цели примерно к {date}. Всего около {h} часов, по {w} ч в неделю. |
| finishAbout | kk | Осы қарқынмен мақсатқа жету мерзімі шамамен: {date}. Барлығы шамамен {h} сағат, аптасына {w} сағ. | Noun phrase plus colon is a calque; 'шамамен' twice. | Осы қарқынмен мақсатқа {date} шамасында жетесің. Барлығы шамамен {h} сағат, аптасына {w} сағ. |
| reachMsg | ru | ...реально достичь примерно {band}. | 'достичь {band}' sounds odd with a number. | В таком темпе к этой дате реально набрать примерно {band}. Добавь время или сдвинь дату. |
| reachMsg | kk | ...{band} баллға жетуге болады. Уақыт қос немесе күнді жылжыт. | 'Уақыт қос', 'күнді жылжыт' are calques of 'add time / move the date'. | Осы қарқынмен сол мерзімге шамамен {band} баллға жетуге болады. Уақытты көбейт немесе мерзімді кейінге шегер. |
| noReach | kk | Сол күнге дейін ең төмен мақсатқа да жоспарыңдағыдан көп уақыт керек. Уақыт қос немесе күнді жылжыт. | Same calques; 'ең төмен мақсат' unnatural. | Сол мерзімге дейін ең төмен балл үшін де жоспарыңдағыдан көп уақыт керек. Уақытты көбейт немесе мерзімді кейінге шегер. |
| mockText | kk | ...бір тыңдалым, бір оқылым мәтіні, бір эссе және айтылымды өзін-өзі бағалау... | 'бір тыңдалым' is a skill name, not a task. | Мини-емтихан: бір тыңдалым жазбасы, бір оқылым мәтіні, бір эссе және айтылымды өзін-өзі бағалау, шамамен 75 минут. Ол балдарыңды өлшеп, жоспарды қайта есептейді. Бұл ресми баға емес. |
| mockLast | ru | Последний пробный | Missing noun. | Последний пробный экзамен |
| mockRedo | ru | Заново | Alone on a button. | Пройти заново |
| mockRedo | kk | Қайта | Incomplete verb. | Қайта тапсыру |
| mockNeed | kk | ...Қалғандары қазіргі бағадан алынады. | 'баға' = grade/price. | Алдымен кемінде екі бөлімді тапсыр. Қалғандары қазіргі болжамнан алынады. |
| diagTitle | kk | Бастапқы нүктені анықтаймыз | 'нүкте' is a calque of 'point'. | Бастапқы деңгейіңді анықтаймыз |
| diagGrammar | kk | Грамматика және тыңдалым (өтті) | 'өтті' = 'passed/elapsed'. | Грамматика және тыңдалым (тапсырылды) |
| rateHint | ru | ...Будь честен: это оценка, а не балл экзаменатора. | Masculine form; 'оценка' vs 'балл' confuses. | Выбери описание, которое подходит к большей части твоего ответа. Оценивай честно: это прикидка, а не балл экзаменатора. |
| rateHint | kk | ...Шыншыл бол: бұл бағалау, емтихан алушының балы емес. | Weak wording. | Жауабыңның көп бөлігіне сәйкес сипаттаманы таңда. Шынайы бағала: бұл болжам, емтихан алушының бағасы емес. |
| yourBand | ru | Оценка балла | Odd phrase. | Примерный балл |
| whatBands | ru | Как выглядит каждый балл | Calque of 'what ... looks like'. | Что означает каждый балл |
| whatBands | kk | Әр балл қандай болады | Calque; wrong meaning ('what will each band be'). | Әр балл нені білдіреді |
| bandFromSet | ru | Оценка балла по этому заданию | Same as yourBand. | Примерный балл по этому заданию |
| bandFromSet | kk | Осы тапсырма бойынша балл бағасы | Noun chain. | Осы тапсырма бойынша болжамды балл |
| src_mock | kk | сынақ емтихан | Missing possessive ending. | сынақ емтиханы |
| nextSet | kk | Саған келесі тапсырма | Dative without a verb or postposition. | Саған арналған келесі тапсырма |

Checked and fine (no change): navPlan, goalTitle, goalTarget, goalWhen, noDate, noDateNote, mon, yr, exactDate, planTitle, target, nowBand, onTrackMsg, behindMsg, editGoal, todayPlan, mockTitle, mockStart, mockFinish, mockOverall, mockTodo, mockDo, diagLead, diagTake, diagMore, buildPlan, rateTitle, aiBand, rateSave, below5, bandSetNote, src_set, src_diag, src_self, bandsTitle, libGo, ratingSaved, continueBtn, planNote, wt1, wt2, wRec1, wRec2. Note on `yr`: used only as '1 год' / '1 жыл' (app.js:697), so no plural problem.

## C. content/ielts_criteria.txt

Line numbers are file lines. RU: no real errors. One gender point: line 35 'я сам их исправляю' -> 'я сам(а) их исправляю'. Line 7 'повторяю слова вроде it, they' is fine.

| line | current (kk) | problem | exact replacement |
|---|---|---|---|
| 5 | ...тақырыптан тыс сөз сирек. | Should be ideas, not words. | ...тақырыптан тыс ой сирек. |
| 8 | Жалғаулық сөздерді қолданамын, бірақ әрқашан дұрыс емес, ... | S7; 'әрқашан дұрыс емес' reads as 'always wrong'. | Байланыстырғыш сөздерді қолданамын, бірақ әрдайым дұрыс емес, сөйлемдер арасындағы байланыс кейде әлсіз. |
| 7, 9, 10, 22, 23 | жалғаулық сөздер / жалғаулықтарды | S7 | replace each with 'байланыстырғыш сөздер' (case endings kept: ...сөздерді, ...сөздер мен есімдіктерді) |
| 10 | Мәтінім табиғи әрі логикалы жүреді. | 'логикалы' is not standard. | Мәтінім табиғи әрі логикалық тұрғыдан жүреді. |
| 14 | Мен сөздің кең ауқымын, оның ішінде... | Calque of 'wide range of words'. | Мен кең сөздік қорды, оның ішінде сирек сөздер мен тұрақты тіркестерді қолданамын. Кейде сөзді дәл таңдамаймын, бірақ емле қателерім аз. |
| 16, 31 | Грамматика: алуан түрлілігі мен дәлдігі | Ungrammatical genitive chain. | Грамматика: әртүрлілік пен дәлдік |
| 17, 18 | ...тыныс белгі қателерім... / ...тыныс белгіде қателерім... | Missing plural ending. | тыныс белгілері қателері -> 'тыныс белгілеріндегі қателерім'; line 18 'грамматика мен тыныс белгілерінде қателерім бар' |
| 32 | ...кейде тыңдаушыға түсіну қиын болады. | Needs possessive. | ...кейде тыңдаушыға түсінуі қиын болады. |
| 33 | ...бірақ қатесі бар. | Missing 'qateler'. | ...бірақ қателері бар. |
| 36 (header) | Айтылым | S5: clashes with Speaking. | Дыбыстау |
| 37 | Жақсы айтылымды ұзақ ұстау қиын, тыңдаушы кейде түсіну үшін күш салады. | S5; 'күш салады' clumsy. | Жақсы дыбыстауды ұзақ ұстау қиын, тыңдаушы кейде түсіну үшін күш салуға мәжбүр. |
| 29 | Қажет болса жақсы өзгертіп айта аламын. | Calque of 'paraphrase'. | Қажет болса ойымды басқаша жақсы жеткізе аламын. |

## D. New set titles in content/ielts_sets_more.txt (@R/@L, 20 lines)

18 of 20 are fine. Fix these two:

| line | current | problem | exact replacement |
|---|---|---|---|
| 84 (@R B1) | kk 'Шетелде еріктілік қызмет' | Word order / not a noun phrase. | Шетелдегі еріктілік қызмет |
| 235 (@L B2) | ru 'Бронирование пешеходного тура' | 'пешеходный' is for people crossing roads; tours are 'пеший'. | Бронирование пешего тура |

(Minor, optional: 148 kk 'Қонақүйден бөлме брондау' is fine; 202 'Милбрук фермасына қош келдіңіздер' keep.)

## E. content/ielts.txt (ru/kk fields)

After S3/S4/S5/S7, these exact items remain.

| line | col | current | problem | exact replacement |
|---|---|---|---|---|
| 56 | kk | ...әжелері мен ата-бабаларының өмірінен... | 'ата-баба' = ancestors, not grandparents. | Жастардың өмірі әже-аталарының өмірінен немен ерекшеленеді? |
| 60 | kk | Бос уақыты аз адамдар денсаулығын қалай сақтай алады? | Ru says 'напряжённая жизнь'. | Қарбалас өмір сүретін адамдар денсаулығын қалай сақтай алады? |
| 47 | kk | ...және оның қалай үлгергеніңізді түсіндіріңіз. | Stray 'оның'. | ...және қалай үлгергеніңді түсіндір. (after S4; else '...қалай үлгергеніңізді түсіндіріңіз.') |
| 51 | kk | ...бұл өзгерістің жақсы екеніне келісетін-келіспейтініңізді түсіндіріңіз. | Garbled. | ...және бұл өзгерістің жақсы-жаман екенін түсіндіріңіз. |
| 54 | kk | нені жеттіңіз | Wrong case/verb. | нәтижеге қол жеткіздіңіз -> 'қандай жетістікке жеттіңіз' |
| 86 | kk | еріктілік жұмысалмен | Typo. | еріктілік жұмыспен |
| 82 | kk | Жалғыз оқыған ұнайды ма, әлде достармен бірге ма? | Wrong verb form. | Жалғыз оқығанды ұнатасыз ба, әлде достармен бірге ме? |
| 32 | kk | ...қаншалықты жақынсыз және жиі көресіз бе? | Question particle. | ...қаншалықты жақынсыз, жиі көресіз бе? |
| 33 | kk | ...жұмыс істегенді қалайсыз ба... | Wrong. | ...жұмыс істегенді қалар едіңіз бе, әлде өз ісіңізді жүргізгенді ме? |
| 94 | kk | өзгерту сөздері | Calque of 'switch words'. | бағыт ауыстыратын сөздер |
| 107 | kk | Бұл дұрыс, емтихан алушы көмектеседі. | Wrong sense ('this is correct'). | Бұл қалыпты жағдай, емтихан алушы көмектеседі. |
| 131 | kk | алаңдататын нұсқалар | 'distracting' calque. | адастыратын нұсқалар |
| 135 | kk | ұпайды жоғалтады; америка | 'ұпай' is a sports score; lowercase proper adjective. | бір қате әріп баллды жоғалтады; Британ және Америка акценттерімен |
| 144 | kk | Ауқымды көрсетіңіз | Calque of 'show range'. | Әртүрлілікті көрсетіңіз |
| 147 | kk | Табиғи жалғаулық және жұмсартқыш тіркестер | S7. | Табиғи байланыстырғыш және жұмсартқыш тіркестерді қолданыңыз(→қолдан) |
| 149 | kk | Айтылымға көңіл бөліңіз | S5 (pronunciation). | Дыбыстауға көңіл бөл |
| 162, 168 | kk | айтылымым | S5. | дыбыстауым |
| 101 | ru | Хатта берілген... (kk) / ru 'В письме нужно написать обо всех указанных пунктах' | ok | no change |
| 109 | ru | Не переживайте из-за мелких ошибок. | S3 | Не переживай из-за мелких ошибок. |
| 129 | ru | Это показывает хорошие навыки словаря. | Calque. | Это показывает хороший словарный запас. |
| 135 | ru | одна неверная буква стоит балла | Ok colloquially, keep. | no change |

## F. content/guide.txt (ru/kk fields)

Beyond S2, S5, S6, S7:

| line | col | current | problem | exact replacement |
|---|---|---|---|---|
| 17 | ru title | Среда на английском | Calque. | Английская среда |
| 47 | kk | өмірңіз туралы | Typo. | өмірің туралы (after S2; else өміріңіз) |
| 50 | kk | төрт жария критерий | 'жария' = public/announced. | төрт ашық критерий |
| 59 | kk title/body | Айтылым: екпін, ырғақ, негізгі дыбыстар | S5. | Дыбыстау: екпін, ырғақ, негізгі дыбыстар |
| 67 | kk | Адал ескерту: | Calque of 'Honest caveat'. | Ескерту: |
| 67 | ru | Честная оговорка: | Calque. | Важная оговорка: |
| 66, 77 | kk | шикі балл | Calque of 'raw score'. | бастапқы балл ('шикі балл кестелері' -> 'бастапқы балл кестелері') |
| 66, 77 | ru | сырые баллы / сырых баллов | Calque. | первичные баллы / первичных баллов |
| 15 | kk | слот, триггер | Jargon. | 'тұрақты уақыт аралығы' for слот; 'тұрақты белгі' for триггер |
| 78 | kk | күнделіктілік | Not a word. | тәртіп (ұйқы, тамақтану, тәртіп) |
| 3 | ru | рвёт цепочку | Fine; keep. | no change |

Full ты/сен rewrite of guide.txt and the ielts.txt tips is mechanical (S2/S3); not duplicated here line by line.

## Counts
Concrete table rows: i18n 28 + 1 duplicate-key fix, criteria 14, set titles 2, ielts.txt about 20, guide.txt about 11, plus 7 systemic items affecting roughly 120+ ru and 130+ kk lines.
