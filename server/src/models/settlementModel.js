// const pool = require("../db/pool");
//
// async function createSettlements(groupId, settlements) {
//   const client = await pool.connect();
//   try {
//     await client.query("BEGIN");
//     for (const s of settlements) {
//       const { rows } = await client.query(
//         `INSERT INTO settlements (group_id, from_user, amount_cents) VALUES ($1, $2, $3, $4) RETURNING *`,
//         [groupId, s.from, s.to, s.amount],
//       );
//       inserted.push(rows[0]);
//     }
//     await client.query("COMMIT");
//     return inserted;
//   } catch (err) {
//     await client.query("ROLLBACK");
//     throw err;
//   } finally {
//     client.release();
//   }
// }
//
// async function getSettlementsForGroup(groupId) {
//   const { rows } = await pool.query(
//     `SELECT * FROM settlements WHERE group_id = $1 ORDER BY created_at DESC`,
//     [groupId],
//   );
//   return rows;
// }
//
// async function markSettled(settlementId) {
//   const { rows } = await pool.query(
//     `UPDATE settlements SET settled = true, settled_at = now() WHERE id = $1 RETURNING *`,
//     [settlementId],
//   );
//   return rows[0] || null;
// }
//
// module.exports = { createSettlements, getSettlementsForGroup, markSettled };

const pool = require("../db/pool");

async function createSettlements(groupId, settlements) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const inserted = [];
    for (const s of settlements) {
      const { rows } = await client.query(
        `INSERT INTO settlements (group_id, from_user, to_user, amount_cents)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [groupId, s.from, s.to, s.amount],
      );
      inserted.push(rows[0]);
    }
    await client.query("COMMIT");
    return inserted;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function getSettlementsForGroup(groupId) {
  const { rows } = await pool.query(
    `SELECT * FROM settlements WHERE group_id = $1 ORDER BY created_at DESC`,
    [groupId],
  );
  return rows;
}

async function markSettled(settlementId) {
  const { rows } = await pool.query(
    `UPDATE settlements SET settled = true, settled_at = now() WHERE id = $1 RETURNING *`,
    [settlementId],
  );
  return rows[0] || null;
}

async function unsettle(settlementId) {
  const { rows } = await pool.query(
    `UPDATE settlements SET settled = false, settled_at = NULL WHERE id = $1 RETURNING *`,
    [settlementId],
  );
  return rows[0] || null;
}

async function deleteSettlement(settlementId) {
  const { rows } = await pool.query(
    `DELETE FROM settlements WHERE id = $1 RETURNING id`,
    [settlementId],
  );
  return rows[0] || null;
}

module.exports = {
  createSettlements,
  getSettlementsForGroup,
  markSettled,
  unsettle,
  deleteSettlement,
};
