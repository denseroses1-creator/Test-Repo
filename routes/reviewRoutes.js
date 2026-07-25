const Express = require("express");
const router = Express.Router();

const Listing = require("../models/listingModel.js");
const Review = require("../models/reviewModel.js");

const { ReviewValidation } = require("../middleware.js");

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

const reviewController = require("../controllers/reviewController.js");

router.post("/listings/:id/reviews", reviewController.reviewPost);

router.delete(
  "/listings/:id/reviews/:reviewId",
  reviewController.destroyReview,
);

module.exports = router;
