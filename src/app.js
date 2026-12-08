import express from "express";
import "dotenv/config";
import systemRouter from "./routes/system.routes.js";
const app = express();

app.use("/api/v1/system", systemRouter);

export default app;
