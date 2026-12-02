const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const rawAuth = req.headers.authorization || "";
  const token = rawAuth.startsWith("Bearer ") ? rawAuth.slice(7) : rawAuth;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "smart-farming-secret");
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};

module.exports = { authMiddleware, isAdmin };