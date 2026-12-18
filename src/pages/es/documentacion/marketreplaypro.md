---
layout: ../../../layouts/DocLayout.astro
title: MarketReplayPro 1.0.0
lang: es
description: Manual y referencia de configuración.
---

# Manual — MarketReplayPro 1.0.0

**Estado:** R1–R5 y compilaciones X64 Regular 0/0 aprobadas. **Bloqueado para paquete estándar de MQL5 Market** mientras exista dependencia externa `ICT_Killzones` vía `iCustom` en `MRP_ReplayEnvironment.mqh`.

## 1. Propósito y arquitectura

EA de replay manual, simulación de operaciones, sesiones persistentes, reportes y modo live. En la arquitectura final: Drawing Toolbar crea/edita dibujos analíticos; MultiChart Sync sincroniza/elimina; MarketReplayPro solo persiste/restaura V1. El EA conserva líneas privadas Entry/SL/TP/BE. Documentos antiguos que anuncian panel/sync analítico interno están obsoletos.

## 2. Modo y sesión

| Input | Default | Uso |
|---|---:|---|
| `InpLanguage` | `LANG_EN` | Interfaz. |
| `InpOperatingMode` | `MODE_REPLAY` | Replay o Live; Live puede operar cuenta real. |
| `InpChartRole` | `ROLE_AUTO` | Auto, Master o Slave. |
| `InpSessionName` | `Estrategia_CRT` | Identidad estable de guardado/reporte; evita caracteres problemáticos. |
| `InpSessionScope` | `SCOPE_PER_SYMBOL` | Balance aislado o portafolio. |

Un reporte debe ser un par HTML/CSV por sesión lógica, no archivos nuevos por fecha de exportación.

## 3. Histórico y símbolos

`InpHistMode=HIST_DATE_RANGE`; Total Days 7; Context Days 50; Start/End `2023-12-01/2024-12-31`; Total Bars 25000; Initial Bars 14400; suffix `.Replay`. MultiSymbol está off y secundario `GBPUSD`. El modo elegido determina qué campos de histórico actúan. Verifica disponibilidad M1 antes de iniciar.

## 4. Riesgo simulado

Balance 100; lote por riesgo porcentual; Risk 1%; Fixed Lots 0.10; BE offset 0.5 pip; spread 0.8 pip; comisión round-trip $5/lote. En Live se deben validar volumen, tick value, margen, SL/TP y permisos del bróker. Ninguna configuración garantiza resultados.

## 5. Noticias

News on, High Only, líneas on, auto-download on, URL Forex Factory y archivo `ff_calendar.csv`, pausa high news y filtro por divisa activos. WebRequest exige autorizar el dominio; si falla (por ejemplo error 4014), el fallback de calendario MT5 puede operar según implementación. No incluyas credenciales en URLs.

## 6. Replay e interfaz

Start Minimized false; intra-bar true (fases sintéticas); Apply Base Template true; Chart Shift 22%; velocidad 350 ms, límites 50–2500 y paso 50. Para Wine evita velocidades extremas bajo carga: 250–500 ms para revisión pesada; 50 ms solo con carga moderada validada.

`InpEngineMode=ENGINE_SYNTHETIC_M1_INTRABAR` permanece tipado por `ENUM_SIMULATION_ENGINE` centralizado en `MRP_Types.mqh`.

## 7. Telegram y capturas

Telegram off; token/chat vacíos; notificaciones de trades/news/brief activas si se habilita. Nunca compartas token o Chat ID. Visual Journal on, 1280×720 y envío de capturas a Telegram on condicionado a Telegram. Las capturas implican I/O; valida ráfagas y privacidad.

## 8. Hora NY

NY Engine on, BrokerToNY -7, User UTC -4, Cursor off, Auto Load Killzones off. El offset es manual y debe revisarse con DST. Mantén Cursor off si DMS CandleInfo ya cubre inspección. El auto-load visual es opt-in y la dependencia Killzones bloquea el empaquetado Market actual.

## 9. Protecciones y Auto-BE

Prop Protector off; Daily Loss 4%, Total Drawdown 8%, Lock on Breach true. Al re-bloquear, debe bloquear planificación/trading y limpiar líneas inmediatamente. Auto-BE on a 1.0R con +0.5 pip. Prueba reglas en demo/replay; una protección de software no sustituye límites del bróker/prop firm.

## 10. Microestructura

Dynamic Spread on News true; multiplicador 3.5; duración 2 minutos; SMT Detection true con segundo símbolo. SMT requiere MultiSymbol/datos correlacionados adecuados. El spread dinámico es un modelo, no reproducción garantizada del mercado.

## 11. Operación resumida

1. Configura rango y contexto; abre Replay.
2. Usa Play/Pause/Paso/Rewind y velocidad.
3. Planifica Buy/Sell; ajusta Entry/SL/TP y ejecuta conscientemente.
4. Gestiona BE, parciales/cierre según controles disponibles.
5. Guarda/carga sesión; exporta HTML/CSV con nombre determinista.
6. Usa Toolbar + Sync para dibujos; Save/Load del EA conserva V1.

Durante saltos de sesión, clicks Buy/Sell en cola no deben ejecutarse después ni duplicarse. Tras suspend/resume la UI debe responder sin recompilar.

## 12. Problemas frecuentes

- No abre replay: falta M1, fechas inválidas, símbolo custom existente o permisos.
- Noticias no descargan: WebRequest no autorizado; usa fallback/local.
- Estado cambia al cambiar TF: validar persistencia Master/Slave y archivo de sesión.
- UI lenta en Wine: subir ms, reducir operaciones/capas y no combinar H4 Map + HTF Overlay.
- Dibujo no replica: MultiChart Sync es responsable, no el EA.
- Market validation falla: dependencia externa Killzones debe integrarse, sustituirse o retirarse.

## 13. Gates y limitaciones

R1–R5 están aprobadas; release fuente 1.0.0 está congelada. Falta resolver dependencia, volver a validar, reunir EX5, crear runtime sin fuentes, clean-install y checksums. Replay es una aproximación basada en M1/intrabar, spread y comisión configurados; no reproduce ticks, slippage ni liquidez real con certeza.
