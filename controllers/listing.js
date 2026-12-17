const mongoose = require("mongoose");
const fs = require("fs");
const { Listing } = require("../models/listing");
const { Subcategory } = require("../models/subcategory"); // change to your file
const cloudinary = require("../config/cloudinary");

// Deletes the temporary photos multer saved on our server
const deleteTempFiles = (files) => {
  if (files) {
    files.forEach((file) => {
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    });
  }
};


exports.createListing = async (req, res) => {
  const images = [];

  try {
    const {
      title,
      description,
      category,
      subcategory,
      condition,
      price,
      location,
      negotiable,
      openToSwaps,
    } = req.body;

    // Check that the subcategory belongs to the category
    if (category && subcategory) {
      const sub = await Subcategory.findOne({
        _id: subcategory,
        category: category, // change "category" if your field has another name
      });

      if (!sub) {
        deleteTempFiles(req.files);
        return res.status(400).json({
          message: "This subcategory does not belong to the chosen category",
        });
      }
    }

    // Upload photos (your original way)
    if (req.files && req.files.length > 0) {
      for (const image of req.files) {
        const result = await cloudinary.uploader.upload(image.path);
        images.push({
          imageUrl: result.secure_url,
          imageID: result.public_id,
        });
        fs.unlinkSync(image.path);
      }
    }

    const listing = await Listing.create({
      seller: req.user.id,
      title,
      description,
      category,
      subcategory,
      condition,
      price,
      images,
      location,
      negotiable,
      openToSwaps,
      status: "draft",
    });

    return res.status(201).json({
      message: "Listing created successfully",
      data: listing,
    });
  } catch (error) {
    // Remove photos already uploaded to Cloudinary
    for (const img of images) {
      await cloudinary.uploader.destroy(img.imageID);
    }

    deleteTempFiles(req.files);

    return res.status(500).json({
      message: "Failed to create listing",
      error: error.message,
    });
  }
};


exports.getAllListings = async (req, res) => {
  try {
    const {
      search,
      category,
      subcategory,
      minPrice,
      maxPrice,
      condition,
      state,
      city,
      sort,
    } = req.query;

    const filter = { status: "active" };

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    if (subcategory) {
      filter.subcategory = subcategory;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (condition) {
      filter.condition = condition;
    }

    if (state) {
      filter["location.state"] = state;
    }

    if (city) {
      filter["location.city"] = city;
    }

    // Newest first by default
    let sortOption = { createdAt: -1 };

    if (sort === "1") {
      sortOption = { price: 1 }; // price low to high
    } else if (sort === "-1") {
      sortOption = { price: -1 }; // price high to low
    }

    // Pagination
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const total = await Listing.countDocuments(filter);

    const listings = await Listing.find(filter)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(limit);

    return res.status(200).json({
      message: "Listings retrieved successfully",
      data: listings,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve listings",
      error: error.message,
    });
  }
};


exports.getSingleListing = async (req, res) => {
  try {
    const { listingId } = req.params;

    const listing = await Listing.findOneAndUpdate(
      { _id: listingId, status: "active" },
      { $inc: { viewsCount: 1 } }, // add 1 view
      { new: true },
    ).populate("seller", "firstName lastName city createdAt"); // match your User fields

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    return res.status(200).json({
      message: "Listing retrieved successfully",
      data: listing,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve listing",
      error: error.message,
    });
  }
};


exports.publishListing = async (req, res) => {
  try {
    const { listingId } = req.params;

    const listing = await Listing.findOne({
      _id: listingId,
      seller: req.user.id,
    });

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.status !== "draft") {
      return res.status(400).json({ message: "Only drafts can be published" });
    }

    listing.status = "pending";
    listing.submittedAt = new Date();
    await listing.save();

    return res.status(200).json({
      message: "Listing submitted for review",
      data: listing,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to publish listing",
      error: error.message,
    });
  }
};


exports.updateListing = async (req, res) => {
  const newImages = [];

  try {
    const { listingId } = req.params;

    const listing = await Listing.findOne({
      _id: listingId,
      seller: req.user.id,
    });

    if (!listing) {
      deleteTempFiles(req.files);
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.status !== "draft" && listing.status !== "active") {
      deleteTempFiles(req.files);
      return res.status(400).json({
        message: "Only draft or active listings can be edited",
      });
    }

    const {
      title,
      description,
      category,
      subcategory,
      condition,
      price,
      location,
      negotiable,
      openToSwaps,
    } = req.body;

    // If the category or subcategory is changing, check they still match
    if (category || subcategory) {
      const finalCategory = category || listing.category;
      const finalSubcategory = subcategory || listing.subcategory;

      if (finalCategory && finalSubcategory) {
        const sub = await Subcategory.findOne({
          _id: finalSubcategory,
          category: finalCategory,
        });

        if (!sub) {
          deleteTempFiles(req.files);
          return res.status(400).json({
            message: "This subcategory does not belong to the chosen category",
          });
        }
      }
    }

    // Change only what was sent
    if (title !== undefined) listing.title = title;
    if (description !== undefined) listing.description = description;
    if (category !== undefined) listing.category = category;
    if (subcategory !== undefined) listing.subcategory = subcategory;
    if (condition !== undefined) listing.condition = condition;
    if (price !== undefined) listing.price = price;
    if (negotiable !== undefined) listing.negotiable = negotiable;
    if (openToSwaps !== undefined) listing.openToSwaps = openToSwaps;

    if (location) {
      if (location.state !== undefined) listing.location.state = location.state;
      if (location.city !== undefined) listing.location.city = location.city;
      if (location.area !== undefined) listing.location.area = location.area;
    }

    // Add new photos
    if (req.files && req.files.length > 0) {
      for (const image of req.files) {
        const result = await cloudinary.uploader.upload(image.path);
        const photo = {
          imageUrl: result.secure_url,
          imageID: result.public_id,
        };
        newImages.push(photo);
        listing.images.push(photo);
        fs.unlinkSync(image.path);
      }
    }

    await listing.save();

    return res.status(200).json({
      message: "Listing updated successfully",
      data: listing,
    });
  } catch (error) {
    // Remove photos uploaded in this request
    for (const img of newImages) {
      await cloudinary.uploader.destroy(img.imageID);
    }

    deleteTempFiles(req.files);

    return res.status(500).json({
      message: "Failed to update listing",
      error: error.message,
    });
  }
};     


exports.deletePhoto = async (req, res) => {
  try {
    const { listingId, imageID } = req.params;
    const listing = await Listing.findOne({
      _id: listingId,
      seller: req.user.id,
    });

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    if (listing.status !== "draft" && listing.status !== "active") {
      return res.status(400).json({
        message: "Photos can only be removed from draft or active listings",
      });
    }

    const photo = await Listing.findOne({
      _id: listingId,
      seller: req.user.id,
      "images.imageID": imageID,
    });

    if (!photo) {
      return res.status(404).json({
        message: "Photo not found",
      });
    }

    if (listing.status === "active" && listing.images.length === 1) {
      return res.status(400).json({
        message: "A live listing must keep at least one photo",
      });
    }

    await Listing.updateOne(
      { _id: listingId },
      { $pull: { images: { imageID: imageID } } },
    );

    await cloudinary.uploader.destroy(imageID);

    return res.status(200).json({
      message: "Photo deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete photo",
      error: error.message,
    });
  }
};


exports.getMyListings = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = { seller: req.user.id };

    if (status) {
      filter.status = status;
    }

    const listings = await Listing.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Your listings retrieved successfully",
      data: listings,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve my listings",
      error: error.message,
    });
  }
};


exports.closeListing = async (req, res) => {
  try {
    const { listingId } = req.params;
    const { reason } = req.body;

    const listing = await Listing.findOne({
      _id: listingId,
      seller: req.user.id,
    });

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.status !== "active") {
      return res.status(400).json({
        message: "Only active listings can be closed",
      });
    }

    if (reason === "Not selling it anymore") {
      listing.status = "closed";
    } else {
      listing.status = "sold";
    }

    listing.closeReason = reason;
    listing.closedAt = new Date();

    await listing.save();

    return res.status(200).json({
      message: "Listing closed successfully",
      data: listing,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to close listing",
      error: error.message,
    });
  }
};


exports.deleteListing = async (req, res) => {
  try {
    const { listingId } = req.params;

    const listing = await Listing.findOne({
      _id: listingId,
      seller: req.user.id,
    });

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.status !== "draft") {
      return res.status(400).json({
        message: "Only drafts can be deleted",
      });
    }

    await Listing.deleteOne({ _id: listingId });

    for (const image of listing.images) {
      await cloudinary.uploader.destroy(image.imageID);
    }

    return res.status(200).json({
      message: "Listing deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete listing",
      error: error.message,
    });
  }
};


exports.contactSeller = async (req, res) => {
  try {
    const { listingId } = req.params;

    const listing = await Listing.findOne({
      _id: listingId,
      status: "active",
    }).populate("seller", "phoneNumber");

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.seller._id.toString() === req.user.id.toString()) {
      return res.status(400).json({
        message: "You cannot contact yourself about your own listing",
      });
    }

    await Listing.updateOne({ _id: listingId }, { $inc: { contactsCount: 1 } });

    return res.status(200).json({
      message: "Seller contact retrieved successfully",
      data: {
        phoneNumber: listing.seller.phoneNumber,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get seller contact",
      error: error.message,
    });
  }
};


exports.getSellerListings = async (req, res) => {
  try {
    const { userId } = req.params;
    const { status } = req.query;

    let listingStatus = "active";

    if (status === "sold") {
      listingStatus = "sold";
    }

    const listings = await Listing.find({
      seller: userId,
      status: listingStatus,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Seller listings retrieved successfully",
      data: listings,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve seller listings",
      error: error.message,
    });
  }
};