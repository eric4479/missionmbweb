
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const CommercialBuildings = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Commercial Metal Buildings Florida | Industrial Steel Buildings | Mission Metal Buildings</title>
        <meta name="description" content="Premium commercial metal buildings in Florida. Steel warehouses, retail spaces, office buildings, and industrial facilities. Hurricane-resistant, cost-effective solutions." />
        <meta name="keywords" content="commercial metal buildings Florida, steel buildings, industrial buildings, warehouse construction, retail metal buildings, office buildings Florida, hurricane resistant commercial buildings, pre-engineered buildings, clear span buildings, manufacturing facilities Florida, distribution centers, automotive dealerships, steel construction Florida, wind load buildings, 170 mph rated buildings, Florida building codes, warehouse buildings Tampa, industrial buildings Orlando, commercial contractors Florida, steel building installation" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Commercial Metal Buildings Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Custom commercial metal buildings designed for Florida's climate. Warehouses, retail spaces, and industrial facilities." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://missionmb.com/commercial-buildings" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div 
            className="h-full bg-cover bg-center"
            style={{ backgroundImage: "url('/assets/images/buildings/categorized/commercial/M1.webp')" }}
          ></div>
          <div className="absolute inset-0 bg-primary-900/75"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Florida's Leading <span className="text-accent">Commercial Metal Buildings</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Hurricane-resistant pre-engineered steel buildings for warehouses, manufacturing facilities, retail centers, and industrial complexes. Built to Florida building codes with superior wind load ratings up to 170 mph.
            </p>
            
            {/* Dual CTA */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-xl px-10 py-6 rounded-lg shadow-xl">
                  🏗️ Design Your Commercial Building
                </Button>
              </a>
              
              <div className="text-center">
                <a href="tel:+13219775059" className="block">
                  <div className="text-3xl font-black text-accent">(321) 977-5059</div>
                  <div className="text-lg">Free Commercial Consultation</div>
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="bg-white/10 rounded-lg p-3">
                <strong>170 MPH</strong><br/>Wind Rated
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <strong>50% Faster</strong><br/>Construction
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <strong>30% Lower</strong><br/>Cost/SqFt
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <strong>Clear Span</strong><br/>Up to 200ft
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Why Choose Steel for Commercial Construction?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Hurricane Resistance</h3>
              <p className="text-gray-700">
                Engineered to withstand Florida's severe weather including hurricanes, high winds, and heavy rain. Steel frame construction provides superior structural integrity.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Cost-Effective Solution</h3>
              <p className="text-gray-700">
                Lower cost per square foot compared to traditional construction. Reduced foundation requirements and faster installation save time and money.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Clear Span Design</h3>
              <p className="text-gray-700">
                Open interior spaces without load-bearing walls. Maximize storage capacity and operational flexibility for warehouses and industrial use.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Quick Construction</h3>
              <p className="text-gray-700">
                Pre-engineered metal buildings install 30-50% faster than conventional construction. Get your business operational sooner.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Energy Efficiency</h3>
              <p className="text-gray-700">
                Insulation options and reflective roofing reduce cooling costs in Florida's hot climate. Lower operating expenses for your business.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Low Maintenance</h3>
              <p className="text-gray-700">
                Galvanized steel resists rust and corrosion. Minimal ongoing maintenance requirements compared to traditional building materials.
              </p>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-neutral-50 rounded-lg p-8">
            <h3 className="font-heading font-bold text-2xl mb-6 text-center text-primary-900">
              Commercial Applications
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <h4 className="font-semibold mb-2">Warehouses</h4>
                <p className="text-sm text-gray-600">Distribution centers, storage facilities</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Retail Spaces</h4>
                <p className="text-sm text-gray-600">Showrooms, shopping centers</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Manufacturing</h4>
                <p className="text-sm text-gray-600">Production facilities, assembly plants</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Office Buildings</h4>
                <p className="text-sm text-gray-600">Corporate headquarters, business centers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-100">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Commercial Building Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Structural Benefits</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Pre-engineered steel frame construction</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Wind load ratings up to 170 mph</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Snow load capacity for multi-purpose use</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Seismic resistance engineering</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Fire-resistant steel construction</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Design Options</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Multiple roof styles and pitches</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Various siding and panel options</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Custom door and window configurations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Insulation packages for climate control</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Office and warehouse combinations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Ready to Build Your Commercial Facility?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get a free consultation and quote for your commercial metal building project. Expert design and installation throughout Florida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Commercial">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Commercial Examples
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CommercialBuildings;
