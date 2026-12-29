import express from "express";
import "dotenv/config";

import systemRouter from "./routes/system.routes.js";
import eventRouter from "./routes/event.routes.js";
import authRouter from "./routes/auth.routes.js";

import { loggerMiddleware } from "./middleware/logger.middleware.js";
import { errorHandlerMiddleware } from "./middleware/errorhandler.middleware.js";
import { notFoundMiddleware } from "./middleware/notFoundMiddleware.js";

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.use("/api/v1/system", systemRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/auth", authRouter);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);
export default app;
