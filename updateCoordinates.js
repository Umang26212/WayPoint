const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

const Listing = require("./models/listing");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function updateCoordinates() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");

    const listings = await Listing.find({});

    console.log(`Found ${listings.length} listings`);

    for (let listing of listings) {

      // Skip listings that already have coordinates
      if (
        listing.geometry &&
        listing.geometry.coordinates &&
        listing.geometry.coordinates.length === 2
      ) {
        console.log(`Skipping: ${listing.title}`);
        continue;
      }

      const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: `${listing.location}, ${listing.country}`,
            format: "json",
            limit: 1,
          },
          headers: {
            "User-Agent": "Wanderlust College Project",
          },
        }
      );

      if (response.data.length > 0) {
        listing.geometry = {
          type: "Point",
          coordinates: [
            parseFloat(response.data[0].lon),
            parseFloat(response.data[0].lat),
          ],
        };

        await listing.save();

        console.log(
          `Updated: ${listing.title} → ${listing.geometry.coordinates}`
        );
      } else {
        console.log(
          `Could not find location for: ${listing.title} (${listing.location}, ${listing.country})`
        );
      }

      // Wait between requests
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    console.log("Finished updating coordinates");

    await mongoose.connection.close();
  } catch (error) {
    console.error(error);
    await mongoose.connection.close();
  }
}

updateCoordinates();