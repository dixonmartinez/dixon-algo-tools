---
layout: ../../../layouts/DocLayout.astro
title: ICT HTF Overlay
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT HTF Overlay

**Versión:** 1.00 · **Estado:** validado contra fuente; compilación/runtime pendientes.

## 1. Propósito

Superpone velas o rangos de una temporalidad superior sobre un gráfico inferior. Puede usar datos HTF nativos o agregar las barras del gráfico; el modo agregado evita look-ahead en símbolos Replay reconocidos.

## 2. Parámetros

| Parámetro | Default | Función |
|---|---:|---|
| `InpHigherTimeframe` | `H4` | Temporalidad representada; debe superar la del gráfico. |
| `InpEngine` | `AUTO` | Auto, Native o Aggregate. |
| `InpDisplay` | `HTF_CANDLE` | Vela, caja de rango o ambos. |
| `InpHistoryCandles` | `2` | 1–200 velas HTF. |
| `InpMaxChartTimeframe` | `H1` | Máximo timeframe receptor. |
| `InpShowLabels` | `false` | Etiqueta H1/H4/etc.; `*` indica formación. |
| `InpShowCurrent` | `true` | Incluye vela HTF activa. |
| Bull/Bear/Neutral | turquesa/rojo/gris | Color por relación open-close. |
| `InpOutlineStyle` | `SOLID` | Contorno del cuerpo. |
| `InpBodyWidth` | `2` | Grosor 1–5. |

## 3. Motores

- `AUTO`: usa Aggregate si el nombre contiene `Replay` o `.replay`; Native en otros símbolos.
- `NATIVE`: consulta directamente OHLC de `InpHigherTimeframe`.
- `AGGREGATE`: construye OHLC con barras del timeframe actual, hasta 10 000 por vela.

Para replay, usa Auto con símbolos reconocidos o fuerza Aggregate. Native puede exponer el OHLC completo de una vela HTF todavía no completada según el entorno de replay.

## 4. Modos visuales

- `HTF_CANDLE`: mecha y cuerpo sin relleno.
- `HTF_RANGE_BOX`: contorno high-low.
- `HTF_BOTH`: ambos; es más denso.

## 5. Recetas

- **H4 sobre M15:** defaults.
- **Contexto limpio:** Range Box, 2 velas, current true, labels false.
- **Replay seguro:** Engine Aggregate.
- **Solo cerradas:** Show Current false.
- **D1 sobre H1:** Higher TF D1; verifica historial suficiente.

## 6. Problemas frecuentes

- Aviso “Higher timeframe should exceed chart timeframe”: selecciona una TF superior.
- No aparece: gráfico mayor que Max Chart TF, falta historial o no coincide una barra nativa exacta.
- Replay muestra futuro: fuerza Aggregate y verifica el nombre/símbolo.
- Demasiados objetos: reduce History Candles o evita Both.
- Vela neutral casi plana: el cuerpo recibe una altura mínima de un punto para ser visible.

## 7. Compatibilidad y límites

Es alternativa a H4 CandleMap, no complemento visual recomendado. HTF Overlay usa buckets alineados por segundos del terminal; no ofrece ancla CRT personalizada. Objetos `ICT_HTF_` se eliminan al retirar o exceder timeframe. Validar live/replay, motores, vela activa, limpieza y rendimiento.
