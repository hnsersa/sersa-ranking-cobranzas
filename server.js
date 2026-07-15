// Ranking de Cobranzas — servidor Express + MySQL (READ ONLY)
// Sirve el tablero en / y expone /api/ranking y /api/contable con SQL validado server-side.
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  connectTimeout: 10000, // 10s: si no conecta, falla rápido en vez de colgarse
  // Solo lectura: el usuario de la base debe tener permisos SELECT únicamente.
});

const SQL = {
  ranking: fs.readFileSync(path.join(__dirname, 'sql', 'ranking_main.sql'), 'utf8'),
  contable: fs.readFileSync(path.join(__dirname, 'sql', 'ranking_contable.sql'), 'utf8'),
};

async function runNamed(name, res) {
  if (!SQL[name]) return res.status(404).json({ error: 'consulta desconocida' });
  try {
    const [rows] = await pool.query(SQL[name]);
    res.json(rows);
  } catch (e) {
    console.error(`[${name}]`, e.message);
    res.status(500).json({ error: 'Error consultando la base', detalle: e.message });
  }
}

app.get('/api/ranking', (_, res) => runNamed('ranking', res));
app.get('/api/contable', (_, res) => runNamed('contable', res));
app.get('/api/health', async (_, res) => {
  try { await pool.query('SELECT 1'); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ ok: false, detalle: e.message }); }
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => console.log(`Ranking de Cobranzas → http://localhost:${PORT}`));
