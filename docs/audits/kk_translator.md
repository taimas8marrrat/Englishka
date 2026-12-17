# Kazakh fidelity audit (READ-ONLY). Severity: D = real defect, m = minor/style

| sev | file | location | problem | exact proposed replacement |
|---|---|---|---|---|
| D | content/a1.txt | @articles x: "She eats an apple." | Tense/aspect: kk "жеп отыр" = is eating (continuous); EN/RU are habitual/simple | Ол алма жейді. |
| D | content/a2.txt | @pscont x: "Why are you wearing a coat?" | "киіп алдың" = have put on (perfective), not "are wearing" | Неге пальто киіп жүрсің? |
| D | content/a2.txt | @forsince K: | EN/RU say "with unfinished time use Present Perfect"; kk lost the condition | for + мерзім, since + басталу нүктесі. Аяқталмаған уақытпен Present Perfect қолданылады. |
| D | content/a2.txt | @timeclauses K: | "when, before... кейін келер шақ" reads as "after when..."; unclear | when, before, after, until, as soon as сөздерінен кейін болашақ мағына Present Simple арқылы беріледі. |
| D | content/a2.txt | @should x: "You should sleep more." / "What should I do?" | "керек" = must/need; collapses should vs have to taught in the next topic | Саған көбірек ұйықтағаның жөн. / Мен не істегенім жөн? |
| D | content/a2.txt | @relative x: "the book which I told you about" | "you" lost | Бұл мен саған айтқан кітап. |
| D | content/a2.txt | @conditional1 x / @passive1 x: "My bike was stolen." | Passive example translated by active 3pl (same grammar point is passive) | Велосипедім ұрланды. (also "English is spoken..." -> Ағылшынша бүкіл әлемде сөйленеді.) |
| m | content/a1.txt | @plurals K | EN rule "consonant+y -> -ies (city-cities)" omitted (RU also omits) | -s немесе -es жалғанады; тұйық дауыссыз + y -> -ies (city-cities). Ерекше: man-men, child-children. this/that — біреу, these/those — көп. |
| m | content/a1.txt | @likes x: "I would like a cup of tea." | "берсеңіз" = "if you would give"; not "would like" | Маған бір кесе шай керек еді. |
| m | content/a1.txt | @articles x: "Open the door, please." | "please" not rendered | Есікті ашыңызшы, өтінемін. |
| m | content/a1.txt | @pronouns x: "Her brother" / @be etc "(ер)/(әйел)" | "бауыры" is generic sibling; "(ер)/(әйел)" glosses are teaching aids not in source (OK, just noting) | Оның (әйел) ағасы студент. |
| m | content/a2.txt | s: lines of @toomuch, @someany, @polite, @timeclauses | Register switches to formal Сіз (-ыңыз) while all other s: lines use informal -ың | Say what is too difficult: Саған не тым қиын, не жеткілікті жеңіл екенін айт. (same for the other three) |
| m | content/a2.txt | @countable K | EN "a few / a little" omitted | ...many — саналатын, much — саналмайтын; a few / a little — "аз". some — ... |
| D | content/simple.txt | C2-cleftadv (kk) | Contrast "not just 'The price surprised me'" lost; "Айтарлықтай екпін" invents wording | Бір ойды ерекшелеу үшін "What" немесе "It was" деп бастаймыз. Екпін қойғымыз келсе, "The price surprised me" емес, "What surprised me was the price" дейміз. |
| D | content/why.txt | T\|72 kk | "қызықсам" = am interested; "admire" = сүйсіну | 'Much as I admire him' - 'оған қатты сүйсінсем де' дегенді білдіреді. Бұл құрылымда 'much' соң 'though' тұрмайды. |
| m | content/why.txt | L\|26 kk | "тегіс" = flat/even, not "smoothly" | 'Would be something of an overstatement' - 'сәтті, кедергісіз' деген сөз тым күшті, сондықтан қиындықтар болды. |
| D | app/js/i18n.js | coreNote kk | Names the tag "80/20 белгісі" but the tag (coreTag) is "Өзек"/ru «Ядро»; "few rules" lost | «Өзек» белгісі бар сабақтар — ең жиі қажет болатын аз ғана ереже. Олар бірінші тұрады. |
| D | app/js/i18n.js | speedNote kk | Purpose clause "so your ear gets used to real speech" dropped | Қалыпты жылдамдық телефон стандартынан сәл жылдам: құлағыңыз тірі сөзге үйренеді. Тестті қоса барлық дыбысқа қолданылады. |
| D | app/js/i18n.js | simpleNote kk | "with a tiny example" lost | Әр сабаққа және қателікке ең қарапайым сөзбен қысқа түсіндірме мен шағын мысал қосады. |
| D | app/js/i18n.js | logicNote kk | Second half (rule in lessons / step-by-step in test review) lost | Жауап неге осылай екенін және басқалары неге сәйкес емесін түсіндіреді: сабақта — ереже, тест талдауында — қадамдық логика. |
| D | app/js/i18n.js | pr_words_b kk | "and hear" lost | Бірнеше жүз жиі сөз оқығаныңыз бен естігеніңіздің көбін қамтиды. |
| D | app/js/i18n.js | m_und kk | Ungrammatical fragment (adjective without noun) | Ана тілінде сөйлейтін адам сізді түсінеді |
| m | app/js/i18n.js | charNote kk | "(text to speech)" dropped | ...Көбірек дауысты телефон баптауынан жүктеңіз (мәтінді дыбыстау). |
| m | app/js/i18n.js | linkersUsed kk | "жалғаулық" = conjunction; source says linking words (simple.txt uses "байланыстырушы сөздер") | Мәтіндегі байланыстырушы сөздер |
| m | app/js/i18n.js | princIntro kk | "маңыздыны аз, бірақ күн сайын істеу" ambiguous | маңызды аз нәрсені ғана, бірақ күн сайын істеу |
| m | app/js/i18n.js | cheerGo kk | "to count the day" lost | Серияны жалғастырыңыз: күнді есептеу үшін бір іс жеткілікті. |
| m | app/js/i18n.js | pt3 kk | "түзетерді" awkward | Әрқайсысы бір жетістікті және түзететін бір нәрсені айтады. |
| D | app/js/extras.js | talkTr.A2[5] "What did you use to do as a child?" | "айналысатынсыз" = present/future; "used to" past habit lost | Бала кезде әдетте не істейтін едіңіз? |
| m | app/js/extras.js | talkTr.A2[1] "going to" | "-мақшы" archaic/formal | Демалыста не істегелі жатырсыз? |
| m | app/js/extras.js | talkTr.B2[1] "lazier" | comparative lost | Технология бізді жалқауырақ ете ме? |
| m | app/js/extras.js | tones.rude.back[1] | follows RU, not EN ("password to your own brain") | Ой, өз миыңыздың құпиясөзін есіңізге түсірдіңіз бе? |
| m | app/js/extras.js | tones.rude.done[0] | "тұрсың" informal; all other rude lines use Сіз | Пәлі, бұл серияда нағыз от болып тұрсыз ғой! |
| m | app/js/packs.js | job pack title kk | "Сұхбат" loses "Job" | Жұмысқа сұхбат |
| m | app/js/packs.js | shop pack title kk | "Дүкен" = shop, not Supermarket | Супермаркет |
| m | app/js/packs.js | cafe "A table for two, please." | "please" dropped (RU too) | Екі адамдық үстел беріңізші. |
| m | app/js/packs.js | cafe `bill` vs words_a2 `bill` | inconsistent equivalents (есеп / шот, төлем) | use "есеп" in both, or "есеп-шот" |
| D | content/words_a1.txt | many=много (штук)=көп (санаулы) | "санаулы" means "few/countable in number" - misleading | many=много (штук)=көп (санауға болатын) |
| D | content/words_a1.txt | uncle=дядя=нағашы, аға | "аға" = elder brother; "нағашы" only mother's side | uncle=дядя=ағай, нағашы |
| D | content/words_a2.txt | background=фон; прошлый опыт=ая; өмірбаян | "ая" is not a Kazakh word for "фон" | background=фон; прошлый опыт=фон; өткен тәжірибе |
| D | content/words_a2.txt | track=трек, дорожка=жолшық | "жолшық" not standard | track=трек, дорожка=трек, жол |
| m | content/words_a1.txt | morning=утро=таң | "таң" = dawn | morning=утро=таңертең |
| m | content/words_a1.txt | there=там=анда | "анда" dialectal | there=там=онда |
| m | content/words_a1.txt | should=следует=керек | = must | should=следует=жөн, тиіс |
| m | content/words_a1.txt | could=мог=істей алар еді | RU is past, kk conditional | could=мог=істей алды; істей алар еді |
| m | content/words_a1.txt | girlfriend=девушка=қыз (сүйген) | unnatural | girlfriend=девушка=құрбы қыз, сүйген қыз |
| m | content/words_a1.txt | exciting=захватывающий=әсерлі | "әсерлі" = impressive | exciting=захватывающий=қызғылықты, тебірентерлік -> қызғылықты |
| m | content/words_a1.txt | husband=муж=күйеу | "күйеу" = groom/son-in-law (colloq. husband) | husband=муж=ер, күйеу |
| m | content/words_a2.txt | crazy=сумасшедший=есуас; mad=безумный, злой=есуас, ашулы | "есуас" = silly/simpleton | crazy=...=ақылсыз, есер; mad=...=есер, ашулы |
| m | content/words_a2.txt | private=частный=жекеменшік | = private property | private=частный=жеке |
| m | content/words_a2.txt | careful=осторожный=абай | "абай" is imperative/noun | careful=осторожный=абайлы |
| m | content/words_a2.txt | wet=мокрый=дымқыл | = damp | wet=мокрый=су, ылғал -> су болған |

Audited counts: i18n.js 475 keys; extras.js (tones 27 sets, cando 6, habits 6, tasks 14, talkTr 36, startersTr 24); packs.js 150 items + 9 titles; a1/a2 36 topics (K 36, x 180, s 36, titles); simple.txt 94; why.txt 102; words_a1 646, words_a2 685. Most word pairs, month/day names, numbers, grammar terms (ырықсыз етіс, салыстырмалы/күшейтпелі шырай, жалғаулық, бастауыш, толықтауыш) are correct.
