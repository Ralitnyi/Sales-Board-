# Bulletin Board REST API

A RESTful API for a bulletin board application built with Express, Prisma, SQLite, and Swagger documentation. Features JWT-based authentication with refresh tokens.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Initialize Prisma and create the database:
   ```bash
   npx prisma migrate dev --name init
   ```

3. Configure environment variables in `.env`:
   ```
   DATABASE_URL="file:./dev.db"
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_REFRESH_SECRET=your-super-secret-refresh-jwt-key-change-this-in-production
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

The API uses JWT (JSON Web Tokens) for authentication with access tokens and refresh tokens.

### Authentication Flow

1. **Register**: Create a new user account
2. **Login**: Receive access token (15min expiry) and refresh token (7 days expiry)
3. **Access Protected Routes**: Include access token in `Authorization: Bearer <token>` header
4. **Refresh**: Use refresh token to get new access token when expired
5. **Logout**: Invalidate refresh token

### Auth Endpoints

#### Register
- **POST** `/auth/register`
- Request body: `username` (3-30 chars), `password` (min 6 chars), `name` (min 2 chars)
- Returns: user data, access token, refresh token

#### Login
- **POST** `/auth/login`
- Request body: `username`, `password`
- Returns: user data, access token, refresh token

#### Refresh Token
- **POST** `/auth/refresh`
- Request body: `refreshToken`
- Returns: new access token and refresh token

#### Logout
- **POST** `/auth/logout` (protected)
- Request body: `refreshToken`
- Invalidates refresh token

#### Get Current User
- **GET** `/auth/me` (protected)
- Returns: current user data

### Using Access Tokens

Include the access token in the Authorization header for protected routes:
```
Authorization: Bearer <your_access_token>
```

## API Endpoints

### Public Endpoints

#### Get All Announcements
- **GET** `/announcements`
- Query parameters: `page` (default: 1), `search` (case-insensitive title search), `sort` (`newest` | `oldest`, default: `newest`)
- Returns paginated list of announcements (10 per page)

#### Get Announcement by ID
- **GET** `/announcements/:id`
- Returns single announcement details

### Protected Endpoints (Require Authentication)

#### Create Announcement
- **POST** `/announcements`
- Request body: `title`, `description`, `price`, `category`, `contactInfo`
- Returns created announcement (status 201)

#### Update Announcement
- **PATCH** `/announcements/:id`
- Request body: any subset of fields to update (`title`, `description`, `price`, `category`, `contactInfo`)
- Returns updated announcement
- User must be authenticated and be the owner of the announcement

#### Delete Announcement
- **DELETE** `/announcements/:id`
- Returns status 204 (no content)

## Features

- RESTful API design
- Request validation with [Celebrate](https://github.com/arb/celebrate) (Joi-based)
- Pagination support (10 items per page)
- Search by title (case-insensitive)
- Sort by newest or oldest
- Swagger/OpenAPI documentation
- Error handling with appropriate HTTP status codes
- Prisma ORM with SQLite database

## Project Structure

```
/
├── app.js                          # Express application & Swagger setup
├── package.json                    # Dependencies
├── .env                            # Environment variables (DATABASE_URL)
├── .gitignore                      # Git ignore rules
├── requests.http                   # HTTP requests for testing
├── prisma/
│   ├── client.js                   # Prisma client instance
│   ├── schema.prisma               # Database schema
│   └── migrations/                 # Database migrations
├── generated/
│   └── prisma/                     # Generated Prisma client
└── src/
    ├── controllers/
    │   ├── createAnnouncement.js   # Create announcement controller
    │   ├── deleteAnnouncement.js   # Delete announcement controller
    │   ├── getAnnouncementById.js  # Get single announcement controller
    │   ├── getAnnouncements.js     # Get all announcements controller
    │   └── updateAnnouncement.js   # Update announcement controller
    ├── routes/
    │   └── announcements.routes.js # API routes & Swagger definitions
    └── validators/
        ├── announcementIdValidator.js      # ID validation
        ├── createAnnouncementValidator.js  # Create validation
        ├── getAnnouncementsValidator.js    # Query validation
        └── updateAnnouncementValidator.js  # Update validation
```

## Database Schema

The `Announcement` model includes:
- `id`: Auto-incrementing primary key (integer)
- `title`: Announcement title (string)
- `description`: Detailed description (string)
- `price`: Price as a float (number)
- `category`: Category — one of `electronics`, `furniture`, `clothing`, `books`, `other`
- `contactInfo`: Contact information (string)
- `createdAt`: Timestamp of creation (date-time)
- `updatedAt`: Timestamp of last update (date-time)

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **ORM:** Prisma
- **Database:** SQLite
- **Validation:** Celebrate (Joi)
- **Documentation:** Swagger (swagger-jsdoc + swagger-ui-express)