import express from "express";

import { getAbout, getHealth } from "../controller/system.controller.js";

const router = express.Router();

router.get("/about", getAbout);

router.get("/health", getHealth);

export default router;
