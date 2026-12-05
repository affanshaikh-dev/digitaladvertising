-- Run this in your Supabase SQL Editor to set up Storage Policies for your bucket

-- 1. Allow public read access (so your website can display the images)
CREATE POLICY "Public Access" 
ON storage.objects FOR SELECT 
TO public 
USING (bucket_id = 'public-images');

-- 2. Allow authenticated users (Admin) to upload images
CREATE POLICY "Allow authenticated uploads" 
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'public-images');

-- 3. Allow authenticated users (Admin) to update/overwrite images
CREATE POLICY "Allow authenticated updates" 
ON storage.objects FOR UPDATE 
TO authenticated 
USING (bucket_id = 'public-images');

-- 4. Allow authenticated users (Admin) to delete images
CREATE POLICY "Allow authenticated deletes" 
ON storage.objects FOR DELETE 
TO authenticated 
USING (bucket_id = 'public-images');
