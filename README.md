<p align="center"><img src="docs/readme/banner.png" alt="Englishka: до своего балла IELTS по шагу в день" width="100%"></p>

<p align="center">
  <a href="https://taimas8marrrat.github.io/Englishka/"><img src="docs/readme/btn-site.png" alt="Открыть сайт" height="56"></a>
  &nbsp;
  <a href="https://github.com/taimas8marrrat/Englishka/releases/latest/download/Englishka.apk"><img src="docs/readme/btn-apk.png" alt="Скачать APK для Android" height="56"></a>
</p>

**Englishka** готовит к IELTS: от твоего уровня до целевого балла, по плану на каждый день. Бесплатно, офлайн, без аккаунта.

- **Тест уровня** по грамматике и аудированию, затем личный план под балл и дату экзамена.
- **Балл по 4 навыкам IELTS** и пробный экзамен короткими частями.
- **Офлайн**: 3 700+ записей голосов, 107 уроков, 2 800+ слов с интервальным повторением.
- **Ирбис-помощник** подсказывает следующий шаг; светлая и тёмная тема; русский, қазақша, English.

**Сайт:** https://taimas8marrrat.github.io/Englishka/ · **APK:** [все версии](https://github.com/taimas8marrrat/Englishka/releases)

<details><summary>Как установить APK</summary>

1. Скачай `Englishka.apk` (около 40 МБ, Android 10 и новее) и открой его.
2. Если телефон спросит, разреши браузеру устанавливать приложения. Это спрашивают о любом APK не из Google Play.
3. Готово: все уроки и голоса внутри, интернет не нужен. Новую версию ставь поверх старой, прогресс сохранится.

На iPhone APK не работает: открой сайт в Safari, «Поделиться», «На экран „Домой“».
</details>

<p align="center">
  <img src="docs/readme/intro.gif" alt="Интро при первом запуске" width="240">
  <img src="docs/readme/phone_light_plan_ru.png" alt="План на день, светлая тема" width="240">
  <img src="docs/readme/phone_dark_library_ru.png" alt="Библиотека, тёмная тема" width="240">
</p>
<p align="center">
  <img src="docs/readme/phone_light_reading_ru.png" alt="Чтение IELTS" width="240">
  <img src="docs/readme/phone_dark_plan_ru.png" alt="План на день, тёмная тема" width="240">
</p>
<p align="center"><img src="docs/readme/desktop_plan_ru.png" alt="План на компьютере" width="80%"></p>

<details><summary>С уровня B1 интерфейс на английском</summary>
<p align="center">
  <img src="docs/readme/phone_light_plan.png" alt="Plan, light theme" width="200">
  <img src="docs/readme/phone_light_reading.png" alt="IELTS Reading" width="200">
  <img src="docs/readme/phone_dark_plan.png" alt="Plan, dark theme" width="200">
  <img src="docs/readme/phone_dark_library.png" alt="Library, dark theme" width="200">
</p>
<p align="center"><img src="docs/readme/desktop_plan.png" alt="Plan on a computer" width="80%"></p>
</details>

## Запуск

    git clone https://github.com/taimas8marrrat/Englishka.git && cd Englishka
    python3 -m http.server -d app 8000
    # открыть http://localhost:8000

## Подробно

Офлайн-приложение (PWA) для изучения английского по принципу 80/20: курс A1-C2, интерфейс на русском, казахском и английском. С уровня B1 всё только на английском.

## Что внутри
- Цель IELTS: пользователь сам выбирает балл (4.5-9), срок, минуты в день и дни в неделю; от этого зависят этап подготовки, состав дня, уровень заданий и уроки
- Тест уровня A1-C2 (по 12 вопросов на уровень, порог 8 из 12), проверка аудирования, диагностика Reading, Writing, Speaking
- Нижнее меню: План, Аудирование, Чтение, Письмо, Говорение; сверху Библиотека, серия, Настройки
- Пробный IELTS короткими частями (15-25 минут на навык), результаты складываются в оценку
- 107 уроков, 2862 слова с повторением, 62 диалога, 70 текстов, 76 наборов чтения и аудирования A2-C1, задания по говорению и письму A2-C1
- Критерии IELTS для самооценки письма и говорения, копирование ответа для проверки ИИ
- Библиотека, карточки, разговорная студия, работа над ошибками, снежный барс Ирбис, XP и серия, резервная копия
- Работает офлайн, без сервера и аккаунтов

Документы для сборки и публикации: `docs/HANDOFF.md` (начни с него), `docs/DESIGN_BRIEF.md`, `docs/VOICE_TZ.md`, `docs/PUBLISH.md`, `docs/ANDROID.md`, `docs/audits/`.

## Как применён 80/20
- слова идут по частоте употребления внутри уровня
- самые нужные уроки помечены 80/20 и стоят первыми (отбор редакторский, не статистический)
- три главных действия дня: повторить слова, пройти урок, говорить вслух
- повторение с растущими интервалами и работа над ошибками

## Разделы
- Ядро 80/20: три ежедневных действия, ключевые темы и правила
- Показатели: навыки, активность, просадки (слабые темы, отставание от темпа, накопившиеся повторения)
- Тесты: тест уровня (можно пересдать), недельный контроль, тест слов, тест за уровень, история
- Мои ресурсы: ссылки и черновики (сайты, каналы, видео, тексты); попадают в резервную копию

## Ограничения первой версии
- Уровни B2-C2 заметно меньше по объёму, чем нужно для реального владения: это опора для грамматики и лексики, а не полный курс.
- Проверка письма находит только простые механические ошибки, смысл и большую часть грамматики не оценивает.
- Уведомлений нет: без сервера приложение не может напоминать о занятиях.
- В словаре отобранные слова, а не полные списки уровней.
- Уроков не хватит на 1-3 часа в день: значительная часть плана это повторение и живой английский вне приложения.
- Переводы на казахский и учебный контент не проверены носителем языка и преподавателем.
- Голоса синтезированы (Kokoro TTS), записи лежат в приложении. Распознавание речи работает там, где его даёт браузер.

## Установка на телефон
См. `docs/INSTALL.md`.

## Запуск
    python3 -m http.server -d app 8000     # открыть http://localhost:8000

## Изменение контента
Правьте файлы в `content/`, затем:

    pip install wordfreq
    python3 tools/build.py      # собирает app/data/*.json и обновляет версию офлайн-кэша
    node --test tests/core.test.js
    python3 -I tests/e2e.py app # нужен playwright

`build.py` нужно запускать и после изменения любого файла в `app/`, иначе установленные телефоны не получат обновление. Без `wordfreq` слова не сортируются по частоте.

## Источники
Уровни слов сверены с CEFR-J Wordlist Version 1.5, compiled by Yukio Tono, Tokyo University of Foreign Studies (https://github.com/openlanguageprofiles/olp-en-cefrj). Условия: бесплатно для исследований и коммерции при указании источника. Для C1-C2 использован Octanove Vocabulary Profile C1/C2 (https://github.com/openlanguageprofiles/olp-en-cefrj), лицензия CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/); слова отобраны, определения и примеры добавлены, списки `content/words_c1.txt` и `words_c2.txt` распространяются по той же лицензии. Отбор и порядок слов, переводы, определения, уроки и диалоги составлены для этого проекта с помощью ИИ.
