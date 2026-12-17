const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listings",
      required: true,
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
    agreedPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["awaiting_seller", "completed", "rejected", "cancelled"],
      default: "awaiting_seller",
    },
    initiatedAt: {
      type: Date,
      required: true,
    },
    sellerRespondedAt: {
      type: Date,
    },
    completedAt: {
      type: Date,
    },
    sellerResponseNote: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

exports.Transaction = mongoose.model(
  "Transactions",
  transactionSchema,
);
