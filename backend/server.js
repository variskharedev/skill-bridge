import "dotenv/config";
import connectDB from "./config/db.js";
import express from "express";
import cors from "cors";
import skillRoutes from "./routes/skillRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import User from "./models/User.js";

const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Skill Bridge Backend is running");
});

app.use("/api/v1/skills", skillRoutes);
//New registration route
app.use("/api/v1/users", userRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status === 400 ? 400 : 500;
  res.status(status).json({
    success: false,
    message: status === 400 ? "Invalid request" : "Internal server error",
  });
});

const startServer = async () => {
  try {
    await connectDB();
    await User.init();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
