const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
    flightNumber: { type: String, required: true, unique: true },
    airline: { type: String, required: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },
    price: { type: Number, required: true },
    totalSeats: { type: Number, required: true },
    availableSeats: {
        type: Number,
        required: true,
        default: function() { return this.totalSeats; }
    },
}, { timestamps: true });

const Flight = mongoose.model('Flight', flightSchema);

module.exports = Flight;