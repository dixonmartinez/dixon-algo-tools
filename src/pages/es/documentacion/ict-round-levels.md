---
layout: ../../../layouts/DocLayout.astro
title: ICT Round Levels
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT Round Levels

**Versión documentada:** 1.00  
**Estado:** Manual validado contra fuente; compilación y runtime todavía pendientes.

## 1. Objetivo

Dibuja una rejilla limitada de precios psicológicamente redondos alrededor del precio actual. Permite subdivisiones 00/25/50/75, 00/50 o un paso libre. Es una referencia visual: no demuestra actividad institucional, no predice movimientos y no opera.

## 2. Inicio rápido

Para Forex utiliza `RL_QUARTERS`, escala automática, 3 intervalos arriba/abajo y etiquetas activas. En EURUSD de 5 dígitos, el intervalo 00 automático equivale a 100 pips y sus cuartos a 25 pips.

## 3. Modelo y escala

| Parámetro | Default | Uso |
|---|---:|---|
| `InpLevelModel` | `RL_QUARTERS` | `00/25/50/75`, `00/50` o paso personalizado. |
| `InpScaleMode` | `RL_SCALE_AUTO` | Escala automática o manual. |
| `InpManualWholeInterval` | `0.0100` | Distancia de precio entre dos niveles 00 en modo manual. |
| `InpCustomStep` | `0.0025` | Distancia entre líneas en `RL_CUSTOM_STEP`. |
| `InpIntervalsAbove` | `3` | Intervalos completos arriba; válido 1–20. |
| `InpIntervalsBelow` | `3` | Intervalos completos abajo; válido 1–20. |

En Forex automático: 100 pips por intervalo completo. En otros mercados se calcula un intervalo “agradable” cercano al 1 % del precio, nunca menor a 100 puntos del símbolo. La escala automática es un punto de partida, no una regla universal.

## 4. Presentación

| Parámetro | Default | Uso |
|---|---:|---|
| `InpShowLabels` | `true` | Muestra precio y tipo. |
| `InpColor00` | azul | Niveles 00 y custom. |
| `InpColor25` | gris | Cuartos 25. |
| `InpColor50` | verde | Mitades 50. |
| `InpColor75` | gris | Cuartos 75. |
| `InpStyle00` | `STYLE_SOLID` | Estilo de niveles 00. |
| `InpStyleQuarter` | `STYLE_DOT` | Estilo de los demás. |
| `InpWidth00` | `2` | Grosor 00; válido 1–5. |
| `InpWidthOther` | `1` | Grosor secundario; 1–5. |
| `InpFontSize` | `8` | Tamaño 6–16. |
| `InpLabelShiftBars` | `2` | Desplaza etiquetas hacia barras futuras. |
| `InpMaxTimeframe` | `H4` | Máxima temporalidad visible. |

## 5. Recetas

- **Forex 00/25/50/75:** Quarters + Auto.
- **Gráfico limpio:** Whole Half, 2 intervalos arriba/abajo, labels off.
- **NASDAQ cada 100 puntos:** Manual, Whole Interval `100`, Quarters para 25/50/75.
- **Oro cada 10 unidades:** Manual, Whole Interval `10`.
- **Paso exacto independiente:** Custom Step y especifica la distancia de precio.

Ejemplos Forex con intervalo `0.0100`: `1.07000·00`, `1.07250·25`, `1.07500·50`, `1.07750·75`, `1.08000·00`.

## 6. Actualización

La rejilla se centra alrededor del último cierre. Se reconstruye cuando el precio cambia al siguiente paso o comienza una barra nueva, con cantidad acotada de objetos y sin temporizadores. Las líneas son horizontales y las etiquetas se colocan cerca del extremo derecho temporal.

## 7. Problemas frecuentes

- **Demasiadas líneas:** reduce intervalos o usa Whole Half.
- **Escala inadecuada en índice/cripto:** usa escala manual.
- **Etiquetas fuera de vista:** reduce `InpLabelShiftBars` o desactívalas.
- **No aparece sobre H4:** H4 es el máximo predeterminado.
- **Intervalo rechazado:** valores manual/custom deben ser mayores que cero.
- **Objetos se mueven:** es normal al recentrar la rejilla alrededor del precio.

## 8. Compatibilidad y límites

Puede complementar Key Levels, pero ambos aumentan la densidad de líneas. Evita otra rejilla de precios redondos. Utiliza y elimina objetos `ICT_RL_`. La clasificación 00/25/50/75 depende del intervalo elegido; no representa por sí sola una señal, liquidez confirmada ni participación institucional.

## 9. Gate de validación

Antes de distribuir: compilar X64 Regular con 0/0; probar EURUSD, JPY, oro, índice y cripto; verificar escala auto/manual, cambio de timeframe, etiquetas, limpieza y cantidad máxima de objetos.
