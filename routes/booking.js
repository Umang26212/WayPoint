const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Listing = require("../models/listing.js");
const Booking = require("../models/booking.js");
const { isLoggedIn,isHost } = require("../middleware.js");
const wrapAsync = require("../utils/wrapAsync.js");

// Display the booking form
router.get(
  "/new",
  isLoggedIn,
  wrapAsync(async (req, res) => {
    const { listingId } = req.query;

    if (!listingId || !mongoose.Types.ObjectId.isValid(listingId)) {
      req.flash("error", "Please select a valid listing to book.");
      return res.redirect("/listings");
    }

    const listing = await Listing.findById(listingId);

    if (!listing) {
      req.flash("error", "This listing could not be found.");
      return res.redirect("/listings");
    }

    res.render("bookings/new.ejs", { listing });
  })
);

// Submit a booking request
router.post(
  "/",
  isLoggedIn,
  wrapAsync(async (req, res) => {
    const { listingId, checkIn, checkOut, guests } = req.body.booking || {};

    // Validate listing ID
    if (!listingId || !mongoose.Types.ObjectId.isValid(listingId)) {
      req.flash("error", "Invalid listing selected.");
      return res.redirect("/listings");
    }

    const listing = await Listing.findById(listingId);

    if (!listing) {
      req.flash("error", "This listing could not be found.");
      return res.redirect("/listings");
    }

    // Prevent booking your own property
    if (listing.owner && listing.owner.equals(req.user._id)) {
      req.flash("error", "You cannot book your own listing.");
      return res.redirect(`/listings/${listing._id}`);
    }

    // Validate date format
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (
      typeof checkIn !== "string" ||
      typeof checkOut !== "string" ||
      !datePattern.test(checkIn) ||
      !datePattern.test(checkOut)
    ) {
      req.flash("error", "Please enter valid check-in and check-out dates.");
      return res.redirect(`/bookings/new?listingId=${listing._id}`);
    }

    const startDate = new Date(`${checkIn}T00:00:00.000Z`);
    const endDate = new Date(`${checkOut}T00:00:00.000Z`);

    // Reject invalid calendar dates
    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      startDate.toISOString().slice(0, 10) !== checkIn ||
      endDate.toISOString().slice(0, 10) !== checkOut
    ) {
      req.flash("error", "Please enter valid calendar dates.");
      return res.redirect(`/bookings/new?listingId=${listing._id}`);
    }

    // Check-in must not be in the past
    const today = new Date();
    const todayString =
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    if (checkIn < todayString) {
      req.flash("error", "Check-in cannot be in the past.");
      return res.redirect(`/bookings/new?listingId=${listing._id}`);
    }

    // Check-out must be after check-in
    if (endDate <= startDate) {
      req.flash("error", "Check-out must be after check-in.");
      return res.redirect(`/bookings/new?listingId=${listing._id}`);
    }

    // Validate guest count
    const guestCount = Number(guests);

    if (
      guests === undefined ||
      guests === "" ||
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > listing.guests
    ) {
      req.flash(
        "error",
        `Please select between 1 and ${listing.guests} guests.`
      );
      return res.redirect(`/bookings/new?listingId=${listing._id}`);
    }

    // Calculate the price on the server
    const millisecondsPerDay = 24 * 60 * 60 * 1000;
    const nights = (endDate - startDate) / millisecondsPerDay;
    const totalPrice = nights * listing.price;

    if (!Number.isFinite(totalPrice) || totalPrice < 0) {
      req.flash("error", "Unable to calculate the booking price.");
      return res.redirect(`/bookings/new?listingId=${listing._id}`);
    }

    // Create a pending booking request
    await Booking.create({
      listing: listing._id,
      traveller: req.user._id,
      host: listing.owner,
      checkIn: startDate,
      checkOut: endDate,
      guests: guestCount,
      totalPrice,
      status: "Pending"
    });

    req.flash(
      "success",
      "Booking request sent! Your request is pending host approval."
    );

    res.redirect(`/listings/${listing._id}`);
  })
);


// Display bookings for the logged-in traveller
router.get(
  "/my-bookings",
  isLoggedIn,
  wrapAsync(async (req, res) => {
    const bookings = await Booking.find({
      traveller: req.user._id
    })
      .populate("listing")
      .sort({ createdAt: -1 });

    res.render("bookings/index.ejs", { bookings });
  })
);

// Display booking requests for the logged-in host
router.get(
  "/host-requests",
  isLoggedIn,
  isHost,
  wrapAsync(async (req, res) => {
    const bookings = await Booking.find({
      host: req.user._id
    })
      .populate("listing")
      .populate("traveller", "username email")
      .sort({ createdAt: -1 });

    res.render("bookings/host-requests.ejs", { bookings });
  })
);

// Approve or reject a booking request
router.post(
  "/:bookingId/status",
  isLoggedIn,
  isHost,
  wrapAsync(async (req, res) => {
    const { bookingId } = req.params;
    const { status } = req.body;

    // Validate booking ID
    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      req.flash("error", "Invalid booking request.");
      return res.redirect("/bookings/host-requests");
    }

    // Allow only these status changes
    if (!["Confirmed", "Rejected"].includes(status)) {
      req.flash("error", "Invalid booking action.");
      return res.redirect("/bookings/host-requests");
    }

    // Find a pending request assigned to this host
    const booking = await Booking.findOne({
      _id: bookingId,
      host: req.user._id,
      status: "Pending"
    });

    if (!booking) {
      req.flash(
        "error",
        "Booking not found, or it has already been processed."
      );
      return res.redirect("/bookings/host-requests");
    }

    // Check date conflicts before confirming a booking
    if (status === "Confirmed") {
      const conflictingBooking = await Booking.findOne({
        _id: { $ne: booking._id },
        listing: booking.listing,
        status: "Confirmed",
        checkIn: { $lt: booking.checkOut },
        checkOut: { $gt: booking.checkIn }
      });

      if (conflictingBooking) {
        req.flash(
          "error",
          "This property already has a confirmed booking for overlapping dates. You cannot confirm this request."
        );
        return res.redirect("/bookings/host-requests");
      }
    }

    // Update the request status
    booking.status = status;
    await booking.save();

    req.flash(
      "success",
      status === "Confirmed"
        ? "Booking confirmed successfully."
        : "Booking request rejected."
    );

    res.redirect("/bookings/host-requests");
  })
);



module.exports = router;
