const JOI = require("joi");

module.exports.schemaValidationForReview = JOI.object({
  review: JOI.object({
    comment: JOI.string().required(),
    rating: JOI.number().required().min(1).max(5),
  }).required(),
});

module.exports.schemaValidationForListing = JOI.object({
  listing: JOI.object({
    title: JOI.string().required(),
    description: JOI.string().required(),
    image: JOI.string().allow("", null),
    price: JOI.number().required().min(0),
    country: JOI.string().required(),
    location: JOI.string().required(),
  }).required(),
});
