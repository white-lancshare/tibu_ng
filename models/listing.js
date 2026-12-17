const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },

    title: { type: String, trim: true },

    description: { type: String },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Categories",
    },

    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subcategories", 
    },

    condition: {
      type: String,
      enum: ["Brand New", "Used.Like New", "Used.Good", "Used.Fair"],
    },

    price: { type: Number, min: 0 },

    currency: { type: String, default: "NGN" },

    negotiable: { type: Boolean, default: false },

    openToSwaps: { type: Boolean, default: false },

    images: [
      {
        imageUrl: { type: String },
        imageID: { type: String },
      },
    ],

    location: {
      state: { type: String },
      city: { type: String },
      area: { type: String },
    },

    status: {
      type: String,
      enum: ["draft", "active", "sold", "closed", "expired", "pending"],
      default: "draft",
    },

    closeReason: {
      type: String,
      enum: ["Sold on TiBu", "Sold somewhere else", "Swapped it", "Not selling it anymore"],
    },

    viewsCount: { type: Number, default: 0 },
    savesCount: { type: Number, default: 0 },
    contactsCount: { type: Number, default: 0 },

    isFeatured: { type: Boolean, default: false },

    publishedAt: { type: Date },
    expiresAt: { type: Date },
    renewedAt: { type: Date },
    submittedAt: { type: Date },
    closedAt: { type: Date },
  },
  { timestamps: true },
);

listingSchema.index({ seller: 1 });
listingSchema.index({ status: 1 });
listingSchema.index({ category: 1 });
listingSchema.index({ subcategory: 1 });
listingSchema.index({ price: 1 });
listingSchema.index({ "location.state": 1 });
listingSchema.index({ "location.city": 1 });

exports.Listing = mongoose.model("Listings", listingSchema);
