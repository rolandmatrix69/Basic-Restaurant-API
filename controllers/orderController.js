const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");

exports.placeOrder = async (req, res) => {
  try {
    const { items } = req.body;

    let totalAmount = 0;
    let orderItems = [];

    for (let item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem) {
        return res.status(404).json({
          message: `Menu item ${item.menuItemId} not found`,
        });
      }

      orderItems.push({
        menuItemId: item.menuItemId,
        name: menuItem.name,
        quantity: item.quantity,
        price: menuItem.price,
      });

      totalAmount += menuItem.price * item.quantity;
    }

    const newOrder = await Order.create({
      customerName: req.user.name,
      customerPhone: req.user.phone,
      userId: req.user.id,
      items: orderItems,
      totalAmount,
      status: "pending",
    });

    res.status(201).json({
      message: "Order placed successfully",
      data: newOrder,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error placing order",
      error: error.message,
    });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "My orders retrieved successfully",
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving orders",
      error: error.message,
    });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const filter = {};

    // FR13: Filter by status if provided
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // FR14: Filter by customer name if provided
    if (req.query.customer) {
      filter.customerName = { $regex: req.query.customer, $options: "i" };
    }

    const orders = await Order.find(filter);

    res.status(200).json({
      message: "Orders retrieved successfully",
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving orders",
      error: error.message,
    });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order retrieved successfully",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving order",
      error: error.message,
    });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      "pending",
      "preparing",
      "ready",
      "completed",
      "cancelled",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message:
          "Invalid status. Must be one of: pending, preparing, ready, completed, cancelled",
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true, runValidators: true },
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order status updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error updating order status",
      error: error.message,
    });
  }
};

exports.cancelOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order cancelled successfully",
      data: deletedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error cancelling order",
      error: error.message,
    });
  }
};
