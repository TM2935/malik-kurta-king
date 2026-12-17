const express = require("express");
const cors = require("cors");

const authMiddleware = require("./middleware/auth.middleware");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

// Health API
app.use(
  "/api/health",
  require("./routes/health.routes")
);

// Authentication APIs
app.use(
  "/api/v1/auth",
  require("./routes/auth.routes")
);

// Protected test API
app.get("/api/v1/test/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authentication successful.",
    user: req.user,
  });
});

// Default route
app.get("/", (req, res) => {
  res.send("Malik's Kurta King API is Running");
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

module.exports = app;