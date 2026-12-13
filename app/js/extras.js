/* Writing prompts, speaking cards, daily tasks and habits. */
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
  ]
};
