import express from "express";
import {
  createProduct,
  getUserProduct,
  getProductById,
  updateProduct,
  deleteProduct,
} from "./product.js";

const router = express.Router();

router.post("/createProduct", createProduct);
router.get("/getUserProduct/:userId", getUserProduct);
router.get("/getProductById/:id", getProductById);
router.put("/updateProduct/:id", updateProduct);
router.delete("/deleteProduct/:id", deleteProduct);

export default router;
