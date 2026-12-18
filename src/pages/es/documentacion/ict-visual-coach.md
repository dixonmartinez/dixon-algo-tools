---
layout: ../../../layouts/DocLayout.astro
title: ICT Visual Coach
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT Visual Coach

**Estado:** validado contra `ICT_Visual_Coach.mq5`; herramienta amplia, runtime/comercial pendiente.

## 1. Propósito

Indicador pedagógico multicapa: niveles diarios/semanales/mensuales, sesiones, FVG/CE, liquidez, sweeps, MSS y HUD. Para evitar duplicados, usa el preset limpio o desactiva módulos que ya cubren Killzones, Key Levels y Liquidity Sweeps.

## 2. General

| Parámetro | Default | Uso |
|---|---:|---|
| `InpCoachPreset` | `PRESET_DAILY_LEVELS_ONLY` | Niveles diarios limpios o suite SMC completa según enum. El preset puede gobernar módulos. |
| `InpLanguage` | `LANG_ES` | Interfaz ES/EN. |
| `InpHudX/Y` | `20/25` | Posición desde borde derecho/superior. |
| `InpBrokerToNYOffset` | `-7` | Conversión manual a NY. |
| `InpMaxLookbackBars` | `300` | Límite de análisis para rendimiento. |

## 3. FVG, liquidez y MSS

- FVG: Show false, mínimo 2 pips, CE false, ocultar mitigados true, máximo activos 5, colores bull/bear/CE.
- Liquidez: Pools false, Swing Strength 3, Sweeps false, colores BSL/SSL.
- MSS: Show false, colores bull lime y bear red.

Activar todos simultáneamente aumenta objetos y carga. `MinFvgPips` usa unidades pip del símbolo; debe calibrarse en metales/índices.

## 4. Sesiones NY

Show Killzones/HUD, Highlight, Draw Boxes, Fill Boxes, Liquidity Levels y Session EQ están en false. Auto Mitigate true; Current Day Only true; History 5; labels true; Labels Only Active true; Killzones on H1 false. Horarios: Asia 20–00, London 02–05, NY 07–10. Colores de Asia/London/NY/EQ son configurables.

Recomendación arquitectónica: deja `InpDrawSessionBoxes=false` y usa Trading Session Killzones. Si Visual Coach dibuja niveles de sesión, evita Key Levels equivalentes.

## 5. Referencias diarias

| Parámetro | Default | Uso |
|---|---:|---|
| `InpDailyCycleMode` | `DAILY_CYCLE_BROKER_D1` | Día D1 del broker o ciclo NY según enum. |
| PDH/PDL/PDEQ | true/true/true | Rango previo y 50 %. |
| Extend Unmitigated Daily | false | Proyección a jornadas futuras. |
| Midnight Open | true | Apertura 00:00 NY. |
| NY Open | false | Apertura configurable, default 08:30 NY. |
| Colores | azul/rojo/dorado/cyan | Apariencia por nivel. |

## 6. Macro HTF

PWH/PWL/PWEQ están activos, historial 4 semanas. PMH/PML/PMEQ activos, historial 3 meses. `InpShowHTFOnH1=false` mantiene referencias macro principalmente en H4 y superiores. Cada familia dispone de colores independientes.

## 7. Presets de uso

- **Limpio:** Daily Levels Only; no FVG, pools, sweeps, MSS ni cajas.
- **Sesiones:** activa HUD/monitor, pero usa Killzones externo para cajas.
- **Full SMC educativo:** activa módulos gradualmente, Lookback 300 y límites de FVG.
- **Macro:** usa H4/D1, weekly/monthly activos y Show HTF on H1 false.

## 8. Problemas frecuentes

- Cambio manual no se refleja: el preset puede imponer comportamiento; selecciona el modo apropiado.
- Duplicados: hay módulos equivalentes activos en otros indicadores.
- Demasiadas líneas: Current Day Only, Labels Only Active y límites históricos.
- Hora desplazada: offset manual no cambia automáticamente con DST.
- Lentitud: reduce Lookback, historial, FVG activos y capas.
- Semanas/meses faltantes: carga historial HTF del bróker.

## 9. Límites

Es un coach visual, no una señal. Las etiquetas “institucional/SMC” describen reglas programadas, no participación real demostrada. No debe reemplazar los productos modulares en una configuración comercial limpia. Validar presets contra inputs, mitigación, TF, limpieza, Wine y ausencia de look-ahead.
