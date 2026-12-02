const mongoose = require("mongoose");

const isDbConnected = () => mongoose.connection.readyState === 1;

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn("MONGO_URI not set — running with in-memory fallback store");
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    console.log("MongoDB Connected");
    return true;
  } catch (error) {
    console.warn("MongoDB unavailable — running with in-memory fallback store:", error.message);
    return false;
  }
};

module.exports = connectDB;
module.exports.isDbConnected = isDbConnected;
