const router = require("express").Router();

const {
  createListing,
  getAllListings,
  getSingleListing,
  publishListing,
  updateListing,
  deletePhoto,
  getMyListings,
  closeListing,
  deleteListing,
  contactSeller,
  getSellerListings,
} = require("../controllers/listing");

const {
  createListingValidation,
  updateListingValidation,
  publishListingValidation,
  getAllListingsValidation,
  getMyListingsValidation,
  listingIdValidation,
  deletePhotoValidation,
  closeListingValidation,
  getSellerListingsValidation,
} = require("../middleware/listingValidation");

const { verifyToken } = require("../middleware/userAuth");
const upload = require("../middleware/multer");

// Authenticated routes
router.post(
  "/",
  verifyToken,
  upload.array("images"),
  createListingValidation,
  createListing,
);

router.get("/me", verifyToken, getMyListingsValidation, getMyListings);

router.post(
  "/:listingId/publish",
  verifyToken,
  listingIdValidation,
  publishListingValidation,
  publishListing,
);

router.patch(
  "/:listingId",
  verifyToken,
  listingIdValidation,
  upload.array("images"),
  updateListingValidation,
  updateListing,
);

router.delete(
  "/:listingId/photos/:imageID",
  verifyToken,
  deletePhotoValidation,
  deletePhoto,
);

router.post(
  "/:listingId/close",
  verifyToken,
  listingIdValidation,
  closeListingValidation,
  closeListing,
);

router.delete("/:listingId", verifyToken, listingIdValidation, deleteListing);

// Public routes
router.get("/", getAllListingsValidation, getAllListings);

router.get("/:listingId", listingIdValidation, getSingleListing);

router.get(
  "/:listingId/contact",
  verifyToken,
  listingIdValidation,
  contactSeller,
);

// Seller profile
router.get("/users/:userId", getSellerListingsValidation, getSellerListings);

module.exports = router;
