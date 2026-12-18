---
layout: ../../../layouts/DocLayout.astro
title: ICT MultiChart Trader
lang: es
description: Manual y referencia de configuración.
---

# Manual — ICT MultiChart Trader

**Versión inspeccionada:** 1.14 · **Estado:** documentación contra fuente; **no aprobado para comercialización en la arquitectura actual**.

## 1. Propósito

EA para trading real con bloqueo preventivo, lotaje, Buy/Sell, planificación visual Entry/SL/TP, Break-Even y cierre por símbolo. Puede enviar, modificar y cerrar operaciones reales: probar primero en demo.

> Hallazgo: la fuente actual todavía contiene creación y sincronización de dibujos analíticos (`ICT_Sync_`), aunque la arquitectura aprobada asigna creación a Drawing Toolbar y sincronización exclusivamente a MultiChart Sync. Esos inputs se documentan como legado pendiente de retirar, no como configuración recomendada.

## 2. Seguridad y trading

| Parámetro | Default | Función |
|---|---:|---|
| `InpShowTradingButtons` | `true` | Muestra controles de trading. |
| `InpVisualMarketOrders` | `true` | Buy/Sell inicia planificación visual antes de ejecutar. |
| `InpSafeTradingMode` | `true` | Inicia bloqueado; requiere armar. |
| `InpConfirmOrders` | `false` | Confirmación adicional antes del envío. |
| `InpDefaultLots` | `0.01` | Lote inicial, sujeto a límites del símbolo. |
| `InpLotStep` | `0.0` | 0 = paso dinámico; otro valor = paso fijo. |
| `InpDefaultSLPips` | `25` | 0 permite orden sin SL. |
| `InpDefaultTPPips` | `60` | 0 permite orden sin TP. |
| `InpBEOffsetPips` | `1` | Desplazamiento favorable para BE. |
| `InpMagicNumber` | `777123` | Identificador de órdenes enviadas. |
| `InpTradeComment` | `ICT Live` | Comentario de orden. |

## 3. Flujo seguro

1. Confirma símbolo, cuenta y AutoTrading.
2. Mantén el candado cerrado mientras configuras.
3. Ajusta lotes, SL y TP.
4. Arma el panel conscientemente.
5. Pulsa Buy/Sell: con Visual Market Orders se crean líneas de planificación.
6. Revisa Entry, SL, TP, riesgo, beneficio, R:R y margen.
7. Pulsa Ejecutar; Cancelar elimina el plan.
8. Volver a bloquear debe cancelar el plan y limpiar sus líneas inmediatamente.

BE modifica posiciones del símbolo. CLOSE cancela planificación y puede cerrar posiciones/eliminar órdenes pendientes del símbolo; úsalo con extrema precaución. Las acciones no deben depender del Magic Number para asumir que una posición del símbolo es ajena.

## 4. Panel

Presets: seis posiciones y Custom Pixels. Defaults X/Y `15/35`, Remember Pos true, Mouse Drag true y Start Minimized false. Auto Chart Shift true con 15 %. La memoria usa Global Variables `ICT_MCT_POS_<símbolo>_*` e incluye posición, minimizado, armado, lote y planificación.

## 5. Inputs heredados de dibujo/sync

`InpSyncDrawings=true`, `InpSyncLinesToAllTF=true`, `InpDownwardOnly=true`, `InpFillBoxes=false` y colores FVG/OB/Liq/BOS/CHoCH. La fuente también contiene botones y creación de objetos `ICT_Sync_`.

**Configuración transitoria recomendada:** `InpSyncDrawings=false` y no usar los botones analíticos. Utiliza Drawing Toolbar + MultiChart Sync. Una futura revisión debe retirar físicamente creación/sync del EA y conservar solo trading y líneas privadas de planificación.

## 6. Problemas y seguridad

- Botones no ejecutan: candado cerrado, AutoTrading off, mercado cerrado o volumen inválido.
- Click Buy/Sell queda en cola tras salto/suspensión: usar exclusivamente build validada con restauración diferida/state-aware; re-bloquear antes de continuar.
- Plan reaparece tras reinicio: Remember Pos persiste PLAN; cancelar y bloquear.
- Margen insuficiente: no ejecutar; reducir lote.
- BE/CLOSE afecta más de lo esperado: revisa todas las posiciones/órdenes del símbolo.
- Panel fuera de vista: restablece posición o Global Variables.

## 7. Gate obligatorio

Antes de uso real: demo, compilación 0/0, armado/bloqueo, Buy/Sell, market/pending, SL/TP=0, BE, CLOSE, margen, suspensión/reanudación, clics en cola, minimizado/arrastre y limpieza. Resolver primero la violación arquitectónica de dibujos/sync antes de presentarlo como componente comercial definitivo.
