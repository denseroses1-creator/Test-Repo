const Express = require("express");
const router = Express.Router();

const Multer = require("multer");
const Cloudinary = require("cloudinary");
const { storage } = require("../cloudConfig.js");
const upload = Multer({ storage });

const listingController = require("../controllers/listingController.js");

router
  .route("/")
  .get(listingController.index) // index route
  .post(upload.single("listing[image]"), listingController.newFormPost); // new post route
// .post((req,res)=>{
//   res.send(req.file);
// })

// new route
router.get("/new", listingController.newFormGet);

// edit get route
router.get("/edit/:id", listingController.editGetRoute);

router
  .route("/:id")
  .get(listingController.showGet) // show get route
  .put(upload.single("listing[image]"), listingController.updatePutRoute) // update post route
  .delete(listingController.destroyRoute); // delete route

module.exports = router;
