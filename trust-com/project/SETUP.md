# TrustCom Admin Dashboard - Setup Guide

## Overview

Complete admin dashboard for TrustCom Committee Management & Trust Platform with real Supabase database integration.

## What's Included

### 5 Dashboard Views
1. **Overview** - System metrics, KPI cards, recent users
2. **Users** - User management with search & filters
3. **Committees** - Committee management with advanced filters
4. **Verification** - Verification request tracking
5. **Reports** - Reports & complaints management

### Database
- Supabase PostgreSQL database
- 4 main tables: users, committees, verification_requests, reports
- Row Level Security (RLS) enabled
- Pre-populated with sample data

### Features
- Real-time data from Supabase
- Dynamic admin profile (fetches from database)
- Search & filter functionality
- Status badges & progress tracking
- Professional UI with Tailwind CSS
- Fully responsive design

## Getting Started

### Prerequisites
- Node.js 16+ and npm 7+
- Supabase account (provided in .env)

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Open browser**
```
http://localhost:5173
```

## Environment Variables

The `.env` file contains:
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key

These are already configured!

## Database Schema

### users table
- `id` - UUID primary key
- `email` - User email (unique)
- `name` - User name
- `status` - 'Pending', 'Active', or 'Suspended'
- `trust_score` - 0-100 integer
- `committees_count` - Number of committees
- `joined_date` - Registration date
- `created_at` - Timestamp

### committees table
- `id` - UUID primary key
- `name` - Committee name
- `creator_id` - Reference to users table
- `creator_name` - Creator's name
- `duration_months` - Duration in months
- `pool_amount` - Total pool amount (e.g., "Rs. 100K")
- `monthly_premium` - Monthly contribution amount
- `current_members` - Current member count
- `max_members` - Maximum members allowed
- `progress_percentage` - 0-100 progress
- `status` - 'Active', 'Recruiting', or 'Completed'
- `created_at` - Timestamp

### verification_requests table
- `id` - UUID primary key
- `user_id` - Reference to users
- `status` - 'Pending', 'Approved', or 'Rejected'
- `created_at` - Request date
- `updated_at` - Last update

### reports table
- `id` - UUID primary key
- `reporter_id` - Reference to users
- `subject` - Report subject
- `description` - Report description
- `severity` - 'Low', 'Medium', or 'High'
- `status` - 'Open', 'Resolved', or 'Ignored'
- `created_at` - Report date
- `updated_at` - Last update

## Project Structure

```
project/
├── src/
│   ├── pages/
│   │   ├── Overview.jsx        - Dashboard overview
│   │   ├── Users.jsx           - User management
│   │   ├── Committees.jsx      - Committee management
│   │   ├── Verification.jsx    - Verification requests
│   │   └── Reports.jsx         - Reports & complaints
│   ├── App.jsx                 - Main app with routing
│   ├── supabaseClient.js       - Supabase configuration
│   ├── main.jsx                - React entry point
│   └── index.css               - Global styles
├── index.html                  - HTML template
├── package.json                - Dependencies
├── vite.config.js              - Vite configuration
├── tailwind.config.js          - Tailwind configuration
└── README.md                   - Documentation
```

## Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'navy': '#0F172A',           // Sidebar
  'light-bg': '#F8FAFC',       // Background
  'accent': '#2563EB',         // Accents
}
```

### Add New Users to Database

```javascript
const { data, error } = await supabase
  .from('users')
  .insert([
    {
      email: 'user@example.com',
      name: 'New User',
      status: 'Active',
      trust_score: 50,
      committees_count: 2,
      joined_date: new Date()
    }
  ])
```

### Fetch Real-time Data

All pages use Supabase client to fetch live data:
```javascript
import { supabase } from '../supabaseClient'

// Fetch users
const { data } = await supabase
  .from('users')
  .select('*')

// Fetch committees
const { data } = await supabase
  .from('committees')
  .select('*')
```

## Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized files.

### Deploy to Vercel
1. Push code to GitHub
2. Import repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Deploy to Netlify
1. Build: `npm run build`
2. Drag `dist/` folder to Netlify
3. Deploy!

## Troubleshooting

### Data Not Loading
- Check Supabase connection in browser console
- Verify `.env` variables are set
- Ensure RLS policies allow data access

### Build Errors
- Run `npm install` again
- Clear `node_modules` and reinstall
- Check Node version (16+ required)

### Port Already in Use
- Vite will automatically use next available port
- Or specify custom port: `npm run dev -- --port 3000`

## Support

- Supabase Docs: https://supabase.com/docs
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com

## Performance

- Production build: ~387 KB JS, ~13 KB CSS
- Gzip compressed: ~106 KB JS, ~3.3 KB CSS
- Fast HMR (Hot Module Replacement) during development
- Optimized database queries with Supabase

## Tech Stack

- **Frontend**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Icons**: Lucide React 0.294.0
- **Database**: Supabase (PostgreSQL)
- **Backend**: Supabase JavaScript Client

## License

MIT - Free for personal and commercial use
