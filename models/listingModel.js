const mongoose = require("mongoose");
const Review = require("./reviewModel");

main()
  .then((res) => {
    // console.log("DB connected!");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/NewTour");
}

let listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    filename: {
      type: String,
      // default: "listingImage",
    },
    url: {
      type: String,
      // default:
      //   "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=870&auto=format&fit=crop",
      // set: (url) => {
      //   return url === ""
      //     ? "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=870&auto=format&fit=crop"
      //     : url;
      // },
    },
  },
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  }
});

listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
    await Review.deleteMany({_id:{$in: listing.reviews}});
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
