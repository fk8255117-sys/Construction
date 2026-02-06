import express from "express";
import Expense from "../models/Expense.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add expense
router.post("/", protect, async (req, res) => {
  const expense = await Expense.create(req.body);
  res.json(expense);
});

// Get expenses (optionally by date)
router.get("/", protect, async (req, res) => {
  const { date } = req.query;
  const filter = date ? { date } : {};
  const expenses = await Expense.find(filter).sort({ createdAt: -1 });
  res.json(expenses);
});

// Delete expense
router.delete("/:id", protect, async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Expense deleted" });
});

export default router;
