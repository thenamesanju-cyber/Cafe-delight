# Cafe Management System

A full-stack cafe management system with customer ordering and staff/admin management features.

## Features

### Customer Features
- Browse menu with category filtering
- Customize drinks (Size, Milk, etc.)
- Add items to cart
- Checkout and place orders
- Track order history

### Staff/Admin Features
- Live kitchen board with real-time order updates (auto-refreshes every 5 seconds)
- Update order status (Pending → Preparing → Ready)
- Menu management (Create/Update/Delete products)
- View all orders

## Tech Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose
- RESTful API

### Frontend
- Next.js 14 (React)
- TypeScript
- Tailwind CSS
- Zustand (state management)
- SWR (data fetching with polling)

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install all dependencies (root, backend, frontend):
```bash
npm run install:all
```

3. Set up backend environment:
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB connection string
```

4. Start MongoDB (if running locally):
```bash
# Make sure MongoDB is running on localhost:27017
# Or update MONGODB_URI in backend/.env
```

5. Run the application:
```bash
# From root directory
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend server on http://localhost:3000

### Individual Commands

Start backend only:
```bash
npm run dev:backend
```

Start frontend only:
```bash
npm run dev:frontend
```

## Project Structure

```
├── backend/
│   ├── models/          # MongoDB models (Product, Order, User)
│   ├── routes/          # API routes
│   └── server.js        # Express server
├── frontend/
│   ├── app/             # Next.js pages
│   ├── components/      # React components
│   ├── lib/             # API utilities
│   └── store/           # Zustand stores
└── package.json         # Root package.json
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (optional ?category=)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `GET /api/orders` - Get all orders (optional ?status=)
- `GET /api/orders/customer/:email` - Get customer orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id/status` - Update order status
- `PATCH /api/orders/:id/payment` - Update payment status

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

## Pages

- `/` - Home page with hero section and featured products
- `/menu` - Menu page with category filtering
- `/orders` - Customer order history
- `/kitchen` - Live kitchen board for staff
- `/admin` - Menu management for admin

## Notes

- The kitchen board uses SWR polling to refresh every 5 seconds
- Cart state is persisted using Zustand's persist middleware
- Product customizations are stored as key-value pairs
- Order status can be updated in real-time on the kitchen board

