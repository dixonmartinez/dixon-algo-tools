---
layout: ../../../layouts/DocLayout.astro
title: Trading Session Killzones
lang: es
description: Manual y referencia de configuración.
---

# Manual — Trading Session Killzones

**Versión documentada:** 4.00 + corrección de anclaje diurno  
**Estado:** Validado contra `ICT_Killzones.mq5`; compilación y prueba de sesión 08:30–11:00 confirmadas por el usuario.

## 1. Objetivo

Dibuja rangos históricos y en curso para Asia, Londres, Nueva York, London Close, NY PM y ventanas Silver Bullet. Todos los horarios introducidos representan **hora de Nueva York**. No produce señales ni opera.

## 2. Inicio rápido

Para presets normales, selecciona `KZ_ICT_CORE` o `KZ_FOREX_CLASSIC`. Para modificar horarios, selecciona obligatoriamente `KZ_CUSTOM`; los otros presets sustituyen los horarios de las cuatro sesiones principales.

## 3. Presentación

| Parámetro | Predeterminado | Uso |
|---|---:|---|
| `InpSessionStyle` | `ICT_STYLE_BOX_OUTLINE` | Línea inferior, caja rellena, caja de contorno o ambos. |
| `InpPreset` | `KZ_ICT_CORE` | Custom, ICT Core o Forex Classic. |
| `InpHistoryDays` | `2` | Días hábiles, 1–30. |
| `InpMaxTimeframe` | `H1` | Máxima temporalidad visible. |
| `InpShowLabels` | `false` | Las etiquetas solo aparecen en estilos con línea inferior: `UNDERLINE` o `BOTH`. |
| `InpFontSize` | `8` | 6–16. |
| `InpUnderlineOffsetPips` | `15` | Distancia de la línea bajo el mínimo. |
| `InpLabelLaneSpacingPips` | `8` | Separación vertical entre etiquetas de sesiones. |

## 4. Sesiones y parámetros

Cada sesión utiliza: interruptor `Show`, hora/minuto inicial (`SH/SM`), hora/minuto final (`EH/EM`), color y, cuando existe, etiqueta.

| Sesión | Activada | Horario predeterminado NY | Parámetros base |
|---|---:|---:|---|
| Asia | Sí | 20:00–00:00 | `InpShowAsia`, `InpAsia*`, color/label Asia |
| London | Sí | 02:00–05:00 | `InpShowLondon`, `InpLondon*` |
| New York | Sí | 07:00–10:00 | `InpShowNY`, `InpNY*` |
| London Close | Sí | 10:00–12:00 | `InpShowLondonClose`, `InpLC*` |
| New York PM | No | 13:30–16:00 | `InpShowNYPM`, `InpNYPM*` |
| SB London | No | 03:00–04:00 | `InpShowSBLondon`, `InpSBLondon*` |
| SB NY AM | No | 10:00–11:00 | `InpShowSBNYAM`, `InpSBNYAM*` |
| SB NY PM | No | 14:00–15:00 | `InpShowSBNYPM`, `InpSBNYPM*` |

`InpColorSB` controla las tres Silver Bullet. Una hora final igual o menor que la inicial se interpreta como cruce de medianoche.

## 5. Presets

- `KZ_CUSTOM`: respeta todos los horarios introducidos.
- `KZ_ICT_CORE`: fuerza Asia 20–00, London 02–05, NY 07–10 y LC 10–12.
- `KZ_FOREX_CLASSIC`: fuerza Asia 19–00, London 01–05, NY 07–11 y LC 10–12.

Los interruptores, colores y ventanas opcionales permanecen configurables.

## 6. Receta: una sola sesión 08:30–11:00 NY

```text
InpPreset=KZ_CUSTOM
InpShowAsia=true
InpAsiaSH=8  InpAsiaSM=30
InpAsiaEH=11 InpAsiaEM=0
InpLabelAsia=New York AM
InpShowLondon=false
InpShowNY=false
InpShowLondonClose=false
InpShowNYPM=false
InpShowSBLondon=false
InpShowSBNYAM=false
InpShowSBNYPM=false
```

Puede reutilizarse Asia como ventana personalizada. La corrección actual distingue intervalos nocturnos de intervalos del mismo día, por lo que 08:30–11:00 también aparece en el día actual.

## 7. Hora histórica

| Parámetro | Default | Uso |
|---|---:|---|
| `InpTimeModel` | `ICT_TIME_AUTO_DST` | NY DST + calendario europeo del bróker. |
| `InpManualBrokerToNY` | `-7` | Horas sumadas al horario del bróker en modo manual. |
| `InpBrokerUTCStandard` | `2` | Offset invernal. |
| `InpBrokerUTCSummer` | `3` | Offset de verano. |

## 8. Problemas frecuentes

- **Ignora mis horarios:** cambia el preset a `KZ_CUSTOM`.
- **No aparece hoy:** confirma que la hora NY ya alcanzó el inicio y usa la compilación con corrección de anclaje.
- **No veo etiquetas:** selecciona `UNDERLINE` o `BOTH` y activa labels.
- **Desplazado una hora:** revisa DST y offsets.
- **No aparece en H4:** H1 es el máximo predeterminado.
- **Caja incompleta:** durante una sesión activa se actualiza hasta la vela disponible.

## 9. Compatibilidad y límites

Complementa Day Structure y Key Levels. Evita cajas duplicadas. Los rangos dependen de los datos del bróker y del timeframe. Usa objetos `ICT_KZ_`, que se eliminan al retirar el indicador. El modo automático no cubre brokers con calendarios DST no europeos; usa manual en ese caso.
