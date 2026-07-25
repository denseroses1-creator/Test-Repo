if(process.env.NODE_ENV != "production"){
  require("dotenv").config();
}
// console.log(process.env.CLOUD_NAME);

const Express = require("express");
const app = Express();
const port = 8080;
const path = require("path");
const ejs = require("ejs");
const mongoose = require("mongoose");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(Express.static(path.join(__dirname, "public")));
app.engine("ejs", ejsMate);
app.use(Express.urlencoded({ extended: true }));
app.use(Express.json());
app.use(methodOverride("_method"));

let sessionOptions = {
  secret: "mysecretCode",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

const ExpressError = require("./utils/ExpressError.js");
const listingRouter = require("./routes/listingRoutes.js");
const reviewRouter = require("./routes/reviewRoutes.js");
const userRouter = require("./routes/userRoutes.js");

// mongoDB connect
main()
  .then((res) => console.log("DB connected!"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/NewTour");
}
// mongoDB models
let Listing = require("./models/listingModel.js");
const User = require("./models/userModel.js");

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.failure = req.flash("failure");
  res.locals.currUser = req.user;
  // console.log(res.locals);
  next();
});

app.get("/", (req, res) => {
  res.send("Welcome to Root page!");
});

// listing routes
app.use("/listings", listingRouter);
// review routes
app.use("/", reviewRouter);
// users routes
app.use("/", userRouter);

app.get("/*path", (req, res, next) => {
  next(new ExpressError(404, "page not found!"));
});

app.use((err, req, res, next) => {
  let { statuscode = 500, message = "Page not found!" } = err;
  res.status(statuscode).render("listing/error.ejs", { err });
});

app.listen(port, () => {
  console.log(`Server Started at http://localhost:${port}`);
});
