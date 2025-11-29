-- =====================================================
-- Landing Page Content Database Schema
-- Execute this SQL in your Supabase SQL Editor
-- =====================================================

-- Create table for hero section content
CREATE TABLE IF NOT EXISTS hero_content (
  id SERIAL PRIMARY KEY,
  headline VARCHAR(255) NOT NULL,
  subheadline TEXT NOT NULL,
  primary_button_text VARCHAR(100) NOT NULL,
  secondary_button_text VARCHAR(100) NOT NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for feature cards (FeaturesGrid - 3 equal cards)
CREATE TABLE IF NOT EXISTS feature_cards (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for highlight cards (HighlightsSection - mixed variants)
CREATE TABLE IF NOT EXISTS highlight_cards (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  variant VARCHAR(20) DEFAULT 'small' CHECK (variant IN ('default', 'small', 'wide', 'full')),
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for featured card (CTA Banner)
CREATE TABLE IF NOT EXISTS featured_content (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  cta_text VARCHAR(100) NOT NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for footer links
CREATE TABLE IF NOT EXISTS footer_links (
  id SERIAL PRIMARY KEY,
  label VARCHAR(100) NOT NULL,
  href TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- Enable Row Level Security (RLS)
-- =====================================================

ALTER TABLE hero_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE feature_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE highlight_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE featured_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE footer_links ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read access
CREATE POLICY "Allow public read access" ON hero_content FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON feature_cards FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON highlight_cards FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON featured_content FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON footer_links FOR SELECT USING (true);
