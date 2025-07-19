import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import InternalLinkSection from "@/components/InternalLinkSection";
import SEOOptimizedImage from "@/components/SEOOptimizedImage";

const JacksonvillePage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const jacksonvilleServices = [
    {
      title: "Commercial Buildings Jacksonville",
      description: "Large-scale industrial and warehouse facilities for Northeast Florida's logistics hub.",
      href: "/commercial-buildings",
      emoji: "🏢"
    },
    {
      title: "Agricultural Barns Jacksonville", 
      description: "Farm buildings for Northeast Florida's agricultural and equestrian communities.",
      href: "/agricultural-barns",
      emoji: "🚜"
    },
    {
      title: "Metal Garages Jacksonville",
      description: "Hurricane-resistant steel garages for Jacksonville's residential and commercial needs.",
      href: "/metal-garages", 
      emoji: "🚗"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Steel Buildings Jacksonville | Commercial & Industrial</title>
        <meta name="description" content="Steel buildings in Jacksonville, FL. Custom commercial buildings, metal garages, agricultural barns, and warehouses. Hurricane-resistant construction for Northeast Florida." />
        <meta name="keywords" content="steel buildings Jacksonville, commercial buildings Jacksonville, metal garages Jacksonville, agricultural barns Jacksonville, steel construction Northeast Florida, hurricane resistant buildings Jacksonville, metal buildings Jacksonville FL" />
        <meta property="og:title" content="Steel Buildings Jacksonville | Mission Metal Buildings" />
        <meta property="og:description" content="Custom steel buildings in Jacksonville. Commercial warehouses, industrial facilities, and metal structures for Northeast Florida." />
        <link rel="canonical" href="/jacksonville" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Mission Metal Buildings - Jacksonville",
            "description": "Custom steel buildings, commercial warehouses, and industrial facilities serving Jacksonville and Northeast Florida",
            "url": "https://missionmb.com/jacksonville",
            "telephone": "(321) 977-5059",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Jacksonville",
              "addressRegion": "FL",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "30.3322",
              "longitude": "-81.6557"
            },
            "areaServed": {
              "@type": "City",
              "name": "Jacksonville",
              "sameAs": "https://en.wikipedia.org/wiki/Jacksonville,_Florida"
            },
            "openingHours": "Mo-Sa 08:00-18:00",
            "priceRange": "$$",
            "serviceArea": "Jacksonville, Orange Park, Fernandina Beach, Green Cove Springs, Palatka, St. Augustine"
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white py-12 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('/assets/images/buildings/categorized/commercial/M2.webp')" }}
          aria-hidden="true"
        ></div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Steel Buildings Jacksonville
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-95">
              Leading steel building construction in Jacksonville and Northeast Florida. Commercial warehouses, industrial facilities, and agricultural buildings engineered for the region's unique requirements.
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

      {/* Jacksonville-Specific Benefits */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Steel Buildings for Northeast Florida
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🚢</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Port & Logistics Ready
              </h3>
              <p className="text-neutral-600">
                Designed for Jacksonville's role as a major logistics hub. Large clear-span buildings perfect for distribution centers, warehouses, and freight operations.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌲</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Agricultural Support
              </h3>
              <p className="text-neutral-600">
                Northeast Florida's agricultural and equestrian communities need specialized buildings. Our barns and agricultural facilities serve the region's farming operations.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Industrial Strength
              </h3>
              <p className="text-neutral-600">
                Built for Jacksonville's industrial sector including manufacturing, aerospace, and marine industries. Heavy-duty construction for demanding applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Serving Northeast Florida
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
              {[
                "Jacksonville", "Orange Park", "Fernandina Beach", "Green Cove Springs", 
                "Palatka", "St. Augustine", "Middleburg", "Fleming Island",
                "Neptune Beach", "Atlantic Beach", "Ponte Vedra", "Yulee"
              ].map((city, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="font-medium text-primary-900">{city}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-neutral-600 mt-8">
              Professional installation and service throughout Northeast Florida. 
              Contact us for service availability in your specific area.
            </p>
          </div>
        </div>
      </section>

      {/* Industrial Focus Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Jacksonville's Industrial Building Experts
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SEOOptimizedImage
                src="/assets/images/buildings/categorized/commercial/M2.webp"
                alt="Industrial steel building complex in Jacksonville industrial district"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
                caption="Industrial steel complex in Jacksonville"
              />
            </div>
            <div>
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Built for Heavy Industry
              </h3>
              <p className="text-lg mb-6 text-neutral-700">
                Jacksonville's industrial sector demands robust, reliable buildings. Our steel structures handle the heaviest loads and most demanding applications.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Heavy crane capacity up to 50+ tons</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Large bay spacing for equipment access</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Specialized ventilation and environmental systems</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Code compliance for industrial operations</span>
                </li>
              </ul>
              <Link href="/commercial-buildings">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Learn About Industrial Buildings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Agricultural Section */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Agricultural Buildings for Northeast Florida
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                🐎 Equestrian Facilities
              </h3>
              <p className="text-neutral-600 mb-4">
                Horse barns, indoor arenas, and boarding facilities for Northeast Florida's thriving equestrian community. Climate-controlled environments for horse comfort.
              </p>
              <Link href="/agricultural-barns">
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                🌾 Crop Storage
              </h3>
              <p className="text-neutral-600 mb-4">
                Grain storage, hay barns, and equipment storage for Jacksonville area farms. Protection from moisture and pests with proper ventilation systems.
              </p>
              <Link href="/agricultural-barns">
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                🐄 Livestock Barns
              </h3>
              <p className="text-neutral-600 mb-4">
                Dairy barns, cattle shelters, and livestock facilities designed for Florida's climate. Open designs for airflow with storm protection capabilities.
              </p>
              <Link href="/agricultural-barns">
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
            Ready to Build in Jacksonville?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get a free consultation and quote for your steel building project in Jacksonville. 
            Our team understands Northeast Florida's industrial, agricultural, and commercial requirements.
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
        links={jacksonvilleServices}
      />
    </>
  );
};

export default JacksonvillePage;