---
layout: ../../../layouts/DocLayout.astro
title: ICT H4 CandleMap
lang: en
description: Setup manual and input reference.
---

# Manual — ICT H4 CandleMap

**Version:** 1.00 · **Status:** source-validated; compilation/runtime gates pending.

## 1. Purpose

Aggregates current-chart bars into H4 blocks and maps their structure on lower charts without querying future H4 OHLC. It is designed for replay-safe study using broker, New York or custom anchors.

## 2. Time bases

- `H4_BROKER_TIME`: natural server blocks.
- `H4_NEW_YORK_TIME`: four-hour blocks from NY 00:00.
- `H4_CUSTOM_ANCHOR`: custom broker-time anchor.
- `H4_NEW_YORK_CUSTOM_ANCHOR`: NY-time anchor; default 01:00 gives CRT blocks 01–05, 05–09 and 09–13.

## 3. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpTimeBasis` | NY Custom Anchor | Time basis. |
| Anchor hour/minute | `1/0` | Valid 00:00–23:59. |
| `InpHistoryBlocks` | `4` | Blocks shown, 1–200. |
| Morning blocks | `true` | Allows NY starts 01, 05, 09. |
| Afternoon blocks | `false` | Allows 13, 17, 21. |
| `InpMaxDisplayTF` | `H1` | Highest chart timeframe. |
| Separators | `true` | Block-start vertical lines. |
| Labels | `true` | H4 time and `NY`/`BRK`; `*` means forming. |
| Range box | `false` | High-low outline. |
| Open | `true` | H4 open segment. |
| High/Low | `true` | H4 high/low segments. |
| H/L labels | `false` | H4H/H4L labels. |
| H/L style | `DOT` | Level style. |
| Bull/Bear colors | green/red | Close-versus-open direction. |
| Separator appearance | gray/dot | Separator styling. |
| Broker UTC winter/summer | `2/3` | NY conversion using European DST calendar. |

NY Custom mode requires at least Morning or Afternoon enabled.

## 4. Recipes

- **Morning CRT:** defaults.
- **Full CRT day:** enable Morning and Afternoon.
- **Broker H4:** Broker Time; CRT filters no longer apply.
- **Levels only:** disable box, separators and labels; keep Open and H/L.
- **Visual map:** enable range box and H4H/H4L labels.

## 5. Operation and performance

Each block is aggregated with `CopyRates` from the chart timeframe, capped at 5000 bars per block. The active block uses data only through the available bar. Updates occur on bar/high/low changes, with no timer or redraw loop. Objects use `ICT_H4MAP_`.

## 6. Troubleshooting

- Missing: chart exceeds Max Display TF or lower-timeframe history is insufficient.
- Blocks skipped: Morning/Afternoon filters exclude other starts.
- Shifted NY hours: correct broker winter/summer UTC offsets.
- Initialization rejected: invalid anchor or both CRT filters disabled in NY Custom mode.
- Active H/L changes: expected while forming.

## 7. Compatibility and limitations

Do not normally combine it with HTF Overlay because of visual overload. Aggregation depends on chart-timeframe history. Broker DST assumes European rules. Validate M15 live, replay without look-ahead, timeframe changes, cleanup and Wine behavior.
