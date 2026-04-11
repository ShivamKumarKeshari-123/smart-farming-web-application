const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// ✅ POST
router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Saved" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});

// ✅ GET
router.get("/", async (req, res) => {
  const data = await Contact.find();
  res.json(data);
});

module.exports = router;