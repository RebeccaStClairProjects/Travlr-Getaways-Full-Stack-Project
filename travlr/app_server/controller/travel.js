// Define the API endpoint and request options
const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

// GET travel view using RESTful API
const travel = async (req, res) => {
    try {
        // Retrieve trip information from the API
        const response = await fetch(tripsEndpoint, options);

        // Check for unsuccessful HTTP responses
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        // Convert the response to JSON
        const trips = await response.json();

        // Validate the returned trip data
        if (!Array.isArray(trips)) {
            return res.status(500).send('Invalid trip data received');
        }

        if (trips.length === 0) {
            return res.status(404).send('No trips available');
        }

        // Render the travel page using the retrieved trips
        res.render('travel', {
            title: 'Travlr Getaways',
            trips
        });

    } catch (err) {
        res.status(500).send(err.message);
    }
};

module.exports = {
    travel
};