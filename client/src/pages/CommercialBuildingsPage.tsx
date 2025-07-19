
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import InternalLinkSection from "@/components/InternalLinkSection";

const CommercialBuildingsPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const relatedProducts = [
    {
      title: "Agricultural Barns",
      description: "Large-scale farm buildings for livestock, equipment storage, and agricultural operations.",
      href: "/agricultural-barns",
      emoji: "🚜"
    },
    {
      title: "Metal Garages", 
      description: "Secure vehicle storage facilities with customizable layouts and security features.",
      href: "/metal-garages",
      emoji: "🚗"
    },
    {
      title: "Steel Carports",
      description: "Open-air vehicle protection and shade structures for cost-effective coverage.",
      href: "/carports", 
      emoji: "🏠"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Commercial Steel Buildings Florida | Warehouses</title>
        <meta name="description" content="Commercial steel buildings in Florida. Warehouses, industrial facilities, retail spaces, office buildings. Hurricane-rated, energy-efficient." />
        <meta name="keywords" content="commercial metal buildings Florida, steel warehouses, industrial buildings, metal office buildings, retail metal structures, commercial steel construction, pre-engineered metal buildings, Florida commercial construction" />
        <meta property="og:title" content="Commercial Metal Buildings Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Premium commercial metal buildings designed for Florida's climate. Steel warehouses, industrial facilities, and retail spaces." />
        <link rel="canonical" href="/commercial-buildings" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Commercial Steel Buildings",
            "description": "Commercial steel buildings in Florida. Warehouses, industrial facilities, retail spaces, office buildings. Hurricane-rated, energy-efficient.",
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
            "category": "Commercial Buildings",
            "audience": {
              "@type": "Audience",
              "audienceType": "Business Owners, Industrial Companies"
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
          style={{ backgroundImage: "url('/assets/images/buildings/categorized/commercial/M2.webp')" }}
          aria-hidden="true"
        ></div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6 leading-tight">
              Commercial Metal Buildings in Florida
            </h1>
            <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 opacity-95">
              Pre-engineered steel buildings designed for warehouses, industrial facilities, retail spaces, and office complexes throughout Florida.
            </p>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto"
            >
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white shadow-lg">
                🏢 Design Your Commercial Building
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
              Steel Building Solutions for Commercial Applications
            </h2>
            
            <div className="prose prose-lg mb-12">
              <p className="text-lg mb-6">
                Commercial metal buildings offer unmatched versatility, durability, and cost-effectiveness for Florida businesses. Our pre-engineered steel structures provide clear-span interiors, rapid construction timelines, and superior resistance to hurricanes and extreme weather conditions common in the Southeast.
              </p>
              
              <p className="text-lg mb-6">
                From industrial warehouses requiring heavy load capacity to retail showrooms demanding attractive facades, our commercial metal building systems adapt to any business requirement. Steel construction delivers exceptional value with lower maintenance costs, energy efficiency, and expandability options.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Commercial Applications</h3>
                <ul className="space-y-2">
                  <li>• Industrial warehouses and distribution centers</li>
                  <li>• Manufacturing facilities and assembly plants</li>
                  <li>• Retail stores and shopping centers</li>
                  <li>• Office buildings and corporate headquarters</li>
                  <li>• Auto dealerships and service centers</li>
                  <li>• Cold storage and refrigerated facilities</li>
                  <li>• Aviation hangars and maintenance facilities</li>
                  <li>• Self-storage facilities</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Steel Building Advantages</h3>
                <ul className="space-y-2">
                  <li>• Clear-span construction up to 300+ feet</li>
                  <li>• Rapid installation and occupancy</li>
                  <li>• Hurricane-rated wind resistance</li>
                  <li>• Energy-efficient insulation systems</li>
                  <li>• Low maintenance requirements</li>
                  <li>• Future expansion capabilities</li>
                  <li>• Cost-effective per square foot</li>
                  <li>• Fire-resistant steel frame construction</li>
                </ul>
              </div>
            </div>

            <div className="bg-neutral-50 p-8 rounded-lg mb-12">
              <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">
                Florida Commercial Building Benefits
              </h3>
              <p className="text-lg mb-4">
                Florida's unique climate demands commercial buildings engineered for extreme weather, high humidity, and potential storm surge. Our steel building systems meet all Florida Building Code requirements while providing superior protection for your business assets, inventory, and personnel.
              </p>
              <p className="text-lg">
                Metal buildings offer excellent thermal performance with proper insulation, reducing HVAC costs in Florida's hot climate. Steel frames resist termites, moisture damage, and structural deterioration common with traditional construction materials in tropical environments.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Commercial Metal Building Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Structural Systems</h4>
                  <p>Pre-engineered I-beam frames, high-strength steel columns, and rigid frame construction for maximum load capacity and span capabilities.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Exterior Panels</h4>
                  <p>Standing seam metal roofing, insulated wall panels, and architectural facades available in multiple colors and finishes.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Door & Window Systems</h4>
                  <p>Overhead doors, personnel doors, dock equipment, and commercial window systems designed for industrial applications.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl mb-4">
            Ready to Build Your Commercial Facility?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our commercial building specialists for a free consultation and detailed project proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Commercial">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Commercial Gallery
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

export default CommercialBuildingsPage;
