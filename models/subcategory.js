const mongoose = require("mongoose");

const subcategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Categories",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

exports.Subcategory = mongoose.model("Subcategories", subcategorySchema);
