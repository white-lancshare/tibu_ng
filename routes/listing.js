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
} = require("../controllers/listingController");

const { verifyToken } = require("../middleware/userAuth");
const upload = require("../middleware/multer");

// Authenticated routes
router.post("/", verifyToken, upload.array("images"), createListing);
router.get("/me", verifyToken, getMyListings);
router.post("/:listingId/publish", verifyToken, publishListing);
router.patch("/:listingId", verifyToken, upload.array("images"), updateListing);
router.delete("/:listingId/photos/:imageID", verifyToken, deletePhoto);
router.post("/:listingId/close", verifyToken, closeListing);
router.delete("/:listingId", verifyToken, deleteListing);

// Public routes
router.get("/", getAllListings);
router.get("/:listingId", getSingleListing);
router.get("/:listingId/contact", verifyToken, contactSeller);


// Seller profile
router.get("/users/:userId", getSellerListings);

module.exports = router;
