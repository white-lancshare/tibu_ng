const mongoose = require("mongoose");

const sellerFeedbackSchema = new mongoose.Schema(
  {
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transactions",
      required: true,
      unique: true,
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    rating: {
      type: String,
      enum: ["poor", "fair", "good", "great", "excellent"],
      required: true,
    },
    comment: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

exports.SellerFeedback = mongoose.model(
  "SellerFeedbacks",
  sellerFeedbackSchema,
);
