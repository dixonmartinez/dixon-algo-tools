---
layout: ../../../layouts/DocLayout.astro
title: ICT HTF Overlay
lang: en
description: Setup manual and input reference.
---

# Manual — ICT HTF Overlay

**Version:** 1.00 · **Status:** source-validated; compilation/runtime gates pending.

## 1. Purpose

Overlays higher-timeframe candles or ranges on a lower chart. It can use native HTF data or aggregate chart bars; aggregate mode avoids look-ahead on recognized Replay symbols.

## 2. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpHigherTimeframe` | `H4` | Represented timeframe; should exceed chart TF. |
| `InpEngine` | `AUTO` | Auto, Native or Aggregate. |
| `InpDisplay` | `HTF_CANDLE` | Candle, range box or both. |
| `InpHistoryCandles` | `2` | 1–200 HTF candles. |
| `InpMaxChartTimeframe` | `H1` | Highest receiving chart TF. |
| `InpShowLabels` | `false` | H1/H4/etc.; `*` marks forming. |
| `InpShowCurrent` | `true` | Includes the active HTF candle. |
| Bull/Bear/Neutral | teal/red/gray | Open-close direction colors. |
| `InpOutlineStyle` | `SOLID` | Body outline. |
| `InpBodyWidth` | `2` | Width 1–5. |

## 3. Engines

- `AUTO`: Aggregate when symbol name contains `Replay` or `.replay`; Native otherwise.
- `NATIVE`: directly queries `InpHigherTimeframe` OHLC.
- `AGGREGATE`: builds OHLC from chart bars, capped at 10,000 per HTF candle.

For replay, use Auto with a recognized symbol or force Aggregate. Native data may expose the full OHLC of an unfinished HTF candle depending on the replay environment.

## 4. Displays

- `HTF_CANDLE`: wick and unfilled body.
- `HTF_RANGE_BOX`: high-low outline.
- `HTF_BOTH`: both, with higher density.

## 5. Recipes

- **H4 on M15:** defaults.
- **Clean context:** Range Box, 2 candles, current on, labels off.
- **Replay-safe:** Aggregate engine.
- **Closed only:** Show Current false.
- **D1 on H1:** choose D1 and ensure sufficient history.

## 6. Troubleshooting

- “Higher timeframe should exceed chart timeframe”: choose a higher TF.
- Missing: chart exceeds Max Chart TF, history is absent or an exact native bar is unavailable.
- Replay shows future data: force Aggregate and verify symbol detection.
- Too many objects: reduce History Candles or avoid Both.
- Flat neutral candle: a one-point minimum body is applied for visibility.

## 7. Compatibility and limitations

This is an alternative to H4 CandleMap, not a recommended visual companion. Buckets align by terminal seconds; no custom CRT anchor is offered. `ICT_HTF_` objects are removed on detach or unsupported chart TF. Validate live/replay, engines, active candle, cleanup and performance.
