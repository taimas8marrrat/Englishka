/* Real-life situations. Each item: en|definition|ru|kk. Learned items drive the "real life" metrics. */
window.PACKS = (() => {
  const raw = {
    shop: ['Supermarket', 'Супермаркет', 'Супермаркет', `bread|food baked from flour|хлеб|нан
milk|white drink from cows|молоко|сүт
eggs|hens lay them|яйца|жұмыртқа
cheese|solid food made from milk|сыр|ірімшік
butter|yellow fat spread on bread|сливочное масло|сары май
chicken|meat from a common bird|курица|тауық еті
beef|meat from a cow|говядина|сиыр еті
rice|small white grains|рис|күріш
flour|powder for baking|мука|ұн
sugar|sweet white powder|сахар|қант
salt|white seasoning|соль|тұз
oil|liquid used for frying|растительное масло|өсімдік майы
apples|round red or green fruit|яблоки|алма
potatoes|brown vegetables from the ground|картофель|картоп
onions|vegetables that make you cry|лук|пияз
tomatoes|soft red salad vegetables|помидоры|қызанақ
water|clear drink|вода|су
juice|drink from fruit|сок|шырын
receipt|paper that shows what you paid|чек|чек
change|money returned to you|сдача|қайтарым ақша
basket|small container you carry while shopping|корзина|себет
trolley|cart with wheels for shopping|тележка|арба
aisle|passage between shelves|ряд между полками|сөрелер арасы
checkout|place where you pay|касса|касса
discount|lower price|скидка|жеңілдік
expiry date|last day food is good|срок годности|жарамдылық мерзімі
Where can I find the milk?|asking where a product is|Где найти молоко?|Сүтті қайдан табамын?
How much is this?|asking the price|Сколько это стоит?|Бұл қанша тұрады?
Do you take cards?|asking about payment|Карты принимаете?|Картамен төлеуге бола ма?
Could I have a bag, please?|asking for a bag|Можно пакет, пожалуйста?|Пакет бере аласыз ба?`],
    cafe: ['Cafe and restaurant', 'Кафе и ресторан', 'Кафе және мейрамхана', `menu|list of food you can order|меню|ас мәзірі
bill|paper with the total to pay|счёт|шот
tip|extra money for good service|чаевые|шайпұл
starter|small first course|закуска|тіскебасар
main course|biggest dish of a meal|основное блюдо|негізгі тағам
dessert|sweet food at the end|десерт|тәтті тағам
takeaway|food to eat elsewhere|с собой|өзімен алып кетуге
allergy|bad reaction to some food|аллергия|аллергия
spicy|hot in taste|острый|ащы
booking|a reserved table|бронь|брондау
I would like a coffee, please.|ordering a drink|Мне кофе, пожалуйста.|Маған кофе беріңізші.
Can we have the bill?|asking to pay|Можно счёт?|Шотты әкеле аласыз ба?
Does it contain nuts?|checking ingredients|Там есть орехи?|Ішінде жаңғақ бар ма?
This is not what I ordered.|reporting a wrong dish|Это не то, что я заказывал.|Мен бұған тапсырыс бермедім.
A table for two, please.|asking for seats|Столик на двоих, пожалуйста.|Екі адамдық үстел беріңізші.`],
    travel: ['Airport and travel', 'Аэропорт и поездки', 'Әуежай және сапар', `boarding pass|ticket to get on a plane|посадочный талон|отырғызу талоны
gate|door to the plane|выход на посадку|отырғызу қақпасы
luggage|bags for a journey|багаж|жүк
delay|a later time than planned|задержка|кешігу
customs|place where bags are checked at a border|таможня|кеден
departure|leaving|вылет|ұшу
arrival|reaching a place|прилёт|келу (ұшып келу)
platform|where you wait for a train|платформа|перрон
single ticket|ticket one way|билет в одну сторону|бір бағытқа билет
return ticket|ticket there and back|билет туда и обратно|барып-қайтатын билет
Where is gate five?|asking the way to the plane|Где выход номер пять?|Бесінші қақпа қайда?
My bag is missing.|reporting lost luggage|Мой багаж пропал.|Сөмкем жоғалып кетті.
Is this seat taken?|asking to sit|Здесь свободно?|Бұл орын бос па?
How do I get to the centre?|asking directions|Как добраться до центра?|Орталыққа қалай жетемін?
I have nothing to declare.|answering at customs|Мне нечего декларировать.|Декларациялайтын ештеңем жоқ.`],
    health: ['Doctor and pharmacy', 'Врач и аптека', 'Дәрігер және дәріхана', `headache|pain in the head|головная боль|бас ауруы
fever|high body temperature|температура, жар|қызба
cough|sudden noisy breath from the throat|кашель|жөтел
sore throat|pain when you swallow|боль в горле|тамақ ауруы
prescription|doctor's note for medicine|рецепт на лекарство|дәрі рецепті
painkiller|medicine against pain|обезболивающее|ауырсынуды басатын дәрі
appointment|agreed time to see someone|запись на приём|қабылдауға жазылу
insurance|protection that pays costs|страховка|сақтандыру
emergency|sudden serious situation|экстренный случай|шұғыл жағдай
dizzy|feeling that everything turns|кружится голова|басым айналып тұр
I feel sick.|saying you may vomit|Меня тошнит.|Жүрегім айнып тұр.
It hurts here.|showing where the pain is|Болит здесь.|Осы жерім ауырады.
I am allergic to penicillin.|warning about a medicine|У меня аллергия на пенициллин.|Пенициллинге аллергиям бар.
How often should I take it?|asking about a dose|Как часто принимать?|Күніне неше рет ішуім керек?
Please call an ambulance.|asking for urgent help|Вызовите скорую, пожалуйста.|Жедел жәрдем шақырыңызшы.`],
    bank: ['Bank and money', 'Банк и деньги', 'Банк және ақша', `account|place where the bank keeps your money|счёт|шот
card|plastic used to pay|карта|карта
cash|coins and notes|наличные|қолма-қол ақша
ATM|machine that gives cash|банкомат|банкомат
transfer|sending money to another account|перевод|аударым
fee|price for a service|комиссия|комиссия
balance|how much money you have|остаток|қалдық
deposit|money you put in|вклад|салым
exchange rate|price of one currency in another|курс валют|валюта бағамы
PIN code|secret number of a card|ПИН-код|ПИН-код
I would like to open an account.|asking for a new account|Я хочу открыть счёт.|Шот ашқым келеді.
My card does not work.|reporting a problem|Моя карта не работает.|Картам жұмыс істемей тұр.
Please block my card.|stopping a lost card|Заблокируйте мою карту, пожалуйста.|Картамды бұғаттаңызшы.
Is there a fee?|asking about charges|Есть комиссия?|Комиссия бар ма?
Where is the nearest ATM?|looking for cash|Где ближайший банкомат?|Ең жақын банкомат қайда?`],
    taxi: ['Taxi and city transport', 'Такси и транспорт', 'Такси және көлік', `driver|person who drives|водитель|жүргізуші
fare|price of a ride|стоимость проезда|жол ақысы
address|where a place is|адрес|мекенжай
traffic jam|many cars that cannot move|пробка|кептеліс
crossroads|where two roads meet|перекрёсток|қиылыс
bus stop|place where a bus waits|остановка|аялдама
underground|trains below the city|метро|метро
seat belt|strap that keeps you safe|ремень безопасности|қауіпсіздік белдігі
turn left|go to the left side|поверните налево|солға бұрылыңыз
turn right|go to the right side|поверните направо|оңға бұрылыңыз
Take me to this address, please.|giving the destination|Отвезите меня по этому адресу.|Мені осы мекенжайға апарыңызшы.
How long will it take?|asking about time|Сколько времени это займёт?|Қанша уақыт кетеді?
Stop here, please.|asking to stop|Остановите здесь, пожалуйста.|Осы жерге тоқтатыңызшы.
I am in a hurry.|saying you have little time|Я спешу.|Асығып тұрмын.
Can I pay by card?|asking about payment|Можно оплатить картой?|Картамен төлеуге бола ма?`],
    rent: ['Renting a home', 'Аренда жилья', 'Үй жалдау', `rent|money paid every month for a home|арендная плата|жалдау ақысы
landlord|owner who rents out a home|арендодатель|үй иесі
tenant|person who rents a home|арендатор|жалдаушы
deposit for damage|money kept in case of damage|залог|кепіл ақы
contract|written agreement|договор|келісімшарт
utilities|water, electricity and heating|коммунальные услуги|коммуналдық қызметтер
furnished|with furniture|с мебелью|жиһазы бар
neighbour|person who lives near you|сосед|көрші
heating|system that keeps a home warm|отопление|жылыту
repair|fixing something broken|ремонт|жөндеу
Is the flat still available?|asking about an advert|Квартира ещё свободна?|Пәтер әлі бос па?
Are bills included?|asking what the price covers|Коммуналка включена?|Коммуналдық төлем кіре ме?
Can I see the room?|asking for a visit|Можно посмотреть комнату?|Бөлмені көруге бола ма?
The shower is broken.|reporting a problem|Душ сломан.|Душ бұзылып қалды.
How much is the deposit?|asking about the sum held|Сколько составляет залог?|Кепіл ақы қанша?`],
    study: ['Study', 'Учёба', 'Оқу', `lecture|talk to a large class|лекция|дәріс
assignment|work given to students|задание|тапсырма
grade|mark for your work|оценка|баға
scholarship|money that supports study|стипендия|шәкіртақы
timetable|list of class times|расписание|сабақ кестесі
tuition|money paid for teaching|плата за обучение|оқу ақысы
library|place with books|библиотека|кітапхана
research|careful study of a subject|исследование|зерттеу
graduate|to finish a course of study|окончить учёбу|оқуды бітіру
exam|test of knowledge|экзамен|емтихан
Could you explain that again?|asking for help|Объясните ещё раз, пожалуйста.|Тағы бір рет түсіндіріп бересіз бе?
When is the deadline?|asking about the last date|Когда срок сдачи?|Тапсыру мерзімі қашан?
I missed the class.|saying you were absent|Меня не было на занятии.|Сабақты жіберіп алдым.
Can I have more time?|asking for an extension|Можно ещё немного времени?|Тағы уақыт бере аласыз ба?
How do I apply?|asking about joining|Как подать заявку?|Қалай өтініш беремін?`],
    job: ['Job interview', 'Собеседование', 'Жұмысқа сұхбат', `CV|document about your experience|резюме|түйіндеме
salary|money paid for a job|зарплата|жалақы
deadline|latest time to finish|срок сдачи|соңғы мерзім
skills|things you can do well|навыки|дағдылар
experience|what you have done before|опыт|тәжірибе
remote work|working away from the office|удалённая работа|қашықтан жұмыс
strength|something you are good at|сильная сторона|күшті жақ
weakness|something you need to improve|слабая сторона|әлсіз жақ
team|people who work together|команда|топ
probation|trial period in a new job|испытательный срок|сынақ мерзімі
Tell me about yourself.|a common first question|Расскажите о себе.|Өзіңіз туралы айтыңыз.
I am a quick learner.|saying you learn fast|Я быстро учусь.|Мен тез үйренемін.
When can you start?|asking about the first day|Когда можете начать?|Қашан бастай аласыз?
Could you repeat the question?|asking to hear it again|Повторите вопрос, пожалуйста.|Сұрақты қайталап жіберіңізші.
What would my duties be?|asking about tasks|Какие будут обязанности?|Міндеттерім қандай болады?`]
  };
  return Object.entries(raw).map(([id, [en, ru, kk, text]]) => ({
    id, en, ru, kk,
    items: text.split('\n').map((l, i) => { const [w, def, r, k] = l.split('|'); return { id: `p:${id}:${i}`, level: 'life', pack: id, w, def, ru: r, kk: k }; })
  }));
})();
