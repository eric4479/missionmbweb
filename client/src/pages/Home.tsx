import { Helmet } from "react-helmet";
import { useEffect } from "react";
import HeroBanner from "@/components/HeroBanner";
import Benefits from "@/components/Benefits";
import ProcessSteps from "@/components/ProcessSteps";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import AboutUs from "@/components/AboutUs";
import SimpleGoogleFormButton from "@/components/SimpleGoogleFormButton";
import CTASection from "@/components/CTASection";
import FeaturedBuildings from "@/components/FeaturedBuildings";
import SEOHead from "@/components/SEOHead";
import CriticalCSS from "@/components/CriticalCSS";
import ImagePreloader from "@/components/ImagePreloader";
import PerformanceMonitorEnhanced from "@/components/PerformanceMonitorEnhanced";
import { useMobileOptimizations } from "@/hooks/use-mobile-optimizations";
import TrustSignals from "@/components/TrustSignals";
import FAQSchema from "@/components/FAQSchema";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import CompetitorComparison from "@/components/CompetitorComparison";

const Home = () => {
  const { isMobile, connectionSpeed } = useMobileOptimizations();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Mission Metal Buildings",
    "description": "Custom steel buildings, carports, garages, and commercial structures in Florida",
    "url": "https://missionmb.com",
    "telephone": "(321) 977-5059",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Florida",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "28.5383",
      "longitude": "-81.3792"
    },
    "openingHours": "Mo-Sa 08:00-18:00",
    "priceRange": "$$",
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "28.5383",
        "longitude": "-81.3792"
      },
      "geoRadius": "100000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Steel Building Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Metal Garages",
            "description": "Custom metal garage construction"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Carports",
            "description": "Steel carport installation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Commercial Buildings",
            "description": "Large-scale commercial steel structures"
          }
        }
      ]
    }
  };

  // Critical images for preloading
  const criticalImages = [
    '/assets/images/buildings/categorized/commercial/M1.webp',
    '/assets/images/buildings/download.webp',
    '/assets/images/buildings/categorized/garages/G1.webp'
  ];

  useEffect(() => {
    // Register service worker for offline functionality and caching
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered:', registration);
        })
        .catch((error) => {
          console.log('SW registration failed:', error);
        });
    }
  }, []);

  return (
    <div className="min-h-screen">
      <CriticalCSS />
      <ImagePreloader images={criticalImages} priority={true} />
      <PerformanceMonitorEnhanced />
      <SEOHead 
        title="Steel Buildings Florida | Mission Metal Buildings"
        description="Custom steel buildings in Florida. Metal garages, barns, carports & commercial structures. Hurricane-resistant, affordable. Free quotes available."
        structured={structuredData}
      />

      <main>
        <FAQSchema />
        <HeroBanner />
        <Benefits />
        <TrustSignals />
        <ProcessSteps />
        <FeaturedBuildings />
        <Gallery />
        <CompetitorComparison />
        <Testimonials />
        <FAQ />
        <BlogPreviewSection />
        <AboutUs />
        <SimpleGoogleFormButton />
        <CTASection />
      </main>
    </div>
  );
};

export default Home;