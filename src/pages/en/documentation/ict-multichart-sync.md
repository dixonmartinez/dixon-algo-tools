---
layout: ../../../layouts/DocLayout.astro
title: ICT MultiChart Sync
lang: en
description: Setup manual and input reference.
---

# Manual — ICT MultiChart Sync

**Version:** 1.05 · **Status:** V1 contract and Windows/Replay tests passed; commercial release pending.

## 1. Purpose

The **recommended sole owner of analytical-drawing synchronization** across open charts of the same symbol. It replicates creation, modification and deletion of V1 objects produced by Drawing Toolbar. It does not create analysis, trade or synchronize other indicators' visuals.

## 2. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpSyncAllObjects` | `true` | Master switch. |
| `InpSyncLinesToAllTF` | `false` | Opt-in exception: HLines on every TF. |
| `InpDownwardOnly` | `true` | Creation TF and lower for time-based objects. |
| `InpSyncFibos` | `true` | V1 Fibos. |
| `InpSyncLines` | `true` | Trend, HLine and VLine. |
| `InpSyncRectangles` | `true` | V1 FVG, OB, POI and boxes. |

## 3. Installation

1. Open two or more charts of the same symbol.
2. Attach Drawing Toolbar where drawings will be created.
3. Attach MultiChart Sync to participating charts.
4. Keep Downward Only for top-down visibility.
5. Create an H1 FVG and confirm it appears on M15/M5, not H4.

Only `ICT_DRAW_V1_` contract objects are eligible. The same name is retained on every chart.

## 4. Preserved properties

Up to three time/price points, color, style, width, background, fill, text, selection and timeframe mask. For Fibos: level count, values, texts, colors, widths, styles and Ray Right.

## 5. Startup and deletion

At startup it performs three one-second reconciliation passes and then stops the timer; no permanent timer remains. Deleting a V1 drawing propagates immediately. If a sibling TF is outside the mask, its copy is deleted to prevent orphans.

## 6. Troubleshooting

- No sync: different symbol, master off, filtered type or non-V1 name.
- Appears on H4: review mask, Downward Only and Lines To All TF.
- HLine on every TF: disable `InpSyncLinesToAllTF`.
- Change not copied: commit the property edit and verify Sync is active.
- Deletion recreates object: use the corrected propagation/reconciliation build.
- Fibo loses palette: verify v1.05 and per-level property copying.

## 7. Exclusions and architecture

It excludes `MRP_*`, `ICT_DAY_*`, `ICT_KZ_*`, `ICT_LVL_*`, `ICT_SWP_*` and local UI. MarketReplayPro only persists drawings and must not synchronize them. Do not combine another synchronizer on the same objects. Scanning is limited to chart objects and open same-symbol charts.
