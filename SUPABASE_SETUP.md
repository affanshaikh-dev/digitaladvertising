# Supabase Setup Guide

Run the SQL blocks below in your **Supabase Dashboard → SQL Editor** in order.

---

## 1. Database Schema & Row Level Security (RLS)

Creates all required tables (`about_us`, `services`, `industries`, `machines`, `projects`, `testimonials`, `client_images`, `blogs`, `responses`), inserts the default `about_us` row, and enables Row Level Security.

```sql
-- 1. About Us Table (v2 schema)
CREATE TABLE IF NOT EXISTS about_us (
  id integer PRIMARY KEY DEFAULT 1,

  -- Header Section
  header_label text DEFAULT 'OUR STORY',
  header_title text DEFAULT 'Printing ideas into reality.',
  header_description text DEFAULT 'Global Advertising provides complete printing and advertising solutions for businesses, organizations, events and brands. From high-quality digital printing to large outdoor campaigns, we combine technology, precision and creative execution to deliver work that gets noticed.',

  -- Main Image
  main_image_url text DEFAULT '/images/hero-showcase.jpg',

  -- Mission Section
  mission_title text DEFAULT 'Our Mission',
  mission_p1 text DEFAULT 'We exist to help brands make a powerful physical impression. In an increasingly digital world, we believe that high-quality, tangible advertising materials still hold unmatched power to capture attention and communicate value.',
  mission_p2 text DEFAULT 'Our goal is to provide end-to-end solutions—from the first conceptual design to final installation—ensuring our clients never have to compromise on quality or speed.',

  -- Approach Section
  approach_title text DEFAULT 'Our Approach',
  approach_step1_title text DEFAULT 'Consultation',
  approach_step1_desc text DEFAULT 'We understand your brand requirements, audience, and campaign goals before suggesting materials.',
  approach_step2_title text DEFAULT 'Production',
  approach_step2_desc text DEFAULT 'Using state-of-the-art machinery, we print with exact color matching and precision.',
  approach_step3_title text DEFAULT 'Execution',
  approach_step3_desc text DEFAULT 'We handle finishing, mounting, and installation to ensure your project is ready for the world.',

  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

INSERT INTO about_us (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 2. Services Table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon_name text,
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

-- Enable Row Level Security (RLS)
ALTER TABLE about_us ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE industries ENABLE ROW LEVEL SECURITY;
ALTER TABLE machines ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

-- Admin (authenticated) full access policies
DROP POLICY IF EXISTS "Admins can do everything" ON about_us;
CREATE POLICY "Admins can do everything" ON about_us FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON services;
CREATE POLICY "Admins can do everything" ON services FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON industries;
CREATE POLICY "Admins can do everything" ON industries FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON machines;
CREATE POLICY "Admins can do everything" ON machines FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON projects;
CREATE POLICY "Admins can do everything" ON projects FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON testimonials;
CREATE POLICY "Admins can do everything" ON testimonials FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON client_images;
CREATE POLICY "Admins can do everything" ON client_images FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON blogs;
CREATE POLICY "Admins can do everything" ON blogs FOR ALL TO authenticated USING (true);
DROP POLICY IF EXISTS "Admins can do everything" ON responses;
CREATE POLICY "Admins can do everything" ON responses FOR ALL TO authenticated USING (true);

-- Public (anon) read access
DROP POLICY IF EXISTS "Public can read about_us" ON about_us;
CREATE POLICY "Public can read about_us" ON about_us FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "Public can read services" ON services;
CREATE POLICY "Public can read services" ON services FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "Public can read industries" ON industries;
CREATE POLICY "Public can read industries" ON industries FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "Public can read machines" ON machines;
CREATE POLICY "Public can read machines" ON machines FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "Public can read projects" ON projects;
CREATE POLICY "Public can read projects" ON projects FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "Public can read testimonials" ON testimonials;
CREATE POLICY "Public can read testimonials" ON testimonials FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "Public can read client_images" ON client_images;
CREATE POLICY "Public can read client_images" ON client_images FOR SELECT TO anon USING (true);
DROP POLICY IF EXISTS "Public can read blogs" ON blogs;
CREATE POLICY "Public can read blogs" ON blogs FOR SELECT TO anon USING (true);

-- Public (anon) can submit contact/quote responses
DROP POLICY IF EXISTS "Public can insert responses" ON responses;
CREATE POLICY "Public can insert responses" ON responses FOR INSERT TO anon WITH CHECK (true);
```

---

## 2. Storage Bucket & Policies

First create a **public** storage bucket named `public-images` in **Supabase Dashboard → Storage** (if it does not already exist), then run:

```sql
-- 1. Allow public read access (so your website can display the images)
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'public-images');

-- 2. Allow authenticated users (Admin) to upload images
DROP POLICY IF EXISTS "Allow authenticated uploads" ON storage.objects;
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'public-images');

-- 3. Allow authenticated users (Admin) to update/overwrite images
DROP POLICY IF EXISTS "Allow authenticated updates" ON storage.objects;
CREATE POLICY "Allow authenticated updates"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'public-images');

-- 4. Allow authenticated users (Admin) to delete images
DROP POLICY IF EXISTS "Allow authenticated deletes" ON storage.objects;
CREATE POLICY "Allow authenticated deletes"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'public-images');
```

---

## 3. Sample Seed Data (Optional)

Run this to populate sample content for testing:

```sql
-- 1. Services
INSERT INTO services (title, description, icon_name) VALUES
('Large Format Printing', 'High-quality banners, billboards, and building wraps that demand attention from afar.', 'Printer'),
('Vehicle Branding', 'Transform your fleet into moving billboards with our premium vinyl wraps and decals.', 'Car'),
('Signage Solutions', 'Custom LED signs, 3D channel letters, and wayfinding signage for your physical locations.', 'Signpost'),
('Corporate Gifting', 'Branded apparel, mugs, pens, and premium corporate gifts to leave a lasting impression.', 'Gift')
ON CONFLICT DO NOTHING;

-- 2. Industries
INSERT INTO industries (name, description, image_url) VALUES
('Retail & Commerce', 'Engage shoppers with stunning point-of-sale displays and window graphics.', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80'),
('Real Estate', 'Project site hoardings, floor plans, and property signage to sell your vision.', 'https://images.unsplash.com/photo-1560518883-ce09059eeefa?w=800&q=80'),
('Events & Exhibitions', 'Backdrops, pull-up banners, and immersive booth designs that steal the show.', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80')
ON CONFLICT DO NOTHING;

-- 3. Machines
INSERT INTO machines (name, specification, image_url) VALUES
('HP Latex 3600', 'Industrial-scale printing at 1200 dpi with eco-friendly water-based inks.', 'https://images.unsplash.com/photo-1593006283733-4df8bf9920b7?w=800&q=80'),
('Epson SureColor V7000', 'UV flatbed printer for rigid materials up to 80mm thick, including wood and metal.', 'https://images.unsplash.com/photo-1563212889-1384e565983e?w=800&q=80')
ON CONFLICT DO NOTHING;

-- 4. Projects
INSERT INTO projects (title, client_name, description, image_url) VALUES
('City Mall Rebranding', 'City Center Mall', 'Complete overhaul of interior and exterior signage, including a 50ft LED facade.', 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=800&q=80'),
('Fleet Graphics Wrap', 'Swift Delivery Co.', 'Branded wrapping for a fleet of 50 delivery vans using highly durable 3M vinyl.', 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800&q=80')
ON CONFLICT DO NOTHING;

-- 5. Testimonials
INSERT INTO testimonials (client_name, feedback, rating, image_url) VALUES
('Sarah Jenkins', 'Global Advertising completely transformed our storefront. The quality of the 3D lettering is incredible, and the installation team was highly professional.', 5, '/images/avatar-placeholder.svg'),
('David Chen', 'We needed 10,000 brochures printed overnight for a last-minute conference. They delivered on time without compromising a single ounce of quality.', 5, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80')
ON CONFLICT DO NOTHING;

-- 6. Client Images
INSERT INTO client_images (name, image_url) VALUES
('TechCorp Logo', 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'),
('Foodies Logo', 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg')
ON CONFLICT DO NOTHING;

-- 7. Blogs
INSERT INTO blogs (title, content, author, cover_image) VALUES
('The Future of Sustainable Printing', '<p>As environmental concerns grow, the printing industry is shifting towards eco-friendly solutions. HP Latex inks and biodegradable vinyls are leading the charge in sustainable advertising...</p>', 'Admin', 'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&q=80'),
('How to Design an Effective Billboard', '<p>You have three seconds to grab a drivers attention. Discover the key principles of outdoor advertising: contrast, typography size, and keeping your message under seven words...</p>', 'Admin', 'https://images.unsplash.com/photo-1550985543-f47f38aeea53?w=800&q=80')
ON CONFLICT DO NOTHING;
```

---

## 4. Upgrading `about_us` from v1 to v2 (Only if you already had the old `about_us` table)

If you previously created the minimal v1 `about_us (id, content, updated_at)` table, run:

```sql
DROP TABLE IF EXISTS about_us;
-- Then re-run the Section 1 `about_us` CREATE TABLE, INSERT, and POLICY statements above.
```
