const express = require("express");
const cors = require("cors");

const usersRouter = require("./routes/users");
const groupsRouter = require("./routes/groups");
const expensesRouter = require("./routes/expenses");
const settlementsRouter = require("./routes/settlements");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/users", usersRouter);
app.use("/api/groups", groupsRouter);
app.use("/api/expenses", expensesRouter);
app.use("/api/settlements", settlementsRouter);

app.use((req, res) => res.status(404).json({ error: "Not found" }));

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 400;
  res.status(status).json({ error: err.message || "Something went wrong" });
});

module.exports = app;
