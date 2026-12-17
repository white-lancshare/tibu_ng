const { Listing } = require("../models/listingModel");

const WAIT_MINUTES = 0.5;

const activatePendingListings = async () => {
  try {
    const waitedLongEnough = new Date(Date.now() - WAIT_MINUTES * 60 * 1000);

    await Listing.updateMany(
      { status: "pending", submittedAt: { $lte: waitedLongEnough } },
      { status: "active", publishedAt: new Date() },
    );
  } catch (error) {
    console.log("Failed to activate pending listings:", error.message);
  }
};

module.exports = activatePendingListings;