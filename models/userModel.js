const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      default: null,
    },
    nin: {
      type: Number,
      default: null,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    about: {
      type: String,
      default: null,
    },
    token: {
      type: String,
      required: true,
    },
    otp: {
      type: String,
      default: null,
    },
    expiresIn: {
      type: Number,
      default: null,
    },
    profile: {
      imageid: {
        type: String,
        default: null,
      },
      imagePath: {
        type: String,
        default: null,
      },
    },
    accountStatus: {
      type: String,
      enum: ["active", "deleted"],
      default: "active",
    },
    walletId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Wallets",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const userModel = mongoose.model("Users", userSchema);

module.exports = {
  userModel,
};
