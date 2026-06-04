# Musician App — Курсовая работа

Веб-приложение для управления каталогом музыкантов.

## Стек технологий

- **Backend:** NestJS + TypeORM + SQLite
- **Frontend:** React + TypeScript
- **API:** REST (18 endpoint-ов)
- **Аутентификация:** JWT

## Структура проекта

```
├── musician-app-backend/   # NestJS сервер (порт 3000)
│   └── src/
│       ├── musicians/      # CRUD музыкантов
│       ├── genres/         # Жанры
│       ├── instruments/    # Инструменты
│       ├── albums/         # Альбомы
│       ├── events/         # События
│       ├── auth/           # Аутентификация (JWT)
│       └── activity-logs/  # Журнал действий
├── musician-app-frontend/  # React клиент (порт 3001)
│   └── src/
│       ├── components/     # UI компоненты
│       ├── pages/          # Страницы
│       ├── api/            # Сервис работы с API
│       └── styles/         # CSS стили
└── screenshots/            # Скриншоты интерфейса
```

## Запуск

### Backend
```bash
cd musician-app-backend
npm install
npm run start:dev
```
Сервер запустится на `http://localhost:3000`

### Frontend
```bash
cd musician-app-frontend
npm install
npm start
```
Клиент запустится на `http://localhost:3001`

## Автор

Мамонтов И.А. — Курсовая работа по КСП
