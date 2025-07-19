import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import InternalLinkSection from "@/components/InternalLinkSection";
import SEOOptimizedImage from "@/components/SEOOptimizedImage";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const OrlandoPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const orlandoServices = [
    {
      title: "Metal Garages Orlando",
      description: "Hurricane-resistant steel garages designed for Central Florida's weather conditions.",
      href: "/metal-garages",
      emoji: "🚗"
    },
    {
      title: "Steel Carports Orlando", 
      description: "Affordable vehicle protection covers for Orlando's intense sun and storms.",
      href: "/carports",
      emoji: "🏠"
    },
    {
      title: "Agricultural Barns Orlando",
      description: "Farm buildings for Orlando's agricultural communities and livestock operations.",
      href: "/agricultural-barns", 
      emoji: "🚜"
    }
  ];

  return (
    <>
      <LocalBusinessSchema location="orlando" />
      <Helmet>
        <title>Steel Buildings Orlando | Metal Garages & Carports</title>
        <meta name="description" content="Steel buildings in Orlando, FL. Custom metal garages, carports, agricultural barns, and commercial buildings. Hurricane-resistant construction with professional installation." />
        <meta name="keywords" content="steel buildings Orlando, metal garages Orlando, carports Orlando, steel construction Orlando, hurricane resistant buildings Orlando, metal buildings Central Florida" />
        <meta property="og:title" content="Steel Buildings Orlando | Mission Metal Buildings" />
        <meta property="og:description" content="Custom steel buildings in Orlando. Hurricane-resistant metal garages, carports, and agricultural buildings designed for Central Florida." />
        <link rel="canonical" href="/orlando" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Mission Metal Buildings - Orlando",
            "description": "Custom steel buildings, carports, garages, and commercial structures serving Orlando and Central Florida",
            "url": "https://missionmb.com/orlando",
            "telephone": "(321) 977-5059",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Orlando",
              "addressRegion": "FL",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "28.5383",
              "longitude": "-81.3792"
            },
            "areaServed": {
              "@type": "City",
              "name": "Orlando",
              "sameAs": "https://en.wikipedia.org/wiki/Orlando,_Florida"
            },
            "openingHours": "Mo-Sa 08:00-18:00",
            "priceRange": "$$",
            "serviceArea": "Orlando, Kissimmee, Winter Park, Apopka, Oviedo, Sanford"
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white py-12 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('/assets/images/buildings/categorized/garages/M3.webp')" }}
          aria-hidden="true"
        ></div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Steel Buildings Orlando
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-95">
              Premier steel building construction in Orlando and Central Florida. Custom metal garages, carports, agricultural barns, and commercial buildings designed for hurricane resistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+13219775059">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  📞 Call (321) 977-5059
                </Button>
              </a>
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                  🏗️ Design Your Building
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Orlando-Specific Benefits */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Why Choose Steel Buildings in Orlando?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🌪️</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Hurricane Resistance
              </h3>
              <p className="text-neutral-600">
                Engineered to withstand Central Florida's severe weather including hurricanes, high winds, and heavy rain. Built to exceed local building codes.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">☀️</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Heat & UV Protection
              </h3>
              <p className="text-neutral-600">
                Steel construction with reflective coatings and proper ventilation to handle Orlando's intense summer heat and year-round UV exposure.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Local Expertise
              </h3>
              <p className="text-neutral-600">
                Deep understanding of Orlando building codes, permit requirements, and local soil conditions for proper foundation design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Serving Greater Orlando Area
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
              {[
                "Orlando", "Kissimmee", "Winter Park", "Apopka", 
                "Oviedo", "Sanford", "Altamonte Springs", "Maitland",
                "Winter Garden", "Clermont", "Mount Dora", "Leesburg"
              ].map((city, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="font-medium text-primary-900">{city}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-neutral-600 mt-8">
              Professional installation and service throughout Central Florida. 
              Contact us for service availability in your specific area.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Projects in Orlando */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Popular Steel Building Projects in Orlando
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-neutral-50 rounded-lg p-6">
              <SEOOptimizedImage
                src="/assets/images/buildings/categorized/garages/G1.webp"
                alt="Steel garage in Orlando residential area"
                className="w-full h-48 object-cover rounded-lg mb-4"
                caption="Residential steel garage in Orlando"
              />
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">
                Residential Garages
              </h3>
              <p className="text-neutral-600 mb-4">
                Secure vehicle storage for Orlando homes. Popular sizes include 24x24, 30x40, and multi-bay configurations for growing families.
              </p>
              <Link href="/metal-garages">
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="bg-neutral-50 rounded-lg p-6">
              <SEOOptimizedImage
                src="/assets/images/buildings/categorized/carports/C1.webp"
                alt="Steel carport protecting vehicles in Orlando"
                className="w-full h-48 object-cover rounded-lg mb-4"
                caption="Vehicle protection carport in Orlando"
              />
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">
                Vehicle Carports
              </h3>
              <p className="text-neutral-600 mb-4">
                Open-air protection from Orlando's intense sun and frequent storms. Cost-effective solution for cars, RVs, and boats.
              </p>
              <Link href="/carports">
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="bg-neutral-50 rounded-lg p-6">
              <SEOOptimizedImage
                src="/assets/images/buildings/categorized/commercial/M2.webp"
                alt="Commercial steel building in Orlando business district"
                className="w-full h-48 object-cover rounded-lg mb-4"
                caption="Commercial facility in Orlando"
              />
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">
                Commercial Buildings
              </h3>
              <p className="text-neutral-600 mb-4">
                Warehouses, retail spaces, and industrial facilities serving Orlando's growing business community and tourism industry.
              </p>
              <Link href="/commercial-buildings">
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
            Ready to Build in Orlando?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get a free consultation and quote for your steel building project in Orlando. 
            Our local team understands Central Florida's unique requirements and building codes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                📞 Call (321) 977-5059
              </Button>
            </a>
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                📋 Get Free Quote
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <InternalLinkSection 
        title="Our Steel Building Services"
        links={orlandoServices}
      />
    </>
  );
};

export default OrlandoPage;