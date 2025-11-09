#  Full Stack Realtime Chat App 

Icreate this from YouTube Tutorial but in my style 

# Fetures

-  Tech stack: MERN + Socket.io + TailwindCSS + Daisy UI
-  Authentication && Authorization with JWT
-  Real-time messaging with Socket.io
-  Online user status
-  Global state management with Zustand
-  And much more!

### Setup .env file

```js
MONGODB_URI=...
PORT=5001
# Full-Stack Realtime Chat App

This repository contains a simple full-stack realtime chat application built with the MERN stack, Socket.io for realtime messaging, TailwindCSS for styling and Zustand for client state management.

The project is split into two folders:

- `backend/` — Express + MongoDB + Socket.io API and server-side logic
- `frontend/` — React + Vite client application

## Key features

- User authentication (JWT)
- Realtime messaging with Socket.io
- Online user presence
- Profile with avatar upload (Cloudinary integration)
- Global state with Zustand
- TailwindCSS + DaisyUI for UI

## Tech stack

- Backend: Node.js, Express, MongoDB (Mongoose), Socket.io
- Frontend: React, Vite, Zustand, Socket.io client, TailwindCSS
- Dev helpers: nodemon, eslint

## Prerequisites

- Node.js (v16+) and npm
- A running MongoDB instance or MongoDB connection string
- (Optional) Cloudinary account if you want to upload profile images

## Environment variables

Create a `.env` file in `backend/` with the following values (example):

```powershell
MONGODB_URI=your_mongo_connection_string
PORT=5001
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

NODE_ENV=development
```

Do not commit your real secrets to version control.

## Quick start — development

Open two terminals (one for backend, one for frontend).

Backend (API + socket server):

```powershell
cd backend
npm install
npm run dev   # runs nodemon index.js
```

Frontend (client):

```powershell
cd frontend
npm install
npm run dev   # opens Vite dev server (default port 5173)
```

The backend CORS is currently configured to allow `http://localhost:5173`.

## Production / build

Build the frontend and let the backend serve the `dist` folder (the backend already contains a production static route):

```powershell
# 1. build frontend
cd frontend; npm run build

# 2. set NODE_ENV=production in backend/.env and start backend
cd ../backend
# Ensure backend/.env has NODE_ENV=production and PORT set
npm install
npm run start   # starts nodemon index.js (you may prefer `node index.js` in production)
```

When `NODE_ENV=production` the backend serves the frontend from `../frontend/dist`.

## Seed the database (sample users)

The repository includes a seed script at `backend/seeds/user.seed.js` which inserts a handful of demo users. To run it:

```powershell
cd backend
node seeds/user.seed.js
```

Note: the seed script uses ES module imports. Make sure your Node version supports ES modules and `backend/package.json` has `"type": "module"` (it does in this repo).

## API endpoints (summary)

Auth routes (prefix `/api/auth`)

- POST `/signup` — register a new user
- POST `/login` — login and receive auth cookie/token
- POST `/logout` — logout
- PUT `/update-profile` — update profile (protected)
- GET `/check` — check current authenticated user (protected)

Message routes (prefix `/api/messages`)

- GET `/users` — get users for sidebar (protected)
- GET `/:id` — get messages for conversation with user `id` (protected)
- POST `/send/:id` — send a message to user `id` (protected)

All protected routes require the auth cookie/token provided by the login flow.

## Troubleshooting

- If the client can't connect to the socket server, confirm the backend is running and that the frontend origin `http://localhost:5173` matches the backend CORS configuration in `backend/index.js`.
- If seeding fails, check `MONGODB_URI` in `backend/.env` and ensure the database is reachable.

## Contributing

Contributions are welcome. Open an issue or create a pull request with a clear description of the change. Small, focused PRs are easiest to review.

## License

This project includes a `LICENSE` file in the repository root. Check it for licensing details.

----

If you'd like, I can also:

- add a `backend/.env.example` file
- add an npm script to `backend/package.json` to run the seed script (e.g. `npm run seed`)
- add a short API examples section with curl/postman samples

Tell me which extras you'd like and I can add them.
