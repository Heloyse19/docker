const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
});

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.send(`Conexão com o Banco de Dados realizada com sucesso! Hora no banco: ${result.rows[0].now}`);
  } catch (err) {
    res.status(500).send('Erro ao conectar no banco: ' + err.message);
  }
});

app.listen(port, () => {
  console.log(`App rodando na porta ${port}`);
});