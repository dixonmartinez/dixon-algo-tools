---
layout: ../../../layouts/DocLayout.astro
title: Candle Information Panel (DMS CandleInfo)
lang: es
description: Manual y referencia de configuración.
---

# Manual — Candle Information Panel (DMS CandleInfo)

**Versión:** 3.14 · **Estado:** validado contra `DMS-CandleInfo.mq5`; gates comerciales pendientes.

## 1. Propósito

Panel informativo arrastrable y minimizable para inspeccionar velas: fecha/hora, OHLC, volumen, rango, cuerpo, mechas, equilibrio 50 %, spread y referencias horarias. No genera señales ni opera.

## 2. Uso básico

Haz clic en una vela para fijarla; la selección permanece al cambiar GMT, panel o timeframe cuando los datos existen. Usa botones `SRV`, `NY`, `LDN`, el botón de línea y el control separado de minimizar. Arrastrar el panel no debe minimizarlo.

## 3. Parámetros

| Parámetro | Default | Función |
|---|---:|---|
| `InpServerGMT` | `2` | UTC actual del servidor. |
| `InpNYGMT` | `-5` | UTC NY; cambiar a -4 en verano. |
| `InpLondonGMT` | `0` | UTC Londres; cambiar a +1 en verano. |
| `InpLanguage` | English | Días/meses EN o ES. |
| `InpStartX/Y` | `30/35` | Posición inicial sin memoria. |
| `InpRememberPos` | `true` | Guarda X, Y y estado minimizado en Global Variables del terminal por símbolo. |
| `InpFontSize` | `9` | Tamaño del texto. |
| `InpEnableDrag` | `true` | Permite mover el panel. |
| `InpStartMinimized` | `false` | Inicio minimizado si no prevalece estado guardado. |
| `InpShowWickBreakdown` | `true` | Mecha superior/inferior y porcentajes; referencia de rechazo, no señal. |
| `InpShow50Equilibrium` | `true` | Nivel medio de la vela seleccionada. |
| `InpShowLiveSpread` | `true` | Spread actual del broker. |
| `InpDynamicBorder` | `true` | Borde según dirección de vela. |
| `InpEnableHotkeys` | `true` | Activa teclas configuradas. |
| `InpKeyMinimize` | `I` | Minimizar/restaurar. |
| `InpKeyLine` | `V` | Línea guía on/off. |
| `InpKeyGMT` | `G` | Ciclo SRV→NY→LDN. |
| `InpShowLineDef` | `true` | Línea vertical visible inicialmente. |
| `InpLineStyle` | `STYLE_DOT` | Estilo de la guía. |

## 4. Horarios y DST

Los offsets son manuales. Actualízalos cuando corresponda: NY normalmente -5/-4 y Londres 0/+1. Server GMT depende del bróker. En intradía la hora se convierte con `GMT seleccionado - Server GMT`. En D1/superior, interpreta fechas con cuidado según la apertura de vela del bróker.

## 5. Atajos sin colisión

Las teclas son strings configurables. Usa una sola letra distinta para cada acción y evita teclas ya asignadas por MT5, otros indicadores o Drawing Toolbar. Si hay conflicto, cambia I/V/G o desactiva hotkeys. Los botones siguen disponibles.

## 6. Recetas

- **Inspección limpia:** wick y 50 % activos, spread activo, línea guía activa.
- **Panel compacto:** Start Minimized o botón minimizar.
- **Sin interacción de teclado:** Enable Hotkeys false.
- **Presentación:** spread off y borde dinámico on.

## 7. Problemas frecuentes

- Hora incorrecta: ajusta los tres GMT manualmente tras DST.
- Posición antigua: desactiva Remember Pos temporalmente o borra Global Variables `DMS_POS_<símbolo>_*`.
- Panel fuera de pantalla: el código lo limita al área visible al cargar/cambiar tamaño.
- Tecla no responde: foco del gráfico, hotkeys activos y ausencia de conflicto.
- Spread cambia aunque vela esté fijada: es spread en vivo, por diseño.
- Línea no sigue: selecciona otra vela o vuelve a activarla.

## 8. Rendimiento, propiedad y límites

Usa eventos y caché anti-lag, sin temporizador de alta frecuencia. Los objetos llevan prefijo `DMS_`. La interpretación de mechas/50 % es descriptiva; no confirma barridos ni resultados. Validar arrastre, minimizado, suspend/resume, timeframe, Wine y hotkeys antes de publicar.
