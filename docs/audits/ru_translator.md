# Russian audit: Englishka (read-only, no project file changed)

Severity: **D** = definite defect (wrong, unclear, ungrammatical, or contradicts the English). **P** = polish or consistency fix.
Line numbers: content/*.txt = physical line; i18n.js / extras.js = file line (key name given).
Global notes:
- Course uses "ты", but UI (i18n.js), extras.js tasks/questions and tones use "вы" (about 66 strings, see section 5). Pick one. Real-life phrase packs (packs.js) addressed to strangers (taxi, bank, doctor, interview) correctly use "вы"; keep them.
- Terminology: "Present Simple / Past Simple / Past Continuous" written in Latin everywhere (consistent). "артикль" consistent. "3-я форма" (a2.txt) vs "третья форма" (simple.txt) vs "причастие / форма причастия" (why.txt) are three names for one thing: unify as "3-я форма глагола".
- No stress marks exist in the data, so no stress errors can be present. No missing "ё" found.
- Dashes: why.txt uses " - " everywhere, simple.txt/a1/a2 use " — ". Unify to " — " (P, ~100 places in why.txt).

## 1. content/a1.txt and a2.txt

| file | location | problem | exact proposed replacement | sev |
|---|---|---|---|---|
| a2.txt | line 115 (R: countable) | Sentence broken: "some в утверждениях и предложениях" has no object; "any в вопросах и отрицаниях" | `R: many — исчисляемые, much — неисчисляемые. some — в утверждениях и в предложениях угостить или попросить (Would you like some…?), any — в вопросах и отрицаниях.` | D |
| a2.txt | line 249 x: extremely easy | "extremely" lost (same as "very" in line 261) | `Тест был предельно простой.` | D |
| a2.txt | line 136 x: We should leave now | "Нам пора идти" = "it is time", stronger than should | `Нам стоит уйти сейчас.` | D |
| a2.txt | line 137 x: you should see a doctor | "нужно" is must-strength; should = совет | `Думаю, тебе стоит сходить к врачу.` | P |
| a2.txt | line 133 x: Тебе стоит больше спать | fine; kept as reference for 136-137 | — | — |
| a2.txt | line 245 x: Please speak slowly | вы-form in ты course | `Говори медленно, пожалуйста.` | P |
| a2.txt | line 278 x: Do you have any questions? | вы | `У тебя есть вопросы?` | P |
| a2.txt | line 280 x: Would you like some tea? | вы | `Хочешь чаю?` | P |
| a2.txt | line 121 x: Would you like some bread? | вы | `Хочешь хлеба?` | P |
| a2.txt | lines 293, 297 x: Could you help me / Would you mind waiting | вы; acceptable only if "polite = вы" is intended (then say so in the R: line); otherwise inconsistent | `Не мог бы ты мне помочь, пожалуйста?` / `Ты не против подождать?` (or keep and add to R: «к незнакомым — на вы») | P |
| a2.txt | line 153 x: Did you have to wait long? | missing "тебе" | `Тебе долго пришлось ждать?` | P |
| a2.txt | line 198 x: the book which I told you about | missing "тебе" | `Это книга, о которой я тебе говорил.` | P |
| a2.txt | line 214 x: This house was built in 1990 | "This" lost | `Этот дом построен в 1990 году.` | P |
| a2.txt | line 263 x: old enough to drive | "водить" without object is unnatural | `Он достаточно взрослый, чтобы водить машину.` | P |
| a2.txt | line 73 x: What are you going to study? | going to rendered as будущее | `Что ты собираешься изучать?` | P |
| a2.txt | line 104 x: January is the coldest month | dash missing | `Январь — самый холодный месяц.` | P |
| a2.txt | line 184 x: if you miss the bus | "опоздаешь на автобус" is a different meaning (late) | `Что ты будешь делать, если не успеешь на автобус?` | P |
| a2.txt | line 177 title ru | "Условие в будущем" is vague for First Conditional | `Условные предложения: реальное условие` | P |
| a2.txt | line 224 s: | calque "вещи вокруг тебя" | `Где сделано то, что тебя окружает?` | P |
| a1.txt | line 149 x: Open your book, please | вы (Откройте) | `Открой книгу, пожалуйста.` | P |
| a1.txt | line 151 x: Turn left at the bank | вы | `Поверни налево у банка.` | P |
| a1.txt | line 152 x: Please wait a minute | вы | `Подожди минуту, пожалуйста.` | P |
| a1.txt | line 137 x: You can sit here | вы (Можете) | `Ты можешь сесть здесь.` | P |
| a1.txt | line 39 x: The cat is black | "the" turned into "Эта" (this) | `Кошка чёрная.` | P |
| a1.txt | line 83 R: thereis | order reversed, clumsy | `Значит «что-то где-то есть».` | P |
| a1.txt | line 64 s: Покажи на близкие и далёкие предметы | "Покажи на" is incomplete (no this/that mention) | `Покажи на близкие и далёкие предметы, используя this/that и these/those.` | P |
| a1.txt | line 229 x: What do you do? | idiom OK; add literal pointer only if wanted | keep `Кем ты работаешь?` | — |

## 2. content/simple.txt (ru = field 2) and content/why.txt (ru = field 3)

| file | location | problem | exact proposed replacement | sev |
|---|---|---|---|---|
| simple.txt | line 90 C2-irony | Russian inside an English-example pair: "'not bad' вместо 'очень хорошо'" (English should be "very good") | `Преуменьшение говорит меньше, чем есть на самом деле: "not bad" вместо "very good". Ирония значит обратное. "Not bad!" говорим о великолепной работе. Используй только с теми, кто тебя знает.` | D |
| simple.txt | line 48 B1-relative2 | "доп. информацией" abbreviation, awkward | `Придаточные с дополнительной информацией добавляют небольшой факт. Ставь вокруг них запятые и используй who или which, но не that. Говорим "My brother, who lives in Almaty, is a doctor".` | P |
| simple.txt | line 22, 23 | "к коротким словам" (they are adjectives) | `к коротким прилагательным добавь -er, а к длинным поставь more` / `добавь -est к коротким прилагательным` | P |
| simple.txt | line 23 A2-superlative | "что предмет номер один" calque | `Чтобы сказать, что предмет «самый-самый», используй the и добавь -est к коротким прилагательным, или the most к длинным.` | P |
| simple.txt | lines 19,30,39,42,43,58,60,64 | "третья форма" vs a2.txt "3-я форма" | use `3-я форма` everywhere | P |
| simple.txt | line 65 B2-articlesadv | "Для вещей вообще артикль не нужен" ambiguous | `Когда говорим о предметах и людях вообще, артикль не нужен, а для конкретного ставим the.` | P |
| simple.txt | line 52 B1-indirect | "вопросительный" order → ok but "а не where is the bank" lacks verb context | `…обычный порядок слов, как в утверждении…` | P |
| why.txt | line 16 | "форма причастия" vs other files | `После 'Have you ever' нужна 3-я форма глагола, здесь 'been'. 'Went' — это Past Simple.` | P |
| why.txt | lines 16, 26, 29, 38 | lowercase "past simple / past perfect / passive continuous / future perfect" vs "Past Simple" elsewhere | `Past Simple`, `Past Perfect`, `Passive Continuous`, `Future Perfect` | P |
| why.txt | line 19 | clumsy: "После 'If' + настоящее время про завтра в результате нужно 'will'" | `После 'If' + настоящее время, когда речь о завтрашнем дне, в результате нужно 'will': 'will stay'. 'Would stay' — для нереальных ситуаций.` | D |
| why.txt | line 22 | "Man - человек и подлежащее при 'helped'" garbled | `'The man' — человек, и он подлежащее при 'helped', поэтому 'who'. 'Which' — для предметов, 'whose' показывает принадлежность.` | P |
| why.txt | line 86 (L14) | "я не встретил" for "picked you up" | `…нереальное прошлое: ты мне не сказал, поэтому я не смог тебя подвезти.` | D |
| why.txt | line 47 (T47) | "Was looked" explanation fine; "(глаза болели)" no verb | `'All day' перед прошлым моментом (глаза болели): действие длилось раньше, поэтому 'had been looking'. 'Was looked' — неверный пассив.` | P |
| why.txt | all lines | " - " hyphen instead of " — "; quotes 'x' vs "x" in simple.txt | replace ` - ` with ` — ` | P |

## 3. content/words_a1.txt (format word=ru=kk, only ru column changed)

| file | location | problem | exact proposed replacement | sev |
|---|---|---|---|---|
| words_a1 | are= | "ты" missing (course uses ты: are is used with ты) | `are=есть (ты, вы, мы, они)` | D |
| words_a1 | is= | "есть" ambiguous with "to eat" | `is=есть, это (он, она, оно)` | P |
| words_a1 | true= | "правдивый" is for people, not "It's true" | `true=правда, верный (It's true — Это правда)` | D |
| words_a1 | thirsty= | "испытывающий жажду" unnatural | `thirsty=хотящий пить, жаждущий (I'm thirsty — Я хочу пить)` | D |
| words_a1 | by= | "у; кем-то" opaque | `by=у, возле; на (by bus — на автобусе); кем (в пассиве)` | D |
| words_a1 | of= | "из; принадлежность" - noun does not translate the word | `of=из; передаёт «чей/чего» (the name of the city — название города)` | D |
| words_a1 | get= | only "получать"; missing the commonest A1 senses | `get=получать; становиться; добираться (get up — вставать)` | D |
| words_a1 | article= | missing grammar sense (course teaches "артикли") | `article=статья; артикль` | D |
| words_a1 | any= | "любой" does not cover questions/negatives (A2 rule) | `any=какой-нибудь, сколько-нибудь; любой` | D |
| words_a1 | home= | missing "домой" | `home=дом (родной); домой` | D |
| words_a1 | little= | missing "a little = немного" | `little=маленький; немного` | P |
| words_a1 | same= | calque "тот же самый" | `same=такой же, одинаковый` | P |
| words_a1 | tell= | "рассказывать" only | `tell=сказать, рассказывать` | P |
| words_a1 | let= | missing "let's" (used in a1 imperative example) | `let=позволять; let's — давай(те)` | P |
| words_a1 | stop= | only transitive | `stop=останавливать(ся); прекращать` | P |
| words_a1 | open= | no adjective (closed= has it) | `open=открывать; открытый` | P |
| words_a1 | meet= | missing "познакомиться" (Nice to meet you) | `meet=встречать; знакомиться` | P |
| words_a1 | spend= | missing "проводить время" | `spend=тратить; проводить (время)` | P |
| words_a1 | late= | adjective/idiom missing (a1 example "is never late") | `late=поздно; поздний; be late — опаздывать` | P |
| words_a1 | fast= | adverb missing (a2 adverbs lesson) | `fast=быстрый; быстро` | P |
| words_a1 | most= | missing superlative use | `most=большинство; самый (the most)` | P |
| words_a1 | girl= | "девочка" only | `girl=девочка, девушка` | P |
| words_a1 | win= | | `win=выигрывать, побеждать` | P |
| words_a1 | sorry= | "извините" only; "I'm sorry" | `sorry=извините, прости; жаль (I'm sorry — мне жаль)` | P |
| words_a1 | hello= | formal in ты course | `hello=привет, здравствуйте` | P |
| words_a1 | television= | "watch television" = телевизор | `television=телевизор, телевидение` | P |
| words_a1 | ride= | only horse-riding | `ride=ехать, кататься (на велосипеде, лошади)` | P |
| words_a1 | fun= | "веселье" stiff | `fun=веселье, развлечение; весело (have fun)` | P |
| words_a1 | hat= | | `hat=шапка, шляпа` | P |
| words_a1 | shoe= | "обувь" is shoes/footwear | `shoe=туфля, ботинок (shoes — обувь)` | P |
| words_a1 | there= | missing "there is = есть" | `there=там; there is/are — есть` | P |
| words_a1 | should= | | `should=следует, стоит (совет)` | P |
| words_a1 | eat= | "кушать" nursery register | `eat=есть, кушать` is acceptable; prefer `eat=есть (еду), питаться` | P |
| words_a1 | date= | missing "свидание" | `date=дата; свидание` | P |
| words_a1 | save= | missing "спасать" | `save=сохранять, копить; спасать` | P |
| words_a1 | mind= | | `mind=ум; возражать (Do you mind? — Вы не против?)` | P |
| words_a1 | missing words | A1 core absent: I, am, goodbye/bye, thanks, excuse me, does/did, was/were/has/had forms | add `I=я`, `am=есть (я)`, `goodbye=до свидания`, `thanks=спасибо` | P |

## 4. content/words_a2.txt

| file | location | problem | exact proposed replacement | sev |
|---|---|---|---|---|
| words_a2 | single= | "одинокий" is lonely, not unmarried | `single=одиночный, единственный; холостой, не замужем` | D |
| words_a2 | married= | gender mix "женатый, замужняя" | `married=женатый, замужем` | D |
| words_a2 | afraid= | "испуганный" = scared; afraid of = бояться | `afraid=боящийся; be afraid of — бояться` | D |
| words_a2 | need= | no modal sense | `need=нуждаться; нужно (I need — мне нужно)` | D |
| words_a2 | myself= | missing "себя" (I hurt myself) | `myself=я сам; себя` | P |
| words_a2 | proper= | "надлежащий" bookish | `proper=правильный, подходящий` | P |
| words_a2 | mark= | missing school sense | `mark=отметка, оценка; знак` | P |
| words_a2 | crowded= | "людный" | `crowded=многолюдный, переполненный` | P |
| words_a2 | lose= | missing "проиграть" | `lose=терять; проигрывать` | P |
| words_a2 | fail= | "провалиться" only | `fail=терпеть неудачу; не сдать (экзамен)` | P |
| words_a2 | might= | | `might=может, возможно (модальный)` | P |
| words_a2 | been= | "3-я форма" fine but unify naming | `been=был (3-я форма глагола be)` | P |
| words_a2 | wood= | clashes with tree=дерево | `wood=дерево (материал), древесина` | P |
| words_a2 | gun= | | `gun=пистолет, ружьё` | P |
| words_a2 | battery= | | `battery=батарейка, аккумулятор` | P |
| words_a2 | hardly= | | `hardly=едва, почти не` | P |
| words_a2 | web= | | `web=паутина; the Web — всемирная паутина` | P |
| words_a2 | amazing= / surprising= | both "удивительный" | `amazing=потрясающий, удивительный` | P |
| words_a2 | excited= | | `excited=взволнованный (от радости), в предвкушении` | P |
| words_a2 | lost= | | `lost=потерянный; заблудившийся` | P |
| words_a2 | rent= | | `rent=арендовать, снимать (жильё); арендная плата` | P |
| words_a2 | prepare= | | `prepare=готовить(ся)` | P |
| words_a2 | trouble= | | `trouble=неприятности, беспокойство` | P |

## 5. app/js/i18n.js, extras.js, packs.js

### 5a. Mistakes (not just ты/вы)

| file | location | problem | exact proposed replacement | sev |
|---|---|---|---|---|
| i18n.js | weak / noWeak | "Просадки" is slang/finance calque; elsewhere "слабые места" | weak: `Слабые места`; noWeak: `Слабых мест пока не видно. Они появятся, когда наберутся ответы.` | D |
| i18n.js | overdue | "Слов ждут повторения" wrong agreement | `Слов к повторению` | D |
| i18n.js | w1 | "Произнося сами, вы тренируете…" ungrammatical deverbal | `Когда ты говоришь сам, ты тренируешь то, чего не дают чтение и слушание.` | D |
| i18n.js | behind | unclear "темпа 90 дней (уроков)" | `Отставание от плана на 90 дней (в уроках)` | D |
| i18n.js | weekly | "Недельный контроль" (calque; weekly = еженедельный) | `Проверка за неделю` | P |
| i18n.js | cheerStart | missing dash | `Начни с малого: одна карточка — уже начало.` | P |
| i18n.js | skills | "способности" (abilities) | `Мои навыки` | P |
| i18n.js | m_und | clumsy | `Британец или американец тебя поймёт` | P |
| i18n.js | tasksDaily | | `Задания из жизни` | P |
| i18n.js | ch_clear / ch_deepman | "Чёткая женщина", "Глубокий мужчина" unnatural | `Женщина, чёткий голос` / `Мужчина, низкий голос` | P |
| i18n.js | wrong | "Not quite" softened | `Не совсем. Ответ:` | P |
| i18n.js | correct vs rightIs | "Верно" vs "Правильно" for same English word "Correct" | rightIs: `Верно` | P |
| i18n.js | cr_speaking vs sk_speaking vs speak | "Разговор" / "Речь" / "Говорить" for Speaking | cr_speaking: `Речь`; m_talk keep | P |
| i18n.js | pr_speak_a | "слушание" vs "аудирование" elsewhere | `Короткое ежедневное аудирование и несколько минут речи вслух.` | P |
| i18n.js | c1,c2,c3,sc1-3,knew,forgot | masculine past forms ("Я ответил", "Знал") fixed for a male learner | neutral: `Ответ на вопрос дан?` / `Изученное правило применено?` / `Текст прочитан вслух?` / `Все слова произнесены` / `Пауз было немного` / `Помню` / `Не помню` | P |
| i18n.js | ch_santa | Santa Claus → Дед Мороз (different character) | `Санта-Клаус` | P |
| extras.js | l.19 rude/back | "password to your own brain" lost | `О, ты вспомнил пароль от собственной головы?` | D |
| extras.js | l.21 rude/go | "Your future self is watching" mistranslated ("вы из будущего всё видите") | `Шевелись. Твоё будущее «я» за тобой наблюдает.` | D |
| extras.js | l.21 | "Глаголы нет" elliptical | `Диван подождёт. Глаголы — нет.` | P |
| extras.js | l.22 rude/right | "Damn, you are good" ≠ "красиво" | `Чёрт, а ты хорош!` | D |
| extras.js | l.22 | "для вас семечки" вы | `Ладно, это для тебя семечки.` | P |
| extras.js | l.24 | "Stop grinning" → "Хватит сиять"; вы; masculine | `Выпендриваешься? Дальше!` / `Сдано. Хватит ухмыляться, бери следующий.` | P |
| extras.js | l.26 | "ты" here, "вы" in 18-25: rude tone is mixed | all rude lines → ты (see below) | D |
| extras.js | l.7, 8, 15 | missing dashes | `Одна карточка — уже начало.` / `Перерыв — это нормально. Сегодня новый шаг.` / `Тихий прогресс — тоже прогресс.` | P |
| packs.js | l.59 | | `Где выход номер пять?` | P |
| packs.js | l.123 | | `Сколько составляет залог?` | P |
| packs.js | l.65, 88 | | fever: `температура, жар`; `ПИН-код` | P |
| packs.js | whole file | otherwise accurate; вы used correctly for service dialogues | no change | — |

### 5b. ты/вы unification in i18n.js (UI language, key: exact replacement)

chooseLang: `Выбери язык` | testHint: `Сначала грамматика (до 72 вопросов), затем аудирование (до 30). Тест остановится на твоём уровне. Без словаря.` | yourLevel: `Твой курс` | listenFirst: `Сначала дважды послушай без текста. Потом прочитай и проверь себя.` | focusTitle: `Твои 20%` | focus: `Мало времени? Сделай три дела: повтори слова, пройди урок, поговори вслух.` | installIos: `iPhone: открой в Safari, «Поделиться», «На экран „Домой“».` | installAndroid: `Android: открой в Chrome, меню, «Установить приложение».` | installNote: `Один раз открой приложение с интернетом. Иногда сохраняй прогресс в файл.` | coreIntro: `Три действия и короткий список тем. Сначала освой их.` | k1: `Каждый день: вспоминай слова по памяти.` | k2: `Выучи одно ключевое правило и составь свои предложения.` | k3: `Скажи вслух, запиши, сравни, повтори.` | weeklyHint: `До 25 вопросов по твоей грамматике и словам. Проходи раз в неделю.` | vocabHint: `20 слов: выбери английское слово по значению.` | currentNote: `Доля верных из последних 50 ответов. Речь — твоя самооценка.` | resHint: `Закрепляй сайты, каналы, видео и тексты. Для черновика хватит названия. Ссылкам нужен интернет.` | badUrl: `Проверь ссылку.` | tapCard: `нажми, чтобы перевернуть` | writingHint: `Выбери тему, напиши без переводчика, затем проверь.` | checkLimit: `Проверка находит только простые ошибки. Смысл и большую часть грамматики она не оценивает. Для полного разбора покажи текст преподавателю или ИИ (нужен интернет).` | w_cap: `Начни предложение с заглавной буквы:` | w_i: `Пиши I с заглавной буквы:` | w_agree: `Проверь подлежащее и глагол:` | w_long: `Есть предложение длиннее 40 слов. Раздели его.` | translate: `Переведи на английский` | selfHint: `Отвечай вслух. Не останавливайся на переводе, скажи проще.` | habits: `Настрой окружение один раз` | whyAsk: `Зачем тебе английский? Напиши одним предложением.` | cheerBack: `Рады видеть тебя снова. Ничего не потеряно: начни с повторения слов.` | cheerGo: `Продолжай серию: одного дела хватит, чтобы день засчитался.` | youHere: `твой уровень` | canName: `Ты можешь назвать` | recordHint: `Работает без интернета. Говори как можно дольше без остановки.` | recoTitle: `Понимает ли тебя телефон?` | recoIos: `На iPhone оно может не запускаться с иконки на экране «Домой». Тогда открой тот же адрес в Safari (прогресс там хранится отдельно).` | sayThis: `Произнеси фразу:` | listening: `Слушаю… нажми ещё раз, чтобы остановить.` | recoOffline: `Нет интернета: распознавание не работает. Используй запись.` | recoNone: `В этом браузере нет распознавания речи. Используй запись.` | recoFail: `Распознавание не ответило. Попробуй в Safari или Chrome с интернетом либо используй запись.` | m_essay: `Самый длинный твой текст` | r_life: `Слова и фразы из жизни, которые ты знаешь` | inMonth: `Через месяц по твоему плану` | teacherHint: `Дай телефон преподавателю или внеси оценки, которые он назвал.` | shareHint: `Картинка с твоими результатами. Сохрани или отправь друзьям. Можно и долгим нажатием на картинку.` | build: `Составь предложение` | retry: `Нужно 80%. Перечитай правило и попробуй снова.` | noMic: `Микрофон недоступен. Всё равно произнеси вслух.` | speakHow: `Послушай, повтори, запиши, сравни. Потом ещё раз.` | w2: `Запись показывает разницу между тобой и образцом, и её можно исправить.` | voiceNote: `Голоса берутся из телефона. Выбери тот, что звучит чище.` | wqPick: `Послушай и выбери слово, которое слышишь` | wqType: `Послушай и напиши, что слышишь` | wqMeaning: `Выбери значение` | tapSay: `Нажми, чтобы послушать ещё` | petTitle: `Твой снежный барс` | petM_sad: `Скучает. Позанимайся сегодня, чтобы порадовать его.` | petCallText: `Давно не было занятий. Позаботься о нём коротким занятием, иначе он ослабнет.` | petFood: `Очки опыта — корм для барса: чем больше ты занимаешься, тем он больше и сильнее.` | yours: `Твой ответ` | listenIntro: `Включи звук. Каждую запись можно прослушать два раза.` | listenMore: `Текст читает английский голос телефона. Уровень сдан при 4 из 5. Если английского голоса нет, пропусти эту часть.` | charNote: `Персонажи используют английские голоса твоего телефона и меняют высоту и скорость. Если голосов мало, часть персонажей звучит похоже. Больше голосов можно скачать в настройках телефона (синтез речи).` | noVoice: `Нет английского голоса. Установи его в настройках телефона (синтез речи).` | helperWords: `Слова-подсказки (нажми, чтобы услышать)` | cheerToday/others already neutral | pt2 (`Поменяйтесь ролями`) keep: it addresses two people | princIntro/pr_*: `вы` forms → `Вы не повторяете известное и тренируете пробелы.` → `Ты не повторяешь известное и тренируешь пробелы.`; pr_course_b: `После ядра ты понимаешь и строишь большинство бытовых фраз.` | w5: `Приложение не заменит беседу. Говори с живым человеком хотя бы 2 раза в неделю.` | testHint/ifNote/disclaimer: no change | petM_ok/others: no change.

### 5c. ты/вы unification in extras.js

Calm/normal tones (l.7-15): `Начни с малого. Пять минут тоже считаются.` | `Хорошо, что ты вернулся. Просто продолжаем.` (gender-neutral: `Хорошо, что ты снова здесь. Просто продолжаем.`) | `Сегодня ты уже позанимался.` → `Сегодня занятие уже было. Это хорошо.` | `Темп у каждого свой. Просто держи его.` | `Верно. Ты это знаешь.` | `Ничего страшного. Посмотри ответ и иди дальше.` | `Отлично. Это твоя заслуга.` | `Перечитай правило спокойно и попробуй ещё.` | `Хороший день. Теперь отдыхай.`
Rude tone (l.18-26): `Первая карточка сама себя не откроет, гений.` (ok) | `Смотри, кто явился. Слова почти соскучились.` | `Уже позанимался? Кто ты и куда дел лентяя?` → neutral `Занимался уже? Ты кто и куда дел лентяя?` | `Шевелись. Твоё будущее «я» за тобой наблюдает.` | `Ну ты и выпендрёжник. Дальше!` | `Сдано. Хватит ухмыляться, бери следующий.`
Tasks (l.65-78): `3 минуты расскажи себе перед зеркалом о своём дне.` | `Назови по-английски 15 предметов вокруг.` | `Напиши 5 предложений о сегодняшнем дне.` | `Отправь другу голосовое на английском на 1 минуту.` | `Поговори 1:1 только на английском 10 минут.` | `5 минут думай по-английски: описывай свои действия.` | `Повтори за 2-минутным видео 3 раза.` | `Составь список дел на английском.` | `Объясни то, что хорошо знаешь, воображаемому ученику.` | `Задай кому-нибудь 3 вопроса на английском.` | `Прочитай новость и перескажи вслух.` | `20 минут занимайся с выключенными уведомлениями.` | `Объясни другу одно выученное правило.` | `Дважды запиши один и тот же минутный рассказ и сравни.`
Speaking questions (l.81), all вы → ты: `Как тебя зовут и откуда ты?` | `Что ты делаешь каждое утро?` | `Какую еду ты любишь?` | `Кто есть в твоей семье?` | `Что ты сейчас видишь?` | `Какое у тебя любимое место?` | `Что ты делал вчера?` | `Что ты собираешься делать в выходные?` | `Ты когда-нибудь путешествовал один?` | `Что стоит увидеть гостю в твоём городе?` | `Чем ты обычно занимался в детстве?` | `Что бы ты изменил в своей учёбе?` | `Расскажи об ошибке, которая тебя чему-то научила.` | `Над чем ты работаешь в последнее время?` | `Если бы можно было переехать куда угодно, куда бы ты поехал?` | `От какой привычки ты хотел бы избавиться?` | `Что бы ты хотел уметь делать хорошо?` | `О каком решении ты иногда жалеешь?` | `Какой была бы твоя жизнь, если бы ты выбрал другой путь?` | `Какое правило ты бы изменил и почему?` | `Какая новость тебя недавно удивила?` | `Что люди неверно понимают о твоём поколении?` | `Как изменилось твоё представление об успехе?` | `Что бы ты защищал, даже если это непопулярно?` | `Приведи лучшие доводы за взгляд, который ты отвергаешь.`
(l.82 starters and cando l.30-35 need no change.)
