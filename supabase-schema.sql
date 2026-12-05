-- Supabase SQL Schema for Admin Panel
-- Run this script in the Supabase SQL Editor

-- 1. About Us Table
CREATE TABLE IF NOT EXISTS about_us (
  id integer PRIMARY KEY DEFAULT 1,
  content text NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insert default row
INSERT INTO about_us (id, content) VALUES (1, 'Welcome to our company.') ON CONFLICT (id) DO NOTHING;

-- 2. Services Table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Industries Table
CREATE TABLE IF NOT EXISTS industries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  image_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Machines Table
CREATE TABLE IF NOT EXISTS machines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  specification text,
  image_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  client_name text,
  description text,
  image_url text,
  completed_date date,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  feedback text NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  image_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Client Images Table
CREATE TABLE IF NOT EXISTS client_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  image_url text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. Blogs Table
CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  author text,
  published_date timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  cover_image text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. Responses Table
CREATE TABLE IF NOT EXISTS responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new' CHECK (status IN ('new', 'read', 'archived')),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up Row Level Security (RLS) - Example for a few tables, adapt as needed
-- Enable RLS for all tables
ALTER TABLE about_us ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE industries ENABLE ROW LEVEL SECURITY;
ALTER TABLE machines ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

-- Create policies for Admin access (Assuming the admin uses Supabase Auth)
-- We'll allow authenticated users (Admins) full access
CREATE POLICY "Admins can do everything" ON about_us FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON services FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON industries FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON machines FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON projects FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON testimonials FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON client_images FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON blogs FOR ALL TO authenticated USING (true);
CREATE POLICY "Admins can do everything" ON responses FOR ALL TO authenticated USING (true);

-- Allow public read access to most tables
CREATE POLICY "Public can read about_us" ON about_us FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read services" ON services FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read industries" ON industries FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read machines" ON machines FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read projects" ON projects FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read testimonials" ON testimonials FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read client_images" ON client_images FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read blogs" ON blogs FOR SELECT TO anon USING (true);
-- Responses might be write-only for public, read-only for admin
CREATE POLICY "Public can insert responses" ON responses FOR INSERT TO anon WITH CHECK (true);
