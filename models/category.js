const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    }
  },
  {
    timestamps: true,
  },
);

exports.Category = mongoose.model("Categories", categorySchema);
