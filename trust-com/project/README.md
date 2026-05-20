# TrustCom Admin Dashboard

A comprehensive, production-ready Admin Dashboard for the TrustCom Committee Management & Trust Platform built with React 18, Vite, Tailwind CSS, and integrated with Supabase PostgreSQL database.

## Features

### Dashboard Views (5 Complete Pages)

1. **Overview Tab** - System Overview
   - Real-time KPI metrics from Supabase
   - Recent users list with trust scores
   - Dynamic data fetching from database
   - Open reports section

2. **Users Tab** - User Management
   - Search and filter users (All, Active, Suspended, Pending)
   - User table with live database integration
   - Trust scores with progress bars
   - Status badges and action buttons

3. **Committees Tab** - Committee Management
   - View all committees with status tracking
   - Filter by committee status (All, Active, Recruiting, Completed)
   - Search by committee name or creator
   - Detailed table with real database data
   - Progress tracking and member counts

4. **Verification Tab** - Verification Requests
   - Track verification requests from database
   - Filter by verification status
   - Real-time data updates

5. **Reports Tab** - Reports & Complaints
   - View all reported issues
   - Dual filtering by status and severity
   - Download reports functionality

### Database Integration
- Supabase PostgreSQL backend
- 4 main tables: users, committees, verification_requests, reports
- Real-time data fetching
- Row Level Security (RLS) enabled
- Pre-populated with sample data

## Design

- **Color Scheme**:
  - Navy Blue Sidebar: #0F172A
  - Light Grey Background: #F8FAFC
  - Accent Blue: #2563EB

- **Components**: Clean, modern UI with:
  - KPI metric cards with progress indicators
  - Interactive data tables with live data
  - Search and filter functionality
  - Status badges (color-coded)
  - Action buttons
  - Responsive design

## Quick Start

### Prerequisites
- Node.js 16+
- npm 7+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory (~387 KB JS, ~13 KB CSS).

## Project Structure

```
project/
├── src/
│   ├── pages/
│   │   ├── Overview.jsx        - Dashboard with KPI metrics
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
├── SETUP.md                    - Detailed setup guide
└── README.md                   - This file
```

## Database Schema

### Tables
- **users** - Platform users with trust scores
- **committees** - Savings/investment committees
- **verification_requests** - User verification tracking
- **reports** - User complaints and reports

See `SETUP.md` for detailed schema documentation.

## Technologies

- **Frontend**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Icons**: Lucide React 0.294.0
- **Database**: Supabase (PostgreSQL)
- **Backend Client**: @supabase/supabase-js 2.38.4

## Environment Variables

The `.env` file contains Supabase credentials (already configured):
```
VITE_SUPABASE_URL=https://...
VITE_SUPABASE_ANON_KEY=...
```

## Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Import repository to Vercel
3. Vercel auto-detects Vite configuration
4. Deploy!

### Deploy to Netlify
1. Build: `npm run build`
2. Drag `dist/` folder to Netlify
3. Done!

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Production build: ~387 KB JavaScript + ~13 KB CSS
- Gzip compressed: ~106 KB JavaScript + ~3.3 KB CSS
- Hot Module Replacement (HMR) during development
- Optimized database queries

## Troubleshooting

**Data not loading?**
- Check browser console for errors
- Verify Supabase connection
- Ensure RLS policies allow data access

**Build errors?**
- Run `npm install` again
- Clear `node_modules` and reinstall
- Verify Node version is 16+

See `SETUP.md` for more detailed troubleshooting.

## License

MIT - Free for personal and commercial use

## Documentation

- Detailed Setup: See `SETUP.md`
- Supabase Docs: https://supabase.com/docs
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
