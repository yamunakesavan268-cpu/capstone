# Smart Study Planner — MERN Stack

A student planner built with MongoDB, Express, React and Node.js.

## Features
- Register/login; bcrypt password hashing and JWT authentication.
- Protected dashboard and user-specific study-session CRUD.
- Add, view, edit, delete sessions and toggle Pending/Completed.
- Today's plan, completed count, completed minutes and daily percentage.
- In-app reminder labels: Due Now during the 15 minutes before reminder time; Overdue at/after reminder time for pending sessions.
- Responsive UI and form validation. No email/SMS/push notifications.

## Run locally
Requirements: Node.js 18+ and MongoDB local or Atlas.

Backend terminal:
```bash
cd server
npm install
# copy .env.example to .env and set MONGO_URI and JWT_SECRET
npm run dev
```
Frontend terminal:
```bash
cd client
npm install
# copy .env.example to .env
npm run dev
```
Open the Vite URL (usually http://localhost:5173).

Server `.env`: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
Client `.env`: `VITE_API_URL=http://localhost:5000/api`.
Do not commit `.env` files.

## API
`POST /api/auth/register`, `POST /api/auth/login`.
All `/api/sessions` routes require `Authorization: Bearer <token>`:
- `GET /api/sessions` list own sessions
- `POST /api/sessions` create
- `GET /api/sessions/:id` get own session
- `PUT /api/sessions/:id` update own session
- `DELETE /api/sessions/:id` delete own session
- `GET /api/health` health check

Session fields: subject, topic, studyDate, duration (>0), reminderTime (HH:mm), status (Pending/Completed). The server assigns the user from the JWT, never from request input.

## GitHub
From root: `git init`, `git add .`, `git commit -m "Build Smart Study Planner"`, then add your GitHub remote and push.

## Deployment
Create MongoDB Atlas database and allow access from the backend host. Deploy `server` to a Node hosting service with `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`. Deploy `client` as a Vite static site (`npm run build`, output `dist`) and set `VITE_API_URL` to the deployed API URL plus `/api`. Update `CLIENT_URL` to the frontend origin.

## AI tool usage record
Adapt these examples to the AI assistance you actually used:
1. Prompt: "Generate a Mongoose session schema with required fields, positive duration, HH:mm reminder validation and a user reference." Checked by reviewing validators and trying invalid inputs.
2. Prompt: "Review Express CRUD routes for cross-user data access; scope every query to the authenticated user." Checked by inspecting each query and testing with two accounts.
3. Prompt: "Draft a README with setup steps and API documentation." Checked by following setup instructions and testing endpoints.

## Testing checklist
Register two users; verify each sees only their own sessions. Test invalid/empty fields, zero duration, status values, CRUD, login failures, protected route access and dashboard progress totals.
