import express from "express";
import Client from "../models/Client.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add client
router.post("/", protect, async (req, res) => {
  try {
    const { contactNo, email } = req.body;

    // ❗ Check duplicate
    const exists = await Client.findOne({
      $or: [{ contactNo }, { email }],
    });

    if (exists) {
      return res.status(400).json({ message: "Client already exists" });
    }

    const client = await Client.create(req.body);
    res.json(client);
  } catch (err) {
    res.status(500).json({ message: "Error adding client" });
  }
});

// Get all clients
router.get("/", protect, async (req, res) => {
  const clients = await Client.find().sort({ name: 1 });
  res.json(clients);
});

// Delete client
router.delete("/:id", protect, async (req, res) => {
  await Client.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
