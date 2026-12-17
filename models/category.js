const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    subcategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subcategories",
      },
    ],
  },
  {
    timestamps: true,
  },
);

exports.Category = mongoose.model("Categories", categorySchema);
