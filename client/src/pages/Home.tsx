import { Helmet } from "react-helmet";
import { useEffect } from "react";
import HeroBanner from "@/components/HeroBanner";
import Benefits from "@/components/Benefits";
import ProcessSteps from "@/components/ProcessSteps";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import AboutUs from "@/components/AboutUs";
import ContactForm from "@/components/ContactForm";
import CTASection from "@/components/CTASection";
import FeaturedBuildings from "@/components/FeaturedBuildings";
import SEOHead from "@/components/SEOHead";

const Home = () => {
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
    "openingHours": "Mo-Fr 08:00-17:00",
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

  return (
    <div className="min-h-screen">
      <SEOHead 
        title="Premium Steel Buildings & Metal Structures"
        description="Custom steel buildings, carports, garages, and commercial structures in Florida. Quality construction, competitive pricing, and expert installation. Get your free quote today!"
        structured={structuredData}
      />

      <main>
        <HeroBanner />
        <Benefits />
        <ProcessSteps />
        <FeaturedBuildings />
        <Gallery />
        <Testimonials />
        <FAQ />
        <AboutUs />
        <ContactForm />
        <CTASection />
      </main>
    </div>
  );
};

export default Home;