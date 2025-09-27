import express from "express";
const app = express();
import {
    getOrdersByUserId,
  createOrder,
  getOrderById,
  updateOrder,
  deleteOrder,
} from "./order.js";

app.post("/createOrder", createOrder);
app.get("/getOrdersByUserId/:userId", getOrdersByUserId);
app.get("/getOrderById/:id", getOrderById);
app.put("/updateOrder/:id", updateOrder);
app.delete("/deleteOrder/:id", deleteOrder);
export default app;
