---
layout: ../../../layouts/DocLayout.astro
title: ICT MultiChart Trader
lang: en
description: Setup manual and input reference.
---

# Manual — ICT MultiChart Trader

**Inspected version:** 1.14 · **Status:** source-documented; **not approved for commercialization in its current architecture**.

## 1. Purpose

A live-trading EA with safety lock, lot control, Buy/Sell, visual Entry/SL/TP planning, Break-Even and symbol-wide closing. It can send, modify and close real trades: test on demo first.

> Finding: the current source still contains analytical-drawing creation and synchronization (`ICT_Sync_`), while the approved architecture assigns creation to Drawing Toolbar and synchronization exclusively to MultiChart Sync. Those inputs are documented as legacy pending removal, not as recommended configuration.

## 2. Safety and trading inputs

| Input | Default | Purpose |
|---|---:|---|
| `InpShowTradingButtons` | `true` | Displays trading controls. |
| `InpVisualMarketOrders` | `true` | Buy/Sell starts visual planning before execution. |
| `InpSafeTradingMode` | `true` | Starts locked and requires arming. |
| `InpConfirmOrders` | `false` | Additional confirmation before sending. |
| `InpDefaultLots` | `0.01` | Initial lot, subject to symbol limits. |
| `InpLotStep` | `0.0` | 0 = dynamic; another value = fixed step. |
| `InpDefaultSLPips` | `25` | 0 permits no SL. |
| `InpDefaultTPPips` | `60` | 0 permits no TP. |
| `InpBEOffsetPips` | `1` | Favorable BE offset. |
| `InpMagicNumber` | `777123` | Sent-order identifier. |
| `InpTradeComment` | `ICT Live` | Order comment. |

## 3. Safe workflow

1. Confirm symbol, account and AutoTrading.
2. Keep the lock closed while configuring.
3. Set lots, SL and TP.
4. Arm deliberately.
5. Press Buy/Sell; Visual Market Orders creates planning lines.
6. Review Entry, SL, TP, risk, reward, R:R and margin.
7. Press Execute; Cancel removes the plan.
8. Re-locking must immediately cancel planning and clear its lines.

BE modifies symbol positions. CLOSE cancels planning and may close positions/delete pending orders for the symbol; use extreme caution. Do not assume Magic Number alone protects unrelated positions.

## 4. Panel

Six anchors plus Custom Pixels. Defaults X/Y `15/35`, Remember Pos on, Mouse Drag on, Start Minimized off. Auto Chart Shift is on at 15%. Terminal variables `ICT_MCT_POS_<symbol>_*` retain position, minimized/armed state, lots and planning state.

## 5. Legacy drawing/sync inputs

`InpSyncDrawings=true`, `InpSyncLinesToAllTF=true`, `InpDownwardOnly=true`, `InpFillBoxes=false`, plus FVG/OB/Liq/BOS/CHoCH colors. The source also contains analytical buttons and creates `ICT_Sync_` objects.

**Recommended transitional setup:** set `InpSyncDrawings=false` and do not use analytical buttons. Use Drawing Toolbar + MultiChart Sync. A future revision should physically remove analytical creation/sync and retain only trading plus private planning lines.

## 6. Troubleshooting and safety

- Buttons do not execute: locked state, AutoTrading off, closed market or invalid volume.
- Buy/Sell click survives jump/suspension: use only the validated deferred/state-aware build; re-lock before continuing.
- Plan returns after restart: Remember Pos persists PLAN; cancel and lock.
- Insufficient margin: do not execute; reduce volume.
- BE/CLOSE affects more than expected: inspect every symbol position/order.
- Panel off-screen: reset position or terminal variables.

## 7. Mandatory gate

Before live use: demo, 0/0 compile, arm/lock, Buy/Sell, market/pending, SL/TP=0, BE, CLOSE, margin, suspend/resume, queued clicks, minimize/drag and cleanup. Resolve the drawing/sync architecture violation before presenting it as a final commercial component.
