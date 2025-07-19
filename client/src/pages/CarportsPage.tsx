
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import InternalLinkSection from "@/components/InternalLinkSection";

const CarportsPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const relatedProducts = [
    {
      title: "Metal Garages",
      description: "Fully enclosed vehicle protection with secure doors and enhanced security features.",
      href: "/metal-garages",
      emoji: "🚗"
    },
    {
      title: "Agricultural Barns", 
      description: "Large-scale agricultural facilities for livestock, equipment, and hay storage.",
      href: "/agricultural-barns",
      emoji: "🚜"
    },
    {
      title: "Commercial Buildings",
      description: "Industrial and commercial facilities for business operations and warehousing.",
      href: "/commercial-buildings", 
      emoji: "🏢"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Steel Carports Florida | Vehicle Protection Covers</title>
        <meta name="description" content="Steel carports in Florida for cars, RVs, boats. Hurricane-resistant vehicle protection covers. Affordable custom installation available." />
        <meta name="keywords" content="metal carports Florida, steel carports, RV covers, boat covers, vehicle shade structures, carport installation Florida, hurricane resistant carports, aluminum carports" />
        <meta property="og:title" content="Metal Carports Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Affordable steel carports and vehicle covers. Hurricane-resistant protection for cars, RVs, and boats." />
        <link rel="canonical" href="/carports" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Steel Carports",
            "description": "Steel carports in Florida for cars, RVs, boats. Hurricane-resistant vehicle protection covers. Affordable custom installation available.",
            "brand": {
              "@type": "Brand",
              "name": "Mission Metal Buildings"
            },
            "manufacturer": {
              "@type": "Organization",
              "name": "Mission Metal Buildings",
              "address": {
                "@type": "PostalAddress",
                "addressRegion": "FL",
                "addressCountry": "US"
              },
              "telephone": "(321) 977-5059"
            },
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "priceCurrency": "USD",
              "seller": {
                "@type": "Organization",
                "name": "Mission Metal Buildings"
              }
            },
            "category": "Vehicle Protection",
            "audience": {
              "@type": "Audience",
              "audienceType": "Homeowners, Vehicle Owners"
            }
          })}
        </script>
      </Helmet>

      {/* Hero Section - Mobile Optimized */}
      <section className="relative bg-primary-900 text-white py-8 md:py-16">
        {/* Enhanced Background with better contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('/assets/images/buildings/categorized/carports/C1.webp')" }}
          aria-hidden="true"
        ></div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6 leading-tight">
              Metal Carports & Vehicle Covers in Florida
            </h1>
            <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 opacity-95">
              Affordable steel carports designed to protect your vehicles from Florida's intense sun, storms, and weather while providing easy access and ventilation.
            </p>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto"
            >
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white shadow-lg">
                🏠 Design Your Carport
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading font-bold text-3xl mb-6 text-primary-900">
              Affordable Vehicle Protection with Steel Carport Structures
            </h2>
            
            <div className="prose prose-lg mb-12">
              <p className="text-lg mb-6">
                Metal carports offer an economical solution for vehicle protection in Florida's challenging climate. Our steel carport structures provide essential shade from UV rays, protection from hail and debris, while maintaining natural ventilation and easy vehicle access for daily use.
              </p>
              
              <p className="text-lg mb-6">
                Unlike enclosed garages, carports combine weather protection with convenience and affordability. Steel construction ensures long-term durability against Florida's humidity, salt air, and storm conditions while requiring minimal maintenance compared to wood alternatives.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Carport Applications</h3>
                <ul className="space-y-2">
                  <li>• Single and multi-car carports</li>
                  <li>• RV covers and motorhome protection</li>
                  <li>• Boat covers and marine storage</li>
                  <li>• Equipment covers and machinery protection</li>
                  <li>• Outdoor event and gathering spaces</li>
                  <li>• Pool equipment and furniture covers</li>
                  <li>• Patio covers and outdoor living areas</li>
                  <li>• Loading docks and work areas</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Carport Benefits</h3>
                <ul className="space-y-2">
                  <li>• Cost-effective vehicle protection</li>
                  <li>• Quick installation and setup</li>
                  <li>• Natural ventilation prevents condensation</li>
                  <li>• UV protection preserves vehicle finish</li>
                  <li>• Hurricane wind resistance ratings</li>
                  <li>• Minimal maintenance requirements</li>
                  <li>• Easy access and convenience</li>
                  <li>• Multiple design and size options</li>
                </ul>
              </div>
            </div>

            <div className="bg-neutral-50 p-8 rounded-lg mb-12">
              <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">
                Florida Weather Protection
              </h3>
              <p className="text-lg mb-4">
                Florida's intense UV radiation, frequent thunderstorms, and potential hurricane activity make vehicle protection essential. Carports provide critical shade that prevents paint fading, interior damage, and overheating while allowing air circulation that prevents moisture buildup and rust.
              </p>
              <p className="text-lg">
                Open-sided carport design provides storm debris protection while allowing wind to flow through, reducing wind load compared to enclosed structures. Proper engineering ensures stability during high winds while maintaining cost-effectiveness for budget-conscious customers.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Carport Design Options
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Roof Styles</h4>
                  <p>Regular style, A-frame vertical, and custom pitch options with standing seam or ribbed metal panels in multiple colors.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Frame Systems</h4>
                  <p>Steel tube framing with galvanized coating, welded connections, and engineered anchor systems for Florida building codes.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Add-On Features</h4>
                  <p>Side panels, end walls, storage rooms, electrical systems, and lighting for enhanced functionality and protection.</p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                RV and Boat Covers
              </h3>
              <p className="text-lg mb-4">
                Large recreational vehicles and boats require specialized carport designs with increased height clearance, wider spans, and enhanced structural capacity. Our RV carports accommodate Class A motorhomes, travel trailers, and boats up to 40+ feet in length.
              </p>
              <p className="text-lg">
                Proper ventilation prevents moisture accumulation that damages RV interiors and boat equipment. UV protection preserves expensive RV roof membranes and boat finishes while convenient access allows for regular maintenance and use.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Shade Structure Versatility
              </h3>
              <p className="text-lg mb-4">
                Metal carports serve multiple purposes beyond vehicle protection. Many customers use carport structures for outdoor entertaining, equipment storage, workshops, and covered work areas. The open design provides flexible space utilization.
              </p>
              <p className="text-lg">
                Carports can be easily enclosed in the future for additional storage or converted to fully enclosed garages. Modular design allows for expansion and modification as needs change, making carports an excellent investment for growing families and businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl mb-4">
            Get Affordable Vehicle Protection Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us for a free carport quote. Professional installation available throughout Florida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Carports">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Carport Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Products Internal Links */}
      <InternalLinkSection 
        title="Related Building Solutions"
        links={relatedProducts}
      />
    </>
  );
};

export default CarportsPage;
