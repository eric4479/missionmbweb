import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import InternalLinkSection from "@/components/InternalLinkSection";
import SEOOptimizedImage from "@/components/SEOOptimizedImage";

const TampaPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const tampaServices = [
    {
      title: "Metal Garages Tampa",
      description: "Hurricane-resistant steel garages engineered for Tampa Bay's coastal conditions.",
      href: "/metal-garages",
      emoji: "🚗"
    },
    {
      title: "Commercial Buildings Tampa", 
      description: "Industrial and warehouse facilities for Tampa's thriving business community.",
      href: "/commercial-buildings",
      emoji: "🏢"
    },
    {
      title: "Steel Carports Tampa",
      description: "Vehicle protection from Tampa's coastal weather and intense summer sun.",
      href: "/carports", 
      emoji: "🏠"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Steel Buildings Tampa | Metal Garages & Commercial</title>
        <meta name="description" content="Steel buildings in Tampa, FL. Custom metal garages, commercial buildings, carports, and warehouses. Hurricane-resistant coastal construction with professional installation." />
        <meta name="keywords" content="steel buildings Tampa, metal garages Tampa, commercial buildings Tampa, carports Tampa, steel construction Tampa Bay, hurricane resistant buildings Tampa, metal buildings coastal Florida" />
        <meta property="og:title" content="Steel Buildings Tampa | Mission Metal Buildings" />
        <meta property="og:description" content="Custom steel buildings in Tampa Bay. Hurricane-resistant metal structures designed for coastal Florida conditions." />
        <link rel="canonical" href="/tampa" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Mission Metal Buildings - Tampa",
            "description": "Custom steel buildings, commercial structures, and metal garages serving Tampa Bay and West Central Florida",
            "url": "https://missionmb.com/tampa",
            "telephone": "(321) 977-5059",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Tampa",
              "addressRegion": "FL",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "27.9506",
              "longitude": "-82.4572"
            },
            "areaServed": {
              "@type": "City",
              "name": "Tampa",
              "sameAs": "https://en.wikipedia.org/wiki/Tampa,_Florida"
            },
            "openingHours": "Mo-Sa 08:00-18:00",
            "priceRange": "$$",
            "serviceArea": "Tampa, St. Petersburg, Clearwater, Brandon, Lakeland, Plant City"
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
              Steel Buildings Tampa
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-95">
              Expert steel building construction in Tampa Bay. Custom metal garages, commercial warehouses, and industrial facilities engineered for coastal Florida's challenging environment.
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

      {/* Tampa-Specific Benefits */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Steel Buildings Designed for Tampa Bay
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🌊</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Coastal Environment Ready
              </h3>
              <p className="text-neutral-600">
                Specially designed for Tampa Bay's coastal conditions including salt air, high humidity, and hurricane-force winds. Corrosion-resistant materials and coatings.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Commercial Grade
              </h3>
              <p className="text-neutral-600">
                Built for Tampa's thriving business community. From small warehouses to large industrial complexes, engineered for heavy commercial use.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">
                Storm Resistant
              </h3>
              <p className="text-neutral-600">
                Engineered to exceed Florida's stringent hurricane building codes. Wind-resistant design tested for Category 5 hurricane conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Serving Tampa Bay Area
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
              {[
                "Tampa", "St. Petersburg", "Clearwater", "Brandon", 
                "Lakeland", "Plant City", "Temple Terrace", "Largo",
                "Pinellas Park", "Safety Harbor", "Dunedin", "Tarpon Springs"
              ].map((city, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="font-medium text-primary-900">{city}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-neutral-600 mt-8">
              Professional installation and service throughout the Tampa Bay region. 
              Contact us for service availability in your specific area.
            </p>
          </div>
        </div>
      </section>

      {/* Commercial Focus Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-12">
            Tampa's Commercial Steel Building Specialists
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Built for Business Growth
              </h3>
              <p className="text-lg mb-6 text-neutral-700">
                Tampa's economy is booming, and businesses need reliable, expandable facilities. Our steel buildings provide the flexibility and durability that growing companies require.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Clear-span designs up to 300+ feet wide</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Expandable for future business growth</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Energy-efficient design reduces operating costs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-accent text-xl">✓</span>
                  <span>Fast construction minimizes business disruption</span>
                </li>
              </ul>
              <Link href="/commercial-buildings">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Learn About Commercial Buildings
                </Button>
              </Link>
            </div>
            <div>
              <SEOOptimizedImage
                src="/assets/images/buildings/categorized/commercial/M2.webp"
                alt="Commercial steel building warehouse in Tampa business district"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
                caption="Commercial steel warehouse facility in Tampa"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">
            Ready to Build in Tampa Bay?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get a free consultation and quote for your steel building project in Tampa. 
            Our team specializes in coastal construction and understands Tampa Bay's unique challenges.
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
        links={tampaServices}
      />
    </>
  );
};

export default TampaPage;