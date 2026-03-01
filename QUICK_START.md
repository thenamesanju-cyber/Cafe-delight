# Quick Start Guide

## Step 1: Install Dependencies

Run this command from the root directory:
```bash
npm run install:all
```

This will install dependencies for root, backend, and frontend.

## Step 2: Set Up Backend

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Create `.env` file:
   ```bash
   # Windows PowerShell
   Copy-Item .env.example .env
   
   # Mac/Linux
   cp .env.example .env
   ```

3. Edit `.env` file and set your MongoDB connection:
   ```
   MONGODB_URI=mongodb://localhost:27017/cafe_db
   PORT=5000
   JWT_SECRET=your-secret-key-here
   ```

   **If using MongoDB Atlas**, use:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cafe_db
   ```

## Step 3: Start MongoDB

**Option A: Local MongoDB**
- Make sure MongoDB is installed and running
- Default connection: `mongodb://localhost:27017/cafe_db`

**Option B: MongoDB Atlas (Cloud)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Update `MONGODB_URI` in `backend/.env`

## Step 4: Run the Application

From the root directory:
```bash
npm run dev
```

This starts both backend (port 5000) and frontend (port 3000).

## Step 5: Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api

## Step 6: Add Some Products

1. Go to http://localhost:3000/admin
2. Click "Add Product"
3. Fill in the form:
   - Name: "Cappuccino"
   - Description: "Espresso with steamed milk"
   - Price: 4.99
   - Category: Coffee
   - Check "Featured" to show on home page
   - Add customization options (e.g., Size: Small, Medium, Large)
4. Click "Create Product"

## Common First-Time Errors

### Error: "Cannot find module 'zustand'"
**Fix:** Run `npm run install:all` again

### Error: "MongoDB connection error"
**Fix:** 
- Make sure MongoDB is running
- Check `backend/.env` has correct `MONGODB_URI`

### Error: "Port 5000 already in use"
**Fix:** Change PORT in `backend/.env` to another port (e.g., 5001)

### TypeScript Errors
**Fix:** These usually resolve after installing dependencies. If not:
```bash
cd frontend
rm -rf .next node_modules
npm install
```

## Need Help?

Check `TROUBLESHOOTING.md` for detailed solutions to common problems.

