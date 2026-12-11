import AppDownloadSection from "@/components/home/AppDownloadSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import DealsSection from "@/components/home/DealsSection";
import FeaturedFishSection from "@/components/home/FeaturedFishSection";
import HeroSection from "@/components/home/HeroSection";
import InfoStrip from "@/components/home/InfoStrip";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <InfoStrip />
      <DealsSection />
      <CategoriesSection />
      <FeaturedFishSection />
      <WhyChooseUsSection />
      <ReviewsCarousel />
      <AppDownloadSection />
    </>
  );
}
