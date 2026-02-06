Experiences Marketplace Backend
This is a backend implementation for an "Experiences" marketplace using Node.js, Express, TypeScript, and SQLite. It includes authentication, role-based access control (RBAC), experience management, and booking functionality.

Project Description
The application allows users to sign up as 'user' or 'host', hosts and admins to create and manage experiences, and users to book published experiences. Admins have moderation capabilities. Authentication uses JWT, passwords are hashed with bcrypt, and RBAC is enforced via middleware.

Setup Instructions
Clone the repository.
Install dependencies: npm install
Copy .env.example to .env and fill in the values (see Environment Variables section).
Run database migrations: npm run migrate
Start the server: npm run dev (for development) or npm run build && npm start (for production).
Environment Variables
Create a .env file in the root directory with the following:

PORT=3000 (default port for the server)
DATABASE_URL=./database.db (path to SQLite database file)
JWT_SECRET=your_secret_key (secret key for JWT signing; use a strong, random string)
Database Setup (Schema/Migrations)
The database uses Knex.js for migrations. Tables are created via migrations in src/db/migrations/.

users: id (primary key), email (unique), password_hash, role (enum: admin, host, user), created_at
experiences: id (pk), title, description, location, price (integer), start_time (datetime), created_by (fk to users.id), status (enum: draft, published, blocked), created_at
bookings: id (pk), experience_id (fk), user_id (fk), seats (integer), status (enum: confirmed, cancelled), created_at
Constraints:

Email unique
Seats >= 1 (enforced in validator)
FK constraints enforced by SQLite
Indexes: experiences(location, start_time) for filtering, bookings(user_id, experience_id) for quick lookups
Run npm run migrate to apply migrations.

How to Run
Development: npm run dev (uses nodemon for auto-restart)
Production: npm run build && npm start
Tests: npm test (runs Jest tests)
The server will start on the port specified in .env (default 3000). Check /health endpoint to verify DB connectivity.

API Endpoints with Example cURL Requests
Signup/Login
bash

Copy code
# Signup as host
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "host@example.com", "password": "password123", "role": "host"}'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "host@example.com", "password": "password123"}'
# Response: {"token": "<jwt>", "user": {"id": 1, "role": "host"}}
Create Experience
bash

Copy code
# As host (use token from login)
curl -X POST http://localhost:3000/experiences \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title": "City Tour", "description": "A fun tour", "location": "NYC", "price": 50, "start_time": "2023-12-01T10:00:00Z"}'
Publish Experience
bash

Copy code
# As owner host or admin
curl -X PATCH http://localhost:3000/experiences/1/publish \
  -H "Authorization: Bearer <token>"
Block Experience (Admin only)
bash

Copy code
# As admin
curl -X PATCH http://localhost:3000/experiences/1/block \
  -H "Authorization: Bearer <admin_token>"
List Published Experiences
bash

Copy code
# Public, with optional filters
curl "http://localhost:3000/experiences?location=NYC&from=2023-01-01T00:00:00Z&to=2023-12-31T23:59:59Z&page=1&limit=10&sort=asc"
Booking
bash

Copy code
# As user
curl -X POST http://localhost:3000/experiences/1/book \
  -H "Authorization: Bearer <user_token>" \
  -H "Content-Type: application/json" \
  -d '{"seats": 2}'
RBAC Rules Implemented
Signup: Only 'user' or 'host' roles allowed at signup; 'admin' cannot be self-assigned.
Create Experience: Only 'host' or 'admin' can create; created_by set to logged-in user; defaults to 'draft'.
Publish Experience: Only the owner 'host' or 'admin' can publish.
Block Experience: Only 'admin' can block.
Booking: Only 'user' (and optionally 'admin') can book; hosts cannot book their own experiences; prevents duplicate confirmed bookings; only for published experiences.
Middleware enforces authentication and role checks globally.
Additional Notes
Password hashing uses bcrypt with 10 salt rounds.
JWT tokens include userId and role.
Validation uses Zod schemas for request bodies.
Error responses follow the format: { "error": { "code": "SOME_CODE", "message": "Readable message", "details": [] } }.
Tests cover basic auth, experience creation/publishing, and role-based blocking.
For production, ensure JWT_SECRET is secure and consider using a production database like PostgreSQL.


