const { Category } = require("../models/category");
const { Subcategory } = require("../models/subcategory");

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .sort({ createdAt: 1 })
      .populate("subcategories", "name");

    return res.status(200).json({
      message: "Categories retrieved successfully",
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve categories",
      error: error.message,
    });
  }
};
