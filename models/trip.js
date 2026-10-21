const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const tripSchema = new Schema({
    title: {
        type: String,
        required: true
    },

    destination: {
        type: Schema.Types.ObjectId,
        ref: "Listing",
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true
    },

    travelers: {
        type: Number,
        required: true,
        min: 1
    },

    budget: {
        type: Number,
        default: 0
    },

    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    itinerary: [
    {
        day: {
            type: Number,
            required: true
        },

        activity: {
            type: String,
            required: true
        },

        location: {
            type: String
        },

        notes: {
            type: String
        }
    }
]
});

const Trip = mongoose.model("Trip", tripSchema);

module.exports = Trip;