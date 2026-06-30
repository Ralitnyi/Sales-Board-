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
- Query parameters: `page`, `limit`, `search`, `sort`
- Returns paginated list of announcements

#### Get Announcement by ID
- **GET** `/announcements/:id`
- Returns single announcement details

### Protected Endpoints (Require Authentication)

#### Create Announcement
- **POST** `/announcements`
- Request body: `title`, `description`, `price`, `category`, `contactInfo`
- Returns created announcement
- User must be authenticated

#### Update Announcement
- **PATCH** `/announcements/:id`
- Request body: fields to update
- Returns updated announcement
- User must be authenticated and be the owner of the announcement

#### Delete Announcement
- **DELETE** `/announcements/:id`
- Returns success message
- User must be authenticated and be the owner of the announcement

## Features

- RESTful API design
- JWT-based authentication with refresh tokens
- Request validation with custom validators
- Pagination support
- Search by title or description
- Sort by newest or oldest
- Swagger/OpenAPI documentation
- Error handling with appropriate HTTP status codes
- Resource ownership verification (users can only modify their own announcements)

## Project Structure

```
board/
├── app.js                          # Express application & Swagger setup
├── package.json                    # Dependencies
├── .env                            # Environment variables
├── .gitignore                      # Git ignore rules
├── prisma/
│   └── schema.prisma               # Database schema
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js      # Authentication controller
│   │   ├── createAnnouncement.js   # Create announcement controller
│   │   ├── deleteAnnouncement.js   # Delete announcement controller
│   │   ├── getAnnouncementById.js  # Get single announcement controller
│   │   ├── getAnnouncements.js     # Get all announcements controller
│   │   └── updateAnnouncement.js   # Update announcement controller
│   ├── middleware/
│   │   └── auth.middleware.js      # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.routes.js          # Authentication routes
│   │   └── announcements.routes.js # API routes
│   └── validators/
│       ├── auth.validator.js       # Authentication validation
│       ├── announcementIdValidator.js      # ID validation
│       ├── createAnnouncementValidator.js  # Create validation
│       ├── getAnnouncementsValidator.js    # Query validation
│       └── updateAnnouncementValidator.js  # Update validation
└── requests.http                   # HTTP requests for testing
```

## Database Schema

### User Model
- `id`: Auto-incrementing primary key
- `username`: Unique username
- `password`: Hashed password
- `name`: User's display name
- `createdAt`: Timestamp of creation

### RefreshToken Model
- `id`: Auto-incrementing primary key
- `token`: Unique refresh token
- `userId`: Foreign key to User
- `createdAt`: Timestamp of creation

### Announcement Model
- `id`: Auto-incrementing primary key
- `title`: Announcement title
- `description`: Detailed description
- `price`: Price as a float
- `category`: Category (electronics, furniture, clothing, books, other)
- `contactInfo`: Contact information
- `createdAt`: Timestamp of creation
- `updatedAt`: Timestamp of last update
- `userId`: Foreign key to User (owner of the announcement)
