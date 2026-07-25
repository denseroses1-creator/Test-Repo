const Listing = require("../models/listingModel.js");
const Review = require("../models/reviewModel.js");

const { isLoggedIn, isOwner } = require("../middleware.js");
const { ListingValidation } = require("../middleware.js");

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

module.exports.index = async (req, res) => {
  let allListings = await Listing.find();
  res.render("listing/home.ejs", { allListings });
};

module.exports.newFormGet = [
  isLoggedIn,
  (req, res) => {
    res.render("listing/new.ejs");
  },
];

module.exports.newFormPost = [
  isLoggedIn,
  ListingValidation,
  wrapAsync(async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;
    let { title, description, image, price, country, location } =
      req.body.listing;
    // console.log(req.body);
    let newListing = new Listing({
      title,
      description,
      image: {
        url: url,
        filename:filename,
      },
      price,
      country,
      location,
    });
    newListing.owner = req.user._id;
    // newListing.image = {url,filename}
    // console.log(req.file)
    await newListing.save();
    req.flash("success", "Successfully created a new Listing!");
    res.redirect("/listings");
  }),
];

// show get
module.exports.showGet = wrapAsync(async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  let reviews = listing.reviews;
  // console.log(reviews);
  // for (let review of reviews) {
  //   await review.populate("author");
  // }
  res.render("listing/show.ejs", { listing });
});

// edit get
module.exports.editGetRoute = [
  isLoggedIn,
  isOwner,
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    console.log(listing);

    if (!listing) {
      req.flash("failure", "The Listing you requested doesn't exists!");
      return res.redirect("/listings");
    }

    res.render("listing/edit.ejs", { listing });
  }),
];

// update/edit post route
module.exports.updatePutRoute = [
  isLoggedIn,
  isOwner,
  ListingValidation,
  wrapAsync(async (req, res) => {

    L.esri.Geocoding.geocode({apikey: 'YOUR_ACCESS_TOKEN'}).address('380 New York St').run(function (err, results, response) {
    if (err) {
    console.log(err);
    return;
    }
    console.log(results);
});


    let { id } = req.params;
    let { title, description, image, price, country, location } = req.body.listing;

    let Newlisting = {
      title,
      description,
      price,
      country,      
      location,
    };

    if(typeof req.file !== "undefined"){
      let url = req.file.path;
      let filename = req.file.filename;
      Newlisting.image = {url, filename}
    }

    await Listing.findByIdAndUpdate(id, Newlisting);
    // console.log(req.file)
    req.flash("success", "Successfully updated a Listing!");
    res.redirect(`/listings/${id}`);
  }),
];

module.exports.destroyRoute = [
  isLoggedIn,
  isOwner,
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Successfully deleted a Listing!");
    res.redirect("/listings");
  }),
];
