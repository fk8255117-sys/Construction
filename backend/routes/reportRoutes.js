import express from "express";
import Project from "../models/Project.js";
import Client from "../models/Client.js";
import Worker from "../models/Worker.js";
import Material from "../models/Material.js";
import Expense from "../models/Expense.js";

const router = express.Router();

router.get("/summary", async (req, res) => {
  try {
    const projects = await Project.countDocuments();
    const clients = await Client.countDocuments();
    const workers = await Worker.countDocuments();
    const materials = await Material.find();
    const expenses = await Expense.find();

    let materialValue = 0;
    materials.forEach(m => {
      materialValue += m.quantity * m.pricePerUnit;
    });

    let totalExpense = 0;
    expenses.forEach(e => {
      totalExpense += e.amount;
    });

    res.json({
      projects,
      clients,
      workers,
      materialValue,
      totalExpense
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Report error" });
  }
});

export default router;
