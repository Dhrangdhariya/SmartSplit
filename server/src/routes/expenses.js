// const express = require("express");
// const router = express.Router();
// const expenseModel = require("../models/expenseModel");
//
// router.post("/", async (req, res, next) => {
//   try {
//     const {
//       groupId,
//       paidBy,
//       amountCents,
//       description,
//       currency,
//       splits,
//       splitEqually,
//       participantIds,
//     } = req.body;
//
//     if (!groupId || !paidBy || !amountCents) {
//       return res
//         .status(400)
//         .json({ error: "groupId, paidBy, and amountCents are required" });
//     }
//     let finalSplits = splits;
//     if (splitEqually) {
//       if (!participantIds || participantIds.length === 0) {
//         return res
//           .status(400)
//           .json({ error: "participantIds required for equal split" });
//       }
//       finalSplits = buildEualSplits(amountCents, participantIds);
//     }
//
//     if (!finalSplits || finalSplits.length === 0) {
//       return res.status(400).json({
//         error: "splits (or splitEqually + participantIds) are required",
//       });
//     }
//
//     const expense = await expenseModel.createExpense({
//       groupId,
//       paidBy,
//       amountCents,
//       description,
//       currency,
//       splits: finalSplits,
//     });
//     res.status(201).json(expense);
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/group/:groupId", async (req, res, next) => {
//   try {
//     res.json(await expenseModel.getExpensesForGroup(req.params.groupId));
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/:id/splits", async (req, res, next) => {
//   try {
//     res.json(await expenseModel.getSplitsForExpense(req.params.id));
//   } catch (err) {
//     next(err);
//   }
// });
//
// function buildEualSplits(amountCents, participantIds) {
//   const n = participantIds.length;
//   const base = Math.floor(amountCents / n);
//   const remainder = amountCents - base * n;
//
//   return participantIds.map((userId, idx) => ({
//     userId,
//     amountOwed: base + (idx < remaider ? 1 : 0),
//   }));
// }
//
// module.exports = router;
// module.exports.buildEualSplits = buildEualSplits;

// comment--------------

// const express = require("express");
// const router = express.Router();
// const expenseModel = require("../models/expenseModel");
//
// router.post("/", async (req, res, next) => {
//   try {
//     const {
//       groupId,
//       paidBy,
//       amountCents,
//       description,
//       currency,
//       splits,
//       splitEqually,
//       participantIds,
//     } = req.body;
//
//     if (!groupId || !paidBy || !amountCents) {
//       return res
//         .status(400)
//         .json({ error: "groupId, paidBy, and amountCents are required" });
//     }
//
//     let finalSplits = splits;
//
//     if (splitEqually) {
//       if (!participantIds || participantIds.length === 0) {
//         return res
//           .status(400)
//           .json({ error: "participantIds required for equal split" });
//       }
//       finalSplits = buildEqualSplits(amountCents, participantIds);
//     }
//
//     if (!finalSplits || finalSplits.length === 0) {
//       return res
//         .status(400)
//         .json({
//           error: "splits (or splitEqually+participantIds) are required",
//         });
//     }
//
//     const expense = await expenseModel.createExpense({
//       groupId,
//       paidBy,
//       amountCents,
//       description,
//       currency,
//       splits: finalSplits,
//     });
//     res.status(201).json(expense);
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/group/:groupId", async (req, res, next) => {
//   try {
//     res.json(await expenseModel.getExpensesForGroup(req.params.groupId));
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/:id/splits", async (req, res, next) => {
//   try {
//     res.json(await expenseModel.getSplitsForExpense(req.params.id));
//   } catch (err) {
//     next(err);
//   }
// });
//
// function buildEqualSplits(amountCents, participantIds) {
//   const n = participantIds.length;
//   const base = Math.floor(amountCents / n);
//   const remainder = amountCents - base * n;
//
//   return participantIds.map((userId, idx) => ({
//     userId,
//     amountOwed: base + (idx < remainder ? 1 : 0),
//   }));
// }
//
// module.exports = router;
// module.exports.buildEqualSplits = buildEqualSplits;

const express = require("express");
const router = express.Router();
const expenseModel = require("../models/expenseModel");

const VALID_CATEGORIES = [
  "food",
  "travel",
  "accommodation",
  "shopping",
  "entertainment",
  "utilities",
  "other",
];

function normalizeCategory(category) {
  return VALID_CATEGORIES.includes(category) ? category : "other";
}

function buildEqualSplits(amountCents, participantIds) {
  const n = participantIds.length;
  const base = Math.floor(amountCents / n);
  const remainder = amountCents - base * n;

  return participantIds.map((userId, idx) => ({
    userId,
    amountOwed: base + (idx < remainder ? 1 : 0),
  }));
}

function resolveSplits({ amountCents, splits, splitEqually, participantIds }) {
  if (splitEqually) {
    if (!participantIds || participantIds.length === 0) {
      const err = new Error("participantIds required for equal split");
      err.status = 400;
      throw err;
    }
    return buildEqualSplits(amountCents, participantIds);
  }
  if (!splits || splits.length === 0) {
    const err = new Error(
      "splits (or splitEqually+participantIds) are required",
    );
    err.status = 400;
    throw err;
  }
  return splits;
}

router.post("/", async (req, res, next) => {
  try {
    const {
      groupId,
      paidBy,
      amountCents,
      description,
      currency,
      category,
      notes,
      splits,
      splitEqually,
      participantIds,
    } = req.body;

    if (!groupId || !paidBy || !amountCents) {
      return res
        .status(400)
        .json({ error: "groupId, paidBy, and amountCents are required" });
    }

    let finalSplits;
    try {
      finalSplits = resolveSplits({
        amountCents,
        splits,
        splitEqually,
        participantIds,
      });
    } catch (err) {
      return res.status(err.status || 400).json({ error: err.message });
    }

    const expense = await expenseModel.createExpense({
      groupId,
      paidBy,
      amountCents,
      description,
      currency,
      category: normalizeCategory(category),
      notes: notes || null,
      splits: finalSplits,
    });
    res.status(201).json(expense);
  } catch (err) {
    next(err);
  }
});

router.get("/group/:groupId", async (req, res, next) => {
  try {
    res.json(await expenseModel.getExpensesForGroup(req.params.groupId));
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const expense = await expenseModel.getExpenseById(req.params.id);
    if (!expense) return res.status(404).json({ error: "Expense not found" });
    res.json(expense);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/splits", async (req, res, next) => {
  try {
    res.json(await expenseModel.getSplitsForExpense(req.params.id));
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const {
      paidBy,
      amountCents,
      description,
      currency,
      category,
      notes,
      splits,
      splitEqually,
      participantIds,
    } = req.body;

    if (!paidBy || !amountCents) {
      return res
        .status(400)
        .json({ error: "paidBy and amountCents are required" });
    }

    let finalSplits;
    try {
      finalSplits = resolveSplits({
        amountCents,
        splits,
        splitEqually,
        participantIds,
      });
    } catch (err) {
      return res.status(err.status || 400).json({ error: err.message });
    }

    const expense = await expenseModel.updateExpense(req.params.id, {
      paidBy,
      amountCents,
      description,
      currency,
      category: normalizeCategory(category),
      notes: notes || null,
      splits: finalSplits,
    });
    res.json(expense);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await expenseModel.deleteExpense(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Expense not found" });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
