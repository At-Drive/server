import Product from "../../../../model/productModel.js";
import User from "../../../../model/userModel.js";

// Create product
export const createProduct = async (req, res) => {
  try {
    const { name, des, price, userId } = req.body;
    // Check if user exists
    const user = await User.findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const product = new Product({ name, des, price, userId });
    await product.save();

    res.status(201).json({ message: "Product created", product });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all products for a user
export const getUserProduct = async (req, res) => {
  try {
    const { userId } = req.params;
    const products = await Product.find({ userId });
    res.status(200).json({ data: products });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get product by id
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ data: product });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updatedProd = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProd)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product updated", updatedProd });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// Delete a product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
