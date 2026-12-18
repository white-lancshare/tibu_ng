const joi = require("joi");

exports.signUpValidation = (req, res, next) => {
  const schema = joi.object({
    firstName: joi.string().trim().min(2).max(30).required(),

    lastName: joi.string().trim().min(2).max(30).required(),

    email: joi.string().trim().email().required(),

    phoneNumber: joi
      .string()
      .trim()
      .pattern(/^(\+234|0)[789][01]\d{8}$/)
      .required()
      .messages({
        "string.pattern.base": "Phone number must be a valid Nigerian number.",
      }),

    password: joi
      .string()
      .min(8)
      .max(64)
      .pattern(/[a-z]/, "lowercase")
      .pattern(/[A-Z]/, "uppercase")
      .pattern(/\d/, "number")
      .required()
      .messages({
        "string.pattern.name":
          "Password must contain at least one {#name} character.",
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


exports.logInValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().trim().email().required(),

    password: joi.string().required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.updateProfileValidation = (req, res, next) => {
  const schema = joi
    .object({
      firstName: joi.string().trim().min(2).max(30),

      lastName: joi.string().trim().min(2).max(30),

      state: joi.string().trim().max(50),

      city: joi.string().trim().max(50),

      about: joi.string().trim().max(300).allow(""),

      phoneNumber: joi
        .string()
        .trim()
        .pattern(/^(\+234|0)[789][01]\d{8}$/)
        .messages({
          "string.pattern.base": "Phone number must be a valid Nigerian number.",
        }),
    })
    .min(1)
    .messages({
      "object.min": "Send at least one field to update.",
    });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.verifyEmailValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().trim().email().required(),

    otp: joi
      .string()
      .trim()
      .pattern(/^[A-Z0-9]{6}$/)
      .required()
      .messages({
        "string.pattern.base": "OTP must be 6 characters.",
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


exports.resendOtpValidation = (req, res, next) => {
  const schema = joi.object({
    email: joi.string().trim().email().required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  next();
};


exports.changePasswordValidation = (req, res, next) => {
  const schema = joi.object({
    currentPassword: joi.string().required(),

    newPassword: joi
      .string()
      .min(8)
      .max(64)
      .pattern(/[a-z]/, "lowercase")
      .pattern(/[A-Z]/, "uppercase")
      .pattern(/\d/, "number")
      .invalid(joi.ref("currentPassword"))
      .required()
      .messages({
        "string.pattern.name":
          "Password must contain at least one {#name} character.",
        "any.invalid": "New password must be different from current password.",
      }),

    confirmNewPassword: joi
      .any()
      .valid(joi.ref("newPassword"))
      .required()
      .messages({
        "any.only": "Confirm password must match new password.",
        "any.required": "Confirm password is required.",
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


exports.verifyNinValidation = (req, res, next) => {
  const schema = joi.object({
    nin: joi
      .string()
      .trim()
      .length(11)
      .pattern(/^\d+$/)
      .required()
      .messages({
        "string.length": "NIN must be 11 digits.",
        "string.pattern.base": "NIN must contain only digits.",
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