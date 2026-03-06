const Joi = require("joi");

// User
module.exports.userSignUpSchema = Joi.object({
  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required()
    .messages({
      "any.required": "Email is required",
      "string.base": "Email must be a string",
      "string.email": "Email must be valid",
    }),
  firstName: Joi.string()
    .min(6)
    .pattern(new RegExp("^.{6}$"))
    .required()
    .messages({
      "string.min": "Password must be at least 6 characters long",
      "any.required": "Password is required",
      "string.pattern.base": "Password is more than 6 characters long",
    }),

  password: Joi.string()
    .min(6)
    .pattern(new RegExp("^.{6}$"))
    .required()
    .messages({
      "string.min": "Password must be at least 6 characters long",
      "any.required": "Password is required",
      "string.pattern.base": "Password is more than 6 characters long",
    }),
});

module.exports.userLoginSchema = Joi.object({
  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required()
    .messages({
      "any.required": "Email is required",
      "string.base": "Email must be a string",
      "string.email": "Email must be valid",
    }),
  password: Joi.string().pattern(new RegExp("^.{6}$")).required().messages({
    "string.min": "Password must be at least 6 characters long",
    "any.required": "Password is required",
  }),
});

module.exports.validateCodeSchema = Joi.object({
  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required()
    .messages({
      "any.required": "Email is required",
      "string.base": "Email must be a string",
      "string.email": "Email must be valid",
    }),
  code: Joi.string().length(5).required().messages({
    "any.required": "Code is required",
    "string.base": "Code must be a string",
    "string.length": "Code must be 5 characters long",
  }),
});

module.exports.createUserSchema = Joi.object({
  firstName: Joi.string().required().messages({
    "any.required": "First Name is required",
    "string.base": "First Name must be a string",
  }),

  lastName: Joi.string().required().messages({
    "any.required": "Last Name is required",
    "string.base": "Last Name must be a string",
  }),

  department: Joi.string()
    .valid(
      "Computer Science",
      "Maths",
      "Biology",
      "Chemistry",
      "Zoology",
      "Fishery"
    )
    .required()
    .messages({
      "any.only": "department must be one of: {#valids}",
      "any.required": "department is required",
      "string.base": "department must be a string",
    }),

  phoneNumber: Joi.number().required().messages({
    "any.only": "Phone Number must be one of: {#valids}",
    "any.required": "Phone Number is required",
    "string.base": "Phone Number must be a string",
  }),
  address: Joi.string().required().messages({
    "any.required": "Address is required",
    "string.base": "Address must be a string",
  }),
});

module.exports.createBookingSchema = Joi.object({
  services: Joi.string()
    .valid("Wash and folding", "Dry cleaning", "Ironing")
    .required()
    .messages({
      "any.only": "Not A Valid Service For A Plan",
      "any.required": "Services is required",
      "string.base": "First Name must be a string",
    }),

  description: Joi.string().messages({
    "string.base": "First Name must be a string",
  }),

  pickupDate: Joi.date().min("now").messages({
    "date.base": "Invalid date provided",
    "date.min": "Mininum date exceeded",
  }),

  deliveryDate: Joi.date().min("now").messages({
    "date.base": "Invalid date provided",
    "date.min": "Mininum date exceeded",
  }),
});

// Subscription
module.exports.subSchema = Joi.object({
  userId: Joi.string().required(),
  plan: Joi.string()
    .valid("Daily", "Weekly", "Bi-Weekly", "Monthly")
    .required()
    .messages({
      "any.only": "Not A Valid Plan",
      "any.required": "Plan is required",
    }),

  price: Joi.number().valid(5000, 11500, 22500, 30000).messages({
    "any.only": "Not A Valid Price For A Plan",
    "any.required": "Price is required",
  }),

  services: Joi.string()
    .valid("Washing", "Drying", "Ironing", "Cleansing")
    .messages({
      "any.only": "Not A Valid Service For A Plan",
      "any.required": "Service is required",
    }),

  orderPerDay: Joi.number().valid(1, 2, 2, 4).messages({
    "any.only": "Not A Valid Number Of Order For A Plan",
    "any.required": "Order Per Day is required",
  }),

  piecesOfLinen: Joi.number().valid(8, 15, 21, 30).messages({
    "any.only": "Not A Valid Number Of Pieces Of Linen For A Plan",
    "any.required": "Pieces Of Linen is required",
  }),
});

module.exports.payloadCardSchema = Joi.object({
  card_number: Joi.string().creditCard().required().messages({
    "any.required": "Card number is required",
    "string.empty": "Card number is required.",
    "string.creditCard": "Card number must be a valid credit card number.",
  }),

  cvv: Joi.string()
    .length(3)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "any.required": "CVV is required",
      "string.empty": "CVV is required.",
      "string.length": "CVV must be exactly 3 digits long.",
      "string.pattern.base": "CVV must only contain digits.",
    }),

  expiry_month: Joi.string()
    .length(2)
    .pattern(/^(0[1-9]|1[0-2])$/)
    .required()
    .messages({
      "any.required": "Expiry Month is required",
      "string.empty": "Expiry month is required.",
      "string.length": "Expiry month must be exactly 2 digits long.",
      "string.pattern.base":
        "Expiry month must be a valid month between 01 and 12.",
    }),

  expiry_year: Joi.string()
    .length(2)
    .pattern(/^[0-9]{2}$/)
    .required()
    .messages({
      "any.required": "Expiry Year is required",
      "string.empty": "Expiry year is required.",
      "string.length": "Expiry year must be exactly 2 digits long.",
      "string.pattern.base": "Expiry year must only contain digits.",
    }),

  currency: Joi.string().length(3).valid("NGN").required().messages({
    "string.empty": "Currency is required.",
    "string.length": "Currency must be exactly 3 characters long.",
    "any.only": "Currency must be NGN.",
  }),

  amount: Joi.string()
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "any.required": "Amount is required",
      "string.empty": "Amount is required.",
      "string.pattern.base": "Amount must only contain digits.",
    }),

  fullname: Joi.string().min(3).required().messages({
    "any.required": "Full name is required",
    "string.empty": "Full name is required.",
    "string.min": "Full name must be at least 3 characters long.",
  }),

  email: Joi.string().email().required().messages({
    "string.empty": "Email is required.",
    "string.email": "Email must be a valid email address.",
  }),

  payType: Joi.string().valid("card", "bankTrf").required().messages({
    "any.only": "No Valid Payment Type Provided",
    "any.required": "No Valid Payment Type Provided",
  }),
});

module.exports.payloadBankTrfSchema = Joi.object({
  tx_ref: Joi.string().required().messages({
    "string.empty": "Transaction reference is required.",
  }),

  amount: Joi.string()
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.empty": "Amount is required.",
      "string.pattern.base": "Amount must only contain digits.",
    }),

  email: Joi.string().email().required().messages({
    "string.empty": "Email is required.",
    "string.email": "Email must be a valid email address.",
  }),

  currency: Joi.string().length(3).valid("NGN").required().messages({
    "string.empty": "Currency is required.",
    "string.length": "Currency must be exactly 3 characters long.",
    "any.only": "Currency must be NGN.",
  }),

  client_ip: Joi.string().ip().required().messages({
    "string.empty": "Client IP is required.",
    "string.ip": "Client IP must be a valid IP address.",
  }),

  device_fingerprint: Joi.string().required().messages({
    "string.empty": "Device fingerprint is required.",
  }),

  narration: Joi.string().max(255).required().messages({
    "string.empty": "Narration is required.",
    "string.max": "Narration cannot exceed 255 characters.",
  }),

  is_permanent: Joi.boolean().required().messages({
    "any.required": "is_permanent is required.",
    "boolean.base": "is_permanent must be a boolean value.",
  }),

  expires: Joi.number().integer().min(0).required().messages({
    "number.base": "Expires must be a number.",
    "number.integer": "Expires must be an integer.",
    "number.min": "Expires must be at least 0.",
    "any.required": "Expires is required.",
  }),
});

// Agents

// module.exports.userSignUpSchema = Joi.object({
//   firstName: Joi.string().required(),
//   lastName: Joi.string().required(),
//   email: Joi.string()
//     .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
//     .required(),
//   password: Joi.string().pattern(new RegExp("^.{6}$")).required(),
// });

// module.exports.userLoginSchema = Joi.object({
//   email: Joi.string()
//     .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
//     .required(),
//   password: Joi.string().pattern(new RegExp("^.{6}$")).required(),
// });

// module.exports.validateCodeSchema = Joi.object({
//   email: Joi.string()
//     .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
//     .required(),
//   code: Joi.string().length(5).required(),
// });

// // module.exports.emailSchema = Joi.object({
// //   email: Joi.string()
// //     .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
// //     .required(),
// // });

// module.exports.businessSchema = Joi.object({
//   businessName: Joi.string().required().messages({
//     "any.required": "Business Name is required",
//     "string.base": "Business Name must be a string",
//   }),
//   services: Joi.string()
//     .valid(
//       "Basic Laundry Service - washing, drying and folding clothes",
//       "Premium Laundry Service - washing, drying, folding and ironing",
//       "Dry cleaning - special fabrics",
//       "Bedding and Linens"
//     )
//     .required()
//     .messages({
//       "any.only": "services must be one of: {#valids}",
//       "any.required": "services is required",
//       "string.base": "services must be a string",
//     }),
//   // priceRange: Joi.string()
//   //   .valid(
//   //     "Basic Laundry service - 1000 naira minimum",
//   //     "Premium Laundry service - 2000 naira minimum",
//   //     "Dry cleaning - Negotiable",
//   //     "Bedding and Linens - 500 naira minimum"
//   //   )
//   //   .required()
//   //   .messages({
//   //     "any.only": "price_range must be one of: {#valids}",
//   //     "any.required": "price_range is required",
//   //     "string.base": "price_range must be a string",
//   //   }),
//   minPrice: Joi.number().required(),
//   maxPrice: Joi.number().required(),
//   description: Joi.string().max(250).required().messages({
//     "string.min": "Description must be at least 50 characters",
//     "string.max": "Description must be at most 250 characters",
//     "any.required": "Description is required",
//   }),
// });
