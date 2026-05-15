const MenuItem = require("../models/MenuItem");

exports.createMenuItem = async (req, res) => {
  try {
    const newItem = await MenuItem.create(req.body);
    res.status(201).json({
      message: "Menu Item created successfully",
      data: newItem,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error creating menu Item",
      error: error.message,
    });
  }
};

exports.getAllMenuItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.available) {
      filter.available = req.query.available === "true";
    }

    const items = await MenuItem.find(filter);
    res.status(200).json({
      message: "Menu Items retrieved succesfully",
      count: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieveing menu items",
      error: error.message,
    });
  }
};

exports.getAllMenuItemsById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Menu Item not found",
      });
    }

    res.status(200).json({
      message: "Menu item retrieved successfully",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving menu item",
      error: error.message,
    });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const updatedItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!updatedItem) {
      return res.status(404).json({
        message: "Menu Item not found",
      });
    }

    res.status(200).json({
      message: "Menu item updated succesfully",
      data: updatedItem,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error updating menu item",
      error: error.message,
    });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const deletedItem = await MenuItem.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({
        message: "Menu item not found",
      });
    }

    res.status(200).json({
      message: "Menu item deleted successfully",
      data: deletedItem,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting menu item",
      error: error.message,
    });
  }
};
