const router = require("express").Router();

const {
  saveListing,
  unsaveListing,
  getSavedListings,
} = require("../controllers/savedListing");

const { listingIdValidation } = require("../middleware/listingValidation");
const { verifyToken } = require("../middleware/userAuth");

router.get("/", verifyToken, getSavedListings);

router.post("/:listingId", verifyToken, listingIdValidation, saveListing);

router.delete("/:listingId", verifyToken, listingIdValidation, unsaveListing);

module.exports = router;
