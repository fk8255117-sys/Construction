import express from "express";
import Material from "../models/Material.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add material
router.post("/", protect, async (req, res) => {
  const material = await Material.create(req.body);
  res.json(material);
});

// Get all materials
router.get("/", protect, async (req, res) => {
  const materials = await Material.find().sort({ createdAt: -1 });
  res.json(materials);
});

// Delete material
router.delete("/:id", protect, async (req, res) => {
  await Material.findByIdAndDelete(req.params.id);
  res.json({ message: "Material deleted" });
});

export default router;
