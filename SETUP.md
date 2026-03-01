# Setup Guide

## Quick Start

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

2. **Set up backend environment:**
   ```bash
   cd backend
   cp .env.example .env
   ```
   Edit `.env` and set your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/cafe_db
   PORT=5000
   JWT_SECRET=your-secret-key-change-in-production
   ```

3. **Set up frontend environment (optional):**
   ```bash
   cd frontend
   ```
   Create `.env.local` if you need to change the API URL:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Start MongoDB:**
   - Make sure MongoDB is running locally on port 27017, OR
   - Use MongoDB Atlas and update `MONGODB_URI` in `backend/.env`

5. **Run the application:**
   ```bash
   # From root directory
   npm run dev
   ```

   This starts both backend (port 5000) and frontend (port 3000)

## Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Testing the Application

1. **Add some products** (Admin page):
   - Go to http://localhost:3000/admin
   - Click "Add Product"
   - Fill in the form and create a few products
   - Mark some as "Featured" to see them on the home page

2. **Browse and order** (Customer):
   - Go to http://localhost:3000/menu
   - Click on products to customize and add to cart
   - Checkout with your name and email

3. **View orders** (Kitchen Board):
   - Go to http://localhost:3000/kitchen
   - See orders updating in real-time (refreshes every 5 seconds)
   - Update order status using the dropdown

4. **Track orders** (Customer):
   - Go to http://localhost:3000/orders
   - Enter your email to see your order history

## Troubleshooting

- **Backend won't start**: Check if MongoDB is running and the connection string is correct
- **Frontend can't connect to backend**: Ensure backend is running on port 5000
- **CORS errors**: Make sure backend CORS is configured (already set up in server.js)
- **Port already in use**: Change PORT in backend/.env or use different ports

