---
layout: ../../../layouts/DocLayout.astro
title: ICT MultiChart Sync
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT MultiChart Sync

**Versión:** 1.05 · **Estado:** contrato V1 y pruebas Windows/Replay aprobados; publicación comercial pendiente.

## 1. Propósito

Es el **único propietario recomendado de la sincronización** de dibujos analíticos entre gráficos abiertos del mismo símbolo. Replica creación, modificación y borrado de objetos V1 generados por Drawing Toolbar. No crea análisis, no opera y no sincroniza visuales de otros indicadores.

## 2. Parámetros

| Parámetro | Default | Uso |
|---|---:|---|
| `InpSyncAllObjects` | `true` | Interruptor maestro. |
| `InpSyncLinesToAllTF` | `false` | Excepción opt-in: HLine visible en todas las TF. |
| `InpDownwardOnly` | `true` | TF de creación y menores para objetos con tiempo. |
| `InpSyncFibos` | `true` | Fibos V1. |
| `InpSyncLines` | `true` | Trend, HLine y VLine. |
| `InpSyncRectangles` | `true` | FVG, OB, POI y cajas V1. |

## 3. Instalación

1. Abre dos o más gráficos del mismo símbolo.
2. Añade Drawing Toolbar donde crearás dibujos.
3. Añade MultiChart Sync a los gráficos implicados.
4. Conserva Downward Only para la regla top-down.
5. Crea un FVG H1 y confirma que aparece en M15/M5, no en H4.

Solo se consideran objetos con contrato `ICT_DRAW_V1_`. El mismo nombre se conserva en todos los gráficos.

## 4. Propiedades conservadas

Tiempo/precio de hasta tres puntos, color, estilo, ancho, fondo, relleno, texto, selección y máscara. Para Fibo: cantidad de niveles, valores, textos, colores, anchos, estilos y Ray Right.

## 5. Inicio y borrado

Al iniciar, ejecuta tres reconciliaciones separadas por un timer de un segundo y luego apaga el timer; no queda timer permanente. El borrado de un V1 se propaga inmediatamente a gráficos hermanos. Si una TF no pertenece a la máscara, elimina allí la copia y evita huérfanos.

## 6. Problemas frecuentes

- No sincroniza: símbolo distinto, master off, tipo filtrado o nombre no V1.
- Aparece en H4: revisa máscara, Downward Only y excepción Lines To All TF.
- HLine aparece en todas: desactiva `InpSyncLinesToAllTF`.
- Cambio no se copia: modifica y confirma propiedad; verifica Sync activo.
- Borrado recrea objeto: debe usarse la versión con propagación/reconciliación corregidas.
- Fibo pierde paleta: verificar versión 1.05 y propiedades por nivel.

## 7. Exclusiones y arquitectura

No sincroniza `MRP_*`, `ICT_DAY_*`, `ICT_KZ_*`, `ICT_LVL_*`, `ICT_SWP_*` ni UI local. MarketReplayPro solo persiste dibujos y no debe ejecutar sync. No combines con otro sincronizador sobre los mismos objetos. El escaneo está limitado a objetos del gráfico y gráficos abiertos del mismo símbolo.
