import express from "express";
import cors from "cors";
import skillRoutes from "./routes/skillRoutes.js";

const app = express();

const PORT = 5000;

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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
