# NEW.AGENCY — План проекта

## Описание
Премиальный одностраничный лендинг для AI-агентства "New Agency". Вайбкодинг + AI-агенты для бизнеса.

## Стек
- HTML5 + CSS3 + Vanilla JavaScript (без фреймворков)
- CSS Custom Properties, Glassmorphism, Mesh Gradients
- Intersection Observer API (анимации при скролле, count-up)
- Telegram Bot API (отправка форм + аналитика)
- Playwright (автоматическое визуальное тестирование)

## Структура секций
1. **Hero** — Mesh-gradient фон с анимированными орбами, badge "AI-АГЕНТСТВО", статистика (50+, $2.8M, в 3x, 1 мес)
2. **Pains (Узнаёте себя?)** — 6 карточек с болями предпринимателей
3. **Services (Что мы делаем)** — 2 направления: Вайбкодинг и AI-агенты, с портфолио (airoomclub.ru, mentorstvomaxtreysi)
4. **For Whom (Для кого мы работаем)** — 4 карточки целевых аудиторий
5. **Pricing (Тарифы)** — Табы (Вайбкодинг / AI-агенты), 3 тарифа в каждом, удвоенные цены
6. **Comparison (Сколько это стоит у студий — и у нас)** — Таблица сравнения с % экономии
7. **Process (Как мы работаем)** — 4 шага: Аудит → Стратегия → Разработка → Тест
8. **Quiz (Узнайте, что AI может сделать для вашего бизнеса)** — 5-шаговый квиз с персональными рекомендациями
9. **Founders (Запишитесь на бесплатный аудит от владельцев агентства)** — Руслан Перфильев и Макс Трейси
10. **FAQ (Частые вопросы)** — Аккордеон
11. **Footer** — Навигация, контакты, копирайт

## Попапы
- **Форма** (`#popupForm`) — Все CTA кнопки `[data-popup="form"]` открывают форму (имя, телефон, Telegram, описание задачи)
- **Оффер** (`#popupOffer`) — Автоматически появляется после скролла мимо секции тарифов: "Хотите прототип сайта, CRM или любой другой разработки?"

## Дизайн-система
- **Палитра:** Тёмная тема, `#080808` фон, `#02CB00` акцент (зелёный crypto-стиль)
- **Градиенты:** `linear-gradient(135deg, #02CB00, #00E676)`, синий акцент `#0057FF`
- **Эффекты:** Glassmorphism (backdrop-filter blur), gradient borders (mask-composite), glow shadows, noise overlay
- **Анимации:** Animated orbs (float + pulse keyframes), fade-up при скролле, gradient dividers между секциями
- **Секции:** Gradient-фоны с glow-орбами для глубины между секциями
- **Шрифт:** Inter

## Аналитика (Telegram Bot)
- Трекинг кликов по кнопкам
- Трекинг просмотров секций (Intersection Observer)
- Отправка событий в Telegram через Bot API
- **Требуется настройка:** Заменить `TELEGRAM_TOKEN` и `TELEGRAM_CHAT_ID` в `script.js`

## CTA
- Все кнопки CTA → открывают popup-форму или ведут на https://t.me/ruslan_perfilev
- Navbar CTA: "Бесплатный аудит"

## Файлы
```
index.html          — Разметка всех секций и попапов
style.css           — Стили (~380 строк), CSS Custom Properties
script.js           — Логика (попапы, форма, квиз, анимации, аналитика)
img/case-airoom.png — Скриншот портфолио airoomclub.ru
img/case-mentor.png — Скриншот портфолио mentorstvomaxtreysi
```

## Референсы
- Герой: Aerolight (luxury abstract background)
- Градиентные переходы: Marketing Agency Behance
- Палитра: Crypto trading platforms (зелёный на чёрном)

## TODO
- [ ] Настроить Telegram Bot (токен + chat ID)
- [ ] Добавить реальные фото основателей (заменить инициалы)
- [ ] Подключить домен и хостинг
- [ ] Настроить meta-теги и Open Graph для соцсетей
- [ ] Добавить Яндекс.Метрику / Google Analytics
