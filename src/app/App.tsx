import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturesSection } from './components/FeaturesSection';
import { CountriesSection } from './components/CountriesSection';
import { ClientsSection } from './components/ClientsSection';
import { GallerySection } from './components/GallerySection';
import { FounderSection } from './components/FounderSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function AppContent() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-[#111111] text-white" dir={language === 'ar' ? 'rtl' : 'ltr'} style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
      <Navbar />
      <HeroSection />
      <div id="about">
        <AboutSection />
      </div>
      <div id="services">
        <ServicesSection />
      </div>
      <div id="features">
        <FeaturesSection />
      </div>
      <div id="countries">
        <CountriesSection />
      </div>
      <div id="clients">
        <ClientsSection />
      </div>
      <div id="gallery">
        <GallerySection />
      </div>
      <div id="founder">
        <FounderSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}