const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// 🔗 DB CONNECT (ONLY THIS)
connectDB();

// ✅ MIDDLEWARES
app.use(express.json());
app.use(cors());

// ✅ Logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ✅ ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/crop", require("./routes/cropRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// 🔒 AUTH MIDDLEWARE
const { authMiddleware } = require("./middleware/authMiddleware");

// 🔒 PROTECTED ROUTE
app.get("/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to Dashboard",
    userId: req.user.id
  });
});

// ⚠️ Error handler LAST
const errorHandler = require("./middleware/errorMiddleware");
app.use(errorHandler);

// 🚀 SERVER START
app.listen(process.env.PORT || 5000, () => {
  console.log("Server running");
});