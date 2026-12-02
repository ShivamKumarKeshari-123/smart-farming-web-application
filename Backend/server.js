const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const connectDB = require("./config/db");
const { isDbConnected } = require("./config/db");

const app = express();

// 🔗 DB CONNECT (non-blocking fallback if local Mongo isn't reachable)
connectDB();

// ✅ MIDDLEWARES
app.use(express.json());
app.use(cors());

// ✅ Logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ✅ HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    db: isDbConnected() ? "mongodb" : "memory-fallback"
  });
});

// ✅ ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/crop", require("./routes/cropRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// 🔒 AUTH MIDDLEWARE
const { authMiddleware } = require("./middleware/authMiddleware");

const frontendDist = path.join(__dirname, "..", "Fasal", "dist");
const hasFrontendDist = fs.existsSync(path.join(frontendDist, "index.html"));

// 🔒 PROTECTED ROUTE (serves React page on browser navigation, JSON on API fetch)
app.get("/dashboard", (req, res, next) => {
  const acceptsHtml = req.headers.accept && req.headers.accept.includes("text/html");
  if (acceptsHtml && hasFrontendDist && !req.headers.authorization) {
    return next();
  }
  return authMiddleware(req, res, () => {
    res.json({
      message: "Welcome to Dashboard",
      userId: req.user.id
    });
  });
});

// 🌐 SERVE FRONTEND BUILD (Fasal/dist)
if (hasFrontendDist) {
  app.use(express.static(frontendDist));
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api/")) {
      return res.sendFile("index.html", { root: frontendDist });
    }
    next();
  });
}

// ⚠️ Error handler LAST
const errorHandler = require("./middleware/errorMiddleware");
app.use(errorHandler);

// 🚀 SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
