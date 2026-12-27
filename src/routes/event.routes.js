import express from "express";

import * as eventController from "../controller/event.controller.js";

const router = express.Router();

router.get("/", eventController.getEvent);

router.post("/", eventController.createEvent);

// router.get("/:id", getEventById);

export default router;
