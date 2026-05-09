require("dotenv").config();

const express = require("express");
const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const challengeRoutes = require("./src/routes/challengeRoutes");
const loggerMiddleware = require("./src/middleware/loggerMiddleware");
const errorMiddleware = require("./src/middleware/errorMiddleware");

const PORT = process.env.PORT || 5000;
const app = express();

connectDB();

app.use(express.json());
app.use(loggerMiddleware);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fitness Challenge Tracker API is running"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/challenges", challengeRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
