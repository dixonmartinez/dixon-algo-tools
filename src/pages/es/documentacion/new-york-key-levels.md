---
layout: ../../../layouts/DocLayout.astro
title: New York Key Levels
lang: es
description: Manual y referencia de configuración.
---

# Manual — New York Key Levels

**Versión documentada:** 1.00  
**Estado:** Documentación validada contra fuente; lanzamiento comercial condicionado a la prueba First Touch y gates de runtime.

## 1. Objetivo

Muestra PDH/PDL, True Day Open de medianoche NY y máximos/mínimos **confirmados** de Asia, Londres, Nueva York y, opcionalmente, London Close. No incluye niveles semanales ni mensuales y no genera señales.

## 2. Inicio rápido

En M15: conserva `InpCurrentDayOnly=true`, PDH/PDL y TDO activos, Asia/London/NY activos y máximo H1. Los niveles de sesión aparecen solamente cuando termina la sesión configurada.

## 3. Visibilidad

| Parámetro | Default | Uso |
|---|---:|---|
| `InpHistoryDays` | `2` | 1–30 días; solo actúa si Current Day Only es `false`. |
| `InpMaxTimeframe` | `H1` | Máxima temporalidad visible. |
| `InpCurrentDayOnly` | `true` | Limita la salida al día NY actual. |
| `InpShowLabels` | `false` | Etiquetas al extremo de las líneas. |
| `InpLabelFontSize` | `7` | Rango válido 6–16. |

## 4. Previous Day y TDO

| Parámetro | Default | Uso |
|---|---:|---|
| `InpShowPreviousDayHL` | `true` | Activa PDH/PDL del día hábil anterior. |
| `InpColorPDH/PDL` | verde/rojo | Colores independientes. |
| `InpPreviousDayStyle` | `STYLE_DASH` | Estilo de ambas líneas. |
| `InpShowTDO` | `true` | Apertura de la primera vela en 00:00 NY. |
| `InpColorTDO` | azul claro | Color del TDO. |
| `InpTDOStyle` | `STYLE_DASH` | Estilo del TDO. |
| `InpTDOExtension` | `TO_DAY_END` | Forma de extensión. |

PDH/PDL se extienden durante el día correspondiente. El TDO depende de que exista historial en la frontera de medianoche.

## 5. Sesiones

| Sesión | Activa | Horario NY | Color |
|---|---:|---:|---|
| Asia | Sí | 20:00–00:00 del día previo | violeta |
| London | Sí | 02:00–05:00 | azul |
| New York | Sí | 07:00–10:00 | naranja |
| London Close | No | 10:00–12:00 | rosa |

Interruptores: `InpShowAsiaHL`, `InpShowLondonHL`, `InpShowNewYorkHL`, `InpShowLondonCloseHL`. Los campos `SH/SM/EH/EM` controlan horas y minutos. `InpSessionStyle` y los colores controlan la apariencia.

## 6. Extensiones

- `ICT_EXTEND_TO_END`: para sesiones termina en el cierre de la propia sesión.
- `ICT_EXTEND_TO_DAY_END`: extiende hasta el fin del día NY.
- `ICT_EXTEND_RAY_RIGHT`: proyecta un rayo hacia la derecha.
- `ICT_EXTEND_TO_FIRST_TOUCH`: intenta terminar en el primer toque posterior.

**Advertencia:** First Touch sigue pendiente de verificar específicamente cuando el toque ocurre en la primera vela M1 posterior al cierre. No debe presentarse como aprobado hasta superar esa prueba. En el TDO, `TO_END` y `TO_DAY_END` usan efectivamente el final del día en la implementación actual.

## 7. Conversión horaria

`InpTimeModel=AUTO_DST`, manual `-7`, broker estándar `2` y verano `3`. Todos los horarios de sesión se interpretan en Nueva York. Brokers con reglas DST no europeas requieren modo manual.

## 8. Recetas

- **Solo PDH/PDL y TDO:** desactiva las cuatro sesiones.
- **Solo rangos confirmados:** desactiva Previous Day y TDO.
- **Historial:** `InpCurrentDayOnly=false` y selecciona `InpHistoryDays`.
- **Gráfico limpio:** etiquetas desactivadas, H1 máximo y London Close desactivado.

## 9. Problemas frecuentes

- **History Days no cambia nada:** Current Day Only está activo.
- **Una sesión no aparece:** aún no terminó, está desactivada o falta historial.
- **Horario desplazado:** revisa conversión y offsets.
- **No aparece en H4:** máximo H1.
- **First Touch termina tarde:** prueba la primera vela posterior; es un gate conocido.
- **PDH/PDL tras fin de semana:** se busca el día hábil previo; verifica datos del bróker.

## 10. Compatibilidad y límites

Complementa Day Structure y Killzones; puede duplicar líneas si otro indicador dibuja los mismos niveles. Usa objetos `ICT_LVL_` y los elimina al retirarse. Los resultados dependen del timeframe, historial y fronteras de `CopyRates`. No anuncia niveles weekly/monthly.
