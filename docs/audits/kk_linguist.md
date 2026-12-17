# Kazakh linguistic audit (read-only), /home/claude/englishka

Scope checked: i18n.js (475 keys), extras.js (modes, cando, habits, tasks, talkTr, startersTr), packs.js (9 packs, ~120 items), a1.txt and a2.txt (36 titles, 36 K: lines, 180 x: examples), simple.txt (94), why.txt (102).
Not defects (left as is): the formal сіз used in UI and in service-style examples mirrors the Russian column, which also uses Вы; only real mixes inside one string are listed.
Severity: H = wrong or ungrammatical Kazakh, or wrong meaning; M = wrong term, wrong word choice, inconsistency a learner will notice; L = style or polish.

| # | Sev | file | location | problem | exact proposed replacement |
|---|-----|------|----------|---------|----------------------------|
| 1 | H | content/a1.txt | x: line 39 (The cat is black) | "Ол" means he/she/that, not "the"; sentence reads "He/she cat is black" | `Мысық қара.` |
| 2 | H | content/a1.txt | x: line 38 (She eats an apple) | "жеп отыр" is progressive, EN is simple present | `Ол алма жейді.` |
| 3 | H | content/a2.txt | x: line 21 (I was sleeping when you called) | "ұйықтап жатқанмын" is a perfect/evidential form, not past continuous; subject "мен" missing | `Сен қоңырау шалғанда мен ұйықтап жатыр едім.` |
| 4 | H | content/a2.txt | x: line 22 (She was cooking at six) | bare "жатқан" without "еді" is not past continuous; "алтыда" ambiguous | `Ол сағат алтыда тамақ пісіріп жатыр еді.` |
| 5 | H | content/a2.txt | x: line 134 (He should not smoke) | "темекі шекпеген дұрыс" lacks the possessive on the participle, ungrammatical | `Оның темекі шекпегені дұрыс.` |
| 6 | H | content/why.txt | lines 16,20,31,33,40,41,44,50,55,58,60,64,72 (kk field) | postposition "соң" used after a bare English quote with no ablative case ("'Enjoy' соң"). Kazakh needs ablative + кейін/соң | 16 `'Have you ever'-ден кейін`; 20 `'Enjoy'-дан кейін`; 31 `'in spite of'-тан кейін`; 33 `'Be used to'-дан кейін`; 40 `'Admit'-тен кейін`; 41 `'Is said'-тен кейін`; 44 `'Succeed'-тен кейін`; 50 `'Suggest that'-тен кейін`; 55 `'against'-тен кейін`; 58 `'very' 'so'-дан кейін`; 60 `'Essential that'-тен кейін`; 64 `'consists'-тен кейін`; 72 `'much'-тан кейін` (replace the "'X' соң" part only) |
| 7 | M | content/simple.txt | lines 1, 5, 13 (kk field) | vowel harmony: "they" ends in a vowel/glide (ей), so instrumental is -мен, not -пен | `they-мен` (line 1: "you, we, they-мен"; line 5: "I, you, we, they-мен"; line 13: "you, we, they-мен") |
| 8 | M | content/a1.txt | title of @present (line 97) | "дағды" = skill/automatic habit, not "habit"; simple.txt already uses "әдет" | `Present Simple: әдет пен ақиқат` |
| 9 | M | content/a1.txt | K: line 100 | same: "Дағды мен деректер" (calque of "факты") | `Әдет пен ақиқат үшін. he/she/it болса -s жалғанады. Болымсыз бен сұрақ do/does арқылы.` |
| 10 | M | content/a2.txt | K: line 4 | same | `Simple — әдет пен ақиқат. Continuous — қазір немесе уақытша. know, like, want әдетте -ing алмайды.` |
| 11 | M | content/a1.txt | K: line 212 | "Дұрыс/Бұрыс етістік" is a calque of Russian "правильные/неправильные"; Kazakh terms are ережелі/ережесіз | `Ережелі етістікке -ed жалғанады. Ережесіз: go-went, see-saw, have-had. Болымсыз/сұрақ: did + етістіктің бастапқы формасы.` |
| 12 | M | content/why.txt | line 10 | "әзір" = ready/prepared; meaning "for now" is "әзірге" | `'But I want to learn' - әзірге білмеймін дегенді білдіреді, сондықтан 'can't'. 'Can' жүзе аламын деген болар еді.` |
| 13 | M | app/js/i18n.js | key coreNote | says "80/20 белгісі", but the tag is coreTag = "Өзек" (RU says «Ядро») | `Өзек` tag: `«Өзек» белгісі бар сабақтар — ең жиі қажет ережелер. Олар бірінші тұрады.` |
| 14 | M | app/js/i18n.js | keys checkPhrase, cr_pronunciation | "Айтылым" is the speaking skill (тыңдалым/айтылым/оқылым/жазылым); pronunciation is "айтылу" (already used in s_cd) | checkPhrase `Айтылуын тексеру`; cr_pronunciation `Айтылуы` |
| 15 | M | app/js/i18n.js | keys petName, petCall, xpFor (kk) | "Ирбис" is the Russian form; Kazakh name of snow leopard is "Ілбіс" (қар барысы) | petName `Ілбіс`; petCall `Ілбіс сағынды`; xpFor `Ілбіске` |
| 16 | M | app/js/extras.js | tones.rude.done[0] kk | switches to "сен" (тұрсың) while every other line in the mode uses "сіз" | `Пәлі, бұл серияда нағыз от болып тұрсыз ғой!` |
| 17 | M | app/js/extras.js | tasks "think" kk | "ойланыңыз" = ponder; to think in a language is "ойлау" | `5 минут ағылшынша ойлаңыз: не істеп жатқаныңызды сипаттаңыз.` |
| 18 | M | app/js/extras.js | talkTr C1 item 4 | "Табыс" = income/profit; success = "жетістік" | `Жетістік туралы түсінігіңіз қалай өзгерді?` |
| 19 | M | app/js/i18n.js | key m_und | elliptical, ungrammatical ("Британдық не америкалық сізді түсінуі") | `Британдық не америкалық сөйлеуші сізді түсінеді` |
| 20 | M | content/a2.txt | x: line 88 (as tall as his father) | "бойлас" is odd for "as tall as" | `Ол әкесіндей бойлы.` |
| 21 | M | content/a2.txt | x: line 9 (Why are you wearing a coat?) | "киіп алдың" = "put on"; state "wearing" is "киіп жүрсің" | `Неге пальто киіп жүрсің?` |
| 22 | M | content/simple.txt | lines 34, 53 | "растау сөйлем" (confirming) used for affirmative; a2.txt K uses the standard "болымды" | line 34: `"Some" болымды сөйлемде, "any" болымсыз және сұраулы сөйлемде қолданылады.`; line 53: `Болымдыдан кейін болымсыз, болымсыздан кейін болымды тег қойылады.` |
| 23 | M | content/a2.txt | K: line 308 | "кейін келер шақ" is ambiguous (reads as "later future") | `when, before, after, until, as soon as сөздерінен кейін болашақ шақ Present Simple арқылы беріледі.` |
| 24 | M | app/js/packs.js | health pack, "How often should I take it?" | "Қаншалықты жиі" = "to what extent", calque | `Күніне неше рет ішуім керек?` |
| 25 | L | content/a1.txt | x: lines 22, 23 | "(ер)/(әйел)" cramped gender tags | `Оның көлігі жаңа (ол — ер адам).` / `Оның бауыры студент (ол — әйел адам).` |
| 26 | L | content/a1.txt | x: line 121 | "қаншалықты жиі" calque for How often | `Футболды қаншада бір ойнайсың?` |
| 27 | L | content/a2.txt | x: line 105 | "ең жасы" = youngest person, but "кішісі" is natural for team | `Ол командадағы ең кішісі.` |
| 28 | L | content/a2.txt | x: line 121 | "Нан алыңыз?" sounds like a command | `Нан алсаңыз қайтеді?` |
| 29 | L | content/a2.txt | x: line 200 | subject of "like" missing | `Маған шынын айтатын адамдар ұнайды.` |
| 30 | L | content/a2.txt | x: line 232 | past copula for "used to" question | `Бұрын шашың ұзын еді ме?` |
| 31 | L | content/a2.txt | x: line 313 | missing comma/clause break | `Ол келе сала, бастаймыз.` |
| 32 | L | content/a2.txt | K: line 52 | "Present Perfect қолданылады" ambiguous | `Present Perfect-пен қолданылады.` |
| 33 | L | content/simple.txt | lines 14, 25, 31, 41, 55, 74 and a1 K:212, why 39/50 | base form of verb named three ways (жай етістік / бастапқы форма / негізгі форма); "жай етістік" also means "simple verb" | use one term everywhere: `етістіктің бастапқы формасы` (or short: `бастапқы форма`) |
| 34 | L | content/simple.txt | line 14 | "Кейбіреулері өзгереді" | `Кейбірі өзгереді: go — went.` |
| 35 | L | content/simple.txt | line 54 | "есімдер" = nouns/names generally | `Кейбір сөздер тек make-пен, кейбірі тек do-мен қолданылады.` |
| 36 | L | content/why.txt | lines 1-72 (and many L lines) | " - " hyphen used as dash; simple.txt uses "—" | replace " - " by " — " in kk field |
| 37 | L | content/why.txt | line 21 | "өзін өзі" must be hyphenated | `көпір өзін-өзі салмайды` |
| 38 | L | app/js/i18n.js | key tapCard | "аудару" also means "translate" in this app | `екінші жағын көру үшін басыңыз` |
| 39 | L | app/js/i18n.js | key k1 | "жатқа еске түсіру" odd (жатқа = by heart) | `Күн сайын: сөздерді жадыдан еске түсіріңіз.` |
| 40 | L | app/js/i18n.js | key selfTalk | "Өз-өзіңмен" not a standard form; mixes сен with the UI сіз | `Өзіңізбен өзіңіз` |
| 41 | L | app/js/i18n.js | key pt3 | "бір түзетерді" unclear | `Әрқайсысы бір жетістікті және түзететін бір нәрсені айтады.` |
| 42 | L | app/js/i18n.js | key freezeNote | "күн қалдыру" unclear | `Аптасына бір күнді жіберіп алсаңыз, серия үзілмейді.` |
| 43 | L | app/js/i18n.js | keys recoOffline, recoNone, recoFail, record | "Жазу" means both write and record | `Дыбыс жазғышты пайдаланыңыз` (recoOffline, recoNone); record: `Жазып алу` |
| 44 | L | app/js/i18n.js | keys ch_uk, ch_us, ch_clear | adjectives missing | `Британдық`, `Америкалық`, `Анық әйел дауысы` |
| 45 | L | app/js/i18n.js | key ch_fawn | "марал" is a specific species; fawn is a young deer | `Мультфильмдегі бұғы лағы` |
| 46 | L | app/js/i18n.js | keys resetAsk vs sure; levelTest vs pr_test; me/openProg | inconsistent терминдер: жою/өшіру, сынағы/тесті, Нәтиже/Прогресс | `resetAsk: Барлық нәтиже өшірілсін бе?` (same as sure); `levelTest: Деңгей тесті`; `openProg: Нәтиже` |
| 47 | L | app/js/i18n.js | key speakFree | "Сөзді мәтінге" unclear | `Сөйлеуді мәтінге айналдыру` |
| 48 | L | app/js/extras.js | tasks "voice" | standard term is дауыстық хабарлама | `Досыңызға ағылшынша 1 минуттық дауыстық хабарлама жіберіңіз.` |
| 49 | L | app/js/extras.js | talkTr A2 item 2, C1 item 5, startersTr B1 item 2 | "Демалыста" for weekend; privacy calque; "біраздан бері" for "давно" | `Осы демалыс күндері не істемекшісіз?`; `Жеке өмірді құпия сақтау әлі мүмкін бе?`; `Мен баяғыдан бері ...` |
| 50 | L | app/js/extras.js | rude.retry[1] | "Кек қайтарамыз ба?" too strong for "Rematch?" | `Бірінші раунд грамматикада кетті. Реванш алайық па?` |
| 51 | L | app/js/packs.js | health "fever", "dizzy"; job pack title; cafe pack | "қызу" is heat; "басы айналу" is a noun phrase; bare "Сұхбат" | fever `қызба`; dizzy `басым айналып тұр`; job title `Жұмысқа сұхбат` |
| 52 | L | content/a1.txt | titles/K lines 161, 164 ("предлогтары") | "предлог" is a Russian calque; Kazakh grammar uses "көмекші сөздер/септеулік" (accepted in ELT, keep consistent) | `in, on, at көмекші сөздері` (optional) |

## Counts
Total rows 52: High 6 (covering 18 string occurrences), Medium 18, Low 28.
Positive notes: letters ә ғ қ ң ө ұ ү һ і are used correctly throughout (no Russian-letter lookalikes found), case endings and possessives are almost always right, grammar terms (етістік, зат есім, сын есім, шақ, ырықсыз етіс, болымды/болымсыз, шырай) are standard.
