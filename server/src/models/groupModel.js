// const pool = require("../db/pool");
//
// async function createGroup({ name, createdBy, memberIds }) {
//   const client = await pool.connect();
//   try {
//     await client.query("BEGIN");
//
//     const { rows } = await client.query(
//       `INSERT INTO groups (name, created_by) VALUES ($1, $2) RETURNING *`,
//       [name, createdBy],
//     );
//     const group = rows[0];
//
//     const allMemberIds = Array.from(new Set([...(memberIds || []), createdBy]));
//
//     for (const userId of allMemberIds) {
//       await client.query(
//         `INSERT INTO group_members (group_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
//         [group.id, userId],
//       );
//     }
//
//     await client.query("COMMIT");
//     return group;
//   } catch (err) {
//     await client.query("ROLLBACK");
//     throw err;
//   } finally {
//     client.release();
//   }
// }
//
// async function listGroups() {
//   const { rows } = await pool.query(
//     `SELECT * FROM groups ORDER BY created_at DESC`,
//   );
//   return rows;
// }
//
// async function getGroupById(id) {
//   const { rows } = await pool.query(`SELECT * FROM groups WHERE ID = $1`, [id]);
//   return rows[0] || null;
// }
//
// async function getGroupMembers(groupId) {
//   const { rows } = await pool.query(
//     `SELECT u.* FROM users u JOIN group_members gm ON gm.user_id = u.id WHERE gm.group_id = $1 ORDER BY u.id`,
//     [groupId],
//   );
//   return rows;
// }
//
// async function addMember(groupId, userId) {
//   await pool.query(
//     `INSERT INTO group_members (groupId, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
//     [groupId, userId],
//   );
// }
//
// module.exports = {
//   createGroup,
//   listGroups,
//   getGroupById,
//   getGroupMembers,
//   addMember,
// };

const pool = require("../db/pool");

async function createGroup({ name, createdBy, memberIds, emoji, themeColor }) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const { rows } = await client.query(
      `INSERT INTO groups (name, created_by, emoji, theme_color) VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, createdBy, emoji, || '🧾', themeColor || '#6C5CE7'],
    );
    const group = rows[0];

    const allMemberIds = Array.from(new Set([...(memberIds || []), createdBy]));

    for (const userId of allMemberIds) {
      await client.query(
        `INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)
         ON CONFLICT DO NOTHING`,
        [group.id, userId],
      );
    }

    await client.query("COMMIT");
    return group;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function listGroups() {
  const { rows } = await pool.query(
    `SELECT * FROM groups ORDER BY created_at DESC`,
  );
  return rows;
}

async function getGroupById(id) {
  const { rows } = await pool.query(`SELECT * FROM groups WHERE id = $1`, [id]);
  return rows[0] || null;
}

async function getGroupMembers(groupId) {
  const { rows } = await pool.query(
    `SELECT u.* FROM users u
     JOIN group_members gm ON gm.user_id = u.id
     WHERE gm.group_id = $1
     ORDER BY u.id`,
    [groupId],
  );
  return rows;
}

async function addMember(groupId, userId) {
  await pool.query(
    `INSERT INTO group_members (group_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
    [groupId, userId],
  );
}

module.exports = {
  createGroup,
  listGroups,
  getGroupById,
  getGroupMembers,
  addMember,
};
