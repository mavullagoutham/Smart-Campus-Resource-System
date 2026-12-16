# Smart Campus Resource Booking and Maintenance System

A full-stack MERN application (MongoDB, Express, React, Node.js) for booking
and managing shared campus resources - projectors, labs, seminar halls,
sports facilities, etc. Built as a Web Technologies / Full Stack lab project.
It streamlines facility scheduling, asset tracking, and role-based workflows
for students, faculty, and administrators.

## Tech Stack
- **Frontend:** React (Vite), React Router, plain CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Auth:** JWT stored in an httpOnly cookie

## Project Structure
```
smart-campus-resource-system/
├── client/     # React frontend (Vite)
└── server/     # Express + MongoDB backend
```

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally, OR a free MongoDB Atlas cluster

## 1. Install MongoDB (local option)
- Install MongoDB Community Server for your OS from mongodb.com.
- Start it: on most systems this is `mongod` (or it runs as a service).
- Default local connection string: `mongodb://127.0.0.1:27017/smart_campus`

If you'd rather use Atlas, create a free cluster, get its connection string,
and use that instead in `server/.env`.

## 2. Backend Setup
```bash
cd server
npm install
cp .env.example .env
```
Open `.env` and set `JWT_SECRET` to any long random string, and adjust
`MONGO_URI` if you're using Atlas. Before seeding, also set a unique
`SEED_ADMIN_PASSWORD` in this local `.env` file. Do not share or commit `.env`.

Create demo data (one admin account + 4 sample resources):
```bash
npm run seed
```
The seed script creates `admin@campus.edu` using the password you configured
locally. It does not print that password.

Start the backend:
```bash
npm run dev
```
It runs on **http://localhost:5000**. Visit http://localhost:5000/api/health
in a browser - you should see `{"status":"ok"}`.

## 3. Frontend Setup
In a **second terminal**:
```bash
cd client
npm install
npm run dev
```
It runs on **http://localhost:5173**. Open that URL in your browser.

## 4. Using the App
- Register as a Student or Faculty from the Register page.
- Log in as `admin@campus.edu` with the password configured privately in
  `server/.env` to access `/admin`.
- As a regular user: browse Resources → view a resource → Book It →
  request goes in as "pending".
- As admin: go to Manage Bookings → Approve/Reject the request.
- Try booking the same resource for an overlapping time slot as another
  user - the backend will reject it with a 409 conflict error.
- Mark a resource "Under Maintenance" from the admin Maintenance page and
  confirm it can no longer be booked.

## 5. How the Pieces Connect
- The React app never talks to MongoDB directly. Every page calls the
  Express API through `client/src/services/api.js` (an Axios instance with
  `withCredentials: true` so the JWT cookie is sent automatically).
- On login, the server signs a JWT containing `{ id, role }` and sets it as
  an **httpOnly cookie** - JavaScript in the browser can't read it, which
  protects against XSS token theft.
- Every protected Express route runs the `protect` middleware
  (`server/middleware/auth.js`), which verifies the cookie's JWT and
  re-fetches the user from MongoDB (so a stale/faked role can never slip
  through). `authorize('admin')` then checks the role for admin-only routes.
- Booking conflict detection happens entirely on the server
  (`server/controllers/bookingController.js`): it fetches all active
  bookings for that resource/date and checks for time-range overlap before
  allowing a new booking to be created.

## 6. Testing the API Directly (optional)
You can use curl, Postman, or Thunder Client. Example with curl (note: you
need to persist cookies across requests with `-c`/`-b`):
```bash
curl -c cookies.txt -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@campus.edu","password":"<your locally configured password>"}'

curl -b cookies.txt http://localhost:5000/api/auth/me
curl -b cookies.txt http://localhost:5000/api/admin/stats
```

## 7. Common Errors & Fixes
- **"MongoDB connection error"** → MongoDB isn't running, or `MONGO_URI` in
  `.env` is wrong. Start `mongod` or check your Atlas connection string/IP
  allowlist.
- **CORS error in browser console** → Make sure the backend is running on
  port 5000 and `CLIENT_URL` in `server/.env` matches the frontend's actual
  URL (default `http://localhost:5173`).
- **401 Unauthorized on every request** → You're not logged in, or cookies
  aren't being sent. Confirm `withCredentials: true` is set in
  `client/src/services/api.js` and that you're not opening the frontend
  from a `file://` URL (always use `http://localhost:5173`).
- **"Cannot find module ..." on `npm run dev`** → Run `npm install` again in
  that folder (client or server) - a dependency wasn't installed.
- **Port already in use** → Change `PORT` in `server/.env`, or stop
  whatever else is using port 5000/5173.

## 8. Syllabus Concepts Demonstrated
- Express routing (GET/POST/PUT/DELETE), route params (`/:id`), query
  params (`?search=&type=`), and custom middleware (`server/middleware/`)
- Cookie-based sessions/auth (`server/controllers/authController.js`)
- React JSX, function components, props, state, hooks
  (`useState`, `useEffect`, `useContext`) throughout `client/src`
- Conditional rendering, list rendering, controlled forms
- React Router navigation and protected routes
- MongoDB CRUD, `find()`, `sort()`, `limit()`, indexes (`.index(...)` in
  the models), and `aggregate()` with `$group`/`$lookup`/`$sort`
  (`server/controllers/adminController.js`)
