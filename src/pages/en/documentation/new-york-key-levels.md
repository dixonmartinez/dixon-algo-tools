---
layout: ../../../layouts/DocLayout.astro
title: New York Key Levels
lang: en
description: Setup manual and input reference.
---

# Manual — New York Key Levels

**Documented version:** 1.00  
**Status:** Documentation validated against source; commercial release remains conditional on the First Touch test and runtime gates.

## 1. Purpose

Displays PDH/PDL, the New York midnight True Day Open and **confirmed** Asia, London, New York and optional London Close highs/lows. It contains no weekly/monthly levels and produces no signals.

## 2. Quick start

On M15, keep Current Day Only enabled, PDH/PDL and TDO enabled, Asia/London/NY enabled and maximum H1. Session levels appear only after the configured session has ended.

## 3. Visibility

| Input | Default | Purpose |
|---|---:|---|
| `InpHistoryDays` | `2` | 1–30 days; only effective when Current Day Only is false. |
| `InpMaxTimeframe` | `H1` | Highest visible timeframe. |
| `InpCurrentDayOnly` | `true` | Limits output to the current NY day. |
| `InpShowLabels` | `false` | Adds labels at line endpoints. |
| `InpLabelFontSize` | `7` | Valid range 6–16. |

## 4. Previous Day and TDO

| Input | Default | Purpose |
|---|---:|---|
| `InpShowPreviousDayHL` | `true` | Enables previous trading-day PDH/PDL. |
| `InpColorPDH/PDL` | green/red | Independent colors. |
| `InpPreviousDayStyle` | `STYLE_DASH` | Style for both lines. |
| `InpShowTDO` | `true` | Opening price of the first bar at NY 00:00. |
| `InpColorTDO` | light blue | TDO color. |
| `InpTDOStyle` | `STYLE_DASH` | TDO style. |
| `InpTDOExtension` | `TO_DAY_END` | Extension behavior. |

PDH/PDL extend through the relevant day. TDO requires history at the midnight boundary.

## 5. Sessions

| Session | Enabled | NY schedule | Color |
|---|---:|---:|---|
| Asia | Yes | Previous day 20:00–00:00 | violet |
| London | Yes | 02:00–05:00 | blue |
| New York | Yes | 07:00–10:00 | orange |
| London Close | No | 10:00–12:00 | pink |

Switches are `InpShowAsiaHL`, `InpShowLondonHL`, `InpShowNewYorkHL` and `InpShowLondonCloseHL`. `SH/SM/EH/EM` fields control hours and minutes. Session style and colors control appearance.

## 6. Extensions

- `ICT_EXTEND_TO_END`: session line ends at session close.
- `ICT_EXTEND_TO_DAY_END`: extends to NY day end.
- `ICT_EXTEND_RAY_RIGHT`: projects a right ray.
- `ICT_EXTEND_TO_FIRST_TOUCH`: attempts to stop at the first later touch.

**Warning:** First Touch still requires a focused test when the touch occurs in the first M1 bar after session end. Do not present it as approved until that test passes. For TDO, `TO_END` and `TO_DAY_END` effectively use day end in the current implementation.

## 7. Time conversion

Defaults: `AUTO_DST`, manual `-7`, broker standard `2`, broker summer `3`. Every session clock is New York time. Brokers using unusual non-European DST rules require manual mode.

## 8. Recipes

- **PDH/PDL and TDO only:** disable all four sessions.
- **Confirmed ranges only:** disable Previous Day and TDO.
- **History:** disable Current Day Only and choose History Days.
- **Clean chart:** labels off, H1 maximum and London Close off.

## 9. Troubleshooting

- **History Days has no effect:** Current Day Only is enabled.
- **Session missing:** it has not ended, is disabled or lacks data.
- **Shifted schedule:** review conversion and offsets.
- **Missing on H4:** maximum is H1.
- **First Touch ends late:** test the first post-session bar; this is a known gate.
- **PDH/PDL after a weekend:** previous weekday data is searched; verify broker history.

## 10. Compatibility and limitations

Complements Day Structure and Killzones; duplicate level tools may overlap. It owns and removes `ICT_LVL_` objects. Output depends on timeframe, history and `CopyRates` boundaries. Weekly/monthly levels are not implemented or advertised.
