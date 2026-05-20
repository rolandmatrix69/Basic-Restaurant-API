const express = require("express");
const router = express.Router();
const menuController = require("../controllers/menuController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", menuController.getAllMenuItems);

router.post("/", protect, authorize("admin"), menuController.createMenuItem);
router.get("/:id", menuController.getMenuItemById);
router.patch("/:id", protect, authorize("admin"), menuController.updateMenuItem);
router.delete("/:id", protect, authorize("admin"), menuController.deleteMenuItem);

module.exports = router;
