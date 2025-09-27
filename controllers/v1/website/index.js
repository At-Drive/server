import express, { Router } from "express";
const router = express.Router();

import user from "./user/routes.js"
import product from "./product/routes.js"
import order from "./order/routes.js"

router.use("/user", user);
router.use("/product", product);
router.use("/order", order);

export default router;
