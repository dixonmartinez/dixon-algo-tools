---
layout: ../../../layouts/DocLayout.astro
title: Confirmed Liquidity Sweeps
lang: es
description: Manual y referencia de configuración.
---

# Manual — Confirmed Liquidity Sweeps

**Versión:** 1.00 · **Estado:** validado contra `ICT_LiquiditySweeps.mq5`; runtime comercial pendiente.

## 1. Propósito y regla

Marca el primer barrido confirmado de PDH, PDL y máximos/mínimos de Asia, Londres y Nueva York. Solo evalúa velas cerradas. Un barrido superior exige que la vela sobrepase el nivel y cierre nuevamente dentro; el inferior aplica la regla inversa. No predice una reversión ni es una señal.

## 2. Inicio rápido

Úsalo en M5–M15, día actual, fuentes activas, códigos compactos y alertas desactivadas. Verifica primero la conversión horaria.

## 3. Parámetros

| Parámetro | Default | Función |
|---|---:|---|
| `InpDetectPDH/PDL` | `true` | Detectar barridos del día hábil anterior. |
| `InpDetectAsia/London/NewYork` | `true` | Detectar después de confirmar cada rango. |
| `InpCurrentDayOnly` | `true` | Procesar solo el día NY actual. |
| `InpHistoryDays` | `2` | 1–30; actúa si Current Day Only es false. |
| `InpMaxTimeframe` | `H1` | Máxima temporalidad visible. |
| `InpShowCompactCode` | `true` | Códigos PDH/PDL, AH/AL, LH/LL, NH/NL. |
| `InpShowFullText` | `false` | Texto completo; tiene prioridad sobre código compacto. |
| `InpMarkerSize` | `8` | Tamaño 6–16. |
| Colores PDH/PDL/Asia/London/NY | varios | Identifican la fuente barrida. |
| Horarios Asia | 20:00–00:00 NY | `InpAsiaSH/SM/EH/EM`. |
| Horarios London | 02:00–05:00 NY | `InpLondon*`. |
| Horarios NY | 07:00–10:00 NY | `InpNY*`. |
| `InpAlertPopup/Sound/Push` | `false` | Alertas opt-in del evento recién cerrado. |
| `InpAlertSoundFile` | `alert.wav` | Archivo sonoro disponible en MT5. |
| Modelo horario | Auto DST | Manual `-7`, broker UTC estándar `2`, verano `3`. |

## 4. Marcadores y alertas

`▼` identifica barrido del lado alto y `▲` del lado bajo. Si Full Text y Compact Code están desactivados, queda solo la flecha. Las alertas se emiten únicamente si el evento corresponde a la última vela cerrada procesada, evitando alertar por todo el historial al cargar.

Para push, configura previamente MetaQuotes ID en MT5. Las alertas no deben interpretarse como recomendación operativa.

## 5. Recetas

- **Solo PDH/PDL:** desactiva Asia, London y NY.
- **Solo sesiones:** desactiva PDH/PDL.
- **Revisión histórica:** Current Day Only false + History Days.
- **Gráfico limpio:** compact code true, full text false, alertas false.

## 6. Problemas frecuentes

- No marca una mecha: la vela debe cerrar de nuevo dentro y ser la primera ruptura confirmada.
- No marca sesión: la sesión aún no terminó, falta historial o el horario está desplazado.
- History Days no actúa: desactiva Current Day Only.
- Push no llega: revisa configuración de notificaciones de MT5.
- No aparece en H4: H1 es el máximo predeterminado.

## 7. Compatibilidad y límites

Complementa Key Levels, que permite ver el nivel barrido. Evita detectores duplicados. Depende del timeframe: una confirmación M1 puede diferir de M15. Usa objetos `ICT_SWP_`, eliminados al retirar el indicador. El modo automático supone DST europeo para el bróker.
