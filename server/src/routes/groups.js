// const express = require("express");
// const router = express.Router();
// const groupModel = require("../models/groupModel");
// const expenseModel = require("../models/expenseModel");
// const settlementModel = require("../models/settlementModel");
// const {
//   simplifyDebtsGreedy,
//   simplifyDebtsExact,
//   computeNetBalances,
// } = require("../services/debtSimplifier");
//
// const EXACT_SOLVER_MAX_PEOPLE = 8;
//
// router.post("/", async (req, res, next) => {
//   try {
//     const { name, createdBy, memberIds } = req.body;
//     if (!name || !createdBy)
//       return res.status(400).json({ error: "name and createdBy are required" });
//     const group = await groupModel.createGroup({ name, createdBy, memberIds });
//     res.status(201).json(group);
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/", async (req, res, next) => {
//   try {
//     res.json(await groupModel.listGroups());
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/:id", async (req, res, next) => {
//   try {
//     const group = await groupModel.getGroupById(req.params.id);
//     if (!group) return res.status(404).json({ error: "Group not found" });
//     const members = await groupModel.getGroupMembers(req.params.id);
//     res.json({ ...group, members });
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/:id/balances", async (req, res, next) => {
//   try {
//     const debts = await expenseModel.getRawDebtsForGroup(req.params.id);
//     const balances = computeNetBalances(debts);
//     res.json(Object.fromEntries(balances));
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/:id/settlements/suggested", async (req, res, next) => {
//   try {
//     const debts = await expenseModel.getRawDebtsForGroup(req.params.id);
//     const balances = computeNetBalances(debts);
//     const distictPeople = [...balances.entries()].filter(
//       ([, b]) => b !== 0,
//     ).length;
//
//     const wantExact = req.query.method === "exact";
//     if (wantExact && distictPeople > EXACT_SOLVER_MAX_PEOPLE) {
//       return res.status(400).json({
//         error: `Exact solver is limited to ${EXACT_SOLVER_MAX_PEOPLE} people with outstanding balances; this group has ${distictPeople}. Use the greedy method instead.`,
//       });
//     }
//
//     const settlements = wantExact
//       ? simplifyDebtsExact(debts)
//       : simplifyDebtsExact(debts);
//     res.json({ method: wantExact ? "exact" : "greedy", settlements });
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.post("/:id/settlements/generate", async (req, res, next) => {
//   try {
//     const debts = await expenseModel.getRawDebtsForGroup(req.params.id);
//     const settlements = simplifyDebtsGreedy(debts);
//     if (settlements.length === 0) {
//       return res.json({
//         message: "Group is already settled up.",
//         settlements: [],
//       });
//     }
//     const saved = await settlementModel.createSettlements(
//       req.params.id,
//       settlements,
//     );
//     res.status(201).json(saved);
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/:id/settlements", async (req, res, next) => {
//   try {
//     res.json(await settlementModel.getSettlementsForGroup(req.params.id));
//   } catch (err) {
//     next(err);
//   }
// });
//
// module.exports = router;

// Comment----------------

const express = require("express");
const router = express.Router();
const groupModel = require("../models/groupModel");
const expenseModel = require("../models/expenseModel");
const settlementModel = require("../models/settlementModel");
const {
  simplifyDebtsGreedy,
  simplifyDebtsExact,
  computeNetBalances,
} = require("../services/debtSimplifier");

const EXACT_SOLVER_MAX_PEOPLE = 8;

router.post("/", async (req, res, next) => {
  try {
    const { name, createdBy, memberIds, emoji, themeColor } = req.body;
    if (!name || !createdBy) {
      return res.status(400).json({ error: "name and createdBy are required" });
    }
    const group = await groupModel.createGroup({
      name,
      createdBy,
      memberIds,
      emoji,
      themeColor,
    });
    res.status(201).json(group);
  } catch (err) {
    next(err);
  }
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await groupModel.listGroups());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const group = await groupModel.getGroupById(req.params.id);
    if (!group) return res.status(404).json({ error: "Group not found" });
    const members = await groupModel.getGroupMembers(req.params.id);
    res.json({ ...group, members });
  } catch (err) {
    next(err);
  }
});

router.post("/:id/members", async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: "userId is required" });
    await groupModel.addMember(req.params.id, userId);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.get("/:id/balances", async (req, res, next) => {
  try {
    const debts = await expenseModel.getRawDebtsForGroup(req.params.id);
    const balances = computeNetBalances(debts);
    res.json(Object.fromEntries(balances));
  } catch (err) {
    next(err);
  }
});

router.get("/:id/settlements/suggested", async (req, res, next) => {
  try {
    const debts = await expenseModel.getRawDebtsForGroup(req.params.id);
    const balances = computeNetBalances(debts);
    const distinctPeople = [...balances.entries()].filter(
      ([, b]) => b !== 0,
    ).length;

    const wantExact = req.query.method === "exact";
    if (wantExact && distinctPeople > EXACT_SOLVER_MAX_PEOPLE) {
      return res.status(400).json({
        error: `Exact solver is limited to ${EXACT_SOLVER_MAX_PEOPLE} people with outstanding balances; this group has ${distinctPeople}. Use the greedy method instead.`,
      });
    }

    const settlements = wantExact
      ? simplifyDebtsExact(debts)
      : simplifyDebtsGreedy(debts);
    res.json({ method: wantExact ? "exact" : "greedy", settlements });
  } catch (err) {
    next(err);
  }
});

router.post("/:id/settlements/generate", async (req, res, next) => {
  try {
    const debts = await expenseModel.getRawDebtsForGroup(req.params.id);
    const settlements = simplifyDebtsGreedy(debts);
    if (settlements.length === 0) {
      return res.json({
        message: "Group is already settled up.",
        settlements: [],
      });
    }
    const saved = await settlementModel.createSettlements(
      req.params.id,
      settlements,
    );
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/settlements", async (req, res, next) => {
  try {
    res.json(await settlementModel.getSettlementsForGroup(req.params.id));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
