const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/user');

// Configure local email and password authentication
passport.use(
    new LocalStrategy(
        {
            usernameField: 'email'
        },
        async (email, password, done) => {
            try {
                const user = await User.findOne({
                    email: email.trim().toLowerCase()
                }).exec();

                if (!user || !user.validPassword(password)) {
                    return done(null, false, {
                        message: 'Invalid email or password'
                    });
                }

                return done(null, user);

            } catch (err) {
                return done(err);
            }
        }
    )
);