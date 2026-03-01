# Troubleshooting Guide

## Common Errors and Solutions

### 1. "Cannot find module 'zustand'" or similar import errors

**Solution:** Install dependencies first:
```bash
npm run install:all
```

Or install individually:
```bash
cd frontend && npm install
cd ../backend && npm install
```

### 2. TypeScript Errors

**Solution:** These are usually resolved after installing dependencies. If errors persist:
- Make sure you're using Node.js v18 or higher
- Delete `node_modules` and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

### 3. Backend won't start - MongoDB connection error

**Error:** `MongoDB connection error`

**Solution:**
- Make sure MongoDB is running locally, OR
- Update `backend/.env` with your MongoDB Atlas connection string:
  ```
  MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cafe_db
  ```

### 4. Frontend can't connect to backend (CORS or Network errors)

**Solution:**
- Ensure backend is running on port 5000
- Check `frontend/.env.local` has correct API URL:
  ```
  NEXT_PUBLIC_API_URL=http://localhost:5000/api
  ```
- Verify CORS is enabled in `backend/server.js` (already configured)

### 5. Port already in use

**Error:** `Port 5000 is already in use` or `Port 3000 is already in use`

**Solution:**
- Change port in `backend/.env`:
  ```
  PORT=5001
  ```
- Update `frontend/.env.local` accordingly:
  ```
  NEXT_PUBLIC_API_URL=http://localhost:5001/api
  ```
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:5000 | xargs kill
  ```

### 6. "Module not found" errors in Next.js

**Solution:**
- Clear Next.js cache:
  ```bash
  cd frontend
  rm -rf .next
  npm run dev
  ```

### 7. Cart not persisting

**Solution:**
- Zustand persist middleware uses localStorage
- Check browser console for localStorage errors
- Ensure cookies/localStorage are enabled in browser

### 8. SWR polling not working on Kitchen Board

**Solution:**
- Check browser console for network errors
- Verify backend is running and accessible
- Check API URL in `frontend/app/kitchen/page.tsx` matches your backend URL

### 9. Products not showing on menu

**Solution:**
- Check backend is running
- Check browser console for API errors
- Verify MongoDB has products in the database
- Use Admin page to add products first

### 10. Order status not updating

**Solution:**
- Check backend logs for errors
- Verify order ID is correct
- Check MongoDB connection
- Ensure order exists in database

## Still Having Issues?

1. **Check logs:**
   - Backend: Terminal where you ran `npm run dev:backend`
   - Frontend: Browser console (F12) and terminal

2. **Verify setup:**
   - MongoDB is running
   - All dependencies installed
   - Environment variables set correctly

3. **Test API directly:**
   ```bash
   curl http://localhost:5000/api/health
   ```

4. **Reset everything:**
   ```bash
   # Stop all servers
   # Delete node_modules
   rm -rf node_modules frontend/node_modules backend/node_modules
   # Reinstall
   npm run install:all
   ```

