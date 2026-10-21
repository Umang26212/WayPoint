const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isTripOwner } = require("../middleware.js");
const tripController = require("../controllers/trips.js");

// My Trips page
router.get("/", isLoggedIn, wrapAsync(tripController.index));

// New Trip form
router.get("/new", isLoggedIn, wrapAsync(tripController.renderNewForm));

// Create Trip
router.post("/", isLoggedIn, wrapAsync(tripController.createTrip));

// Add activity form
router.get(
    "/:id/itinerary/new",
    isLoggedIn,
    isTripOwner,
    wrapAsync(tripController.renderAddActivityForm)
);

// Add activity
router.post(
    "/:id/itinerary",
    isLoggedIn,
    isTripOwner,
    wrapAsync(tripController.addActivity)
);

router.get(
    "/:tripId/itinerary/add/:listingId",
    isLoggedIn,
    isTripOwner,
    wrapAsync(tripController.renderAddListingToTrip)
);

// Edit activity form
router.get(
    "/:id/itinerary/:activityId/edit",
    isLoggedIn,
    isTripOwner,
    wrapAsync(tripController.renderEditActivityForm)
);

// Update activity
router.put(
    "/:id/itinerary/:activityId",
    isLoggedIn,
    isTripOwner,
    wrapAsync(tripController.updateActivity)
);

// Delete activity
router.delete(
    "/:id/itinerary/:activityId",
    isLoggedIn,
    isTripOwner,
    wrapAsync(tripController.deleteActivity)
);
router.get(
    "/ai-planner",
    isLoggedIn,
    wrapAsync(tripController.renderAIPlanner)
);

router.post(
    "/ai-planner",
    isLoggedIn,
    wrapAsync(tripController.generateAITrip)
);

router.get(
    "/:id",
    isLoggedIn,
    isTripOwner,
    wrapAsync(tripController.showTrip)
);



module.exports = router;