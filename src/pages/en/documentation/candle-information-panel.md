---
layout: ../../../layouts/DocLayout.astro
title: Candle Information Panel (DMS CandleInfo)
lang: en
description: Setup manual and input reference.
---

# Manual — Candle Information Panel (DMS CandleInfo)

**Version:** 3.14 · **Status:** validated against `DMS-CandleInfo.mq5`; commercial gates pending.

## 1. Purpose

A draggable, minimizable information panel for inspecting candles: date/time, OHLC, volume, range, body, wicks, 50% equilibrium, spread and time references. It neither signals nor trades.

## 2. Basic use

Click a candle to pin it; the selection is retained across GMT, panel and timeframe changes when data remains available. Use `SRV`, `NY`, `LDN`, the line button and the separate minimize control. Dragging must not minimize the panel.

## 3. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpServerGMT` | `2` | Current server UTC offset. |
| `InpNYGMT` | `-5` | NY offset; use -4 during DST. |
| `InpLondonGMT` | `0` | London offset; use +1 during DST. |
| `InpLanguage` | English | English or Spanish days/months. |
| `InpStartX/Y` | `30/35` | Initial position without saved state. |
| `InpRememberPos` | `true` | Saves X, Y and minimized state in terminal Global Variables per symbol. |
| `InpFontSize` | `9` | Panel text size. |
| `InpEnableDrag` | `true` | Allows panel movement. |
| `InpStartMinimized` | `false` | Starts minimized unless saved state prevails. |
| `InpShowWickBreakdown` | `true` | Upper/lower wick and percentages; rejection reference, not a signal. |
| `InpShow50Equilibrium` | `true` | Selected-candle midpoint. |
| `InpShowLiveSpread` | `true` | Current broker spread. |
| `InpDynamicBorder` | `true` | Direction-dependent border. |
| `InpEnableHotkeys` | `true` | Enables configured keys. |
| `InpKeyMinimize` | `I` | Minimize/restore. |
| `InpKeyLine` | `V` | Guide line on/off. |
| `InpKeyGMT` | `G` | Cycle SRV→NY→LDN. |
| `InpShowLineDef` | `true` | Guide initially visible. |
| `InpLineStyle` | `STYLE_DOT` | Guide style. |

## 4. Time and DST

Offsets are manual. Update them as required: NY is normally -5/-4 and London 0/+1. Server GMT is broker-specific. Intraday conversion uses `selected GMT - Server GMT`. On D1 and above, interpret dates carefully according to the broker's candle opening convention.

## 5. Collision-free hotkeys

Keys are configurable strings. Use one distinct letter per action and avoid MT5, other-indicator or Drawing Toolbar assignments. If a collision exists, change I/V/G or disable hotkeys; buttons remain available.

## 6. Recipes

- **Clean inspection:** wick and 50% on, spread on, guide on.
- **Compact panel:** Start Minimized or minimize button.
- **No keyboard interaction:** Enable Hotkeys false.
- **Presentation:** spread off, dynamic border on.

## 7. Troubleshooting

- Wrong time: manually update all GMT offsets after DST.
- Old position: temporarily disable Remember Pos or remove `DMS_POS_<symbol>_*` terminal variables.
- Panel off-screen: it is clamped to the visible area on load/resize.
- Key not working: ensure chart focus, enabled hotkeys and no collision.
- Spread changes on a pinned candle: it is live by design.
- Guide not following: select another candle or re-enable it.

## 8. Performance, ownership and limitations

Uses events and anti-lag caching with no high-frequency timer. Objects use `DMS_`. Wick/50% interpretation is descriptive and does not confirm sweeps or outcomes. Validate dragging, minimizing, suspend/resume, timeframe changes, Wine and hotkeys before release.
