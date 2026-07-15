# Contexto para Claude Code — App Ranking de Cobranzas

App Node/Express que sirve el tablero "Ranking de Cobranzas" de SERSA conectándose a MySQL.

## Arquitectura
- `server.js`: pool `mysql2/promise`, lee los `.sql` de `sql/` y los expone como endpoints `/api/*`. Sirve `public/`.
- `public/index.html`: front en JS puro + Chart.js (CDN). Pide `/api/ranking` y `/api/contable`, calcula KPIs/tablas/gráficos en el cliente.
- Credenciales en `.env` (ver `.env.example`). Nunca commitear `.env`.

## Reglas de datos (cobranzas SERSA)
- MySQL READ ONLY. Base `staging_itgf`. Alcance "Activos" = `PR_CTA_PRESTAMOS.ESTADO IN ('C','V','M','G')`.
- Cuota vencida = `ESTADO<>'N' AND FEC_VENCIMIENTO < hoy`, siempre `NRO_CUOTA<>0`.
- Cuota promedio = crédito total (capital+interés) / `CAN_CUOTAS`. Cargos de `PR_CTA_DEUDAS_TMP`.
- Nombre/CI titular: `GE_CTA_CLIENTES` (RELACION='P') → `BA_PERSONAS`.

## Para agregar un panel nuevo
1. Escribir la consulta en `sql/<nombre>.sql` (una sola sentencia SELECT).
2. Cargarla en `SQL` y agregar la ruta en `server.js`.
3. Consumirla en `public/index.html` con `fetch('/api/<nombre>')`.

## Validado / pendiente
- Exacto: clientes/cuentas, mora operativa, tramos, monto disponible, mora contable tramos 2-6, categorías de pago.
- Aproximado: mora contable Vigente/Judicial; bandas de cobertura.
- Bloqueado: Etiqueta Estado de Cobranzas (Bitrix sin permiso). Pendiente TI.
