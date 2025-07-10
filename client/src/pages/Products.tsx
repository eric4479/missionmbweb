import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";

const Products = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const productCategories = [
    {
      title: "Commercial Buildings",
      description: "Durable metal buildings perfect for retail spaces, warehouses, offices, and industrial applications.",
      features: ["Clear span construction", "Energy efficient", "Quick installation", "Customizable layouts"],
      image: "/assets/images/buildings/categorized/commercial/M2.webp"
    },
    {
      title: "Metal Garages",
      description: "Protect your vehicles and equipment with our sturdy metal garages designed for Florida weather.",
      features: ["Hurricane resistant", "Multiple bay options", "Insulation available", "Various door styles"],
      image: "/assets/images/buildings/categorized/garages/G1.webp"
    },
    {
      title: "Agricultural Barns",
      description: "Spacious barns ideal for livestock, equipment storage, and agricultural operations.",
      features: ["Ventilation systems", "Large door openings", "Livestock-friendly design", "Hay storage options"],
      image: "/assets/images/buildings/categorized/barns/B1.webp"
    },
    {
      title: "Carports",
      description: "Open-sided structures providing excellent vehicle protection while maintaining easy access.",
      features: ["Cost effective", "Quick assembly", "Multiple vehicle capacity", "Add-on options"],
      image: "/assets/images/buildings/categorized/carports/C1.webp"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Metal Building Products Florida | Steel Buildings, Garages, Barns, Carports | Mission Metal Buildings</title>
        <meta name="description" content="Premium metal building products in Florida. Hurricane-resistant steel commercial buildings, garages, agricultural barns, and carports. Free 3D design tool and instant quotes. Call (321) 977-5059." />
        <meta name="keywords" content="metal buildings Florida, steel buildings, commercial metal buildings, metal garages Florida, agricultural barns, metal carports, hurricane resistant buildings, pre-engineered buildings, steel construction Florida, metal building contractor, warehouse buildings, industrial buildings, farm buildings Florida, vehicle protection, building kits Florida, custom metal buildings, Florida building codes, wind load buildings, galvanized steel buildings, metal building installation" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Metal Building Products Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Hurricane-resistant metal buildings for Florida. Commercial, agricultural, garage, and carport solutions with instant 3D design and pricing." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/assets/images/buildings/categorized/commercial/M2.webp" />
        <link rel="canonical" href="https://missionmb.com/products" />
        <meta name="geo.region" content="US-FL" />
        <meta name="geo.placename" content="Florida" />
        <meta name="author" content="Mission Metal Buildings" />
        <meta name="theme-color" content="#1a365d" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Florida's Premier <span className="text-accent">Metal Building</span> Solutions
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              From commercial warehouses to agricultural barns - discover hurricane-resistant steel buildings engineered for Florida's demanding climate. Get instant pricing with our 3D designer.
            </p>
            
            {/* Primary CTA */}
            <div className="mb-8">
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-xl px-12 py-6 rounded-lg shadow-xl transform hover:scale-105 transition-all duration-200">
                  🏗️ Launch 3D Designer - Get Instant Quote
                </Button>
              </a>
            </div>
            
            {/* Contact Info CTAs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="font-bold text-2xl mb-2">📞 Call for Expert Consultation</h3>
                <a href="tel:+13219775059" className="text-3xl font-black text-accent hover:text-accent/80 transition-colors">
                  (321) 977-5059
                </a>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="font-bold text-2xl mb-2">📧 Email for Quick Quote</h3>
                <a href="mailto:info@missionmb.com" className="text-xl font-bold text-accent hover:text-accent/80 transition-colors">
                  info@missionmb.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {productCategories.map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div 
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url('${product.image}')` }}
                ></div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-2xl mb-3 text-primary-900">
                    {product.title}
                  </h3>
                  <p className="text-gray-700 mb-4">
                    {product.description}
                  </p>
                  <ul className="list-disc list-inside space-y-1 mb-6">
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-600">{feature}</li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <Link href={
                      product.title === "Commercial Buildings" ? "/commercial-buildings" :
                      product.title === "Metal Garages" ? "/metal-garages" :
                      product.title === "Agricultural Barns" ? "/agricultural-barns" :
                      "/carports"
                    }>
                      <Button className="bg-primary-900 hover:bg-primary-900/90 text-white">
                        Learn More
                      </Button>
                    </Link>
                    <Link href={`/gallery?filter=${product.title.split(' ')[0]}`}>
                      <Button variant="outline" className="text-primary-900 border-primary-900 hover:bg-primary-900 hover:text-white">
                        View Gallery
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 text-primary-900">
              Why Choose Our Metal Buildings?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Every building is engineered to meet Florida's specific requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">🌀</span>
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Hurricane Resistant</h3>
              <p className="text-gray-700">Built to withstand Florida's severe weather conditions</p>
            </div>
            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">⚡</span>
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Quick Installation</h3>
              <p className="text-gray-700">Faster construction compared to traditional buildings</p>
            </div>
            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">💰</span>
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Cost Effective</h3>
              <p className="text-gray-700">Lower cost per square foot than conventional construction</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading font-bold text-4xl mb-8 text-center text-primary-900">
              Florida's Leading Metal Building Solutions
            </h2>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-lg mb-6 leading-relaxed">
                <strong>Mission Metal Buildings</strong> is Florida's premier provider of <strong>custom metal buildings</strong>, serving customers throughout the state with <strong>hurricane-resistant steel construction</strong>. Our comprehensive product line includes <strong>commercial metal buildings</strong>, <strong>metal garages</strong>, <strong>agricultural barns</strong>, and <strong>steel carports</strong> - all engineered to exceed Florida building codes and withstand the state's challenging climate conditions.
              </p>
              
              <h3 className="font-heading font-bold text-2xl mt-8 mb-4 text-primary-900">Why Choose Metal Buildings in Florida?</h3>
              <p className="mb-6">
                Florida's unique climate demands <strong>durable building solutions</strong> that can withstand hurricane-force winds, intense UV radiation, heavy rainfall, and extreme heat. <strong>Pre-engineered steel buildings</strong> offer superior protection compared to traditional construction methods. Our <strong>galvanized steel frame construction</strong> resists rust, corrosion, and pest damage while providing <strong>wind load ratings up to 170 mph</strong> - essential for Florida's hurricane-prone environment.
              </p>
              
              <h3 className="font-heading font-bold text-2xl mt-8 mb-4 text-primary-900">Commercial Metal Building Applications</h3>
              <p className="mb-6">
                Our <strong>commercial steel buildings</strong> serve diverse industries across Florida including warehousing, manufacturing, retail, automotive, and logistics. <strong>Clear span construction</strong> maximizes usable space while <strong>energy-efficient insulation options</strong> reduce cooling costs in Florida's hot climate. Popular applications include distribution centers, manufacturing facilities, retail showrooms, auto dealerships, and office complexes.
              </p>
              
              <h3 className="font-heading font-bold text-2xl mt-8 mb-4 text-primary-900">Agricultural and Farm Buildings</h3>
              <p className="mb-6">
                Florida's $8 billion agriculture industry relies on <strong>durable farm buildings</strong> for livestock housing, equipment storage, and crop protection. Our <strong>agricultural metal barns</strong> feature <strong>natural ventilation systems</strong> designed for Florida's humid climate, protecting cattle, horses, poultry, and valuable farm equipment. <strong>Hay storage barns</strong> keep feed dry and fresh while <strong>equipment storage buildings</strong> protect expensive machinery from weather damage.
              </p>
              
              <h3 className="font-heading font-bold text-2xl mt-8 mb-4 text-primary-900">Residential Metal Garages and Carports</h3>
              <p className="mb-6">
                Protect your vehicles and recreational equipment with our <strong>residential metal garages</strong> and <strong>steel carports</strong>. Florida's intense UV rays can cause significant damage to vehicle interiors and paint, while our <strong>galvanized steel structures</strong> provide reliable protection. <strong>Metal carports</strong> offer the most cost-effective vehicle protection, while enclosed <strong>metal garages</strong> provide complete security for cars, boats, RVs, and storage needs.
              </p>
              
              <h3 className="font-heading font-bold text-2xl mt-8 mb-4 text-primary-900">Installation and Service Areas</h3>
              <p className="mb-6">
                <strong>Mission Metal Buildings</strong> provides professional installation services throughout Florida, including Tampa, Orlando, Jacksonville, Miami, Fort Lauderdale, Titusville, Cocoa, Daytona Beach, Ocala, Gainesville, and surrounding communities. Our <strong>licensed contractors</strong> ensure proper foundation preparation, anchor bolt installation, and compliance with local building codes. Most projects are completed in 2-5 days, minimizing disruption to your operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Ready to Build Your Dream Structure?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied Florida customers. Get your free quote today with our instant 3D designer or speak with our metal building experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                🏗️ Try 3D Designer - Instant Quote
              </Button>
            </a>
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-white text-primary-900 hover:bg-gray-100">
                📞 Call (321) 977-5059
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;