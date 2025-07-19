
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import InternalLinkSection from "@/components/InternalLinkSection";

const AgriculturalBarnsPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const relatedProducts = [
    {
      title: "Metal Garages",
      description: "Secure vehicle storage and equipment protection with hurricane-resistant construction.",
      href: "/metal-garages",
      emoji: "🚗"
    },
    {
      title: "Commercial Buildings", 
      description: "Large-scale industrial and warehouse facilities for business operations.",
      href: "/commercial-buildings",
      emoji: "🏢"
    },
    {
      title: "Steel Carports",
      description: "Affordable vehicle protection covers for cars, RVs, and boats.",
      href: "/carports", 
      emoji: "🏠"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Steel Farm Barns Florida | Agricultural Buildings</title>
        <meta name="description" content="Custom steel farm barns in Florida. Livestock housing, equipment storage, hay barns, horse stables. Hurricane-resistant agricultural buildings." />
        <meta name="keywords" content="agricultural metal barns Florida, steel livestock barns, horse barns, hay storage buildings, farm equipment storage, dairy barns, poultry houses, steel farm buildings Florida" />
        <meta property="og:title" content="Agricultural Metal Barns Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Custom steel barns for livestock, equipment, and agricultural storage. Built for Florida's farming conditions." />
        <link rel="canonical" href="/agricultural-barns" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Agricultural Metal Barns",
            "description": "Custom steel farm barns in Florida. Livestock housing, equipment storage, hay barns, horse stables. Hurricane-resistant agricultural buildings.",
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
            "category": "Agricultural Buildings",
            "audience": {
              "@type": "Audience",
              "audienceType": "Farmers, Agricultural Businesses"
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
          style={{ backgroundImage: "url('/assets/images/buildings/categorized/barns/B1.webp')" }}
          aria-hidden="true"
        ></div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4 md:mb-6 leading-tight">
              Agricultural Metal Barns in Florida
            </h1>
            <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 opacity-95">
              Custom steel barns designed for livestock, equipment storage, hay storage, and agricultural operations throughout Florida's farming communities.
            </p>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto"
            >
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white shadow-lg">
                🚜 Design Your Agricultural Barn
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
              Steel Barn Solutions for Modern Agricultural Operations
            </h2>
            
            <div className="prose prose-lg mb-12">
              <p className="text-lg mb-6">
                Agricultural metal barns provide the durability, ventilation, and space efficiency required for successful farming operations in Florida. Our steel barn structures resist moisture, pests, and extreme weather while offering clear-span interiors ideal for livestock housing, equipment storage, and hay preservation.
              </p>
              
              <p className="text-lg mb-6">
                Florida's agricultural industry demands buildings that can withstand hurricanes, high humidity, and intense heat while maintaining proper ventilation for animal welfare and crop storage. Steel construction delivers superior performance compared to traditional wood barns with reduced maintenance and longer service life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Agricultural Applications</h3>
                <ul className="space-y-2">
                  <li>• Cattle barns and livestock housing</li>
                  <li>• Horse stables and equestrian facilities</li>
                  <li>• Dairy barns and milking parlors</li>
                  <li>• Poultry houses and chicken coops</li>
                  <li>• Hay storage and feed barns</li>
                  <li>• Equipment storage and maintenance shops</li>
                  <li>• Grain storage and processing facilities</li>
                  <li>• Greenhouse and nursery structures</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Steel Barn Advantages</h3>
                <ul className="space-y-2">
                  <li>• Clear-span construction maximizes space</li>
                  <li>• Natural ventilation design options</li>
                  <li>• Hurricane and wind load resistance</li>
                  <li>• Pest and rodent resistance</li>
                  <li>• Fire-resistant steel frame</li>
                  <li>• Low maintenance requirements</li>
                  <li>• Customizable door and window systems</li>
                  <li>• Future expansion capabilities</li>
                </ul>
              </div>
            </div>

            <div className="bg-neutral-50 p-8 rounded-lg mb-12">
              <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">
                Florida Agricultural Building Benefits
              </h3>
              <p className="text-lg mb-4">
                Florida's agricultural sector faces unique challenges including hurricane seasons, intense heat, and high humidity. Steel barns provide superior protection for livestock, equipment, and stored crops while maintaining proper ventilation and climate control essential for agricultural productivity.
              </p>
              <p className="text-lg">
                Metal building systems excel in coastal and inland farming areas where salt air, moisture, and extreme weather conditions would damage traditional wood construction. Steel frames resist corrosion with proper coating systems and maintain structural integrity through decades of agricultural use.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Livestock Housing Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Ventilation Systems</h4>
                  <p>Natural and mechanical ventilation options including ridge vents, sidewall vents, and exhaust fans for optimal air quality and animal comfort.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Interior Features</h4>
                  <p>Concrete floors, feed bunks, water systems, stall dividers, and livestock-friendly door systems designed for safety and efficiency.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-3">Structural Design</h4>
                  <p>Heavy-duty steel framing for equipment loads, hay storage capacity, and livestock safety with clear spans up to 200+ feet.</p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Equipment Storage Solutions
              </h3>
              <p className="text-lg mb-4">
                Modern agricultural operations require secure storage for expensive tractors, implements, and harvesting equipment. Steel barns provide the structural capacity for overhead storage, crane systems, and maintenance equipment while protecting valuable machinery from weather and theft.
              </p>
              <p className="text-lg">
                Clear-span interiors accommodate large agricultural equipment without interior posts or columns. Drive-through designs allow efficient equipment access and storage organization. Insulation options protect sensitive equipment and create comfortable work environments.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl mb-6 text-primary-900">
                Hay and Feed Storage
              </h3>
              <p className="text-lg mb-4">
                Proper hay storage is critical for maintaining feed quality and preventing spoilage in Florida's humid climate. Steel barns provide the ventilation, moisture control, and structural capacity needed for large-scale hay and feed storage operations.
              </p>
              <p className="text-lg">
                Ventilation systems prevent moisture buildup that causes hay spoilage and spontaneous combustion. Steel construction eliminates fire risks associated with wood structures while providing the strength to handle heavy hay loads and mechanized feeding systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl mb-4">
            Build Your Agricultural Facility Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our agricultural building specialists for a custom barn solution designed for your farming operation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Barns">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Barn Gallery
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

export default AgriculturalBarnsPage;
