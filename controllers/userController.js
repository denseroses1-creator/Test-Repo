const wrapAsync = require("../utils/wrapAsync");
const User = require("../models/userModel");
const passport = require("passport");
let { saveRedirectURL } = require("../middleware.js");

module.exports.signupGet = (req, res) => {
  res.render("users/signup.ejs");
};

module.exports.signupPost = wrapAsync(async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    let newUser = new User({ username, email });
    let RegisteredUser = await User.register(newUser, password);
    req.logIn(RegisteredUser, (err) => {
      if (err) {
        next(err);
      }
      req.flash("success", "You are Signed-in");
      res.redirect("/listings");
    });
  } catch (err) {
    req.flash("failure", err.message);
    res.redirect("/signup");
  }
});

module.exports.loginGet = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.loginPost = [
  saveRedirectURL,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  wrapAsync(async (req, res) => {
    req.body.username = "VirtuosSigma"
    req.body.password = "123456789"
    console.log(req.body)
    req.flash("success", "Welcome to NewTour, you are logged-in");
    let redirectURL = res.locals.redirectURL || "/listings";
    res.redirect(redirectURL);
  }),
];

module.exports.logout = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You are Logged-Out");
    res.redirect("/listings");
  });
};
