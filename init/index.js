const mongoose = require("mongoose");
const Data = require("./data.js");
const Listing = require("../models/listingModel.js");

main()
  .then(async (res) => {
    console.log("DB connected!");
    await initDB();
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/NewTour");
}

let initDB = async () => {
  await Listing.deleteMany();
  Data.data = Data.data.map((obj) => ({ ...obj, owner: "6a4c9d1c1ee28c0192f1d90f" }));
  await Listing.insertMany(Data.data);
  console.log("Data Initialized!");
};
