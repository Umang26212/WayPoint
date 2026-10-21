
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookingSchema = new Schema({
    listing: {
        type: Schema.Types.ObjectId,
        ref: "Listing",
        required: true
    },

    traveller: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    host: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    checkIn: {
        type: Date,
        required: true
    },

    checkOut: {
        type: Date,
        required: true
    },

    guests: {
        type: Number,
        required: true,
        min: 1
    },

    status: {
        type: String,
        enum: ["Pending", "Confirmed", "Rejected", "Cancelled"],
        default: "Pending"
    },

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
