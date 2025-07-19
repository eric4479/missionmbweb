
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import InternalLinkSection from "@/components/InternalLinkSection";

const MetalGaragesPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const relatedProducts = [
    {
      title: "Steel Carports",
      description: "Open-air vehicle protection for budget-friendly coverage with easy access.",
      href: "/carports",
      emoji: "🏠"
    },
    {
      title: "Commercial Buildings", 
      description: "Large-scale industrial and commercial facilities for business operations.",
      href: "/commercial-buildings",
      emoji: "🏢"
    },
    {
      title: "Agricultural Barns",
      description: "Farm buildings designed for livestock housing and agricultural equipment storage.",
      href: "/agricultural-barns", 
      emoji: "🚜"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Steel Garages Florida | Metal Vehicle Storage</title>
        <meta name="description" content="Custom steel garages in Florida. Car garages, RV storage, boat storage, multi-bay vehicle protection. Hurricane-resistant construction." />
        <meta name="keywords" content="metal garages Florida, steel car garages, RV storage buildings, boat storage, vehicle protection, hurricane resistant garages, multi-bay garages, steel storage buildings Florida" />
        <meta property="og:title" content="Metal Garages Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Custom steel garages designed for Florida's climate. Vehicle storage, RV garages, and multi-bay facilities." />
        <link rel="canonical" href="/metal-garages" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Steel Garages",
            "description": "Custom steel garages in Florida. Car garages, RV storage, boat storage, multi-bay vehicle protection. Hurricane-resistant construction.",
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
            "category": "Vehicle Storage",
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
          style={{ backgroundImage: "url('/assets/images/buildings/categorized/garages/G1.webp')" }}
          aria-hidden="true"
        ></div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6 leading-tight">
              Metal Garages & Vehicle Storage in Florida
            </h1>
            <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 opacity-95">
              Hurricane-resistant steel garages designed to protect your vehicles, RVs, boats, and equipment from Florida's extreme weather conditions.
            </p>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto"
            >
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white shadow-lg">
                🚗 Design Your Metal Garage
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
              Premium Steel Garage Solutions for Vehicle Protection
            </h2>
            
            <div className="prose prose-lg mb-12">
              <p className="text-lg mb-6">
                Metal garages provide superior vehicle protection compared to traditional wood construction, especially in Florida's challenging climate. Our steel garage buildings offer hurricane-wind resistance, protection from UV damage, hail, and moisture while maintaining structural integrity for decades.
              </p>
              
              <p className="text-lg mb-6">
                From single-car garages to large multi-bay facilities, our pre-engineered steel buildings accommodate cars, trucks, RVs, boats, motorcycles, and recreational equipment. Steel construction eliminates concerns about termites, rot, and weather-related deterioration common with wood structures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Garage Applications</h3>
                <ul className="space-y-2">
                  <li>• Single and multi-car garages</li>
                  <li>• RV storage and motorhome garages</li>
                  <li>• Boat storage and marine equipment</li>
                  <li>• Classic car collections and showrooms</li>
                  <li>• Motorcycle and ATV storage</li>
                  <li>• Workshop and hobby spaces</li>
                  <li>• Equipment storage and maintenance</li>
                  <li>• Man caves and recreational areas</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Metal Garage Benefits</h3>
                <ul className="space-y-2">
                  <li>• Hurricane wind resistance up to 170+ mph</li>
                  <li>• Fire-resistant steel frame construction</li>
                  <li>• Pest-proof - no termites or rodents</li>
                  <li>• Low maintenance requirements</li>
                  <li>• Customizable door configurations</li>
                  <li>• Insulation options for climate control</li>
                  <li>• Easy expansion and modification</li>
                  <li>• Superior resale value</li>
                </ul>
              </div>
            </div>

            <div className="bg-neutral-50 p-8 rounded-lg mb-12">
              <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">
                Florida Weather Protection
              </h3>
              <p className="text-lg mb-4">
                Florida's intense sun, frequent storms, and high humidity create harsh conditions for vehicle storage. Metal garages provide complete protection from UV rays that fade paint and damage interiors, while sealed construction prevents moisture infiltration that causes rust and mold.
              </p>
              <p className="text-lg">
                Our steel buildings meet Florida Building Code wind load requirements and can withstand hurricane-force winds, protecting your valuable vehicles and equipment when traditional structures fail. Proper ventilation systems prevent condensation while maintaining optimal storage conditions.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Custom Garage Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Door Systems</h4>
                  <p>Overhead sectional doors, roll-up doors, bi-fold doors, and walk-through personnel doors in various sizes and configurations.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Interior Options</h4>
                  <p>Concrete floors, electrical systems, lighting, ventilation, insulation, and climate control for optimal storage conditions.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Exterior Finishes</h4>
                  <p>Multiple color options, architectural panels, stone or brick wainscoting, and coordinated trim systems for aesthetic appeal.</p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Storage Building Advantages
              </h3>
              <p className="text-lg mb-4">
                Metal storage buildings offer versatility beyond vehicle protection. Many customers use their steel garages for workshops, hobby areas, home gyms, or additional storage space. The clear-span interior design maximizes usable space without interior support columns.
              </p>
              <p className="text-lg">
                Steel construction allows for easy installation of overhead storage systems, workbenches, tool storage, and specialized equipment. Future modifications or expansions are simple with modular steel building design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl mb-4">
            Protect Your Vehicles with a Custom Metal Garage
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get a free quote for your metal garage project. Professional installation throughout Florida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Garages">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Garage Gallery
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

export default MetalGaragesPage;
