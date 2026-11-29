# TaskFlow

Трекер задач, в будущем перерастёт в Канбан-доску.

## Стек

**Frontend:**
- Vite
- React (TypeScript)

**Backend:**
- NestJS (в будущем)

## Тестирование
В проекте настроены Unit-тесты (Jest) и E2E-тесты (Playwright).

- **Unit-тесты:** проверяют отдельные функции (`src/utils/taskUtils.ts`) и запросы к API (`src/api/task.ts`).
- **E2E-тесты:** запускают браузер и проверяют работу интерфейса (поиск и фильтрация задач).

## Запуск:
### Проекта
```bash
npm install
npm run dev
```
### Unit тестов
```bash
npm run test
```
### E2E тестов
```bash
npx playwright install
npm run test:e2e
```