const pool = require("./db");

async function runQuery(sql) {
  const result = await pool.query(sql);
  return result.rows;
}

module.exports = runQuery;