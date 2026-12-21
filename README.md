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


---

## Module Eight: Portfolio Reflection

### Architecture

Throughout this course, I gained experience developing both the frontend and backend components of a full stack web application using the MEAN stack. The customer-facing portion of Travlr Getaways uses Express and Handlebars to generate HTML pages on the server, while JavaScript provides application logic and dynamic functionality.

In contrast, the administrative interface uses an Angular single-page application (SPA), which allows administrators to manage travel packages without requiring the entire page to reload after each interaction. Although the two interfaces use different frontend approaches, they communicate with the same RESTful API.

MongoDB was selected because its document-based structure provides flexibility when storing and managing travel package information. Its BSON document format also integrates naturally with the JavaScript-based technologies used throughout the MEAN stack. Mongoose provides additional structure through schemas and models.

### Functionality

JavaScript is a programming language used to implement application logic, while JSON is a standardized, text-based format for storing and exchanging structured data. JSON connects the frontend and backend by allowing information to be exchanged through API requests and responses.

One example of refactoring during this project was converting static HTML pages into reusable Handlebars templates and partials. This eliminated unnecessary duplication and allowed travel package information to be displayed dynamically. Another example was implementing reusable Angular components for displaying and managing travel packages.

Reusable UI components improve consistency, reduce code duplication, simplify maintenance, and make future updates easier to implement. Instead of correcting the same problem in several locations, a developer can update a shared component and have those improvements reflected wherever it is used.

### Testing

API endpoints provide specific locations through which the frontend communicates with the backend. HTTP methods such as GET, POST, PUT, and DELETE determine whether information is being retrieved, created, updated, or removed.

Throughout this project, I used Postman, browser-based testing, and direct interaction with the Angular application to verify functionality. This included testing successful and unsuccessful requests, invalid trip codes, form validation, database modifications, and communication between the customer-facing and administrative applications.

Adding security introduced additional testing requirements. I implemented salted password hashing, JWT authentication, protected API endpoints, and administrative route protection. Testing involved verifying that authenticated users could perform permitted operations while unauthorized requests were rejected.

I also conducted a dependency security review that reduced the number of reported vulnerabilities from 13 to four. This experience reinforced the importance of evaluating not only the code I write but also the third-party dependencies that my application relies on. A functioning application is not necessarily a secure application, and security requires ongoing attention throughout development and maintenance.

### Reflection

This course has helped me develop a better understanding of how the individual components of a full stack application work together. I gained practical experience with the MEAN stack, RESTful APIs, database integration, frontend frameworks, authentication, security testing, and version control.

As a computer science student concentrating in software engineering, my professional interests include robotics, engineering, and developing innovative applications that solve real-world problems. Even when working with physical systems, the ability to develop web-based interfaces, manage data, and establish secure communication between application components will be valuable.

This course has expanded my technical skill set and strengthened my ability to develop complete applications rather than focusing exclusively on individual components. It has also reinforced the importance of iterative development, reusable code, documentation, and comprehensive testing.

These skills will help me become a more versatile and marketable software developer while providing a foundation for future projects that combine software and hardware.
