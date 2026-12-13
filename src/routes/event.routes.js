import express from "express";

import { getEvent, getEventById } from "../controller/event.controller.js";

const router = express.Router();

router.get("/", getEvent);

router.get("/:id", getEventById);

export default router;
