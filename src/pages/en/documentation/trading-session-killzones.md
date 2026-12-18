---
layout: ../../../layouts/DocLayout.astro
title: Trading Session Killzones
lang: en
description: Setup manual and input reference.
---

# Manual — Trading Session Killzones

**Documented version:** 4.00 + same-day anchor fix  
**Status:** Validated against `ICT_Killzones.mq5`; clean compilation and the 08:30–11:00 test were confirmed by the user.

## 1. Purpose

Draws historical and active ranges for Asia, London, New York, London Close, NY PM and Silver Bullet windows. Every entered clock value represents **New York time**. It does not signal or trade.

## 2. Quick start

Use `KZ_ICT_CORE` or `KZ_FOREX_CLASSIC` for standard presets. To edit core session hours, select `KZ_CUSTOM`; the other presets override the four core schedules.

## 3. Presentation inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpSessionStyle` | `ICT_STYLE_BOX_OUTLINE` | Underline, filled box, outline box or both. |
| `InpPreset` | `KZ_ICT_CORE` | Custom, ICT Core or Forex Classic. |
| `InpHistoryDays` | `2` | Trading weekdays, 1–30. |
| `InpMaxTimeframe` | `H1` | Highest visible timeframe. |
| `InpShowLabels` | `false` | Labels only work with `UNDERLINE` or `BOTH`. |
| `InpFontSize` | `8` | Valid range 6–16. |
| `InpUnderlineOffsetPips` | `15` | Underline distance below the low. |
| `InpLabelLaneSpacingPips` | `8` | Vertical spacing among session labels. |

## 4. Sessions

Each session has a Show switch, start hour/minute (`SH/SM`), end hour/minute (`EH/EM`), color and, where provided, label.

| Session | Enabled | Default NY time | Main inputs |
|---|---:|---:|---|
| Asia | Yes | 20:00–00:00 | `InpShowAsia`, `InpAsia*` |
| London | Yes | 02:00–05:00 | `InpShowLondon`, `InpLondon*` |
| New York | Yes | 07:00–10:00 | `InpShowNY`, `InpNY*` |
| London Close | Yes | 10:00–12:00 | `InpShowLondonClose`, `InpLC*` |
| New York PM | No | 13:30–16:00 | `InpShowNYPM`, `InpNYPM*` |
| SB London | No | 03:00–04:00 | `InpShowSBLondon`, `InpSBLondon*` |
| SB NY AM | No | 10:00–11:00 | `InpShowSBNYAM`, `InpSBNYAM*` |
| SB NY PM | No | 14:00–15:00 | `InpShowSBNYPM`, `InpSBNYPM*` |

`InpColorSB` controls all three SB windows. An end time equal to or earlier than its start means that the interval crosses midnight.

## 5. Presets

- `KZ_CUSTOM`: honors all entered schedules.
- `KZ_ICT_CORE`: forces Asia 20–00, London 02–05, NY 07–10 and LC 10–12.
- `KZ_FOREX_CLASSIC`: forces Asia 19–00, London 01–05, NY 07–11 and LC 10–12.

Switches, colors and optional windows remain configurable.

## 6. Recipe: one 08:30–11:00 NY session

```text
InpPreset=KZ_CUSTOM
InpShowAsia=true
InpAsiaSH=8  InpAsiaSM=30
InpAsiaEH=11 InpAsiaEM=0
InpLabelAsia=New York AM
InpShowLondon=false
InpShowNY=false
InpShowLondonClose=false
InpShowNYPM=false
InpShowSBLondon=false
InpShowSBNYAM=false
InpShowSBNYPM=false
```

Asia may be reused as a custom window. The current fix distinguishes overnight intervals from same-day intervals, so 08:30–11:00 is also drawn for the current day.

## 7. Historical time inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpTimeModel` | `ICT_TIME_AUTO_DST` | NY DST plus a European broker calendar. |
| `InpManualBrokerToNY` | `-7` | Hours added to broker time in manual mode. |
| `InpBrokerUTCStandard` | `2` | Winter offset. |
| `InpBrokerUTCSummer` | `3` | Summer offset. |

## 8. Troubleshooting

- **My hours are ignored:** select `KZ_CUSTOM`.
- **Missing today:** verify NY time has reached the start and use the build containing the anchor fix.
- **No labels:** choose `UNDERLINE` or `BOTH` and enable labels.
- **One-hour shift:** review DST and offsets.
- **Missing on H4:** H1 is the default maximum.
- **Incomplete active box:** it updates only through available bars until the session ends.

## 9. Compatibility and limitations

Complements Day Structure and Key Levels. Avoid duplicate session boxes. Ranges depend on broker data and chart timeframe. It owns `ICT_KZ_` objects and removes them on detach. Automatic mode does not support unusual non-European broker DST calendars; use manual mode when needed.
