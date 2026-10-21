const Trip = require("../models/trip.js");
const Listing = require("../models/listing.js");
const { generateItinerary } = require("../utils/aiPlanner.js");
const { extractTripPreferences } = require("../services/geminiService.js");

module.exports.index = async (req, res) => {
  const { listingId } = req.query;

  const trips = await Trip.find({
    owner: req.user._id,
  }).populate("destination");

  let listing = null;

  if (listingId) {
    listing = await Listing.findById(listingId);
  }

  res.render("trips/index.ejs", {
    trips,
    listing,
  });
};

module.exports.renderNewForm = async (req, res) => {
  const listings = await Listing.find({});
  const { listingId } = req.query;

  res.render("trips/new.ejs", {
    listings,
    selectedListingId: listingId || "",
  });
};

module.exports.createTrip = async (req, res) => {
  const newTrip = new Trip(req.body.trip);

  newTrip.owner = req.user._id;

  await newTrip.save();

  req.flash("success", "Trip created successfully!");

  res.redirect(`/trips/${newTrip._id}`);
};

module.exports.showTrip = async (req, res) => {
  const { id } = req.params;

  const trip = await Trip.findById(id).populate("destination");

  if (!trip) {
    req.flash("error", "Trip not found!");
    return res.redirect("/trips");
  }

  // Calculate trip duration
  const duration =
    Math.ceil((trip.endDate - trip.startDate) / (1000 * 60 * 60 * 24)) + 1;

  const budgetPerDay =
    trip.budget && duration > 0 ? Math.round(trip.budget / duration) : 0;

  const budgetPerTraveler =
    trip.budget && trip.travelers > 0
      ? Math.round(trip.budget / trip.travelers)
      : 0;

  const activityCount = trip.itinerary ? trip.itinerary.length : 0;

  res.render("trips/show.ejs", {
    trip,
    duration,
    budgetPerDay,
    budgetPerTraveler,
    activityCount,
  });
};

module.exports.renderAddActivityForm = async (req, res) => {
  const { id } = req.params;

  const trip = await Trip.findById(id).populate("destination");

  if (!trip) {
    req.flash("error", "Trip not found!");
    return res.redirect("/trips");
  }

  res.render("trips/addActivity.ejs", { trip });
};

module.exports.addActivity = async (req, res) => {
  const { id } = req.params;

  const trip = await Trip.findById(id);

  if (!trip) {
    req.flash("error", "Trip not found!");
    return res.redirect("/trips");
  }

  trip.itinerary.push(req.body.activity);

  await trip.save();

  req.flash("success", "Activity added to your itinerary!");

  res.redirect(`/trips/${id}`);
};

module.exports.renderEditActivityForm = async (req, res) => {
  const { id, activityId } = req.params;

  const trip = await Trip.findById(id).populate("destination");

  if (!trip) {
    req.flash("error", "Trip not found!");
    return res.redirect("/trips");
  }

  const activity = trip.itinerary.id(activityId);

  if (!activity) {
    req.flash("error", "Activity not found!");
    return res.redirect(`/trips/${id}`);
  }

  res.render("trips/editActivity.ejs", { trip, activity });
};

module.exports.updateActivity = async (req, res) => {
  const { id, activityId } = req.params;

  const trip = await Trip.findById(id);

  if (!trip) {
    req.flash("error", "Trip not found!");
    return res.redirect("/trips");
  }

  const activity = trip.itinerary.id(activityId);

  if (!activity) {
    req.flash("error", "Activity not found!");
    return res.redirect(`/trips/${id}`);
  }

  activity.day = req.body.activity.day;
  activity.activity = req.body.activity.activity;
  activity.location = req.body.activity.location;
  activity.notes = req.body.activity.notes;

  await trip.save();

  req.flash("success", "Activity updated successfully!");

  res.redirect(`/trips/${id}`);
};

module.exports.deleteActivity = async (req, res) => {
  const { id, activityId } = req.params;

  const trip = await Trip.findById(id);

  if (!trip) {
    req.flash("error", "Trip not found!");
    return res.redirect("/trips");
  }

  const activity = trip.itinerary.id(activityId);

  if (!activity) {
    req.flash("error", "Activity not found!");
    return res.redirect(`/trips/${id}`);
  }

  trip.itinerary.pull(activityId);

  await trip.save();

  req.flash("success", "Activity deleted successfully!");

  res.redirect(`/trips/${id}`);
};

module.exports.renderAddListingToTrip = async (req, res) => {
  const { tripId, listingId } = req.params;

  const trip = await Trip.findById(tripId).populate("destination");

  const listing = await Listing.findById(listingId);

  if (!trip) {
    req.flash("error", "Trip not found!");
    return res.redirect("/trips");
  }

  if (!listing) {
    req.flash("error", "Destination not found!");
    return res.redirect("/listings");
  }

  res.render("trips/addListing.ejs", {
    trip,
    listing,
  });
};

module.exports.renderAIPlanner = async (req, res) => {
    res.render("trips/aiPlanner.ejs");
};


module.exports.generateAITrip = async (req, res) => {

    let {
      tripDescription,
        destination,
        days,
        travelers,
        budget,
        interests
    } = req.body;

    if (tripDescription && tripDescription.trim()) {

        const aiPreferences = await extractTripPreferences(
            tripDescription.trim()
        );
        console.log("Gemini preferences:", aiPreferences);

        destination = aiPreferences.destination || destination;
        days = aiPreferences.days || days;
        travelers = aiPreferences.travelers || travelers;
        budget = aiPreferences.budget || budget;

        if (aiPreferences.interests?.length) {
            interests = aiPreferences.interests.join(", ");
        }
    }


    /*
     * Remove accidental spaces from user input.
     *
     * Example:
     * "Manali " → "Manali"
     */
    destination = destination.trim();

    /*
     * Search for a matching listing.
     */
    const listing = await Listing.findOne({
        $or: [
            { title: { $regex: destination, $options: "i" } },
            { location: { $regex: destination, $options: "i" } },
            { country: { $regex: destination, $options: "i" } }
        ]
    });

    /*
     * If we don't have a listing for the destination,
     * return to the planner with an error.
     */
    if (!listing) {

        req.flash(
            "error",
            `We don't have a destination listing for "${destination}" yet.`
        );

        return res.redirect("/trips/ai-planner");
    }

    /*
     * Generate the personalized itinerary.
     */
    const result = await generateItinerary({
        destination,
        days,
        travelers,
        budget,
        interests,
        listing
    });

    /*
     * Start date = today.
     */
    const startDate = new Date();

    /*
     * End date is based on trip length.
     */
    const endDate = new Date(
        startDate.getTime() +
        (Number(days) - 1) * 24 * 60 * 60 * 1000
    );

    /*
     * Create the trip.
     */
    const newTrip = new Trip({
        title: `${destination} Trip`,

        destination: listing._id,

        startDate,

        endDate,

        travelers: Number(travelers),

        budget: Number(budget) || 0,

        owner: req.user._id,

        itinerary: []
    });

    /*
     * Convert the smart planner's itinerary
     * into the Trip schema format.
     */
    result.itinerary.forEach(dayPlan => {

        dayPlan.activities.forEach(activity => {

            newTrip.itinerary.push({

                day: dayPlan.day,

                activity: activity.activity,

                location: activity.location,

                notes: activity.notes

            });

        });

    });

    /*
     * Save the trip.
     */
    await newTrip.save();

    req.flash(
    "success",
    "Your smart itinerary has been created! ✨"
);

    res.redirect(`/trips/${newTrip._id}`);
};