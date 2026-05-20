const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.post("/", protect, authorize("customer"), orderController.placeOrder);

router.get("/", protect, authorize("admin", "kitchen"), orderController.getAllOrders);
router.get("/my-orders", protect, authorize("customer"), orderController.getMyOrders);

router.get("/:id", protect, orderController.getOrderById);
router.patch("/:id/status", protect, authorize("admin", "kitchen"), orderController.updateOrderStatus);
router.delete("/:id", protect, authorize("admin", "customer"), orderController.cancelOrder);

module.exports = router;
