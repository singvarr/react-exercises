# React

Навчальний застосунок: 7 сторінок (state і контрольований input, props vs state, context,
context vs state, що викликає ре-рендер, правильне оновлення state, batching).
На кожній сторінці є пояснення і вправа.

## Запуск

```bash
npm install
npm run dev
```

Відкрий адресу, яку покаже Vite (зазвичай http://localhost:5173).

## Де вправи

`src/lessons/<урок>/<тема>/Exercise.tsx` — редагуй ці файли, сторінка оновиться автоматично.

## Вибір уроку

Поточний урок задається змінною `VITE_LESSON` у файлі `.env` (назва папки в `src/lessons`):

```
VITE_LESSON=react-dataflow
```

Щоб тимчасово відкрити інший урок, не змінюючи `.env`, створи `.env.local` з потрібним значенням.
Після зміни `.env` перезапусти `npm run dev`.
