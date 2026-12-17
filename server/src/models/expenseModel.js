// const pool = require("../db/pool");
//
// async function createExpense({
//   groupId,
//   paidBy,
//   amountCents,
//   description,
//   currency = "USD",
//   splits,
// }) {
//   const sumSplits = splits.reduce((sum, s) => sum + s.amountOwed, 0);
//   if (sumSplits !== amountCents) {
//     throw new Error(
//       `Splits must sum to the expense amount. Expected ${amountCents}, got ${sumSplits}.`,
//     );
//   }
//
//   const client = await pool.connect();
//   try {
//     await client.query("BEGIN");
//
//     const { rows } = await client.query(
//       `INSERT INTO expenses (group_id, paid_by, amount_cents, description, currency) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
//       [groupId, paidBy, amountCents, description, currency],
//     );
//     const expense = rows[0];
//     for (const split of splits) {
//       await client.query(
//         `INSERT INTO expense_splits (expense_id, user_id, amount_owed) VALUES ($1, $2, $3)`,
//         [expense.id, split.userId, split.amountOwed],
//       );
//     }
//
//     await client.query("COMMIT");
//     return expense;
//   } catch (err) {
//     await client.query("ROLLBACK");
//     throw err;
//   } finally {
//     client.release();
//   }
// }
//
// async function getExpensesForGroup(groupId) {
//   const { rows } = await pool.query(
//     `SELECT * FROM expenses WHERE group_id = $1 ORDER BY created_at DESC`,
//     [groupId],
//   );
//   return rows;
// }
//
// async function getSplitsForExpense(expenseId) {
//   const { rows } = await pool.query(
//     `SELECT * FROM expense_splits WHERE expense_id = $1`,
//     [expenseId],
//   );
//   return rows;
// }
//
// async function getRawDebtsForGroup(groupId) {
//   const { rows } = await pool.query(
//     `SELECT es.user_id AS "from", e.paid_by AS "to", es.amount_owed AS amount FROM expense_splits es JOIN expenses e ON e.id = es.expense_id WHERE e.group_id = $1 AND es.user_id <> e.paid_by`,
//     [groupId],
//   );
//   return rows;
// }
//
// module.exports = {
//   createExpense,
//   getExpensesForGroup,
//   getSplitsForExpense,
//   getRawDebtsForGroup,
// };

const pool = require("../db/pool");

async function createExpense({
  groupId,
  paidBy,
  amountCents,
  description,
  currency = "USD",
  category = "other",
  notes = null,
  splits,
}) {
  const sumSplits = splits.reduce((sum, s) => sum + s.amountOwed, 0);
  if (sumSplits !== amountCents) {
    throw new Error(
      `Splits must sum to the expense amount. Expected ${amountCents}, got ${sumSplits}.`,
    );
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const { rows } = await client.query(
      `INSERT INTO expenses (group_id, paid_by, amount_cents, description, currency, category, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [groupId, paidBy, amountCents, description, currency, category, notes],
    );
    const expense = rows[0];

    for (const split of splits) {
      await client.query(
        `INSERT INTO expense_splits (expense_id, user_id, amount_owed) VALUES ($1, $2, $3)`,
        [expense.id, split.userId, split.amountOwed],
      );
    }

    await client.query("COMMIT");
    return expense;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function updateExpense(
  expenseId,
  {
    paidBy,
    amountCents,
    description,
    currency = "USD",
    category = "other",
    notes = null,
    splits,
  },
) {
  const sumSplits = splits.reduce((sum, s) => sum + s.amountOwed, 0);
  if (sumSplits !== amountCents) {
    throw new Error(
      `Splits must sum to the expense amount. Expected ${amountCents}, got ${sumSplits}.`,
    );
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const { rows } = await client.query(
      `UPDATE expenses SET paid_by = $1, amount_cents = $2, description = $3, currency = $4, category = $5, notes = $6, update_at = now() WHERE id = $7 RETURNING *`,
      [paidBy, amountCents, description, currency, category, notes, expenseId],
    );
    if (rows.length === 0) {
      throw Object.assign(new Error("Expense not found"), { status: 404 });
    }
    const expense = rows[0];

    await client.query(`DELETE FROM expense_splits WHERE expense_id = $1`, [
      expenseId,
    ]);
    for (const split of splits) {
      await client.query(
        `INSERT INTO expense_splits (expense_id, user_id, amount_owed) VALUES ($1, $2, $3)`,
        [expenseId, split.userId, split.amountOwed],
      );
    }

    await client.query("COMMIT");
    return expense;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function deleteExpense(expenseId) {
  const { rows } = await pool.query(
    `DELETE FROM expenses WHERE id = $1 RETURNING id`,
    [expenseId],
  );
  return rows[0] || null;
}

async function getExpensesForGroup(groupId) {
  const { rows } = await pool.query(
    `SELECT * FROM expenses WHERE group_id = $1 ORDER BY created_at DESC`,
    [groupId],
  );
  return rows;
}

async function getExpenseById(expenseId) {
  const { rows } = await pool.query(`SELECT * FROM expenses WHERE id = $1`, [
    expenseId,
  ]);
  const expense = rows[0];
  if (!expense) return null;

  const { rows: splits } = await pool.query(
    `SELECT es.user_id, es.amount_owed, u.name FROM expense_splits es JOIN users u ON u.id = es.user_id WHERE es.expense_id = $1 ORDER BY u.id`,
    [expenseId],
  );
  return { ...expense, splits };
}

async function getSplitsForExpense(expenseId) {
  const { rows } = await pool.query(
    `SELECT * FROM expense_splits WHERE expense_id = $1`,
    [expenseId],
  );
  return rows;
}

async function getRawDebtsForGroup(groupId) {
  const { rows } = await pool.query(
    `SELECT es.user_id AS "from", e.paid_by AS "to", es.amount_owed AS amount
     FROM expense_splits es
     JOIN expenses e ON e.id = es.expense_id
     WHERE e.group_id = $1 AND es.user_id <> e.paid_by`,
    [groupId],
  );
  return rows.map((row) => ({ ...row, amount: Number(row.amount) }));
}

module.exports = {
  createExpense,
  updateExpense,
  deleteExpense,
  getExpensesForGroup,
  getExpenseById,
  getSplitsForExpense,
  getRawDebtsForGroup,
};
