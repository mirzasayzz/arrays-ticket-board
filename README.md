# Support Ticket Board

A small support ticket board. A user can raise a ticket, see all tickets, filter them, search by title, change the status, and delete a ticket.

## How to run it

Server:

- cd server
- npm install
- Copy .env.example to .env and put your own MongoDB Atlas link in MONGODB_URI
- npm run seed
- npm run dev

The server runs on http://localhost:5000

Client:

- cd client
- npm install
- npm run dev
- Open the link Vite shows, usually http://localhost:5173

## How to test the API

- GET /api/health - check the server is running
- POST /api/tickets - create a ticket with title, description, priority, category
- GET /api/tickets - list all tickets
- GET /api/tickets?status=Open&priority=High&search=login - filter and search
- GET /api/tickets/:id - get one ticket
- PATCH /api/tickets/:id/status - change the status
- DELETE /api/tickets/:id - delete a ticket

## Tech used

React, Vite, Tailwind CSS, Node.js, Express, MongoDB with Mongoose.

## What was hard

Keeping the status change simple and safe, so a wrong status never saves. And making the search work on the server, not just in the browser, so the list always matches the filter.

## Notes on local testing

Without a MongoDB Atlas link, the server starts a local in-memory database for testing. That data goes away when the server stops. For real use, set MONGODB_URI to an Atlas cluster. The seed script works the same way: with MONGODB_URI it seeds Atlas, without it, it seeds a short-lived in-memory database and prints how many tickets it saved.
