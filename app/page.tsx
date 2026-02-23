import { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import CuratedEscapes from '@/components/sections/Curatedescaps';
import FeaturedHotels from '@/components/sections/Featuredhotels';
import ExploreFlightSection from '@/components/sections/ExploreFlightSection';
import WhychooseSection from '@/components/sections/WhychooseSection';

export const metadata: Metadata = {
  title: 'GoodWeeks Luxury - Premium Travel Experiences',
  description: 'Discover luxury hotels and seamless flight booking with curated travel experiences.',
};

const HomePage = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <HeroSection />
      <CuratedEscapes />
      <FeaturedHotels />
      <ExploreFlightSection />
      <WhychooseSection />
    </div>
  );
}

export default HomePage;