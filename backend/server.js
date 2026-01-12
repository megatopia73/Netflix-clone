import express from "express";
import cors from "cors";
import { movies } from "./data/movies.js";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";

const app = express();

// MIDDLEWARES (order matters)
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

// connect database
connectDB();

// test route
app.get("/", (req, res) => {
  res.send("Backend working");
});

// movies API
app.get("/api/movies", (req, res) => {
  res.json(movies);
});

// auth API
app.use("/api/auth", authRoutes);

// start server
app.listen(5000, () => {
  console.log("Backend running on port 5000");
});