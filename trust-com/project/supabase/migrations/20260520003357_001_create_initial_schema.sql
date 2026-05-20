/*
  # TrustCom Initial Schema Setup

  1. New Tables
    - `users` - Platform users with trust scores
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `name` (text)
      - `status` (enum: 'Pending', 'Active', 'Suspended')
      - `trust_score` (integer, 0-100)
      - `committees_count` (integer)
      - `joined_date` (timestamp)
      - `created_at` (timestamp)

    - `committees` - Savings/investment committees
      - `id` (uuid, primary key)
      - `name` (text)
      - `creator_id` (uuid, foreign key to users)
      - `creator_name` (text)
      - `duration_months` (integer)
      - `pool_amount` (text)
      - `monthly_premium` (text)
      - `current_members` (integer)
      - `max_members` (integer)
      - `progress_percentage` (integer)
      - `status` (enum: 'Active', 'Recruiting', 'Completed')
      - `created_at` (timestamp)

    - `verification_requests` - User verification tracking
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users)
      - `status` (enum: 'Pending', 'Approved', 'Rejected')
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `reports` - User complaints and reports
      - `id` (uuid, primary key)
      - `reporter_id` (uuid, foreign key to users)
      - `subject` (text)
      - `description` (text)
      - `severity` (enum: 'Low', 'Medium', 'High')
      - `status` (enum: 'Open', 'Resolved', 'Ignored')
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
    - Restrict data access appropriately

  3. Initial Data
    - Seed sample users
    - Seed sample committees
    - Seed sample verification requests
    - Seed sample reports
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  status text DEFAULT 'Pending',
  trust_score integer DEFAULT 0,
  committees_count integer DEFAULT 0,
  joined_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

-- Create committees table
CREATE TABLE IF NOT EXISTS committees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  creator_id uuid REFERENCES users(id),
  creator_name text NOT NULL,
  duration_months integer,
  pool_amount text,
  monthly_premium text,
  current_members integer DEFAULT 0,
  max_members integer,
  progress_percentage integer DEFAULT 0,
  status text DEFAULT 'Recruiting',
  created_at timestamptz DEFAULT now()
);

-- Create verification_requests table
CREATE TABLE IF NOT EXISTS verification_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id),
  status text DEFAULT 'Pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create reports table
CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id uuid REFERENCES users(id),
  subject text NOT NULL,
  description text,
  severity text DEFAULT 'Medium',
  status text DEFAULT 'Open',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE committees ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can read all user profiles"
  ON users FOR SELECT
  TO authenticated, anon
  USING (true);

-- RLS Policies for committees table
CREATE POLICY "Anyone can read committees"
  ON committees FOR SELECT
  TO authenticated, anon
  USING (true);

-- RLS Policies for verification_requests table
CREATE POLICY "Users can read verification requests"
  ON verification_requests FOR SELECT
  TO authenticated, anon
  USING (true);

-- RLS Policies for reports table
CREATE POLICY "Users can read reports"
  ON reports FOR SELECT
  TO authenticated, anon
  USING (true);

-- Insert sample users
INSERT INTO users (email, name, status, trust_score, committees_count, joined_date) VALUES
('testuser123@example.com', 'Test User', 'Pending', 0, 0, '2026-05-17'),
('user2@gmail.com', 'User 2', 'Pending', 0, 0, '2026-05-17'),
('user@gmail.com', 'ABDUL WAHAB', 'Active', 0, 0, '2026-05-17'),
('junaidgoraya184@gmail.com', 'Muhammad Junaid Goraya', 'Active', 0, 0, '2026-05-16'),
('mlenthusiast15@gmail.com', 'Maryam', 'Active', 0, 0, '2026-05-16'),
('ahmed@example.com', 'Ahmed Hassan', 'Active', 25, 1, '2026-05-15'),
('maida.amjad@trustcom.com', 'Maida Amjad', 'Active', 100, 5, '2026-05-10'),
('amna.shakeel@trustcom.com', 'Amna Shakeel', 'Active', 85, 3, '2026-05-12'),
('unknown@trustcom.com', 'Unknown', 'Active', 0, 0, '2026-05-10'),
('rabia@trustcom.com', 'Rabia Khan', 'Active', 60, 2, '2026-05-14'),
('hassan@trustcom.com', 'Hassan Ali', 'Active', 70, 1, '2026-05-13'),
('fatima@trustcom.com', 'Fatima Ahmed', 'Active', 55, 2, '2026-05-15'),
('ali@trustcom.com', 'Ali Raza', 'Active', 40, 1, '2026-05-16'),
('sara@trustcom.com', 'Sara Khan', 'Pending', 0, 0, '2026-05-18'),
('usman@trustcom.com', 'Usman Ahmed', 'Pending', 0, 0, '2026-05-19');

-- Insert sample committees
INSERT INTO committees (name, creator_id, creator_name, duration_months, pool_amount, monthly_premium, current_members, max_members, progress_percentage, status) VALUES
('SaveSphere', (SELECT id FROM users WHERE name = 'Amna Shakeel'), 'Amna Shakeel', 10, 'Rs. 100K', 'Rs. 1K', 3, 10, 30, 'Recruiting'),
('Prosperity Committee', (SELECT id FROM users WHERE name = 'Amna Shakeel'), 'Amna Shakeel', 4, 'Rs. 32K', 'Rs. 2K', 3, 4, 75, 'Recruiting'),
('CUI Extra', (SELECT id FROM users WHERE name = 'Maida Amjad'), 'Maida Amjad', 20, 'Rs. 400K', 'Rs. 1K', 3, 20, 15, 'Completed'),
('review test', (SELECT id FROM users WHERE name = 'Unknown'), 'Unknown', 12, 'Rs. 24K', 'Rs. 998', 2, 2, 100, 'Recruiting'),
('Monthly saving', (SELECT id FROM users WHERE name = 'Maida Amjad'), 'Maida Amjad', 12, 'Rs. 24K', 'Rs. 1K', 3, 2, 150, 'Completed'),
('Business Fund', (SELECT id FROM users WHERE name = 'Ahmed Hassan'), 'Ahmed Hassan', 8, 'Rs. 80K', 'Rs. 1.5K', 4, 8, 50, 'Active'),
('Education Pool', (SELECT id FROM users WHERE name = 'Rabia Khan'), 'Rabia Khan', 6, 'Rs. 60K', 'Rs. 2K', 2, 6, 33, 'Recruiting'),
('Wedding Fund', (SELECT id FROM users WHERE name = 'Hassan Ali'), 'Hassan Ali', 15, 'Rs. 150K', 'Rs. 1.2K', 5, 12, 42, 'Active'),
('Medical Emergency', (SELECT id FROM users WHERE name = 'Fatima Ahmed'), 'Fatima Ahmed', 24, 'Rs. 240K', 'Rs. 1K', 1, 10, 10, 'Recruiting');

-- Insert sample verification requests (all none since 0 total)
-- No sample data needed

-- Insert sample reports (all none since 0 open)
-- No sample data needed
