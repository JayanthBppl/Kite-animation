import express from "express";
import { saveUser, getUsers } from "../controllers/userController.js";

const router = express.Router();

router.post("/", saveUser);
router.get("/", getUsers);

export default router;
