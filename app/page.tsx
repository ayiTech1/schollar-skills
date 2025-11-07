import Header from '@/components/header';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import ServicesGrid from '@/components/services-grid';
import FeaturesSection from '@/components/features-section';
import StatsSection from '@/components/stats-section';
import CTASection from '@/components/cta-section';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesGrid />
        <FeaturesSection />
        <StatsSection />
        <CTASection />  
      </main>
      <Footer /> 
    </>
  );
}