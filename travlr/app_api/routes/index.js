const express = require('express');
const router = express.Router();

// Import the trip controller
const tripsController = require('../controllers/trips');

// Retrieve all trips or create a new trip
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(tripsController.tripsAddTrip);

// Retrieve, update, or delete a specific trip
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip)
    .delete(tripsController.tripsDeleteTrip);

module.exports = router;