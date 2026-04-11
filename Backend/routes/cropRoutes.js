const express = require("express");
const router = express.Router();
const Crop = require("../models/Crop");

// ✅ POST
router.post("/", async (req, res) => {
  try {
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
    const data = await Crop.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching crops" });
  }
});

// ✅ UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Crop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating crop" });
  }
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Crop.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting crop" });
  }
});

module.exports = router;