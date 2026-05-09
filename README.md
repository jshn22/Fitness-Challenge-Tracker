# Fitness Challenge Tracker

This is a backend-only project built with Node.js, Express and MongoDB. It provides authentication and CRUD APIs for managing fitness challenges.

## Features

- User registration and login
- JWT-based authentication
- Protected routes
- Full CRUD for challenges
- Mongoose schema validation
- Basic logging, validation and error handling middleware
- Filtering and sorting for challenge list

## Project Structure

```text
src/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
server.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file using `.env.example`

3. Start the server:

```bash
npm run dev
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Challenges

- `POST /api/challenges`
- `GET /api/challenges`
- `GET /api/challenges/:id`
- `PUT /api/challenges/:id`
- `PATCH /api/challenges/:id`
- `DELETE /api/challenges/:id`

## Sample Request Body

### Register

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "password": "123456"
}
```

### Create Challenge

```json
{
  "title": "Morning Walk Challenge",
  "description": "Walk 5000 steps every morning for 30 days",
  "category": "steps",
  "target": 5000,
  "progress": 1000,
  "status": "active",
  "startDate": "2026-05-01",
  "endDate": "2026-05-30"
}
```

## Filtering and Sorting

- `GET /api/challenges?status=active`
- `GET /api/challenges?category=running`
- `GET /api/challenges?sortBy=target&order=asc`

## Authentication Flow

1. User registers or logs in
2. Server returns JWT token
3. Send token in header:

```text
Authorization: Bearer your_token
```

4. Protected routes verify token before allowing access

## API Flow

1. Request hits route
2. Middleware runs for logging, validation or auth
3. Controller handles business logic
4. Mongoose performs database operation
5. JSON response is returned with proper status code

## Deployment

You can deploy this backend on Render, Heroku or AWS.

Important environment variables:

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`

After deployment, test the public API URLs using Postman.
