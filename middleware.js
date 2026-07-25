const { schemaValidationForListing } = require("./schema.js");
const { schemaValidationForReview } = require("./schema.js");
const Listing = require("./models/listingModel.js");
const Review = require("./models/reviewModel.js");

module.exports.isLoggedIn = (req, res, next) => {
  console.log(req.isAuthenticated())
  if (!req.isAuthenticated()) {
    req.session.redirectURL = req.originalUrl;
    req.flash("failure", "you must be logged in");
    return res.redirect("/login");
  }
  // console.log(req.session.redirectURL);
  next();
};

module.exports.saveRedirectURL = (req, res, next) => {
  if (req.session.redirectURL) {
    res.locals.redirectURL = req.session.redirectURL;
  }
  next();
};

module.exports.ListingValidation = (req, res, next) => {
  let { error } = schemaValidationForListing.validate(req.body);
  if (error) {
    let errMsg = error.details.map((ele) => ele.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.ReviewValidation = (req, res, next) => {
  let { error } = schemaValidationForReview.validate(req.body);
  if (error) {
    let errMsg = error.details.map((ele) => ele.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("failure", "you cannot edit this");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

module.exports.isAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);
  if (!review.author._id.equals(res.locals.currUser._id)) {
    req.flash("failure", "you cannot edit this");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

