const { Listing } = require("../models/listing");
const { SavedListing } = require("../models/savedListings");


exports.saveListing = async (req, res) => {
  try {
    const { listingId } = req.params;

    const listing = await Listing.findOne({
      _id: listingId,
      status: "active",
    });

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.seller.toString() === req.user.id.toString()) {
      return res.status(400).json({
        message: "You cannot save your own listing",
      });
    }

    const alreadySaved = await SavedListing.findOne({
      user: req.user.id,
      listing: listingId,
    });

    if (alreadySaved) {
      return res.status(400).json({ message: "Listing already saved" });
    }

    await SavedListing.create({
      user: req.user.id,
      listing: listingId,
    });

    await Listing.updateOne({ _id: listingId }, { $inc: { savesCount: 1 } });

    return res.status(201).json({
      message: "Listing saved successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to save listing",
      error: error.message,
    });
  }
};


exports.unsaveListing = async (req, res) => {
  try {
    const { listingId } = req.params;

    const removed = await SavedListing.findOneAndDelete({
      user: req.user.id,
      listing: listingId,
    });

    if (!removed) {
      return res.status(404).json({ message: "Saved listing not found" });
    }

    await Listing.updateOne({ _id: listingId }, { $inc: { savesCount: -1 } });

    return res.status(200).json({
      message: "Listing removed from saved items",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to remove saved listing",
      error: error.message,
    });
  }
};


exports.getSavedListings = async (req, res) => {
  try {
    const saved = await SavedListing.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate("listing");

    const listings = saved.map((record) => record.listing)

    return res.status(200).json({
      message: "Saved listings retrieved successfully",
      data: listings,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve saved listings",
      error: error.message,
    });
  }
};