import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
      orderId: {
      type: String,
      required: false,
    },
    userId: {
      type: Number, 
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    totalAmount: {
      type: Number,
      required: false,
    },
  },
  { timestamps: true, collection: "Order" }
);
OrderSchema.pre("save", async function (next) {
  if (!this.orderId) {
    const random = Math.random().toString(36).substring(2, 7).toUpperCase();
    this.orderId = `ORD-${Date.now()}-${random}`;
  }
  next();
});
const Order = mongoose.model("Order", OrderSchema);
export default Order;
