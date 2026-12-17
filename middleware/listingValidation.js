const joi = require("joi");
const { Listing } = require("../models/listing");
const fs = require("fs");

const deleteTempFiles = (files) => {
  if (files) {
    files.forEach((file) => {
      if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
    });
  }
};


exports.createListingValidation = (req, res, next) => {
  const schema = joi
    .object({
      title: joi.string().trim(),

      description: joi.string().trim(),

      category: joi.string().hex().length(24),

      subcategory: joi.string().hex().length(24),

      condition: joi
        .string()
        .valid("Brand New", "Used.Like New", "Used.Good", "Used.Fair"),

      price: joi.number().min(0),

      location: joi
        .object({
          state: joi.string().trim(),
          city: joi.string().trim(),
          area: joi.string().trim(),
        })
        .min(1),

      negotiable: joi.boolean(),

      openToSwaps: joi.boolean(),
    })

  const { error } = schema.validate(req.body);

  if (error) {
    deleteTempFiles(req.files);
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.updateListingValidation = (req, res, next) => {
  const schema = joi
    .object({
      title: joi.string().trim(),

      description: joi.string().trim(),

      category: joi.string().hex().length(24),

      subcategory: joi.string().hex().length(24),

      condition: joi
        .string()
        .valid("Brand New", "Used.Like New", "Used.Good", "Used.Fair"),

      price: joi.number().min(0),

      location: joi
        .object({
          state: joi.string().trim(),
          city: joi.string().trim(),
          area: joi.string().trim(),
        })
        .min(1),

      negotiable: joi.boolean(),

      openToSwaps: joi.boolean(),
    })

  const { error } = schema.validate(req.body);

  if (error) {
    deleteTempFiles(req.files);
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.publishListingValidation = async (req, res, next) => {
  try {
    const { listingId } = req.params;

    const listing = await Listing.findOne({
      _id: listingId,
      seller: req.user.id,
    });

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    const schema = joi.object({
      title: joi.string().trim().required(),

      description: joi.string().trim().required(),

      category: joi.string().hex().length(24).required(),

      subcategory: joi.string().hex().length(24).required(),

      condition: joi
        .string()
        .valid("Brand New", "Used.Like New", "Used.Good", "Used.Fair")
        .required(),

      price: joi.number().min(0).required(),

      location: joi
        .object({
          state: joi.string().trim().required(),
          city: joi.string().trim().required(),
          area: joi.string().trim(),
        })
        .required(),

      images: joi.array().min(1).required().messages({
        "array.min": "Add at least one photo before publishing.",
        "any.required": "Add at least one photo before publishing.",
      }),
    });

    const { error } = schema.validate({
      title: listing.title,
      description: listing.description,
      category: listing.category?.toString(),
      subcategory: listing.subcategory?.toString(),
      condition: listing.condition,
      price: listing.price,
      location: {
        state: listing.location?.state,
        city: listing.location?.city,
        area: listing.location?.area,
      },
      images: listing.images.map((image) => image.imageUrl),
    });

    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Failed to validate listing",
      error: error.message,
    });
  }
};


exports.getAllListingsValidation = (req, res, next) => {
  const schema = joi.object({
    search: joi.string().trim(),

    category: joi.string().hex().length(24),

    subcategory: joi.string().hex().length(24),

    minPrice: joi.number().min(0),

    maxPrice: joi.number().min(0),

    condition: joi
      .string()
      .valid("Brand New", "Used.Like New", "Used.Good", "Used.Fair"),

    state: joi.string().trim(),

    city: joi.string().trim(),

    sort: joi
      .string()
      .valid("newest", "price low to high", "price high to low"),

    page: joi.number().integer().min(1),

    limit: joi.number().integer().min(1).max(100),
  });

  const { error } = schema.validate(req.query);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};

exports.getMyListingsValidation = (req, res, next) => {
  const schema = joi.object({
    status: joi
      .string()
      .valid("draft", "active", "sold", "closed", "expired", "pending"),
  });

  const { error } = schema.validate(req.query);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.closeListingValidation = (req, res, next) => {
  const schema = joi.object({
    reason: joi
      .string()
      .valid(
        "Sold on TiBu",
        "Sold somewhere else",
        "Swapped it",
        "Not selling it anymore",
      )
      .required()
      .messages({
        "any.required": "Closing reason is required.",
        "any.only": "Invalid closing reason.",
      }),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.listingIdValidation = (req, res, next) => {
  const schema = joi.object({
    listingId: joi.string().hex().length(24).required().messages({
      "any.required": "Listing ID is required.",
      "string.hex": "Invalid listing ID.",
      "string.length": "Invalid listing ID.",
    }),
  });

  const { error } = schema.validate(req.params);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.deletePhotoValidation = (req, res, next) => {
  const schema = joi.object({
    listingId: joi.string().hex().length(24).required(),

    imageID: joi.string().trim().required(),
  });

  const { error } = schema.validate(req.params);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.getSellerListingsValidation = (req, res, next) => {
  const schema = joi.object({
    userId: joi.string().hex().length(24).required(),
  });

  const { error: paramsError } = schema.validate(req.params);

  if (paramsError) {
    return res.status(400).json({
      message: paramsError.details[0].message,
    });
  }

  const querySchema = joi.object({
    status: joi.string().valid("sold"),
  });

  const { error: queryError } = querySchema.validate(req.query);

  if (queryError) {
    return res.status(400).json({
      message: queryError.details[0].message,
    });
  }

  next();
};
