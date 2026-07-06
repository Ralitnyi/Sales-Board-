# Bulletin Board REST API

A RESTful API for a bulletin board application built with Express, Prisma, SQLite, and Swagger documentation.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Initialize Prisma and create the database:
   ```bash
   npx prisma migrate dev --name init
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Access the API documentation:
   ```
   http://localhost:3000/api-docs
   ```

## API Endpoints

### Get All Announcements
- **GET** `/announcements`
- Query parameters: `page` (default: 1), `search` (case-insensitive title search), `sort` (`newest` | `oldest`, default: `newest`)
- Returns paginated list of announcements (10 per page)

### Get Announcement by ID
- **GET** `/announcements/:id`
- Returns single announcement details

### Create Announcement
- **POST** `/announcements`
- Request body: `title`, `description`, `price`, `category`, `contactInfo`
- Returns created announcement (status 201)

### Update Announcement
- **PATCH** `/announcements/:id`
- Request body: any subset of fields to update (`title`, `description`, `price`, `category`, `contactInfo`)
- Returns updated announcement

### Delete Announcement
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