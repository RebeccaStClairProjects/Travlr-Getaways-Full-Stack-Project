const mongoose = require('mongoose');
const Trip = require('../models/travlr');

// GET: /trips - List all the trips
// Return HTTP status code and JSON response
const tripsList = async (req, res) => {
    try {
        const trips = await Trip
            .find({})
            .exec();

        if (!trips || trips.length === 0) {
            return res
                .status(404)
                .json({ message: 'No trips found' });
        }

        return res
            .status(200)
            .json(trips);

    } catch (err) {
        return res
            .status(500)
            .json({ message: err.message });
    }
};

// GET: /trips/:tripCode - Retrieve a specific trip
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Trip
            .find({ 'code': req.params.tripCode })
            .exec();

        if (!trips || trips.length === 0) {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        }

        return res
            .status(200)
            .json(trips);

    } catch (err) {
        return res
            .status(500)
            .json({ message: err.message });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};