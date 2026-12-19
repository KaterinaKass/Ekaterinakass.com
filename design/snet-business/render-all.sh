#!/bin/sh
# Финальный рендер по очереди (одна видеокарта)
set -e
cd "$(dirname "$0")"
node render.js icon ten,candles,bitcoin,coins,safe,analytics,cash,lock,plane,qr,paint,toggle,percent,calendar,sign,shield 1200 256
node render.js video monitor 1920 1080 14 24 0.19
node render.js video open 1920 1080 9 24
node render.js video close 1080 1080 9 20
node render.js video spin 1080 1080 10 24
