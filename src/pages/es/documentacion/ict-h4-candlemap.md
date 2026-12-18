---
layout: ../../../layouts/DocLayout.astro
title: ICT H4 CandleMap
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT H4 CandleMap

**Versión:** 1.00 · **Estado:** validado contra fuente; compilación/runtime pendientes.

## 1. Propósito

Agrega velas del timeframe actual en bloques H4 y proyecta su estructura en gráficos inferiores sin consultar OHLC H4 futuro. Está diseñado para replay seguro y para estudiar bloques H4 con base bróker, Nueva York o ancla personalizada.

## 2. Bases temporales

- `H4_BROKER_TIME`: bloques naturales del servidor.
- `H4_NEW_YORK_TIME`: bloques H4 desde 00:00 NY.
- `H4_CUSTOM_ANCHOR`: ancla personalizada en hora del bróker.
- `H4_NEW_YORK_CUSTOM_ANCHOR`: ancla en hora NY; default 01:00 para bloques CRT 01–05, 05–09 y 09–13.

## 3. Parámetros

| Parámetro | Default | Función |
|---|---:|---|
| `InpTimeBasis` | NY Custom Anchor | Base temporal. |
| `InpCustomAnchorHour/Minute` | `1/0` | Ancla válida 00:00–23:59. |
| `InpHistoryBlocks` | `4` | Bloques a mostrar, 1–200. |
| `InpShowCRTMorningBlocks` | `true` | Permite inicios NY 01, 05, 09. |
| `InpShowCRTAfternoonBlocks` | `false` | Permite 13, 17, 21. |
| `InpMaxDisplayTF` | `H1` | Máximo timeframe del gráfico. |
| `InpShowSeparators` | `true` | Línea vertical de inicio. |
| `InpShowLabels` | `true` | Hora H4 y zona `NY`/`BRK`; `*` indica bloque en formación. |
| `InpShowRangeBox` | `false` | Contorno high-low del bloque. |
| `InpShowOpen` | `true` | Segmento del open H4. |
| `InpShowHighLow` | `true` | Segmentos H4 high/low. |
| `InpShowHighLowLabels` | `false` | Etiquetas H4H/H4L. |
| `InpHighLowStyle` | `DOT` | Estilo H/L. |
| Bull/Bear colors | verde/rojo | Color según close frente a open. |
| Separator color/style | gris/dot | Apariencia de separadores. |
| Broker UTC Standard/Summer | `2/3` | Conversión NY, calendario DST europeo. |

En modo NY Custom debe estar activo al menos Morning o Afternoon.

## 4. Recetas

- **CRT mañana:** valores predeterminados.
- **CRT día completo:** activa Morning y Afternoon.
- **H4 del bróker:** Time Basis Broker; los filtros CRT dejan de aplicarse.
- **Solo niveles:** desactiva box, separadores y label; deja Open y High/Low.
- **Mapa visual:** activa range box y labels H4H/H4L.

## 5. Funcionamiento y rendimiento

Cada bloque se agrega con `CopyRates` del timeframe actual, con límite de 5000 barras por bloque. El bloque activo usa datos solo hasta la barra disponible. Se actualiza al cambiar barra/high/low; no usa timer ni redraw continuo. Los objetos tienen prefijo `ICT_H4MAP_`.

## 6. Problemas frecuentes

- No aparece: el gráfico está sobre Max Display TF o no hay suficientes datos inferiores.
- Faltan bloques: los filtros Morning/Afternoon excluyen otros inicios.
- Horas NY desplazadas: corrige UTC estándar/verano del bróker.
- Inicialización rechazada: ancla inválida o ambos filtros CRT desactivados en modo NY Custom.
- H/L cambian en bloque actual: es normal mientras se forma.

## 7. Compatibilidad y límites

No se recomienda usar simultáneamente con HTF Overlay por saturación visual. La agregación depende del historial del timeframe actual. El calendario automático del bróker es europeo. Validar M15 live, replay sin look-ahead, cambios de timeframe, limpieza y Wine.
