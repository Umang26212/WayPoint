const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");

router.get("/", wrapAsync(async (req, res) => {
    const listings = await Listing.find({}).limit(6);

    res.render("home.ejs", { listings });
}));
//Contact Us page
router.get("/contact", (req, res) => {
    res.render("contact.ejs");
});


router.get("/privacy", (req, res) => {
    res.render("privacy.ejs");
});


router.get("/terms", (req, res) => {
    res.render("terms.ejs");
});



module.exports = router;