const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const { isDbConnected } = require("../config/db");
const memoryStore = require("../config/memoryStore");

// ✅ POST
router.post("/", async (req, res) => {
  try {
    if (!isDbConnected()) {
      const item = { _id: String(memoryStore.nextId++), ...req.body, createdAt: new Date().toISOString() };
      memoryStore.contacts.push(item);
      return res.json({ message: "Saved" });
    }
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Saved" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});

// ✅ GET
router.get("/", async (req, res) => {
  if (!isDbConnected()) {
    return res.json(memoryStore.contacts);
  }
  const data = await Contact.find();
  res.json(data);
});

module.exports = router;
