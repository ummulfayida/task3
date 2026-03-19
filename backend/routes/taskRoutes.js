import express from "express";
import Task from "../models/Task.js";
import { authMiddleware } from "../middleware/authmiddleware.js";

const router = express.Router();

// CREATE
router.post("/", authMiddleware, async (req, res) => {
  const task = await Task.create({
    ...req.body,
    user: req.user
  });
  res.status(201).json(task);
});

// GET USER TASKS
router.get("/", authMiddleware, async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
});

// UPDATE
router.put("/:id", authMiddleware, async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true }
  );
  res.json(task);
});

// DELETE
router.delete("/:id", authMiddleware, async (req, res) => {
  await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user
  });
  res.json({ msg: "Deleted" });
});

export default router;