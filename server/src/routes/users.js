// const express = require("express");
// const router = express.Router();
// const userModel = require("../models/userModel");
//
// router.post("/", async (req, res, next) => {
//   try {
//     const { name } = req.body;
//     let { email } = req.body;
//
//     if (!name || !name.trim())
//       return res.status(400).json({ error: "name required" });
//
//     if (!email || !email.trim()) {
//       const slug = name
//         .trim()
//         .toLowerCase()
//         .replace(/[^a-z0-9]+/g, "-");
//       email = `${slug}-${Date.now()}@placeholder.local`;
//     }
//     const user = await userModel.createUser({
//       name: name.trim(),
//       email: email.trim(),
//     });
//     res.status(201).json(user);
//   } catch (err) {
//     if (err.code === "23505") {
//       return res.status(409).json({ error: "That email is already in use" });
//     }
//     next(err);
//   }
// });
//
// router.get("/", async (req, res, next) => {
//   try {
//     res.json(await userModel.listUsers());
//   } catch (err) {
//     next(err);
//   }
// });
//
// router.get("/:id", async (req, res, next) => {
//   try {
//     const user = await userModel.getUserById(req.params.id);
//     if (!user) return res.status(404).json({ error: "user not found" });
//     res.json(user);
//   } catch (err) {
//     next(err);
//   }
// });
// module.exports = router;

const express = require("express");
const router = express.Router();
const userModel = require("../models/userModel");

router.post("/", async (req, res, next) => {
  try {
    const { name } = req.body;
    let { email } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: "name is required" });
    }

    // Email is optional in this app (no real auth yet) — generate a unique
    // placeholder if the user didn't provide one, so the NOT NULL UNIQUE
    // column is always satisfied.
    if (!email || !email.trim()) {
      const slug = name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
      email = `${slug}-${Date.now()}@placeholder.local`;
    }

    const user = await userModel.createUser({
      name: name.trim(),
      email: email.trim(),
    });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === "23505") {
      // unique_violation on email
      return res.status(409).json({ error: "That email is already in use" });
    }
    next(err);
  }
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await userModel.listUsers());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const user = await userModel.getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
