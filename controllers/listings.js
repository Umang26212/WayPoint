const Listing = require("../models/listing");
const axios = require("axios");

module.exports.index = async (req, res) => {
  const { category, search } = req.query;

  let filter = {};

  // Category filter
  if (category) {
    filter.category = category;
  }

  // Search filter
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } },
      { country: { $regex: search, $options: "i" } },
    ];
  }

  const allListings = await Listing.find(filter);

  res.render("listings/index.ejs", {
    allListings,
    selectedCategory: category || "all",
    searchQuery: search || "",
  });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }
  console.log(listing);
  res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {

const newListing = new Listing(req.body.listing);

newListing.owner = req.user._id;

newListing.images = req.files.map((file) => ({
  url: file.path,
  filename: file.filename
}));

  const response = await axios.get(
    "https://nominatim.openstreetmap.org/search",
    {
      params: {
        q: `${req.body.listing.location}, ${req.body.listing.country}`,
        format: "json",
        limit: 1,
      },
      headers: {
        "User-Agent": "WayPoint College Project",
      },
    },
  );

  if (response.data.length > 0) {
    newListing.geometry = {
      type: "Point",
      coordinates: [
        parseFloat(response.data[0].lon),
        parseFloat(response.data[0].lat),
      ],
    };
  }

  await newListing.save();

  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    res.redirect("/listings");
  }

  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");

  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  req.flash("success", "Listing Updated!");

  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "Listing Deleted! ");
  res.redirect("/listings");
};

module.exports.toggleLike = async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const listing = await Listing.findById(id);

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing does not exist!",
    });
  }

  const alreadyLiked = listing.likes.includes(userId);

  if (alreadyLiked) {
    await Listing.findByIdAndUpdate(id, {
      $pull: { likes: userId },
    });
  } else {
    await Listing.findByIdAndUpdate(id, {
      $addToSet: { likes: userId },
    });
  }

  res.json({
    success: true,
    liked: !alreadyLiked,
  });
};