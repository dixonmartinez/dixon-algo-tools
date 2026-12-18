---
layout: ../../../layouts/DocLayout.astro
title: New York Day Structure
lang: en
description: Setup manual and input reference.
---

# Manual — New York Day Structure

**Documented version:** 1.00  
**Status:** Validated against `ICT_DayStructure.mq5`

## 1. Purpose

Organizes intraday charts with New York 00:00 separators and day/date tags. It does not generate signals or trade. Saturdays and Sundays are skipped and, by default, it is hidden above H1.

## 2. Quick start

1. Attach it to an M15 or M30 chart.
2. Keep `ICT_TIME_AUTO_DST` when the broker follows European UTC+2/UTC+3 time.
3. Confirm that the separator matches New York midnight.
4. If it does not, correct the offsets or use manual mode.

Clean setup: 5 history days, line and tag enabled, `DAY_TAG_DAY_ONLY`, maximum H1.

## 3. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpLanguage` | `ICT_LANG_ENGLISH` | English or Spanish tags. |
| `InpHistoryDays` | `5` | Recent trading weekdays; valid range 1–30. |
| `InpMaxTimeframe` | `H1` | Highest timeframe displaying its objects. |
| `InpShowMidnightLine` | `true` | Shows the NY-midnight separator. |
| `InpShowDateTag` | `true` | Shows a tag below the day's range. |
| `InpShowWeekNumber` | `false` | Adds `WEEK/SEM`; an internal reference calculation. |
| `InpTagFormat` | `DAY_TAG_DAY_ONLY` | Day/date, day only or date only. |
| `InpMidnightColor` | turquoise | Line and tag color. |
| `InpMidnightStyle` | `STYLE_SOLID` | Separator line style. |
| `InpTagOffsetPips` | `10.0` | Distance below the daily low; must be ≥ 0. |
| `InpFontSize` | `9` | Valid size 6–16. |
| `InpTimeModel` | `ICT_TIME_AUTO_DST` | Automatic or manual conversion. |
| `InpManualBrokerToNY` | `-7` | Hours added to broker time to obtain NY in manual mode. |
| `InpBrokerUTCStandard` | `2` | Broker winter UTC offset. |
| `InpBrokerUTCSummer` | `3` | Broker summer UTC offset. |

## 4. Time conversion

`AUTO_DST` applies New York DST rules and assumes a European broker DST calendar. A UTC+2/UTC+3 broker normally keeps `2` and `3`. In manual mode: `NY time = broker time + InpManualBrokerToNY`.

Example: broker 07:00 and NY 00:00 → `-7`.

## 5. Recipes

- **Separators only:** midnight line `true`, date tag `false`.
- **Tags only:** line `false`, tag `true`.
- **Compact Spanish tag:** Spanish language + `DAY_TAG_DAY_ONLY`.
- **Day and date:** `DAY_TAG_DAY_DATE`; requires more visual room.

## 6. Compatibility

Complements Killzones and Key Levels. Avoid another tool drawing the same separators. It owns only objects prefixed `ICT_DAY_`.

## 7. Troubleshooting

- **Missing on H4/D1:** H1 is the default maximum; this is intentional.
- **Midnight shifted:** verify offsets and the time model.
- **Tag too low:** reduce `InpTagOffsetPips`.
- **No weekends:** weekends are intentionally skipped.
- **Insufficient history:** load symbol data and increase history days.

## 8. Limitations and checks

Results depend on broker timestamps and available history. The week number is not advertised as ISO week numbering. Objects are removed on detach. Test M1/M15/M30/H1, DST transition weeks and cleanup before releasing an update.
