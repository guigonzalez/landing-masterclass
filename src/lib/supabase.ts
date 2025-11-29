import { createClient } from '@supabase/supabase-js';
import { Database } from './database.types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Type exports for convenience
export type HeroContent = Database['public']['Tables']['hero_content']['Row'];
export type FeatureCard = Database['public']['Tables']['feature_cards']['Row'];
export type HighlightCard = Database['public']['Tables']['highlight_cards']['Row'];
export type FeaturedContent = Database['public']['Tables']['featured_content']['Row'];
export type FooterLink = Database['public']['Tables']['footer_links']['Row'];
