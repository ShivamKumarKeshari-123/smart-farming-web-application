const express = require("express");
const router = express.Router();
const Crop = require("../models/Crop");
const { isDbConnected } = require("../config/db");
const memoryStore = require("../config/memoryStore");

// ✅ POST
router.post("/", async (req, res) => {
  try {
    if (!isDbConnected()) {
      const item = { _id: String(memoryStore.nextId++), ...req.body };
      memoryStore.crops.push(item);
      return res.json({ message: "Crop Added", crop: item });
    }
    const crop = new Crop(req.body);
    await crop.save();
    res.json({ message: "Crop Added" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});

// ✅ GET
router.get("/", async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json(memoryStore.crops);
    }
    const data = await Crop.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching crops" });
  }
});

// ✅ UPDATE
router.put("/:id", async (req, res) => {
  try {
    if (!isDbConnected()) {
      const idx = memoryStore.crops.findIndex((c) => c._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: "Not found" });
      memoryStore.crops[idx] = { ...memoryStore.crops[idx], ...req.body };
      return res.json(memoryStore.crops[idx]);
    }
    const updated = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating crop" });
  }
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    if (!isDbConnected()) {
      memoryStore.crops = memoryStore.crops.filter((c) => c._id !== req.params.id);
      return res.json({ message: "Deleted" });
    }
    await Crop.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting crop" });
  }
});

module.exports = router;
