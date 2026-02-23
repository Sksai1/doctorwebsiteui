import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import IntegrationSection from "@/components/IntegrationSection";
import ReviewsSection from "@/components/ReviewsSection";
import ScrollBanner from "@/components/ScrollBanner";
import WhySection from "@/components/WhySection";
import NotificationsShowcase from "@/components/NotificationsShowcase";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ScrollBanner />
      <FeaturesSection />
      <IntegrationSection />
      <ReviewsSection />
      <WhySection />
      <NotificationsShowcase />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
