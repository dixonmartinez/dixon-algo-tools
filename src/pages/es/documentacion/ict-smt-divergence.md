---
layout: ../../../layouts/DocLayout.astro
title: ICT SMT Divergence
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT SMT Divergence

**Estado:** validado contra fuente; compilación/runtime comercial pendientes.

## 1. Propósito

Compara swings normalizados del símbolo actual y otro correlacionado para señalar divergencias SMT. Es una detección mecánica basada en pivotes confirmados; no predice resultados ni ejecuta órdenes.

## 2. Parámetros

| Parámetro | Default | Uso |
|---|---:|---|
| `InpCorrelatedSymbol` | `GBPUSD` | Nombre exacto del símbolo secundario del bróker. |
| `InpAutoDetectPair` | `true` | Intenta elegir correlación según el activo principal. |
| `InpInvertCorrelated` | `false` | Actívalo para comparación inversa, por ejemplo DXY/USDX. |
| `InpNormPeriod` | `50` | Ventana de normalización 0–100 %. |
| `InpSwingStrength` | `3` | Barras a izquierda/derecha para confirmar swing. |
| `InpMaxBarsLookback` | `35` | Distancia máxima entre swings comparados. |
| `InpMinSwingDiffPips` | `2.0` | Diferencia mínima para validar. |
| `InpOnlyInKillzones` | `true` | Filtra señales fuera de ventanas NY. |
| `InpBrokerToNYOffset` | `-7` | Horas sumadas al broker para obtener NY. |
| London/NY Open/LC/Asian KZ | true/true/true/false | 02–05, 07–10, 10–12, 20–00 NY. |
| `InpDrawSignalsOnChart` | `true` | Flechas/etiquetas en gráfico principal. |
| Bull/Bear colors | verde/rojo | Colores de divergencia. |
| `InpShowDivergenceLines` | `true` | Conectores en la subventana. |
| Popup/Sound | true/true | Alertas opt-in por archivo `alert.wav`. |

## 3. Uso y recetas

Verifica que el símbolo correlacionado exista con el sufijo exacto del bróker. Para EURUSD/GBPUSD usa correlación directa; para EURUSD/DXY, activa inversión. Para investigación sin filtro, desactiva Only In Killzones. Aumentar Swing Strength reduce ruido y retrasa confirmación; aumentar Min Swing Diff exige divergencias mayores.

## 4. Problemas frecuentes

- Subventana vacía: símbolo secundario inexistente o sin historial.
- Señal tardía: los swings requieren barras a la derecha; es confirmación, no repaint anticipatorio.
- Demasiadas señales: aumenta fuerza/diferencia o activa killzones.
- Horas desplazadas: ajusta offset manual, especialmente en semanas DST.
- Relación invertida: configura `InpInvertCorrelated` según el activo.

## 5. Límites

La normalización no iguala volatilidades económicas; solo escalas estadísticas. Correlaciones cambian y pueden romperse. El filtro horario es manual, sin motor DST automático. Validar símbolos con prefijos/sufijos, gaps de datos, reinicio, alertas y Wine.
