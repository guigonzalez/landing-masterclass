import { supabase } from './supabase';
import type {
  HeroContent,
  FeatureCard,
  HighlightCard,
  FeaturedContent,
  FooterLink
} from './supabase';

export async function getHeroContent(): Promise<HeroContent | null> {
  const { data, error } = await supabase
    .from('hero_content')
    .select('*')
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Error fetching hero content:', error);
    return null;
  }

  return data;
}

export async function getFeatureCards(): Promise<FeatureCard[]> {
  const { data, error } = await supabase
    .from('feature_cards')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching feature cards:', error);
    return [];
  }

  return data || [];
}

export async function getHighlightCards(): Promise<HighlightCard[]> {
  const { data, error } = await supabase
    .from('highlight_cards')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching highlight cards:', error);
    return [];
  }

  return data || [];
}

export async function getFeaturedContent(): Promise<FeaturedContent | null> {
  const { data, error } = await supabase
    .from('featured_content')
    .select('*')
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Error fetching featured content:', error);
    return null;
  }

  return data;
}

export async function getFooterLinks(): Promise<FooterLink[]> {
  const { data, error } = await supabase
    .from('footer_links')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching footer links:', error);
    return [];
  }

  return data || [];
}

// Fetch all landing page content at once
export async function getLandingPageContent() {
  const [heroContent, featureCards, highlightCards, featuredContent, footerLinks] =
    await Promise.all([
      getHeroContent(),
      getFeatureCards(),
      getHighlightCards(),
      getFeaturedContent(),
      getFooterLinks(),
    ]);

  return {
    heroContent,
    featureCards,
    highlightCards,
    featuredContent,
    footerLinks,
  };
}
