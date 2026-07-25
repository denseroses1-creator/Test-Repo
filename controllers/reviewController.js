const Listing = require("../models/listingModel.js");
const Review = require("../models/reviewModel.js");

const { ReviewValidation, isLoggedIn, isAuthor } = require("../middleware.js");

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

module.exports.reviewPost = [
  ReviewValidation,
  isLoggedIn,
  wrapAsync(async (req, res) => {
    // "Original URL:", req.originalUrl // full URL path
    // "Base URL:", req.baseUrl // mounted prefix
    // "Params:", req.params;// captured parameter

    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
      throw new ExpressError(404, "Listing not found");
    }
    let newReview = new Review(req.body.review);

    console.log(req.user);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);
    console.log(newReview.author);

    await listing.save();
    await newReview.save();

    req.flash("success", "Successfully created a new Review!");
    res.redirect(`/listings/${id}`);
  }),
];

module.exports.destroyReview = [
  isLoggedIn, isAuthor,
  wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    let reviews = await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Successfully deleted a new Review!");
    res.redirect(`/listings/${id}`);
  }),
];
