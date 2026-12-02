const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { isDbConnected } = require("../config/db");
const memoryStore = require("../config/memoryStore");

const router = express.Router();

// 🟢 REGISTER
router.post("/register", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be 6+ chars" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (!isDbConnected()) {
      if (memoryStore.users.find((u) => u.email === email)) {
        return res.status(400).json({ message: "User already exists" });
      }
      memoryStore.users.push({
        _id: String(memoryStore.nextId++),
        email,
        password: hashedPassword,
        role: role || "user"
      });
      return res.json({ message: "User Registered" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({ email, password: hashedPassword, role });
    await user.save();

    res.json({ message: "User Registered" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔵 LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = isDbConnected()
      ? await User.findOne({ email })
      : memoryStore.users.find((u) => u.email === email);

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "smart-farming-secret",
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
