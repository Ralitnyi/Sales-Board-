# Bulletin Board REST API

A RESTful API for a bulletin board application built with Express, Prisma, SQLite, and Swagger documentation. Features JWT-based authentication with access and refresh tokens, user registration/login, ownership-based access control for announcements, photo upload via Cloudinary, security hardening with Helmet/CORS/rate limiting, and structured logging with Pino.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create the `.env` file in the project root:
   ```
   DATABASE_URL="file:./dev.db"
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_REFRESH_SECRET=your-super-secret-refresh-jwt-key-change-this-in-production
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
   ```

3. Run database migrations:
   ```bash
   npm run prisma:migrate
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Access the API documentation:
   ```
   http://localhost:3000/api-docs
   ```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication with a dual-token system:
- **Access token**: Short-lived (15 minutes), used for authenticating API requests
- **Refresh token**: Long-lived (7 days), used to obtain new access tokens

### Authentication Flow

1. **Register** (`POST /auth/register`): Create a new user account → receive access + refresh tokens
2. **Login** (`POST /auth/login`): Authenticate with credentials → receive access + refresh tokens
3. **Access Protected Routes**: Include access token in `Authorization: Bearer <token>` header
4. **Refresh** (`POST /auth/refresh`): Use refresh token to get a new token pair when access token expires
5. **Logout** (`POST /auth/logout`): Invalidate the refresh token

### Auth Endpoints

#### Register
- **POST** `/auth/register`
- Request body: `username` (3-30 chars, required), `password` (min 6 chars, required), `name` (min 2 chars, required)
- Returns: `201 Created` with user data, access token, refresh token
- Errors: `409 Conflict` if username already exists

#### Login
- **POST** `/auth/login`
- Request body: `username`, `password`
- Returns: `200 OK` with user data, access token, refresh token
- Errors: `401 Unauthorized` with "Invalid credentials" for wrong username or password

#### Refresh Token
- **POST** `/auth/refresh`
- Accepts refresh token from `req.cookies.refreshToken` (HttpOnly cookie) or `req.body.refreshToken`
- Implements token rotation: old refresh token is deleted, new one is stored
- Returns: `200 OK` with new access token and refresh token
- Errors: `401 Unauthorized` if token is invalid or expired

#### Logout
- **POST** `/auth/logout` (protected)
- Requires `Authorization: Bearer <access_token>` header
- Deletes all refresh tokens for the current user from the database
- Clears the `refreshToken` cookie
- Returns: `200 OK` with success message

#### Get Current User
- **GET** `/auth/me` (protected)
- Requires `Authorization: Bearer <access_token>` header
- Returns: `200 OK` with user data (id, username, name, createdAt)
- Password is never returned

### Using Access Tokens

Include the access token in the Authorization header for protected routes:
```
Authorization: Bearer <your_access_token>
```

## API Endpoints

### Public Endpoints (No Authentication Required)

#### Get All Announcements
- **GET** `/announcements`
- Query parameters: `page` (default: 1), `search` (case-insensitive title search), `sort` (`newest` | `oldest`, default: `newest`)
- Returns paginated list of announcements (10 per page)

#### Get Announcement by ID
- **GET** `/announcements/:id`
- Returns single announcement details

### Protected Endpoints (Authentication Required)

#### Create Announcement
- **POST** `/announcements`
- Request body: `title` (5-100 chars), `description` (min 10 chars), `price` (positive number), `category` (electronics | furniture | clothing | books | other), `contactInfo` (min 5 chars), `image` (optional, binary file)
- Content-Type: `multipart/form-data` (supports photo upload)
- Automatically associates the announcement with the authenticated user
- Returns: `201 Created` with the created announcement

#### Update Announcement
- **PATCH** `/announcements/:id`
- Request body: any subset of fields to update, `image` (optional, binary file)
- Content-Type: `multipart/form-data` (supports photo upload)
- User must be authenticated and be the **owner** of the announcement
- Returns: `200 OK` with updated announcement
- Errors: `403 Forbidden` if not the owner, `404 Not Found` if announcement doesn't exist

#### Delete Announcement
- **DELETE** `/announcements/:id`
- User must be authenticated and be the **owner** of the announcement
- Returns: `204 No Content`
- Errors: `403 Forbidden` if not the owner, `404 Not Found` if announcement doesn't exist

## Security

### Helmet
Helmet sets secure HTTP headers automatically. It is applied globally as middleware in `app.js` before all routes.

### CORS
CORS is configured via the `cors` package and allows requests only from origins listed in the `ALLOWED_ORIGINS` environment variable. Requests from disallowed origins receive a `403 Forbidden` error.

### Rate Limiting
Rate limiting is applied to all auth routes (`/auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/me`) — maximum **10 requests per 15 minutes** from a single IP address. When the limit is exceeded, the server returns `429 Too Many Requests` with the message `"Too many requests, please try again later"`.

## Logging

Structured logging is implemented using **Pino** and **pino-http**:
- Every HTTP request is automatically logged via the `pino-http` middleware
- Important events are logged in controllers: user registration, login, announcement creation, photo upload
- Logger is initialized once in `src/logger.js` and imported where needed

## Photo Upload

- **POST** `/announcements` and **PATCH** `/announcements/:id` accept photo uploads
- Requests must be sent as `multipart/form-data` instead of JSON
- **Multer** temporarily stores the file on disk in the `uploads/` directory
- After saving, the file is uploaded to **Cloudinary** and the local file is deleted via `fs.unlink()`
- Only the Cloudinary URL is stored in the database (`imageUrl` field)
- The `imageUrl` field is optional — announcements can be created without a photo

## Ownership Model

- When creating an announcement, the authenticated user's ID is stored as `userId`
- Only the owner can update or delete their own announcements
- Attempting to modify another user's announcement returns `403 Forbidden` with `{ "error": "Access denied" }`
- GET endpoints remain public — anyone can view announcements

## Features

- RESTful API design
- JWT-based authentication with access + refresh tokens
- Password hashing with bcrypt
- HttpOnly cookies for refresh tokens
- Token rotation on refresh
- Request validation with [Celebrate](https://github.com/arb/celebrate) (Joi-based)
- Pagination support (10 items per page)
- Search by title (case-insensitive)
- Sort by newest or oldest
- Swagger/OpenAPI documentation at `/api-docs`
- Ownership-based access control
- Centralized error handling with appropriate HTTP status codes
- **Security**: Helmet, CORS, rate limiting on auth routes
- **Logging**: Structured logging with Pino + pino-http
- **Photo upload**: Multer + Cloudinary integration
- Prisma ORM with SQLite database

## Project Structure

```
/
├── app.js                          # Express application & Swagger setup
├── package.json                    # Dependencies
├── .env                            # Environment variables
├── .gitignore                      # Git ignore rules
├── requests.http                   # HTTP requests for testing
├── uploads/                        # Temporary file storage for multer
├── prisma/
│   ├── client.js                   # Prisma client instance
│   ├── schema.prisma               # Database schema (User, RefreshToken, Announcement)
│   └── migrations/                 # Database migrations
├── generated/
│   └── prisma/                     # Generated Prisma client
└── src/
    ├── logger.js                   # Pino logger instance
    ├── controllers/
    │   ├── auth.controller.js      # Auth: register, login, refresh, logout, me
    │   ├── createAnnouncement.js   # Create announcement controller
    │   ├── deleteAnnouncement.js   # Delete announcement controller
    │   ├── getAnnouncementById.js  # Get single announcement controller
    │   ├── getAnnouncements.js     # Get all announcements controller
    │   └── updateAnnouncement.js   # Update announcement controller
    ├── middleware/
    │   ├── auth.middleware.js      # JWT authentication middleware
    │   ├── upload.middleware.js    # Multer file upload middleware
    │   ├── parseFormData.middleware.js  # Multipart form data parser
    │   └── validateUpdateAnnouncement.middleware.js  # Update validation middleware
    ├── routes/
    │   ├── auth.routes.js          # Auth routes & Swagger definitions
    │   └── announcements.routes.js # Announcement routes & Swagger definitions
    ├── utils/
    │   └── cloudinary.js           # Cloudinary upload helper
    └── validators/
        ├── announcementIdValidator.js      # ID validation
        ├── auth.validator.js               # Auth request validation
        ├── createAnnouncementValidator.js  # Create validation
        ├── getAnnouncementsValidator.js    # Query validation
        └── updateAnnouncementValidator.js  # Update validation
```

## Database Schema

### User
| Field      | Type     | Description                    |
|------------|----------|--------------------------------|
| id         | Int      | Auto-incrementing primary key  |
| username   | String   | Unique username                |
| password   | String   | bcrypt-hashed password         |
| name       | String   | Display name                   |
| createdAt  | DateTime | Creation timestamp             |

### RefreshToken
| Field     | Type     | Description                          |
|-----------|----------|--------------------------------------|
| id        | Int      | Auto-incrementing primary key        |
| token     | String   | Unique refresh token                 |
| userId    | Int      | Foreign key to User                  |
| createdAt | DateTime | Creation timestamp                   |

### Announcement
| Field       | Type     | Description                                    |
|-------------|----------|------------------------------------------------|
| id          | Int      | Auto-incrementing primary key                  |
| title       | String   | Announcement title                             |
| description | String   | Detailed description                           |
| price       | Float    | Price                                          |
| category    | String   | One of: electronics, furniture, clothing, books, other |
| contactInfo | String   | Contact information                            |
| imageUrl    | String?  | Optional Cloudinary photo URL                  |
| userId      | Int      | Foreign key to User (owner)                    |
| createdAt   | DateTime | Creation timestamp                             |
| updatedAt   | DateTime | Last update timestamp                          |

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **ORM:** Prisma
- **Database:** SQLite
- **Authentication:** JWT (jsonwebtoken) + bcrypt
- **Validation:** Celebrate (Joi)
- **Documentation:** Swagger (swagger-jsdoc + swagger-ui-express)
- **Cookies:** cookie-parser (HttpOnly cookies for refresh tokens)
- **Security:** Helmet, CORS, express-rate-limit
- **Logging:** Pino + pino-http + pino-pretty
- **File Upload:** Multer + Cloudinary