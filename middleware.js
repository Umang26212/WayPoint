const Listing = require("./models/listing");
const Review = require("./models/review");


const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "you must be logged in to create listing!");
    return res.redirect("/login");
  }
  next();
};


module.exports.isHost = (req, res, next) => {
  if (!req.user || req.user.role !== "host") {
    req.flash("error", "Only host accounts can add new listings.");
    return res.redirect("/listings");
  }

  next();
};

module.exports.savedRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission to edit");
    return res.redirect(`/listings/${id}`);
  }
  next();
};


module.exports.validateListing = (req, res, next) => {
  // Add uploaded files to the data Joi validates
  if (req.files && req.files.length > 0) {
    req.body.listing.images = req.files.map((file) => ({
      url: file.path,
      filename: file.filename,
    }));
  }

  let { error } = listingSchema.validate(req.body);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  }

  next();
};


module.exports.validateReview = (req,res,next) => {
let {error} = reviewSchema.validate(req.body);

 if(error){
  let errMsg = error.details.map((el) => el.message).join(",");
  throw new ExpressError(400, errMsg);
 }else {
  next();
 }
};
module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);

  if (!review) {
        req.flash("error", "Review not found!");
        return res.redirect(`/listings/${id}`);
    }
    
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "You are not the author of this review");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

const Trip = require("./models/trip.js");

module.exports.isTripOwner = async (req, res, next) => {
    const tripId = req.params.id || req.params.tripId;

    const trip = await Trip.findById(tripId);

    if (!trip) {
        req.flash("error", "Trip not found!");
        return res.redirect("/trips");
    }

    if (!trip.owner.equals(req.user._id)) {
        req.flash("error", "You don't have permission to do that!");
        return res.redirect(`/trips/${tripId}`);
    }

    next();
};
