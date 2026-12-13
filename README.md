# Travlr Getaways Full Stack Project

**Developer:** Rebecca St. Clair  
**Course:** CS 465 – Full Stack Development  
**University:** Southern New Hampshire University

## Project Overview

Travlr Getaways is a full stack travel management application developed using the MEAN stack. The application consists of a customer-facing website that displays available travel packages and an Angular single-page application (SPA) that allows authenticated administrators to manage trip information.

Both interfaces communicate with a RESTful API connected to a MongoDB database, ensuring that changes made through the administrative application are reflected on the customer-facing website.

## Technologies Used

- MongoDB – NoSQL database
- Mongoose – Database modeling and interaction
- Express.js – Web server and RESTful API
- Angular – Administrative single-page application
- Node.js – Server-side JavaScript runtime
- Handlebars – Server-side HTML templates
- Bootstrap – Administrative interface styling
- TypeScript and JavaScript – Application development
- Passport.js – User authentication
- JSON Web Tokens (JWT) – API access protection
- Postman – API testing
- Git and GitHub – Version control

## Application Features

### Customer-Facing Website

- Displays travel packages dynamically from MongoDB.
- Presents trip names, descriptions, and destination images.
- Uses reusable Handlebars templates and partials.
- Retrieves trip information through the RESTful API.
- Provides navigation to the website's informational pages.
- Displays an informational message when no trips are available.

### Administrative Application

- Displays travel packages using reusable Angular components.
- Supports creating, reading, updating, and deleting trips.
- Provides form validation for required trip information.
- Requires authentication for trip management operations.
- Provides confirmation prompts before deleting trips.
- Updates displayed trip information following successful database operations.

### Security

- User registration and authentication
- Salted password hashing
- JWT generation and verification
- Protected POST, PUT, and DELETE API endpoints
- Angular authentication service
- HTTP authentication interceptor
- Protected administrative routes
- Conditional display of administrative controls
- Environment variable storage of the JWT signing secret
- Dependency vulnerability auditing

## Project Structure

- `travlr/app_server/` – Customer-facing Express application, controllers, routes, and Handlebars views
- `travlr/app_api/` – RESTful API, authentication, database models, and controllers
- `travlr/app_admin/` – Angular administrative application
- `travlr/data/` – Database seed data
- `travlr/public/` – Customer-facing static assets
- `travlr/app.js` – Express application configuration
- `travlr/.env.example` – Example environment configuration
- `travlr/SECURITY-NOTES.md` – Dependency security review

## Installation and Setup

### 1. Prerequisites

Ensure the following software is installed:

- Node.js and npm
- MongoDB Community Server
- Angular CLI
- Git

Postman is recommended for API testing.

### 2. Install Backend Dependencies

From the repository root, run:

    cd travlr
    npm ci

### 3. Configure Environment Variables

Create a `.env` file in the `travlr` directory using `.env.example` as a reference.

Generate a secure JWT signing secret with the following command from inside the `travlr` directory, if a `.env` file does not already exist:

    node -e "require('fs').writeFileSync('.env', 'JWT_SECRET=' + require('crypto').randomBytes(64).toString('hex'))"

The `.env` file must remain private and should not be committed to GitHub.

### 4. Initialize the Database

Ensure MongoDB is running locally.

The application uses the following database connection:

    mongodb://127.0.0.1/travlr

From the `travlr` directory, run:

    node app_api/models/seed.js

**Warning:** The seed script deletes existing trip records before inserting the initial trip data. Only run this command when initializing or intentionally resetting the trip database.

The initial database contains five travel packages:

- Gale Reef
- Dawson's Reef
- Claire's Reef
- Cannon Beach
- Multnomah Falls

### 5. Start the Express Server

From the `travlr` directory, run:

    npm start

The customer-facing application is available at:

    http://localhost:3000

The dynamic travel page is available at:

    http://localhost:3000/travel

### 6. Register a Test Administrator

Using Postman, create a POST request to:

    http://localhost:3000/api/register

Select `x-www-form-urlencoded` in the Body tab and provide the following fields:

- `name` – Administrator display name
- `email` – Administrator email address
- `password` – A secure test password

A successful registration returns an authentication token. Use the registered credentials to log in to the administrative application.

### 7. Install and Start the Angular Application

Open a separate terminal and navigate to the `travlr/app_admin` directory.

Run:

    npm ci
    ng serve

The administrative application is available at:

    http://localhost:4200

Both the Express server and Angular development server must remain running while using the administrative application.

## RESTful API Endpoints

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| GET | /api/trips | Not required | Retrieve all trips |
| GET | /api/trips/:tripCode | Not required | Retrieve a specific trip |
| POST | /api/trips | Required | Create a trip |
| PUT | /api/trips/:tripCode | Required | Update a trip |
| DELETE | /api/trips/:tripCode | Required | Delete a trip |
| POST | /api/register | Not required | Register a user |
| POST | /api/login | Not required | Authenticate a user |

Protected API requests require a valid JWT in the Authorization header using the Bearer authentication scheme.

## Application Testing

Testing was performed using Postman, browser-based testing, and direct interaction with the Angular administrative application.

Testing included:

- Retrieval of all trips and individual trips
- Handling invalid trip codes
- Creating new travel packages
- Updating existing travel packages
- Deleting temporary test packages
- Required-field validation
- Successful and unsuccessful authentication
- Rejection of unauthorized database modifications
- Protected administrative route redirection
- Login and logout functionality
- Verification that administrative changes appear on the customer-facing website
- Navigation testing
- Regression testing following dependency updates

## Dependency Security Review

During Module Seven, npm audit initially identified 13 dependency vulnerabilities.

Targeted updates to Express and Morgan reduced the reported vulnerabilities from 13 to four, representing a 69.2% reduction.

The remaining critical findings are associated with Handlebars and related dependencies. At the time of testing, npm audit did not provide an automatic fix for these dependency chains.

Additional information is available in `travlr/SECURITY-NOTES.md`.

This application is intended for local educational use and is not considered production-ready. Further dependency remediation, administrative role-based authorization, registration restrictions, and production security configuration would be necessary before public deployment.

## Version Control

Git and GitHub were used throughout development to maintain version history and separate module-specific changes.

Individual development branches were created for Modules One through Seven. Completed changes were integrated into the main branch. Final project improvements were developed using a separate final-project branch.