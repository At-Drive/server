import express, { Router } from "express";
const router = express.Router();
import lead from "./lead/routes.js";

router.use("/lead", lead);

export default router;
