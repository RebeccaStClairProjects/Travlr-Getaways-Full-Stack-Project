const express = require('express');
const router = express.Router();

// Import the trip controller
const tripsController = require('../controllers/trips');

// Define the route for retrieving all trips
router
    .route('/trips')
    .get(tripsController.tripsList);

// Define the route for retrieving a specific trip
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;