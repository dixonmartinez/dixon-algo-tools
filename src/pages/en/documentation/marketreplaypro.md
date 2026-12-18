---
layout: ../../../layouts/DocLayout.astro
title: MarketReplayPro 1.0.0
lang: en
description: Setup manual and input reference.
---

# Manual — MarketReplayPro 1.0.0

**Status:** R1–R5 and X64 Regular 0/0 builds passed. **Blocked from standard MQL5 Market packaging** while `MRP_ReplayEnvironment.mqh` keeps an external `ICT_Killzones` `iCustom` dependency.

## 1. Purpose and architecture

An EA for manual replay, simulated trading, persistent sessions, reports and live mode. Final architecture: Drawing Toolbar creates/edits analytical drawings; MultiChart Sync synchronizes/deletes; MarketReplayPro only persists/restores V1. The EA retains private Entry/SL/TP/BE lines. Older documents advertising internal analytical creation/sync are obsolete.

## 2. Mode and session

| Input | Default | Purpose |
|---|---:|---|
| `InpLanguage` | `LANG_EN` | Interface language. |
| `InpOperatingMode` | `MODE_REPLAY` | Replay or Live; Live can trade a real account. |
| `InpChartRole` | `ROLE_AUTO` | Auto, Master or Slave. |
| `InpSessionName` | `Estrategia_CRT` | Stable save/report identity; avoid problematic characters. |
| `InpSessionScope` | `SCOPE_PER_SYMBOL` | Isolated balance or portfolio. |

One logical session should produce one deterministic HTML/CSV pair, not new files by export date.

## 3. History and symbols

Defaults: Date Range; Total Days 7; Context Days 50; Start/End `2023-12-01/2024-12-31`; Total Bars 25000; Initial Bars 14400; `.Replay` suffix. MultiSymbol is off and secondary symbol is GBPUSD. The selected history mode determines which fields apply. Verify M1 availability first.

## 4. Simulated risk

Balance 100; percent-risk lot mode; Risk 1%; Fixed Lots 0.10; BE offset 0.5 pip; spread 0.8 pip; round-trip commission $5/lot. In Live, validate volume, tick value, margin, SL/TP and broker permissions. No setup guarantees results.

## 5. News

News on, High Only, lines on, auto-download on, Forex Factory URL/local `ff_calendar.csv`, high-news pause and currency filter on. WebRequest requires domain authorization; if it fails (for example 4014), the MT5 calendar fallback may be used according to implementation. Never place credentials in URLs.

## 6. Replay and interface

Start Minimized off; intrabar simulation on; Base Template on; Chart Shift 22%; speed 350 ms, limits 50–2500, step 50. On Wine avoid extreme rates under load: 250–500 ms for heavy review; 50 ms only under validated moderate load.

`InpEngineMode=ENGINE_SYNTHETIC_M1_INTRABAR` uses the centralized `ENUM_SIMULATION_ENGINE` in `MRP_Types.mqh`.

## 7. Telegram and screenshots

Telegram off; token/chat empty; trade/news/brief notifications enabled if Telegram is turned on. Never share token or Chat ID. Visual Journal on, 1280×720, screenshot sending on subject to Telegram. Screenshots involve I/O; validate bursts and privacy.

## 8. New York time

NY Engine on, BrokerToNY -7, User UTC -4, Cursor off, Auto Load Killzones off. The offset is manual and must be reviewed around DST. Keep Cursor off if DMS CandleInfo handles inspection. Visual auto-load is opt-in and the Killzones dependency currently blocks Market packaging.

## 9. Protection and Auto-BE

Prop Protector off; Daily Loss 4%, Total Drawdown 8%, Lock on Breach on. Re-locking must immediately block planning/trading and clear planning lines. Auto-BE is on at 1.0R with +0.5 pip. Test on demo/replay; software protection does not replace broker/prop-firm limits.

## 10. Microstructure

Dynamic News Spread on; multiplier 3.5; duration 2 minutes; SMT Detection on with a second symbol. SMT requires suitable synchronized data. Dynamic spread is a model, not a guaranteed reconstruction of market conditions.

## 11. Condensed workflow

1. Configure history/context and open Replay.
2. Use Play/Pause/Step/Rewind and speed.
3. Plan Buy/Sell, adjust Entry/SL/TP and execute deliberately.
4. Manage BE, partial/full close where available.
5. Save/load; export deterministic HTML/CSV.
6. Use Toolbar + Sync for drawings; EA Save/Load persists V1.

Queued Buy/Sell clicks must not execute or duplicate after session jumps. UI must recover from suspend/resume without recompilation.

## 12. Troubleshooting

- Replay does not open: missing M1, invalid dates, existing custom symbol or permissions.
- News download fails: authorize WebRequest or use fallback/local data.
- State changes after TF switch: validate Master/Slave and session persistence.
- Wine UI is slow: increase milliseconds, reduce operations/layers, avoid H4 Map + HTF Overlay together.
- Drawing does not replicate: MultiChart Sync owns synchronization, not the EA.
- Market validation fails: embed, replace or remove the external Killzones dependency.

## 13. Gates and limitations

R1–R5 passed and source 1.0.0 is frozen. Resolve dependency, revalidate, collect EX5 files, build source-free runtime, clean-install and checksum it. Replay approximates execution from configured M1/intrabar, spread and commission; it cannot guarantee real tick order, slippage or liquidity.
