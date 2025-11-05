const express = require("express");
const Todo = require("../models/Task");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", protect, async (req, res) => {
  const todos = await Todo.find({ user: req.user._id });
  res.json(todos);
});

router.post("/", protect, async (req, res) => {
  const todo = await Todo.create({ user: req.user._id, text: req.body.text });
  res.json(todo);
});

module.exports = router;
