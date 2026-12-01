// ==UserScript==
// @name         HeroWarsGraphicsOff
// @namespace    HWHGraphicsOff
// @version      1.0
// @author       emz13666
// @description  Отключает графику игры Hero Wars (рендер), логика и запросы работают
// @match        https://www.hero-wars.com/*
// @match        https://www.hero-wars.cn/*
// @match        https://apps-1701433570146040.apps.fbsbx.com/*
// @downloadURL  https://raw.githubusercontent.com/emz13666/HeroWarsGraphicsOff/HeroWarsGraphicsOff.user.js
// @updateURL    https://raw.githubusercontent.com/emz13666/HeroWarsGraphicsOff/HeroWarsGraphicsOff.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // Уникальный id, чтобы код, который сравнивает/хранит id rAF, не ломался
    let rafId = 0;

    // Колбэк никогда не вызывается — значит, кадр не рисуется.
    // Игровой цикл на rAF умирает на первом же шаге.
    window.requestAnimationFrame = function () {
        return ++rafId;
    };

    // На случай если игра использует webkit-префикс
    if ('webkitRequestAnimationFrame' in window) {
        window.webkitRequestAnimationFrame = window.requestAnimationFrame;
    }

    // cancelAnimationFrame тоже делаем безопасным no-op
    window.cancelAnimationFrame = function () {};
    if ('webkitCancelAnimationFrame' in window) {
        window.webkitCancelAnimationFrame = function () {};
    }
})();
