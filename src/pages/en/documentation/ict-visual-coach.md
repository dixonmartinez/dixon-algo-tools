---
layout: ../../../layouts/DocLayout.astro
title: ICT Visual Coach
lang: en
description: Setup manual and input reference.
---

# Manual — ICT Visual Coach

**Status:** validated against `ICT_Visual_Coach.mq5`; broad tool with runtime/commercial gates pending.

## 1. Purpose

A multi-layer educational indicator: daily/weekly/monthly levels, sessions, FVG/CE, liquidity, sweeps, MSS and HUD. To prevent duplicates, use the clean preset or disable modules already covered by Killzones, Key Levels and Liquidity Sweeps.

## 2. General

| Input | Default | Purpose |
|---|---:|---|
| `InpCoachPreset` | `PRESET_DAILY_LEVELS_ONLY` | Clean daily levels or full SMC according to enum; presets may govern modules. |
| `InpLanguage` | `LANG_ES` | ES/EN interface. |
| `InpHudX/Y` | `20/25` | Position from right/top edges. |
| `InpBrokerToNYOffset` | `-7` | Manual broker-to-NY conversion. |
| `InpMaxLookbackBars` | `300` | Performance-bounded analysis. |

## 3. FVG, liquidity and MSS

- FVG: Show off, minimum 2 pips, CE off, hide mitigated on, maximum active 5, bull/bear/CE colors.
- Liquidity: Pools off, Swing Strength 3, Sweeps off, BSL/SSL colors.
- MSS: Show off, bull lime and bear red.

Enabling every module increases objects and workload. `MinFvgPips` uses symbol pip units and needs calibration on metals/indices.

## 4. NY sessions

Killzone HUD, Highlight, Boxes, Fill, Liquidity Levels and Session EQ default off. Auto Mitigate on; Current Day Only on; History 5; labels on; Labels Only Active on; Killzones on H1 off. Schedules: Asia 20–00, London 02–05, NY 07–10. Session/EQ colors are configurable.

Architectural recommendation: keep session boxes off and use Trading Session Killzones. If Coach draws session levels, avoid equivalent Key Levels output.

## 5. Daily references

| Input | Default | Purpose |
|---|---:|---|
| `InpDailyCycleMode` | `DAILY_CYCLE_BROKER_D1` | Broker D1 or NY cycle according to enum. |
| PDH/PDL/PDEQ | true/true/true | Previous range and midpoint. |
| Extend Unmitigated Daily | false | Projection into later days. |
| Midnight Open | true | NY 00:00 open. |
| NY Open | false | Configurable, default 08:30 NY. |
| Colors | blue/red/gold/cyan | Per-level appearance. |

## 6. Macro HTF

PWH/PWL/PWEQ are enabled with 4 weeks of history. PMH/PML/PMEQ are enabled with 3 months. `InpShowHTFOnH1=false` keeps macro references mainly on H4 and above. Each family has independent colors.

## 7. Usage presets

- **Clean:** Daily Levels Only; no FVG, pools, sweeps, MSS or boxes.
- **Sessions:** enable HUD monitoring but use external Killzones for boxes.
- **Educational Full SMC:** enable modules gradually, keep lookback 300 and FVG limits.
- **Macro:** use H4/D1, weekly/monthly on, HTF on H1 off.

## 8. Troubleshooting

- Manual toggle has no effect: the preset may govern behavior; select the proper mode.
- Duplicates: equivalent modules are active in separate indicators.
- Too many lines: use Current Day Only, Labels Only Active and shorter histories.
- Shifted time: manual offset does not adjust itself for DST.
- Slow chart: reduce lookback, history, active FVG and layers.
- Missing weeks/months: load broker HTF history.

## 9. Limitations

This is a visual coach, not a signal. “Institutional/SMC” labels describe programmed rules, not proven institutional participation. It should not replace modular products in a clean commercial setup. Validate presets versus inputs, mitigation, TF visibility, cleanup, Wine and no look-ahead.
