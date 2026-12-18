---
layout: ../../../layouts/DocLayout.astro
title: ICT Drawing Toolbar
lang: en
description: Setup manual and input reference.
---

# Manual — ICT Drawing Toolbar

**Version:** 1.03 · **Status:** validated against source and the V1 contract; main Windows/Replay tests passed.

## 1. Purpose

Creates and edits analytical drawings. It is the **recommended sole creator** of V1 drawings; MultiChart Sync replicates them and MarketReplayPro only saves/restores them. Names follow `ICT_DRAW_V1_<TOOL>_<TF>_<CHARTID>_...`.

## 2. Tools

FVG, Order Block, horizontal Liquidity, BOS, CHoCH, OTE Fibo, Range Box, rectangular POI, Extension Fibo, CRT/Equilibrium Fibo, Trendline, HLine and VLine.

Rectangles, Fibos, BOS, CHoCH and Trendline use two clicks. HLine, VLine and Liquidity use one. Switching tools cancels the first point. Panel clicks are not drawing points; a short activation suppression prevents button click-through.

## 3. Inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpPositionPreset` | `POS_TOP_LEFT` | Six anchors or custom pixels. |
| `InpOffsetX/Y` | `25/45` | Margins/position. |
| `InpEnableMouseDrag` | `true` | Header drag. |
| `InpRememberPos` | `true` | Retains position across TF changes. |
| `InpStartMinimized` | `false` | Initial state unless saved state prevails. |
| Header/Bg colors | dark blue | Panel appearance. |
| FVG/OB/Liq/BOS/CHoCH colors | cyan/violet/gold/green/red | Initial drawing colors. |
| `InpFillBoxes` | `false` | Initial fill; runtime button affects new objects. |
| `InpDownwardOnly` | `true` | Visible on creation TF and lower, never higher. |

## 4. Use

1. Select a tool.
2. Mark one or two points as required.
3. Edit with standard MT5 object properties.
4. `Fill ON/OFF` affects new FVG/OB/POI objects only.
5. Drag by the header; minimizing has a separate control.

OTE Fibo retains per-level colors. Sync should copy each level's value, text, color, style and width after property edits.

## 5. Visibility and synchronization

With Downward Only, an H1 drawing appears on H1 and lower charts, not H4. Attach MultiChart Sync to same-symbol charts to propagate it. Toolbar does not synchronize by itself.

## 6. Troubleshooting

- Missing on a higher TF: correct downward hierarchy behavior.
- Accidental first point: use the click-suppression build and avoid rapid double clicks.
- Dragging minimizes: unexpected; drag the header and verify version.
- Fill does not alter an old box: runtime fill affects new objects only.
- No replication: attach/enable MultiChart Sync on sibling charts.
- Fibo loses colors: review Sync and Save/Load persistence.

## 7. Compatibility and limitations

MarketReplayPro neither creates nor synchronizes these drawings; it only persists V1. `MRP_*`, `ICT_DAY_*`, `ICT_KZ_*`, `ICT_LVL_*` and `ICT_SWP_*` are excluded. Explicit Escape cancellation remains listed for retest in migration notes. Validate every tool, deletion, properties and Wine before an independent release.
