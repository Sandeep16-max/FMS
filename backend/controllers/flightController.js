const Flight = require('../models/Flight');

// @desc    Search for flights based on origin, destination, and date
// @route   GET /api/flights/search
// @access  Public
exports.searchFlights = async (req, res) => {
    // Use 'let' to allow modification of the query parameters
    let { origin, destination, date } = req.query;

    if (!origin || !destination || !date) {
        return res.status(400).json({ message: 'Origin, destination, and date are required.' });
    }

    try {
        // 1. Sanitize inputs by trimming whitespace
        origin = origin.trim();
        destination = destination.trim();

        // 2. Create a reliable UTC date range for the entire day
        // This prevents issues where the server's local time affects the query.
        const startOfDay = new Date(`${date}T00:00:00.000Z`);
        const endOfDay = new Date(startOfDay);
        endOfDay.setUTCDate(startOfDay.getUTCDate() + 1);

        const query = {
            // Use regex for an exact, case-insensitive match
            origin: { $regex: `^${origin}$`, $options: 'i' },
            destination: { $regex: `^${destination}$`, $options: 'i' },
            departureTime: {
                $gte: startOfDay,
                $lt: endOfDay
            }
        };

        const flights = await Flight.find(query);
        res.json(flights);
    } catch (error) {
        console.error("Flight search error:", error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// ... (the rest of your controller functions: addFlight, getAllFlights, etc. remain the same)
// @desc    Add a new flight
// @route   POST /api/flights
// @access  Private/Admin
exports.addFlight = async (req, res) => {
    const { flightNumber, airline, origin, destination, departureTime, arrivalTime, price, totalSeats } = req.body;

    try {
        const flight = new Flight({
            flightNumber, airline, origin, destination, departureTime, arrivalTime, price, totalSeats,
        });

        const createdFlight = await flight.save();
        res.status(201).json(createdFlight);
    } catch (error) {
        res.status(400).json({ message: 'Error creating flight', error: error.message });
    }
};

// @desc    Get all flights
// @route   GET /api/flights
// @access  Private/Admin
exports.getAllFlights = async (req, res) => {
    try {
        const flights = await Flight.find({}).sort({ createdAt: -1 });
        res.json(flights);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get a single flight by ID
// @route   GET /api/flights/:id
// @access  Private/Admin
exports.getFlightById = async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);

        if (flight) {
            res.json(flight);
        } else {
            res.status(404).json({ message: 'Flight not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update a flight
// @route   PUT /api/flights/:id
// @access  Private/Admin
exports.updateFlight = async (req, res) => {
    try {
        const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, {
            new: true, // Return the modified document
            runValidators: true, // Run schema validators on update
        });

        if (flight) {
            res.json(flight);
        } else {
            res.status(404).json({ message: 'Flight not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete a flight
// @route   DELETE /api/flights/:id
// @access  Private/Admin
exports.deleteFlight = async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);

        if (flight) {
            await flight.deleteOne();
            res.json({ message: 'Flight removed successfully' });
        } else {
            res.status(404).json({ message: 'Flight not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get dashboard statistics
// @route   GET /api/flights/stats
// @access  Private/Admin
exports.getStats = async (req, res) => {
    try {
        const totalFlights = await Flight.countDocuments();
        // In the future, you could add user and booking counts here
        res.json({
            totalFlights,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};