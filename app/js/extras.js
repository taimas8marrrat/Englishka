/* Writing prompts, speaking cards, daily tasks and habits. */
// phrases of the three modes and level examples: [en, ru, kk]; cando: [who en, ru, kk, what en, ru, kk]
window.EXTRAS_MODES = {
  tones: {
    normal: {},
    calm: {
      start: ['No rush. One card is already a start.', 'Без спешки. Одна карточка уже начало.', 'Асықпаңыз. Бір карточканың өзі бастама.'],
      back: ['Good to see you again. We simply continue.', 'Хорошо, что вы вернулись. Просто продолжаем.', 'Қайта келгеніңіз жақсы. Жай ғана жалғастырамыз.'],
      today: ['You have already done something today. That is good.', 'Сегодня вы уже позанимались. Это хорошо.', 'Бүгін айналысып үлгердіңіз. Бұл жақсы.'],
      go: ['A calm step every day works.', 'Спокойный шаг каждый день работает.', 'Күн сайынғы сабырлы қадам нәтиже береді.'],
      right: ['Yes, exactly.', 'Да, всё верно.', 'Иә, дәл солай.'],
      wrong: ['A mistake shows what to learn next.', 'Ошибка показывает, что повторить.', 'Қате нені қайталау керегін көрсетеді.'],
      passed: ['Well done. You earned it.', 'Отлично. Это ваша заслуга.', 'Жарайсыз. Бұл сіздің еңбегіңіз.'],
      retry: ['Read the rule once more, without hurry.', 'Перечитайте правило спокойно и попробуйте ещё.', 'Ережені асықпай тағы оқып шығыңыз.'],
      done: ['A good day. Now rest.', 'Хороший день. Теперь отдыхайте.', 'Жақсы күн болды. Енді демалыңыз.']
    },
    rude: {
      start: ['So, are we learning or just looking at the buttons?', 'Ну что, учимся или любуемся кнопками?', 'Ал, оқимыз ба, әлде батырмаларды тамашалаймыз ба?'],
      back: ['Look who is back. The words missed you. Barely.', 'Смотрите, кто вернулся. Слова почти соскучились.', 'Кім келді десеңші. Сөздер сағынып қала жаздады.'],
      today: ['Already studied today? Who are you and what did you do with yourself?', 'Уже позанимались? Кто вы и куда дели прежнего себя?', 'Бүгін оқып қойдыңыз ба? Бұрынғы сіз қайда?'],
      go: ['The sofa can wait. The verbs cannot.', 'Диван подождёт. Глаголы нет.', 'Диван күте тұрады. Етістіктер күтпейді.'],
      right: ['Damn, you are good.', 'Чёрт побери, красиво!', 'Мәссаған, керемет!'],
      wrong: ['Nope. The verb is crying quietly.', 'Мимо. Где-то тихо плачет один глагол.', 'Тимеді. Бір етістік жылап отыр.'],
      passed: ['Show-off. Keep going.', 'Ну ты и выпендрёжник. Продолжай.', 'Мақтаншақ екенсіз! Жалғастыра беріңіз.'],
      retry: ['The rule is right there. It does not bite.', 'Правило вон там. Оно не кусается.', 'Ереже анау тұр. Тістемейді.'],
      done: ['Damn, you are on fire with this streak!', 'Чёрт тебя побери, как ты крут в этой серии!', 'Пай-пай, бұл серияда тіпті мықтысың!']
    }
  },
  cando: {
    A1: ['the tourist who does not get lost', 'турист, который не теряется', 'адаспайтын турист', 'introduce yourself and ask where the metro is.', 'представиться и спросить, где метро.', 'өзін таныстырып, метро қайда екенін сұрай алады.'],
    A2: ['the passenger who chats with the driver', 'пассажир, который болтает с таксистом', 'таксистпен әңгімелесетін жолаушы', 'explain the way to a taxi driver and buy what you need.', 'объяснить таксисту дорогу и купить нужное.', 'таксистке жолды түсіндіріп, керегін сатып ала алады.'],
    B1: ['the traveller without a translator', 'путешественник без переводчика', 'аудармашысыз саяхатшы', 'solve problems on a trip and tell a story about yourself.', 'решать проблемы в поездке и рассказать историю о себе.', 'сапардағы мәселелерді шешіп, өзі туралы әңгімелей алады.'],
    B2: ['the speaker the rector listens to', 'докладчик, которого слушает ректор', 'ректор тыңдайтын баяндамашы', 'give a talk at university and answer questions.', 'выступить с презентацией в университете и ответить на вопросы.', 'университетте презентация жасап, сұрақтарға жауап бере алады.'],
    C1: ['the colleague in an international team', 'свой человек в международной команде', 'халықаралық командадағы әріптес', 'argue your point in a work meeting and catch the subtext.', 'отстоять позицию на рабочей встрече и понять подтекст.', 'жұмыс жиналысында пікірін дәлелдеп, астарлы ойды түсіне алады.'],
    C2: ['the one who jokes in English', 'тот, кто шутит по-английски', 'ағылшынша әзілдей алатын адам', 'follow almost anything and express fine shades of meaning.', 'понимать почти всё и передавать тонкие оттенки смысла.', 'бәрін дерлік түсініп, мағынаның нәзік реңктерін жеткізе алады.']
  }
};
window.EXTRAS = {
  writing: {
    A1: ['Write about yourself and your family.', 'Describe your room.', 'Write about your normal day.', 'Write a short message to invite a friend.'],
    A2: ['Describe your last weekend.', 'Write about your plans for next month.', 'Compare life in a city and in a village.', 'Write advice to a friend who cannot sleep.'],
    B1: ['Describe a decision that changed your life.', 'Write an email to complain about a late order.', 'What would you do with a free year?', 'Should students use phones in class? Give your opinion.'],
    B2: ['Argue for or against working from home.', 'Write a report on a problem in your town with solutions.', 'Tell a story that begins: I should have listened.', 'Review a film or book for an online magazine.'],
    C1: ['To what extent should social media be regulated?', 'Write a formal proposal to improve your college.', 'Summarise a debate and give your own position.', 'Describe how your attitude to failure has changed.'],
    C2: ['Is expertise losing its authority? Argue your view.', 'Write an editorial on progress and its costs.', 'Persuade a sceptic that languages are worth learning.', 'Rewrite a simple news item in three different registers.']
  },
  talk: {
    A1: ['What is your name and where are you from?', 'What do you do every morning?', 'What food do you like?', 'Who is in your family?', 'What can you see now?', 'What is your favourite place?'],
    A2: ['What did you do yesterday?', 'What are you going to do this weekend?', 'Have you ever travelled alone?', 'Which is better, summer or winter?', 'What should a visitor see in your city?', 'What did you use to do as a child?'],
    B1: ['What would you change about your studies?', 'Tell me about a mistake you learned from.', 'What have you been working on lately?', 'If you could move anywhere, where would you go?', 'What habit would you like to stop?', 'What do you wish you could do well?'],
    B2: ['What decision do you sometimes regret?', 'Is technology making us lazier?', 'What makes a good friend or colleague?', 'What would your life be like if you had chosen another path?', 'Which rule would you change, and why?', 'What news has surprised you recently?'],
    C1: ['When is it right to break a promise?', 'What do people misunderstand about your generation?', 'Not only money motivates people. What else does?', 'How has your idea of success changed?', 'Is privacy still possible?', 'What would you defend even if it were unpopular?'],
    C2: ['Can a language shape the way we think?', 'Where does confidence end and arrogance begin?', 'What is lost when everything becomes convenient?', 'Make the best case for a view you reject.', 'What question has no honest short answer?', 'How should we judge people from the past?']
  },
  // [id, en, ru, kk]
  habits: [
    ['phone', 'Set your phone language to English', 'Переключить язык телефона на английский', 'Телефон тілін ағылшынға ауыстыру'],
    ['feed', 'Follow three English channels', 'Подписаться на 3 канала на английском', 'Ағылшынша 3 арнаға жазылу'],
    ['search', 'Search the internet in English', 'Искать в интернете на английском', 'Интернеттен ағылшынша іздеу'],
    ['subs', 'Watch videos with English subtitles', 'Смотреть видео с английскими субтитрами', 'Бейнені ағылшын субтитрімен көру'],
    ['time', 'Choose a fixed study time', 'Выбрать постоянное время занятий', 'Сабақтың тұрақты уақытын таңдау'],
    ['partner', 'Find a speaking partner', 'Найти партнёра для разговора', 'Сөйлесетін серіктес табу']
  ],
  tasks: [
    ['mirror', 'Talk to yourself in front of a mirror for 3 minutes about your day.', '3 минуты расскажите себе перед зеркалом о своём дне.', 'Айна алдында 3 минут өз күніңіз туралы айтыңыз.'],
    ['label', 'Name 15 things around you in English.', 'Назовите по-английски 15 предметов вокруг.', 'Айналаңыздағы 15 затты ағылшынша атаңыз.'],
    ['diary', 'Write 5 sentences about today.', 'Напишите 5 предложений о сегодняшнем дне.', 'Бүгінгі күн туралы 5 сөйлем жазыңыз.'],
    ['voice', 'Send a friend a one-minute voice message in English.', 'Отправьте другу голосовое на английском на 1 минуту.', 'Досыңызға ағылшынша 1 минуттық дауыс хабарламасын жіберіңіз.'],
    ['one', 'Have a 10-minute 1:1 talk only in English.', 'Поговорите 1:1 только на английском 10 минут.', 'Тек ағылшынша 10 минут 1:1 сөйлесіңіз.'],
    ['think', 'For 5 minutes, think in English: describe what you are doing.', '5 минут думайте по-английски: описывайте свои действия.', '5 минут ағылшынша ойланыңыз: не істеп жатқаныңызды сипаттаңыз.'],
    ['shadow', 'Shadow a 2-minute video three times.', 'Повторите за 2-минутным видео 3 раза.', '2 минуттық бейненің соңынан 3 рет қайталаңыз.'],
    ['list', 'Write your to-do list in English.', 'Составьте список дел на английском.', 'Істер тізімін ағылшынша жазыңыз.'],
    ['explain', 'Explain something you know well to an imaginary student.', 'Объясните то, что хорошо знаете, воображаемому ученику.', 'Жақсы білетін нәрсеңізді қиялдағы оқушыға түсіндіріңіз.'],
    ['ask', 'Ask someone three questions in English.', 'Задайте кому-нибудь 3 вопроса на английском.', 'Біреуге ағылшынша 3 сұрақ қойыңыз.'],
    ['news', 'Read one news story and retell it aloud.', 'Прочитайте новость и перескажите вслух.', 'Бір жаңалықты оқып, дауыстап айтып беріңіз.'],
    ['nophone', 'Study 20 minutes with your phone notifications off.', '20 минут занимайтесь с выключенными уведомлениями.', 'Хабарландыруды өшіріп, 20 минут оқыңыз.'],
    ['teach', 'Teach a friend one rule you learned.', 'Объясните другу одно выученное правило.', 'Досыңызға бір ережені үйретіңіз.'],
    ['replay', 'Record the same one-minute talk twice and compare.', 'Дважды запишите один и тот же минутный рассказ и сравните.', 'Бір минуттық әңгімені екі рет жазып, салыстырыңыз.']
  ],
  // [ru, kk] for the speaking studio, same order as talk and the sentence starters
  talkTr: {"A1": [["Как вас зовут и откуда вы?", "Атыңыз кім және қайдансыз?"], ["Что вы делаете каждое утро?", "Күнде таңертең не істейсіз?"], ["Какую еду вы любите?", "Қандай тағамды ұнатасыз?"], ["Кто есть в вашей семье?", "Отбасыңызда кімдер бар?"], ["Что вы сейчас видите?", "Қазір не көріп тұрсыз?"], ["Какое у вас любимое место?", "Сүйікті жеріңіз қайсы?"]], "A2": [["Что вы делали вчера?", "Кеше не істедіңіз?"], ["Что вы собираетесь делать в выходные?", "Демалыста не істемекшісіз?"], ["Вы когда-нибудь путешествовали одни?", "Жалғыз саяхаттап көрдіңіз бе?"], ["Что лучше: лето или зима?", "Жаз жақсы ма, қыс жақсы ма?"], ["Что стоит увидеть гостю в вашем городе?", "Қалаңызда қонақ нені көруі керек?"], ["Чем вы обычно занимались в детстве?", "Бала кезде немен айналысатынсыз?"]], "B1": [["Что бы вы изменили в своей учёбе?", "Оқуыңызда нені өзгертер едіңіз?"], ["Расскажите об ошибке, которая вас чему-то научила.", "Сабақ болған қатеңіз туралы айтыңыз."], ["Над чем вы работаете в последнее время?", "Соңғы кезде немен айналысып жүрсіз?"], ["Если бы можно было переехать куда угодно, куда бы вы поехали?", "Кез келген жерге көшуге болса, қайда барар едіңіз?"], ["От какой привычки вы хотели бы избавиться?", "Қандай әдеттен арылғыңыз келеді?"], ["Что бы вы хотели уметь делать хорошо?", "Нені жақсы істей алғыңыз келеді?"]], "B2": [["О каком решении вы иногда жалеете?", "Қандай шешіміңізге кейде өкінесіз?"], ["Делают ли технологии нас ленивее?", "Технология бізді жалқау ете ме?"], ["Каким должен быть хороший друг или коллега?", "Жақсы дос не әріптес қандай болады?"], ["Какой была бы ваша жизнь, выбери вы другой путь?", "Басқа жолды таңдасаңыз, өміріңіз қандай болар еді?"], ["Какое правило вы бы изменили и почему?", "Қай ережені өзгертер едіңіз және неге?"], ["Какая новость вас недавно удивила?", "Жақында қандай жаңалық таңғалдырды?"]], "C1": [["Когда можно нарушить обещание?", "Уәдені қашан бұзуға болады?"], ["Что люди неправильно понимают о вашем поколении?", "Адамдар сіздің буын туралы нені қате түсінеді?"], ["Людей мотивируют не только деньги. Что ещё?", "Адамды тек ақша ынталандырмайды. Тағы не?"], ["Как изменилось ваше представление об успехе?", "Табыс туралы түсінігіңіз қалай өзгерді?"], ["Возможна ли ещё личная тайна?", "Жеке өмірдің құпиясы әлі мүмкін бе?"], ["Что бы вы защищали, даже если это непопулярно?", "Танымал болмаса да нені қорғар едіңіз?"]], "C2": [["Может ли язык влиять на то, как мы думаем?", "Тіл ойлау тәсілімізге әсер ете ме?"], ["Где кончается уверенность и начинается высокомерие?", "Сенімділік қай жерде бітіп, тәкаппарлық басталады?"], ["Что мы теряем, когда всё становится удобным?", "Бәрі ыңғайлы болғанда не жоғалады?"], ["Приведите лучшие доводы за взгляд, который вы отвергаете.", "Өзіңіз қабылдамайтын көзқарасты барынша дәлелдеңіз."], ["На какой вопрос нельзя честно ответить коротко?", "Қай сұраққа адал түрде қысқа жауап беруге болмайды?"], ["Как нам судить людей из прошлого?", "Өткен заман адамдарын қалай бағалауымыз керек?"]]},
  startersTr: {"A1": [["Я ...", "Мен ..."], ["Мне нравится ...", "Маған ... ұнайды"], ["У меня есть ...", "Менде ... бар"], ["Утром я ...", "Таңертең мен ..."]], "A2": [["Вчера я ...", "Кеше мен ..."], ["Я собираюсь ...", "Мен ... -мақшымын"], ["Я думаю, это ...", "Менің ойымша, бұл ..."], ["потому что ...", "өйткені ..."]], "B1": [["По моему мнению ...", "Менің пікірімше ..."], ["Я уже давно ...", "Мен біраздан бері ..."], ["Если бы я мог ...", "Егер мен ... алсам"], ["Главная причина в том, что ...", "Басты себебі ..."]], "B2": [["С одной стороны ...", "Бір жағынан ..."], ["Я имею в виду ...", "Айтайын дегенім ..."], ["Я бы ...", "Мен ... едім"], ["Это зависит от ...", "Бұл ... байланысты"]], "C1": [["Можно утверждать, что ...", "... деп айтуға болады"], ["Не только ..., но и ...", "... ғана емес, сонымен қатар ..."], ["Тем не менее ...", "Дегенмен ..."], ["Другими словами ...", "Басқаша айтқанда ..."]], "C2": [["Хоть я и согласен, ...", "Келіссем де, ..."], ["В конечном счёте всё сводится к ...", "Түптеп келгенде бәрі ... тіреледі"], ["Как бы то ни было ...", "Қалай болғанда да ..."], ["Мне было бы трудно ...", "Маған ... қиын болар еді"]]}
};
Object.assign(window.EXTRAS, window.EXTRAS_MODES);
