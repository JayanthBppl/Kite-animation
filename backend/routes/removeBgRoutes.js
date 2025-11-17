import express from "express";
import removeBgController from "../controllers/removeBgController.js";

const router = express.Router();

router.post("/", removeBgController);

export default router;
