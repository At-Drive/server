import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: false,
      trim: true,
    },
    des: {
      type: String,
      required: false,
    },
    price: {
      type: Number,
      required: false,
    },
    userId: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "Product",
  }
);

const Product = mongoose.model("Product", ProductSchema);
export default Product;
