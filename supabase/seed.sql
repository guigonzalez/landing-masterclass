-- =====================================================
-- Seed Data for Landing Page Content
-- Execute this SQL after creating the schema
-- =====================================================

-- Sample image URL (replace with your actual images)
-- Using a placeholder gradient image from Unsplash

-- Insert Hero Content
INSERT INTO hero_content (headline, subheadline, primary_button_text, secondary_button_text, image_url)
VALUES (
  'A bold headline',
  'Go ahead and say just a little more about what you do.',
  'Call to action',
  'Secondary',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60'
);

-- Insert Feature Cards (3 cards for FeaturesGrid)
INSERT INTO feature_cards (title, description, image_url, display_order) VALUES
(
  'A small card',
  'Call out a feature, benefit, or value of your site that can stand on its own.',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60',
  1
),
(
  'A little glimpse',
  'Call out a feature, benefit, or value of your site that can stand on its own.',
  'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&auto=format&fit=crop&q=60',
  2
),
(
  'A quick peek',
  'Call out a feature, benefit, or value of your site that can stand on its own.',
  'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=60',
  3
);

-- Insert Highlight Cards (mixed variants for HighlightsSection)
INSERT INTO highlight_cards (title, description, image_url, variant, display_order) VALUES
(
  'A tiny card',
  'Call out a feature, benefit, or value of your site that can stand on its own.',
  'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&auto=format&fit=crop&q=60',
  'small',
  1
),
(
  'A wider card',
  'This one stretches quite a bit. Hello, larger card! What do you have to say and share?',
  'https://images.unsplash.com/photo-1614851099175-e5b30eb6f696?w=800&auto=format&fit=crop&q=60',
  'wide',
  2
),
(
  'The longest card',
  'This one stretches quite a bit. That''s probably because it''s the most important one. Call out a feature, benefit, or value of your site that needs the most activity.',
  'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&auto=format&fit=crop&q=60',
  'full',
  3
);

-- Insert Featured Content (CTA Banner)
INSERT INTO featured_content (title, description, cta_text, image_url)
VALUES (
  'This outstanding object',
  'A description explains a little bit more.',
  'Call to action',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60'
);

-- Insert Footer Links
INSERT INTO footer_links (label, href, display_order) VALUES
('Features', '#features', 1),
('Learn more', '#learn-more', 2),
('Support', '#support', 3);
