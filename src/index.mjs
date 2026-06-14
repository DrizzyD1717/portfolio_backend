import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.mjs";
import contactRoutes from "./routes/contactRoutes.mjs";
// import { connectDB } from "./config/db.js";
// import { router } from "./routes/index.js";

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 10000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["POST", "GET"],
    optionsSuccessStatus: 200,
  }),
);

app.use(express.json());

app.use("/api/contact", contactRoutes);

// Basic Health Check Route
app.get("/", (_req, res) => {
  res.status(200).json({ message: "Backend server is running correctly." });
});

// Start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });
});
