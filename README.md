# Ranking de Cobranzas — App web

Tablero **independiente** (Node/Express + MySQL) que reproduce la página "Ranking de Cobranzas"
del reporte de SERSA. Corre en cualquier navegador/servidor, sin depender de Cowork.

## Requisitos
- Node.js 18+ (incluye `node --watch`)
- Acceso de solo lectura (SELECT) a la base MySQL `staging_itgf`

## Puesta en marcha
```bash
npm install
cp .env.example .env      # completar con los datos reales de la base
npm start                 # o: npm run dev  (recarga al guardar)
# abrir http://localhost:3000
```

## Estructura
```
server.js            # Express: sirve el tablero y expone /api/ranking, /api/contable, /api/health
public/index.html    # el tablero (pide datos a /api, no a Cowork)
sql/                 # SQL validado que corre el servidor (no editable desde el navegador)
  ranking_main.sql   #  · dataset por cuenta (KPIs, mora operativa, categorías de pago, tabla)
  ranking_contable.sql #  · mora contable por tramo
.env.example         # plantilla de credenciales (el .env real NO se sube)
```

## Endpoints
- `GET /api/ranking`  → filas por cuenta (JSON)
- `GET /api/contable` → cartera neta contable por tramo (JSON)
- `GET /api/health`   → prueba de conexión a la base

## Alcance y validación
Cartera no cancelada (`ESTADO IN ('C','V','M','G')`) → 1.427 cuentas / 1.421 clientes.
Mora operativa, tramos, monto disponible y categorías de pago calzan con el reporte;
mora contable Vigente/Judicial es aproximada; la Etiqueta de Cobranzas (Bitrix) queda pendiente de permiso de TI.

## Seguridad
- El navegador **nunca** manda SQL: los endpoints corren consultas fijas del lado del servidor.
- Credenciales solo en `.env` (ignorado por git). El usuario de la base debe ser **solo lectura**.
- Si se publica en un servidor, restringir el acceso (VPN/intranet) — no exponer a internet abierto.
