const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url: String,
    filename: String,
  },
  images: [
    {
        url: String,
        filename: String,
    }
],
  price: Number,
  location: String,
  country: String,
  propertyType: {
    type: String,
    enum: [
      "Entire home",
      "Apartment",
      "Villa",
      "Cabin",
      "Cottage",
      "Farm stay",
      "Tent",
      "Dome",
      "Houseboat",
    ],
  },

  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 4.5,
  },

  guests: {
    type: Number,
    min: 1,
    default: 2,
  },

  bedrooms: {
    type: Number,
    min: 1,
    default: 1,
  },

  beds: {
    type: Number,
    min: 1,
    default: 1,
  },

  bathrooms: {
    type: Number,
    min: 1,
    default: 1,
  },

  amenities: {
    type: [String],
    default: [],
  },

  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  likes: {
    type: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    default: [],
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },

  geometry: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
  },
  category: {
    type: String,
    enum: [
      "trending",
      "rooms",
      "iconic-cities",
      "mountains",
      "castles",
      "amazing-pools",
      "camping",
      "farms",
      "arctic",
      "domes",
      "boats",
    ],
    required: true,
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});
const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
