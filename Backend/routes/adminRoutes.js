const express = require("express");
const router = express.Router();
const { authMiddleware, isAdmin } = require("../middleware/authMiddleware");

router.get("/", authMiddleware, isAdmin, (req, res) => {
  res.json({ message: "Admin Panel Access" });
});

module.exports = router;