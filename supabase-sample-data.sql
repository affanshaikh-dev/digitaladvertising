-- Run this in your Supabase SQL Editor to populate sample content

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
