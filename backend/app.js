import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./routes/userRoutes.js";
import removeBgRoutes from "./routes/removeBgRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: "15mb" }));

app.use("/api/users", userRoutes);
app.use("/api/remove-bg", removeBgRoutes);

export default app;
