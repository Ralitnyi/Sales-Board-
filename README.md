# Bulletin Board Application

A simple bulletin board web application built with Express, EJS, Prisma, and SQLite.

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

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Features

- View all announcements with pagination (10 per page)
- Search announcements by title or description
- Sort announcements by newest or oldest
- Create new announcements with validation
- View individual announcement details
- Delete announcements with confirmation
- Custom 404 and 500 error pages

## Project Structure

```
board/
├── app.js                  # Express application
├── package.json            # Dependencies
├── .env                    # Environment variables
├── .gitignore              # Git ignore rules
├── prisma/
│   └── schema.prisma       # Database schema
├── public/
│   └── styles.css          # CSS styling
└── views/
    ├── index.ejs           # Home page
    ├── announcement.ejs    # Single announcement
    ├── new.ejs             # Create form
    ├── 404.ejs             # 404 error page
    └── error.ejs           # 500 error page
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
