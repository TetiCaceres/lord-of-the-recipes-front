# Lord of the Recipes: Frontend

## Про проєкт

Веб-застосунок із рецептами «Foodies»: пошук за категорією, інгредієнтом і регіоном, власні та
улюблені рецепти, підписки на інших користувачів. Це клієнтська частина фінального командного
проєкту курсів React + Node.js (GoIT). Бекенд знаходиться в окремому репозиторії:
[Foodies-final-project](https://github.com/TetiCaceres/Foodies-final-project).

## Технології

React, TypeScript, Vite, Redux Toolkit, React Router, Formik + Yup, Axios, react-hot-toast

## Запуск локально

Потрібно: Node.js 20.19+, запущений бекенд (див.
[README бекенду](https://github.com/TetiCaceres/Foodies-final-project#readme)).

```bash
git clone https://github.com/TetiCaceres/lord-of-the-recipes-front.git
cd lord-of-the-recipes-front
git checkout dev

npm install
cp .env.template .env      # за потреби змініть адресу API
npm run dev                # http://localhost:5173
```

## Команди

| Команда             | Що робить                  |
| ------------------- | -------------------------- |
| `npm run dev`       | запуск у режимі розробки   |
| `npm run build`     | збірка для продакшену      |
| `npm run lint`      | перевірка ESLint           |
| `npm run typecheck` | перевірка типів TypeScript |
| `npm run format`    | форматування Prettier      |

## Змінні оточення

Шаблон: `.env.template`. Справжній `.env` не комітимо.

## Робота з Git

Див. [CONTRIBUTING.md](CONTRIBUTING.md).

## Посилання

- Репозиторій бекенду: [Foodies-final-project](https://github.com/TetiCaceres/Foodies-final-project)
- Frontend (GitHub Pages): _буде після деплою_
- Backend / Swagger: _буде після деплою_

## Команда

- _додайте імена учасників_
