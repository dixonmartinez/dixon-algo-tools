---
layout: ../../../layouts/DocLayout.astro
title: Confirmed Liquidity Sweeps
lang: en
description: Setup manual and input reference.
---

# Manual — Confirmed Liquidity Sweeps

**Version:** 1.00 · **Status:** validated against `ICT_LiquiditySweeps.mq5`; commercial runtime gates pending.

## 1. Purpose and rule

Marks the first confirmed sweep of PDH, PDL and confirmed Asia, London and New York highs/lows. Only closed bars are evaluated. A high-side sweep must trade above the level and close back inside; a low-side sweep uses the inverse rule. It neither predicts a reversal nor constitutes a signal.

## 2. Quick start

Use M5–M15, Current Day Only, all sources enabled, compact codes and alerts off. Verify time conversion first.

## 3. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpDetectPDH/PDL` | `true` | Detect previous trading-day sweeps. |
| `InpDetectAsia/London/NewYork` | `true` | Detect after each range is confirmed. |
| `InpCurrentDayOnly` | `true` | Process the current NY day only. |
| `InpHistoryDays` | `2` | 1–30; effective when Current Day Only is false. |
| `InpMaxTimeframe` | `H1` | Highest visible timeframe. |
| `InpShowCompactCode` | `true` | PDH/PDL, AH/AL, LH/LL, NH/NL codes. |
| `InpShowFullText` | `false` | Full text; takes priority over compact code. |
| `InpMarkerSize` | `8` | Valid size 6–16. |
| Source colors | various | Identify the swept source. |
| Asia schedule | 20:00–00:00 NY | `InpAsiaSH/SM/EH/EM`. |
| London schedule | 02:00–05:00 NY | `InpLondon*`. |
| NY schedule | 07:00–10:00 NY | `InpNY*`. |
| Popup/Sound/Push | `false` | Opt-in alerts for the newly closed event. |
| Sound file | `alert.wav` | Sound available to MT5. |
| Time model | Auto DST | Manual `-7`, broker winter UTC `2`, summer `3`. |

## 4. Markers and alerts

`▼` means a high-side sweep and `▲` a low-side sweep. With both text options disabled, only the arrow remains. Alerts are sent only when the event belongs to the latest processed closed bar, preventing historical alert floods on attachment.

Push requires a configured MetaQuotes ID. Alerts are not trading recommendations.

## 5. Recipes

- **PDH/PDL only:** disable all sessions.
- **Sessions only:** disable PDH/PDL.
- **Historical review:** Current Day Only false + History Days.
- **Clean chart:** compact code on, full text and alerts off.

## 6. Troubleshooting

- No marker on a wick: the bar must close back inside and be the first confirmed break.
- Session missing: it has not ended, data is missing or time conversion is shifted.
- History Days has no effect: disable Current Day Only.
- Push missing: check MT5 notification settings.
- Missing on H4: H1 is the default maximum.

## 7. Compatibility and limitations

Complements Key Levels, which can display the swept level. Avoid duplicate detectors. Results are timeframe-dependent: M1 confirmation may differ from M15. It owns and removes `ICT_SWP_` objects. Automatic conversion assumes a European broker DST calendar.
