// const pool = require("../db/pool");
//
// async function createUser({ name, email }) {
//   const { rows } = await pool.query(
//     `INSERT INTO users(name, email) VALUES($1, $2) RETURNING *`,
//     [name, email],
//   );
//   return rows[0];
// }
//
// async function getUserById(id) {
//   const { rows } = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
//   return rows[0] || null;
// }
//
// async function listUsers() {
//   const { rows } = await pool.query(`SELECT * FROM users ORDER BY id`);
//   return rows;
// }
//
// module.exports = { createUser, getUserById, listUsers };

const pool = require("../db/pool");

async function createUser({ name, email }) {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *`,
    [name, email],
  );
  return rows[0];
}

async function getUserById(id) {
  const { rows } = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return rows[0] || null;
}

async function listUsers() {
  const { rows } = await pool.query(`SELECT * FROM users ORDER BY id`);
  return rows;
}

module.exports = { createUser, getUserById, listUsers };
