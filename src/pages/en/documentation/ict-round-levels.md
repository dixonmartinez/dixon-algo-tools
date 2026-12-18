---
layout: ../../../layouts/DocLayout.astro
title: ICT Round Levels
lang: en
description: Setup manual and input reference.
---

# Manual — ICT Round Levels

**Documented version:** 1.00  
**Status:** Manual validated against source; compilation and runtime validation are still pending.

## 1. Purpose

Draws a bounded grid of psychologically round prices around the current price. It supports 00/25/50/75 subdivisions, 00/50 or a free step. It is a visual reference: it does not prove institutional activity, predict movement or trade.

## 2. Quick start

For Forex, use `RL_QUARTERS`, automatic scale, 3 intervals above/below and labels on. On a five-digit EURUSD symbol, the automatic whole interval is 100 pips and each quarter is 25 pips.

## 3. Model and scale

| Input | Default | Purpose |
|---|---:|---|
| `InpLevelModel` | `RL_QUARTERS` | `00/25/50/75`, `00/50` or custom step. |
| `InpScaleMode` | `RL_SCALE_AUTO` | Automatic or manual scale. |
| `InpManualWholeInterval` | `0.0100` | Price distance between 00 levels in manual mode. |
| `InpCustomStep` | `0.0025` | Distance between lines in custom-step mode. |
| `InpIntervalsAbove` | `3` | Whole intervals above; valid 1–20. |
| `InpIntervalsBelow` | `3` | Whole intervals below; valid 1–20. |

Automatic Forex uses 100 pips per whole interval. Other markets use a “nice” interval near 1% of price and never below 100 symbol points. Automatic scale is a starting point, not a universal rule.

## 4. Presentation

| Input | Default | Purpose |
|---|---:|---|
| `InpShowLabels` | `true` | Shows price and level type. |
| `InpColor00` | blue | 00 and custom levels. |
| `InpColor25` | gray | 25 quarters. |
| `InpColor50` | green | 50 halves. |
| `InpColor75` | gray | 75 quarters. |
| `InpStyle00` | `STYLE_SOLID` | 00 line style. |
| `InpStyleQuarter` | `STYLE_DOT` | Other line style. |
| `InpWidth00` | `2` | 00 width; valid 1–5. |
| `InpWidthOther` | `1` | Secondary width; 1–5. |
| `InpFontSize` | `8` | Valid size 6–16. |
| `InpLabelShiftBars` | `2` | Moves labels into future bars. |
| `InpMaxTimeframe` | `H4` | Highest visible timeframe. |

## 5. Recipes

- **Forex 00/25/50/75:** Quarters + Auto.
- **Clean chart:** Whole Half, 2 intervals each side, labels off.
- **NASDAQ every 100 points:** Manual, Whole Interval `100`, Quarters for 25/50/75.
- **Gold every 10 units:** Manual, Whole Interval `10`.
- **Exact independent spacing:** Custom Step and enter the price distance.

Forex example with `0.0100`: `1.07000·00`, `1.07250·25`, `1.07500·50`, `1.07750·75`, `1.08000·00`.

## 6. Updating

The grid is centered around the latest close. It rebuilds when price reaches another step or a new bar begins, with bounded objects and no timer. Lines are horizontal; labels are placed near the temporal right edge.

## 7. Troubleshooting

- **Too many lines:** reduce intervals or use Whole Half.
- **Poor index/crypto scale:** use manual scale.
- **Labels outside view:** reduce label shift or disable labels.
- **Missing above H4:** H4 is the default maximum.
- **Rejected interval:** manual/custom distances must be greater than zero.
- **Objects move:** expected behavior while recentering around price.

## 8. Compatibility and limitations

It can complement Key Levels, but both increase line density. Avoid another round-price grid. It owns and removes `ICT_RL_` objects. The 00/25/50/75 classification depends on the selected interval; by itself it is not a signal, confirmed liquidity or proof of institutional participation.

## 9. Validation gate

Before distribution: compile X64 Regular with 0 errors/0 warnings; test EURUSD, JPY, gold, an index and crypto; verify auto/manual scales, timeframe changes, labels, cleanup and maximum object count.
