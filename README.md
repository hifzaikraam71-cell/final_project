# TrustCom Admin Portal

A modern full-stack Committee Management Admin Dashboard built with React.js, Tailwind CSS, Node.js, Express, and MongoDB.

## Features
- Dark professional sidebar design
- Dashboard Analytics
- User Management
- Committee Management
- Real-time Statistics Cards
- Fully responsive layout

## Technology Stack
- **Frontend**: React.js (Vite), Tailwind CSS, React Router, Lucide React Icons
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs

---

## 1. Installation Commands
To install the project dependencies, open two terminals in VS Code.

**Terminal 1 (Backend)**:
```bash
cd server
npm install
```

**Terminal 2 (Frontend)**:
```bash
cd client
npm install
```

## 2. Environment Variables (.env)
Create a `.env` file in the `server` directory and add your MongoDB connection string and JWT secret:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/trustcom
JWT_SECRET=supersecretkey_change_in_production
```

## 3. MongoDB Connection Setup
Ensure MongoDB is installed and running locally on port 27017, or replace `MONGO_URI` with your MongoDB Atlas connection string. The server uses Mongoose to connect automatically when started.

## 4. Run Commands
To run the application, use the following commands in their respective terminals.

**Terminal 1 (Backend)**:
```bash
cd server
npm run dev
# or: node server.js
```

**Terminal 2 (Frontend)**:
```bash
cd client
npm run dev
```

## 5. View the App
Open your browser and navigate to `http://localhost:5173` (or the port Vite provides) to view the Admin Dashboard.
