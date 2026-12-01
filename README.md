# HeroWars Graphics Off

> Отключает графику игры Hero Wars, оставляя логику и автоматизацию работоспособными.

![version](https://img.shields.io/badge/version-1.0-blue)
![license](https://img.shields.io/badge/license-MIT-green)
![platform](https://img.shields.io/badge/platform-Tampermonkey%20%7C%20Violentmonkey-orange)

Небольшой userscript, который отключает рендер игры Hero Wars. Игра перестаёт нагружать видеокарту и процессор отрисовкой, но сетевые вызовы, таймеры, кнопки, попапы и автоматизация продолжают работать. Полезно для слабых ПК и для запуска нескольких аккаунтов одновременно.

---

## Что делает

- Подменяет глобальный `window.requestAnimationFrame` на функцию, которая никогда не вызывает колбэк.
- Движок игры строит цикл отрисовки на `requestAnimationFrame` — кадры перестают рисоваться.
- Логика, сетевые запросы (`Caller.send`, `fetch`, `WebSocket`), игровые таймеры (`setInterval` / `setTimeout`) продолжают работать как обычно.

Одним словом: **графика отключена — игра работает**.

---

## Что НЕ делает

- Не блокирует загрузку картинок, спрайтов, звуков, шрифтов — они всё равно скачиваются (нужно, если хочется ещё сильнее снизить трафик и память — см. раздел «Расширение»).
- Не трогает сетевой код игры, не мешает автоматизации и не пытается «играть за вас».
- Не работает без перезагрузки вкладки после включения/выключения — см. раздел «Установка».

---

## Установка

### 1. Поставьте менеджер userscript
Подойдёт любой из:

- [Tampermonkey](https://www.tampermonkey.net/) — Chrome, Edge, Firefox, Safari, Opera
- [Violentmonkey](https://violentmonkey.github.io/) — Chrome, Edge, Firefox, Opera
- [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) — Safari (iOS/macOS)

### 2. Установите скрипт

**Из GitHub напрямую:** откройте [`HeroWarsGraphicsOff.user.js`](./HeroWarsGraphicsOff.user.js) в репозитории, нажмите **Raw** — менеджер предложит установить.

**Или вручную:** скопируйте содержимое скрипта, в менеджере создайте новый userscript и вставьте код.

### 3. Включите и перезагрузите игру

Скрипт активируется автоматически при загрузке страницы. **После включения или выключения скрипта обязательно перезагрузите вкладку с игрой** — подмена `requestAnimationFrame` должна произойти до того, как движок закеширует ссылку на оригинальную функцию.

---

## Как это работает

```javascript
let rafId = 0;

window.requestAnimationFrame = function () {
    return ++rafId;
};

window.cancelAnimationFrame = function () {};
