# Задание для ИИ, который публикует проект
1. Сначала внедри дизайн по `DESIGN_BRIEF.md`.
2. Запусти `python3 tools/build.py`, `node --test tests/core.test.js`, `python3 -I tests/e2e.py app`. Всё должно проходить.
3. Создай репозиторий `englishka`, ветка `main`, загрузи всё содержимое папки (включая `.github`).
4. Settings -> Pages -> Source: Deploy from a branch, main, / (root) (this is what is set now; the root index.html redirects to app/).
5. Дождись зелёного workflow "Test" и открой адрес Pages (https).
6. Проверь на реальных iPhone и Android:
   - iPhone: Safari -> Поделиться -> На экран "Домой". Android: Chrome -> меню -> Установить приложение.
   - открыть с иконки, затем включить авиарежим и открыть снова
   - работает кнопка "Слушать" (офлайн нужен установленный английский голос)
   - работает запись голоса
   - сохранить прогресс в файл и загрузить обратно
7. Не добавляй сервер, аккаунты, аналитику и внешние CDN: приложение должно работать офлайн.
