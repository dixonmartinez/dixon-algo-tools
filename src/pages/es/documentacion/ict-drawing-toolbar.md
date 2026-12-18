---
layout: ../../../layouts/DocLayout.astro
title: ICT Drawing Toolbar
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT Drawing Toolbar

**Versión:** 1.03 · **Estado:** validado contra fuente y contrato V1; pruebas principales Windows/Replay aprobadas.

## 1. Propósito

Crea y edita dibujos analíticos. Es el **único componente recomendado para crear** dibujos V1; MultiChart Sync los replica y MarketReplayPro solo los guarda/restaura. Los nombres siguen `ICT_DRAW_V1_<TOOL>_<TF>_<CHARTID>_...`.

## 2. Herramientas

FVG, Order Block, Liquidez horizontal, BOS, CHoCH, Fibo OTE, Caja de rango, POI rectangular, Fibo Extension, Fibo CRT/Equilibrium, Trendline, HLine y VLine.

Rectángulos, Fibos, BOS, CHoCH y Trendline usan dos clics. HLine, VLine y Liquidez usan uno. Cambiar de herramienta cancela el primer punto. Los clics en el panel no son puntos; existe una supresión breve al activar para evitar que el clic atraviese el botón.

## 3. Parámetros

| Parámetro | Default | Uso |
|---|---:|---|
| `InpPositionPreset` | `POS_TOP_LEFT` | Seis anclajes o píxeles personalizados. |
| `InpOffsetX/Y` | `25/45` | Márgenes/posición. |
| `InpEnableMouseDrag` | `true` | Arrastre desde la cabecera. |
| `InpRememberPos` | `true` | Conserva posición entre cambios de TF. |
| `InpStartMinimized` | `false` | Estado inicial si no prevalece memoria. |
| Header/Bg colors | azul oscuro | Apariencia del panel. |
| FVG/OB/Liq/BOS/CHoCH colors | cyan/violeta/dorado/verde/rojo | Colores iniciales. |
| `InpFillBoxes` | `false` | Estado inicial de relleno; botón runtime cambia dibujos nuevos. |
| `InpDownwardOnly` | `true` | Visible en TF de creación y menores, nunca superiores. |

## 4. Uso

1. Selecciona herramienta.
2. Marca uno o dos puntos según corresponda.
3. Edita el objeto con herramientas estándar de MT5.
4. Usa `Fill ON/OFF` para FVG/OB/POI nuevos; no cambia objetos existentes.
5. Arrastra solo por la cabecera; minimizar tiene control independiente.

Fibo OTE conserva colores individuales por nivel. Al editar propiedades, Sync debe copiar valores, textos, colores, estilos y anchos por nivel.

## 5. Visibilidad y sincronización

Con Downward Only, un dibujo H1 aparece en H1 y marcos inferiores, no H4. Para propagarlo, añade MultiChart Sync a los gráficos del mismo símbolo. Toolbar no sincroniza por sí sola.

## 6. Problemas frecuentes

- No aparece en TF superior: comportamiento correcto de jerarquía descendente.
- Primer punto accidental: usa la build con supresión de clic; evita doble clic rápido.
- Arrastrar minimiza: no es esperado; usa cabecera y verifica versión.
- Fill no cambia un objeto viejo: el control solo afecta creaciones nuevas.
- No replica: instala/activa MultiChart Sync en gráficos hermanos.
- Fibo pierde colores: revisar Sync y persistencia Save/Load.

## 7. Compatibilidad y límites

MarketReplayPro no crea ni sincroniza estos dibujos; solo persiste V1. No se sincronizan objetos `MRP_*`, `ICT_DAY_*`, `ICT_KZ_*`, `ICT_LVL_*` ni `ICT_SWP_*`. La cancelación explícita con Escape figura como pendiente de retest en la documentación de migración. Validar todas las herramientas, borrado, propiedades y Wine antes de una publicación independiente.
