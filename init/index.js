const mongoose = require("mongoose");
require("dotenv").config();

const initData = require("./data.js");
const Listing = require("../models/listing.js");

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const MONGO_URL = process.env.ATLASDB_URL;
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {

  await Listing.deleteMany({});

  const listingsWithOwner = initData.data.map((obj) => ({
    ...obj,
    owner: "6ab411c096720812f0ee0801"
  }));

  await Listing.insertMany(listingsWithOwner);

  console.log("data was initialized");

  await mongoose.connection.close();

};

initDB();

