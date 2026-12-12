const passport = require('passport');
const User = require('../models/user');

// Register a new user
const register = async (req, res) => {
    try {
        if (!req.body.name ||
            !req.body.email ||
            !req.body.password) {

            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const user = new User({
            name: req.body.name,
            email: req.body.email
        });

        user.setPassword(req.body.password);

        await user.save();

        return res.status(201).json({
            token: user.generateJWT()
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};

// Authenticate an existing user
const login = (req, res) => {
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    passport.authenticate(
        'local',
        { session: false },
        (err, user, info) => {
            if (err) {
                return res.status(500).json({
                    message: 'Authentication failed'
                });
            }

            if (!user) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            return res.status(200).json({
                token: user.generateJWT()
            });
        }
    )(req, res);
};

module.exports = {
    register,
    login
};