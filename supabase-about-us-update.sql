-- Supabase SQL Schema v2 (Update About Us)
-- Run this script in your Supabase SQL Editor

-- 1. Drop the old about_us table
DROP TABLE IF EXISTS about_us;

-- 2. Create the new about_us table with all specific fields
CREATE TABLE about_us (
  id integer PRIMARY KEY DEFAULT 1,
  
  -- Header Section
  header_label text DEFAULT 'OUR STORY',
  header_title text DEFAULT 'Printing ideas into reality.',
  header_description text DEFAULT 'Global Advertising provides complete printing and advertising solutions for businesses, organizations, events and brands. From high-quality digital printing to large outdoor campaigns, we combine technology, precision and creative execution to deliver work that gets noticed.',
  
  -- Main Image
  main_image_url text DEFAULT 'https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=1200',
  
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

-- 3. Insert the default row
INSERT INTO about_us (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 4. Set up Row Level Security for the new table
ALTER TABLE about_us ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can do everything" ON about_us FOR ALL TO authenticated USING (true);
CREATE POLICY "Public can read about_us" ON about_us FOR SELECT TO anon USING (true);
