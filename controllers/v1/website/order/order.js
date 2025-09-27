import Order from "../../../../model/orderModel.js";

// getall Orders by userId
export const getOrdersByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId }).populate("productId");
    res.status(200).json({ data: orders });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { userId, productId, totalAmount } = req.body;
    const newOrder = new Order({ userId, productId, totalAmount });
    await newOrder.save();
    res.status(201).json({ message: "Order created", order: newOrder });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET OrderbyId api
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("productIds");
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json(order);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// update Order api
export const updateOrder = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json({ message: "Order updated", updatedOrder });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// delete Order api
export const deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json({ message: "Order deleted", deletedOrder });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
