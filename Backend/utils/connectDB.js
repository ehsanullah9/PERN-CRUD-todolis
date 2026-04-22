const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.HOST,
  port: process.env.PG_PORT,
  database: process.env.PG_DB,
  user: process.env.PG_USER,
  password: process.env.PG_PASS,
});

pool.connect()
  .then(() => console.log("PostgreSQL connected"))
  .catch(err => console.error("Connection error", err));

module.exports = pool;