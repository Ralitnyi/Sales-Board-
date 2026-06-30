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
- Query parameters: `page`, `limit`, `search`, `sort`
- Returns paginated list of announcements

### Get Announcement by ID
- **GET** `/announcements/:id`
- Returns single announcement details

### Create Announcement
- **POST** `/announcements`
- Request body: `title`, `description`, `price`, `category`, `contactInfo`
- Returns created announcement

### Update Announcement
- **PATCH** `/announcements/:id`
- Request body: fields to update
- Returns updated announcement

### Delete Announcement
- **DELETE** `/announcements/:id`
- Returns success message

## Features

- RESTful API design
- Request validation with custom validators
- Pagination support
- Search by title or description
- Sort by newest or oldest
- Swagger/OpenAPI documentation
- Error handling with appropriate HTTP status codes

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
│   │   ├── createAnnouncement.js   # Create announcement controller
│   │   ├── deleteAnnouncement.js   # Delete announcement controller
│   │   ├── getAnnouncementById.js  # Get single announcement controller
│   │   ├── getAnnouncements.js     # Get all announcements controller
│   │   └── updateAnnouncement.js   # Update announcement controller
│   ├── routes/
│   │   └── announcements.routes.js # API routes
│   └── validators/
│       ├── announcementIdValidator.js      # ID validation
│       ├── createAnnouncementValidator.js  # Create validation
│       ├── getAnnouncementsValidator.js    # Query validation
│       └── updateAnnouncementValidator.js  # Update validation
└── requests.http                   # HTTP requests for testing
```

## Database Schema

The `Announcement` model includes:
- `id`: Auto-incrementing primary key
- `title`: Announcement title
- `description`: Detailed description
- `price`: Price as a float
- `category`: Category (electronics, furniture, clothing, books, other)
- `contactInfo`: Contact information
- `createdAt`: Timestamp of creation
- `updatedAt`: Timestamp of last update
