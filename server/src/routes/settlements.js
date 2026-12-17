const express = require("express");
const router = express.Router();
const settlementModel = require("../models/settlementModel");

router.put("/:id/settle", async (req, res, next) => {
  try {
    const settlement = await settlementModel.markSettled(req.params.id);
    if (!settlement)
      return res.status(404).json({ error: "Settlement not found" });
    res.json(settlement);
  } catch (err) {
    next(err);
  }
});

router.put("/:id/unsettle", async (req, res, next) => {
  try {
    const settlement = await settlementModel.unsettle(req.params.id);
    if (!settlement)
      return res.status(404).json({ error: "Settlement not found" });
    res.json(settlement);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await settlementModel.deleteSettlement(req.params.id);
    if (!deleted)
      return res.status(404).json({ error: "Settlement not found" });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
