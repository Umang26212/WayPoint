const express = require("express");

const router = express.Router();

const User = require("../models/user.js");
const Listing = require("../models/listing.js");

const wrapAsync = require("../utils/wrapAsync");

const passport = require("passport");

const { savedRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");


router.get("/", wrapAsync(async (req, res) => {

    const listings = await Listing.find({}).limit(6);

    res.render("home.ejs", { listings });

}));


router
    .route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));


router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(
        savedRedirectUrl,
        passport.authenticate("local", {
            failureRedirect: "/login",
            failureFlash: true,
        }),
        userController.login,
    );


router.get("/logout", userController.logout);


// Show the Become a Host page
router.get("/users/become-host", (req, res) => {
    res.render("users/become-host.ejs");
});

// Show the confirmation page before becoming a host
router.get("/users/become-host/start", (req, res) => {
    if (!req.isAuthenticated || !req.isAuthenticated()) {
        req.flash("error", "Please log in before becoming a host.");
        return res.redirect("/login");
    }

    if (req.user.role === "host") {
        req.flash("success", "You are already a host!");
        return res.redirect("/listings/new");
    }

    res.render("users/confirm-host.ejs");
});

// Convert the logged-in traveller into a host after confirmation
router.post("/users/become-host/start", wrapAsync(async (req, res) => {
    if (!req.isAuthenticated || !req.isAuthenticated()) {
        req.flash("error", "Please log in before becoming a host.");
        return res.redirect("/login");
    }

    if (req.user.role === "host") {
        req.flash("success", "You are already a host!");
        return res.redirect("/listings/new");
    }

    await User.findByIdAndUpdate(req.user._id, {
        $set: { role: "host" }
    });

    req.user.role = "host";

    req.flash("success", "Welcome to WayPoint Hosting! You can now add listings.");
    res.redirect("/listings/new");
}));



module.exports = router;