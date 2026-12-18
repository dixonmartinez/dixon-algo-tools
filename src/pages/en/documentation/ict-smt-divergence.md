---
layout: ../../../layouts/DocLayout.astro
title: ICT SMT Divergence
lang: en
description: Setup manual and input reference.
---

# Manual — ICT SMT Divergence

**Status:** source-validated; commercial compile/runtime gates pending.

## 1. Purpose

Compares normalized swings from the chart symbol and a correlated symbol to mark SMT divergences. It is a mechanical confirmed-pivot detector; it neither predicts outcomes nor trades.

## 2. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpCorrelatedSymbol` | `GBPUSD` | Exact secondary broker symbol name. |
| `InpAutoDetectPair` | `true` | Attempts a pair based on the primary asset. |
| `InpInvertCorrelated` | `false` | Enable for inverse comparisons such as DXY/USDX. |
| `InpNormPeriod` | `50` | 0–100% normalization window. |
| `InpSwingStrength` | `3` | Left/right bars confirming a swing. |
| `InpMaxBarsLookback` | `35` | Maximum spacing between compared swings. |
| `InpMinSwingDiffPips` | `2.0` | Minimum validating difference. |
| `InpOnlyInKillzones` | `true` | Filters events outside NY windows. |
| `InpBrokerToNYOffset` | `-7` | Hours added to broker time to obtain NY. |
| London/NY Open/LC/Asian KZ | true/true/true/false | 02–05, 07–10, 10–12, 20–00 NY. |
| Draw signals | `true` | Main-chart arrows/labels. |
| Bull/Bear colors | green/red | Divergence colors. |
| Divergence lines | `true` | Subwindow connectors. |
| Popup/Sound | true/true | Alerts using `alert.wav`. |

## 3. Use and recipes

Confirm the correlated symbol exists with the broker's exact suffix. EURUSD/GBPUSD normally uses direct comparison; EURUSD/DXY requires inversion. Disable Only In Killzones for unrestricted research. Higher Swing Strength reduces noise but delays confirmation; higher Min Swing Diff demands a larger divergence.

## 4. Troubleshooting

- Empty subwindow: missing secondary symbol or history.
- Late signal: right-side bars are required; this is confirmation, not anticipatory repainting.
- Too many signals: increase strength/difference or enable killzones.
- Shifted hours: adjust the manual offset, especially around DST weeks.
- Wrong relationship: set inversion for the selected asset.

## 5. Limitations

Normalization aligns statistical scales, not economic volatility. Correlations change and can break. The time filter is manual and has no automatic DST engine. Validate symbol prefixes/suffixes, data gaps, restart, alerts and Wine.
