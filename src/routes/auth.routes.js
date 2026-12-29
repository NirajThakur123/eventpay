import express from "express";
import * as authController from "../controller/auth.controller.js";

const router = express.Router();

router.post("/", authController.createUser);


export default router