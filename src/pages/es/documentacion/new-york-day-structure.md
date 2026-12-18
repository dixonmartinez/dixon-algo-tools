---
layout: ../../../layouts/DocLayout.astro
title: New York Day Structure
lang: es
description: Manual y referencia de configuración.
---

# Manual — New York Day Structure

**Versión documentada:** 1.00  
**Estado:** Validado contra `ICT_DayStructure.mq5`

## 1. Objetivo

Organiza gráficos intradía con separadores de las 00:00 de Nueva York y etiquetas de día/fecha. No genera señales ni opera. Los sábados y domingos se omiten y, con la configuración predeterminada, no se muestra por encima de H1.

## 2. Inicio rápido

1. Añádelo a un gráfico M15 o M30.
2. Mantén `ICT_TIME_AUTO_DST` si el bróker usa horario europeo UTC+2/UTC+3.
3. Comprueba que el separador coincida con las 00:00 de Nueva York.
4. Si no coincide, corrige los offsets o usa modo manual.

Configuración limpia recomendada: historial 5, línea y etiqueta activas, formato `DAY_TAG_DAY_ONLY`, máximo H1.

## 3. Parámetros

| Parámetro | Predeterminado | Uso |
|---|---:|---|
| `InpLanguage` | `ICT_LANG_ENGLISH` | Etiquetas en inglés o español. |
| `InpHistoryDays` | `5` | Días hábiles recientes; rango válido 1–30. |
| `InpMaxTimeframe` | `H1` | Máxima temporalidad en que aparecen los objetos. |
| `InpShowMidnightLine` | `true` | Muestra el separador de medianoche NY. |
| `InpShowDateTag` | `true` | Muestra la etiqueta bajo el rango del día. |
| `InpShowWeekNumber` | `false` | Añade `WEEK/SEM`; es un cálculo interno de referencia. |
| `InpTagFormat` | `DAY_TAG_DAY_ONLY` | `DAY_DATE`, solo día o solo fecha. |
| `InpMidnightColor` | turquesa | Color de línea y etiqueta. |
| `InpMidnightStyle` | `STYLE_SOLID` | Estilo del separador. |
| `InpTagOffsetPips` | `10.0` | Distancia bajo el mínimo diario; debe ser ≥ 0. |
| `InpFontSize` | `9` | Tamaño válido 6–16. |
| `InpTimeModel` | `ICT_TIME_AUTO_DST` | Conversión automática o manual. |
| `InpManualBrokerToNY` | `-7` | Horas sumadas al horario del bróker para obtener NY en modo manual. |
| `InpBrokerUTCStandard` | `2` | UTC del bróker en invierno. |
| `InpBrokerUTCSummer` | `3` | UTC del bróker en verano. |

## 4. Conversión horaria

`AUTO_DST` aplica las reglas DST de Nueva York y supone calendario europeo para el bróker. Para un bróker UTC+2/UTC+3 normalmente se conservan `2` y `3`. En modo manual: `hora NY = hora bróker + InpManualBrokerToNY`.

Ejemplo: bróker 07:00 y NY 00:00 → `-7`.

## 5. Recetas

- **Solo separadores:** `InpShowMidnightLine=true`, `InpShowDateTag=false`.
- **Solo etiquetas:** línea `false`, etiqueta `true`.
- **Etiqueta española compacta:** idioma español + `DAY_TAG_DAY_ONLY`.
- **Día y fecha:** `DAY_TAG_DAY_DATE`; aumenta espacio visual.

## 6. Compatibilidad

Complementa Killzones y Key Levels. Evita otro indicador que dibuje los mismos separadores. El indicador es dueño únicamente de objetos con prefijo `ICT_DAY_`.

## 7. Problemas frecuentes

- **No aparece en H4/D1:** H1 es el máximo predeterminado; es intencional.
- **Medianoche desplazada:** verifica offsets y modelo horario.
- **Etiqueta muy baja:** reduce `InpTagOffsetPips`.
- **Faltan fines de semana:** se omiten deliberadamente.
- **Falta historial:** carga datos del símbolo y aumenta `InpHistoryDays`.

## 8. Limitaciones y control

Depende de las marcas de tiempo e historial del bróker. El cálculo de semana no se anuncia como ISO. Al retirarlo elimina sus objetos. Prueba M1/M15/M30/H1, semanas de cambio DST y limpieza antes de publicar una actualización.
