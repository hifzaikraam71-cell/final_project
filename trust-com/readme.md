# TrustCom Admin Portal

Premium fintech SaaS admin dashboard for committee and savings group management.

**Super Administrator:** Hifza

## Tech Stack

| Layer    | Technologies                                      |
| -------- | ------------------------------------------------- |
| Frontend | React, Vite, Tailwind CSS, React Router, Axios    |
| Backend  | Node.js, Express, MongoDB, Mongoose, JWT, bcrypt  |

## Project Structure

```
trustcom-admin/
├── client/          # React + Vite frontend
└── server/          # Express API + MongoDB
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB](https://www.mongodb.com/) running locally or MongoDB Atlas URI

## Quick Start

### 1. MongoDB

Start MongoDB locally (default port `27017`) or update `MONGODB_URI` in `server/.env`.

### 2. Backend

```bash
cd server
npm install
cp .env.example .env   # edit if needed
npm run dev
```

API runs at **http://localhost:5000**

### 3. Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

App runs at **http://localhost:5173**

### 4. Create Admin Account

1. Open http://localhost:5173/register
2. Register with name **Hifza** and your email/password
3. Sign in at http://localhost:5173/login

## VS Code Setup

1. Open folder: `web final` (root containing `client` and `server`)
2. Recommended extensions:
   - **ES7+ React/Redux/React-Native snippets**
   - **Tailwind CSS IntelliSense**
   - **ESLint**
   - **MongoDB for VS Code** (optional)
3. Run two terminals:
   - Terminal 1: `cd server && npm run dev`
   - Terminal 2: `cd client && npm run dev`

## Environment Variables

### server/.env

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/trustcom_admin
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### client/.env

```env
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint              | Auth | Description        |
| ------ | --------------------- | ---- | ------------------ |
| POST   | /api/auth/register    | No   | Register admin     |
| POST   | /api/auth/login       | No   | Login admin        |
| GET    | /api/auth/me          | Yes  | Current admin      |
| GET    | /api/dashboard        | Yes  | Dashboard data     |
| GET    | /api/members          | Yes  | Members list       |
| GET    | /api/savings-groups   | Yes  | Savings groups     |
| GET    | /api/verification     | Yes  | Verification stats |
| GET    | /api/complaints       | Yes  | Complaints stats   |
| GET    | /api/analytics        | Yes  | Analytics data     |

## Features

- Dark navy sidebar (#0f172a) with Hifza admin profile
- Dashboard with stats, tables, notifications, analytics bars
- Members, Savings Groups, Verification, Complaints, Analytics, Settings
- JWT authentication with protected routes
- Responsive layout (desktop / tablet / mobile)
- Placeholder API data (unique to TrustCom)

## Build for Production

```bash
cd client && npm run build
cd server && npm start
```

Serve `client/dist` via any static host; point `VITE_API_URL` to your production API.

---

© TrustCom Admin Portal — Committee & Savings Management
