import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import authRouter from "./routes/authRoute.js";

// app config
const app = express();
const port = process.env.PORT || 4000;

// middleware
app.use(cookieParser());
app.use(express.json());
app.use(cors());

// db connection (ONLY ONCE)
connectDB();

// api endpoints
app.use("/api/auth", authRouter);
app.use("/api/food", foodRouter);

app.get("/", (req, res) => {
  res.send("api working");
});

app.listen(port, () => {
  console.log(`server started on port ${port}`);
});
