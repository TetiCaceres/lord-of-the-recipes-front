# Правила роботи з Git

## Гілки

Створюємо від `dev`: `feature/FE-03-homepage`, `fix/<опис>`. Прямих push у `main` і `dev` немає.

## Коміти

Формат: `тип(область): опис`

- `feat(frontend): add recipe card`
- `fix(frontend): fix modal close on Escape`
- `chore: update eslint config`

## Pull Request

1. Перед PR: `git pull origin dev` і розв'яжіть конфлікти у своїй гілці.
2. PR у `dev`, назва за форматом коміту, прикріпіть картку Trello.
3. Мінімум 1 approve, CI зелений.
4. Після merge видаліть свою гілку.

## Іменування

- змінні та функції: camelCase
- компоненти та класи: PascalCase (у коді)
- константи: UPPER_SNAKE_CASE
- файли й папки: тільки англійські літери, без великих літер і пробілів
- типи імпортуємо через `import type`
- без `console.log`

## Структура

- сторінки: `src/pages/<назва>/<назва>-page.tsx`, підключаємо в `App.tsx` через `lazy`
- компоненти: `src/components/<назва>/<назва>.tsx`
- Redux: `src/redux`, запити до API: `src/services`
