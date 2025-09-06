# Backend API Documentation

## Overview

The API is built using Express.js and MongoDB.

## Base URL

http://localhost:4000/api

## Setup

To run this project locally:

1. Clone the repository.
2. Install dependencies: `npm install` or `yarn`
3. Create a `.env` file with the necessary environment variables (see `.env.example`).

## Scripts

- `npm start`: Start the server.
- `npm run start:dev`: Start the server in development mode with nodemon.
- `npm run lint`: Run linting.
- `npm run lint:fix`: Fix linting errors.

## Endpoints

### Authentication

#### User Signup

**URL:** `/auth/signup`

**Method:** `POST`

**Description:** Registers a new user account.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "johndoe@example.com",
  "password": "securepassword"
}
```

**Response:**

- `201 Created` on successful registration.

**Response Body:**

```json
{
  "token": "jwt_token_here",
  "user": {
    "name": "John Doe",
    "email": "johndoe@example.com"
  }
}
```

- `409 Conflict` if the email is already in use.
- `400 Bad Request` if the request body is invalid.

#### User Signin

**URL:** `/auth/signin`

**Method:** `POST`

**Description:** Logs in an existing user.

**Request Body:**

```json
{
  "email": "johndoe@example.com",
  "password": "securepassword"
}
```

**Response:**

- `200 OK` on successful login.

**Response Body:**

```json
{
  "token": "jwt_token_here",
  "user": {
    "name": "John Doe",
    "email": "johndoe@example.com"
  }
}
```

- `401 Unauthorized` if the email or password is incorrect.
- `400 Bad Request` if the request body is invalid.
