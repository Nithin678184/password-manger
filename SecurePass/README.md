# VaultX - Password Manager

A complete, modern MERN stack web application to securely store and manage passwords.

## 1. Folder Structure
```text
SecurePass/
│
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   └── passwordController.js
│   ├── middleware/
│   │   └── authMiddleware.js # JWT verification
│   ├── models/
│   │   ├── Password.js       # Password Mongoose schema
│   │   └── User.js           # User Mongoose schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── passwordRoutes.js
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── server.js             # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AddPasswordModal.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── PasswordCard.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── Sidebar.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   └── Signup.jsx
    │   ├── services/
    │   │   └── api.js        # Axios instance
    │   ├── App.jsx           # React Router setup
    │   ├── index.css         # Tailwind & custom CSS
    │   └── main.jsx          # React DOM render
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## 2. Environment Variables (.env)
In the `backend` folder, there is an `.env` file with the following variables:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/securepass
JWT_SECRET=your_super_secret_jwt_key_here
```
*(Note: Change `JWT_SECRET` to a highly secure random string for production).*

## 3. MongoDB Connection Setup
1. Download and install **MongoDB Community Server** and **MongoDB Compass** (optional UI).
2. Ensure MongoDB is running locally on port `27017` (default).
3. The backend automatically creates the `securepass` database once data is inserted. If you're using MongoDB Atlas (cloud), change the `MONGO_URI` in your `.env` file to your Atlas connection string.

## 4. Installation Commands
Open two separate terminal windows.

**Terminal 1 (Backend):**
```bash
cd backend
npm install
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
```

## 5. How to Run Backend
In Terminal 1 (Backend directory):
```bash
# Starts the server using Node
npm start

# Or using nodemon (if you install it globally or as a dev dependency)
npm run dev
```
The server will run on `http://localhost:5000`.

## 6. How to Run Frontend
In Terminal 2 (Frontend directory):
```bash
# Starts the Vite development server
npm run dev
```
The React app will typically run on `http://localhost:5173`. Open this URL in your browser.

## 7. Testing Steps
1. Open the frontend URL in your browser (e.g., `http://localhost:5173`).
2. Click **Get Started** or **Sign up**.
3. Create a new account with a valid email and password. (Check the password strength indicator!)
4. Once logged in, you will be redirected to the Dashboard.
5. Click **Add Password**.
6. Fill in the details (try using the "Generate Password" button).
7. Save it, and it will appear as a card.
8. Test the **Eye icon** (show/hide), **Copy icon** (copies to clipboard), **Edit**, and **Delete** functions.
9. Try the **Search bar** to filter by app name or category.
10. Click the **Logout** button on the sidebar to secure your session.

## 8. Common Errors & Fixes
- **Error: `ECONNREFUSED 127.0.0.1:27017`**
  - **Fix:** Your local MongoDB server is not running. Start the MongoDB service on your machine.
- **Error: `Cannot find module 'cors'` (or similar)**
  - **Fix:** You missed running `npm install` in the backend folder.
- **Error: Frontend shows Network Error or CORS error on login/signup**
  - **Fix:** Make sure your backend server is running on port 5000 (`http://localhost:5000`). If your backend is on a different port, update `frontend/src/services/api.js` `baseURL`.
- **Error: `jwt malformed`**
  - **Fix:** The token in your `localStorage` is invalid or expired. Clear your browser's local storage or simply log out and log back in.
