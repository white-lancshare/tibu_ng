const mongoose = require("mongoose");

const savedListingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listings",
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  },
);

savedListingSchema.index({ user: 1, listing: 1 }, { unique: true });

exports.SavedListing = mongoose.model(
  "SavedListings",
  savedListingSchema,
);
