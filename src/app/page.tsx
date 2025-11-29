import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { HighlightsSection } from '@/components/HighlightsSection';
import { FeaturedCard } from '@/components/FeaturedCard';
import { Footer } from '@/components/Footer';
import { getLandingPageContent } from '@/lib/queries';
import { CardVariant } from '@/components/Card';

// Fallback data for when Supabase is not configured
const placeholderImage = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60';

const fallbackData = {
  heroContent: {
    headline: 'A bold headline',
    subheadline: 'Go ahead and say just a little more about what you do.',
    primary_button_text: 'Call to action',
    secondary_button_text: 'Secondary',
    image_url: placeholderImage,
  },
  featureCards: [
    { title: 'A small card', description: 'Call out a feature, benefit, or value of your site that can stand on its own.', image_url: placeholderImage },
    { title: 'A little glimpse', description: 'Call out a feature, benefit, or value of your site that can stand on its own.', image_url: placeholderImage },
    { title: 'A quick peek', description: 'Call out a feature, benefit, or value of your site that can stand on its own.', image_url: placeholderImage },
  ],
  highlightCards: [
    { title: 'A tiny card', description: 'Call out a feature, benefit, or value of your site that can stand on its own.', image_url: placeholderImage, variant: 'small' as CardVariant },
    { title: 'A wider card', description: 'This one stretches quite a bit. Hello, larger card! What do you have to say and share?', image_url: placeholderImage, variant: 'wide' as CardVariant },
    { title: 'The longest card', description: "This one stretches quite a bit. That's probably because it's the most important one. Call out a feature, benefit, or value of your site that needs the most activity.", image_url: placeholderImage, variant: 'full' as CardVariant },
  ],
  featuredContent: {
    title: 'This outstanding object',
    description: 'A description explains a little bit more.',
    cta_text: 'Call to action',
    image_url: placeholderImage,
  },
  footerLinks: [
    { label: 'Features' },
    { label: 'Learn more' },
    { label: 'Support' },
  ],
};

export default async function Home() {
  // Try to fetch from Supabase, fall back to static data if not configured
  let data = fallbackData;

  try {
    const supabaseData = await getLandingPageContent();

    // Only use Supabase data if we got valid results
    if (supabaseData.heroContent) {
      data = {
        heroContent: supabaseData.heroContent,
        featureCards: supabaseData.featureCards.length > 0 ? supabaseData.featureCards : fallbackData.featureCards,
        highlightCards: supabaseData.highlightCards.length > 0 ? supabaseData.highlightCards : fallbackData.highlightCards,
        featuredContent: supabaseData.featuredContent || fallbackData.featuredContent,
        footerLinks: supabaseData.footerLinks.length > 0 ? supabaseData.footerLinks : fallbackData.footerLinks,
      };
    }
  } catch (error) {
    console.log('Using fallback data - Supabase not configured or unavailable');
  }

  return (
    <div className="bg-background flex flex-col items-center relative w-full min-h-screen">
      <Header />
      <HeroSection
        headline={data.heroContent.headline}
        subheadline={data.heroContent.subheadline}
        primaryButtonText={data.heroContent.primary_button_text}
        secondaryButtonText={data.heroContent.secondary_button_text}
        imageUrl={data.heroContent.image_url || placeholderImage}
      />
      <FeaturesGrid
        features={data.featureCards.map((card) => ({
          title: card.title,
          description: card.description,
          imageUrl: card.image_url || placeholderImage,
        }))}
      />
      <HighlightsSection
        highlights={data.highlightCards.map((card) => ({
          title: card.title,
          description: card.description,
          imageUrl: card.image_url || placeholderImage,
          variant: card.variant as CardVariant,
        }))}
      />
      <FeaturedCard
        title={data.featuredContent.title}
        description={data.featuredContent.description}
        ctaText={data.featuredContent.cta_text}
        imageUrl={data.featuredContent.image_url || placeholderImage}
      />
      <Footer
        companyName="LOGO"
        links={data.footerLinks.map((link) => ({ label: link.label }))}
      />
    </div>
  );
}
