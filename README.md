# React Native & Expo — два приложения по статьям

Курс «Разработка мобильных приложений».  
Два приложения, сделанные по руководствам.

## Приложения

### app1 — Простая игра
Игра по мотивам статьи «Как создать простую игру на Expo, React Native и Redux».  
Тапай животных, но не убивай панд. Использован Redux для управления состоянием.

**Статья:** https://codeburst.io/how-i-created-a-simple-game-with-expo-react-native-redux-cf4f0580f7f3

### app2 — ToDo приложение
Простое приложение списка дел по мотивам статьи «Создаем ToDo приложение на React Native».

**Статья:** https://codeburst.io/todo-app-with-react-native-f889e97e398e

## Структура репозитория

P_project/

├── app1/               # Игра

├── app2/               # ToDo приложение

├── screenshots/        # Скриншоты приложений

└── README.md
Текст
## Что нужно установить

Перед запуском убедись, что установлено:

1. **Node.js** (LTS)  
   Скачать: https://nodejs.org

2. **Expo Go** (на телефоне или планшете)  
   - Android: Google Play  
   - iOS: App Store  

   Либо можно запускать в браузере без Expo Go.

## Как запустить

### app1 (игра)

```bash
cd app1
npm install
npx expo start
```
После запуска:

Отсканируй QR-код в приложении Expo Go
Или нажми w в терминале, чтобы открыть в браузере

### app2 (ToDo)
```bash
Bashcd app2
npm install
npx expo start
```
После запуска:

Отсканируй QR-код в приложении Expo Go
Или нажми w в терминале, чтобы открыть в браузере

## Скриншоты
Скриншоты обоих приложений находятся в папке screenshots.

## Технологии
React Native
Expo
Redux Toolkit (только в app1)
TypeScript
