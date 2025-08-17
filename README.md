# Next.js Full-Stack Item Manager

This is a full-stack Next.js 13+ application (App Router, JavaScript) with MongoDB, Mongoose, NextAuth.js authentication, and CRUD for an Item resource.

## Features
- Full CRUD API for "Item" resource
- MongoDB database with Mongoose
- Centralized/persistent MongoDB connection
- Authentication with NextAuth.js (credentials, JWT)
- Protected CRUD endpoints
- User and Item Mongoose models
- Environment variables in `.env.local`
- Frontend pages for register, login, and item management
- Tailwind CSS styling

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set environment variables in `.env.local`:
   - `MONGODB_URI` (your MongoDB connection string)
   - `NEXTAUTH_SECRET` (random string for JWT)
   - `NEXTAUTH_URL` (e.g., http://localhost:3000)
3. Run the development server:
   ```bash
   npm run dev
   ```

## Usage
- Register a user at `/register`
- Login via NextAuth
- Manage items at `/items`

## Folder Structure
- `/app/api/auth/[...nextauth]/route.js` - NextAuth setup
- `/app/api/items/route.js` - GET/POST items
- `/app/api/items/[id]/route.js` - GET/PUT/DELETE item
- `/lib/dbConnect.js` - MongoDB connection
- `/lib/models/User.js` - User schema
- `/lib/models/Item.js` - Item schema
- `/utils/authOptions.js` - NextAuth options
- `/middleware.js` - API route protection
