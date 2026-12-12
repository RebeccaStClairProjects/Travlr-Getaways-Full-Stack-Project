const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Verify authentication tokens
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Authentication token required'
        });
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        return res.status(401).json({
            message: 'Invalid authorization header'
        });
    }

    try {
        req.auth = jwt.verify(
            parts[1],
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        next();

    } catch (err) {
        return res.status(401).json({
            message: 'Invalid or expired authentication token'
        });
    }
};

// Retrieve or create trips
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

// Retrieve, update, or delete a specific trip
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip)
    .delete(authenticateJWT, tripsController.tripsDeleteTrip);

// User registration
router
    .route('/register')
    .post(authController.register);

// User login
router
    .route('/login')
    .post(authController.login);

module.exports = router;