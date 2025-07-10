
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const AgriculturalBarns = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Agricultural Metal Barns Florida | Farm Buildings | Mission Metal Buildings</title>
        <meta name="description" content="Custom agricultural metal barns for Florida farms. Livestock housing, equipment storage, hay barns. Hurricane-resistant construction for farming operations." />
        <meta name="keywords" content="agricultural barns Florida, farm buildings, livestock barns, equipment storage barns, hay storage, horse barns, cattle barns, Florida farm construction, poultry buildings, dairy barns, riding arenas, tractor storage, feed storage buildings, Florida agriculture buildings, ranch buildings, farming structures, livestock shelters, farm equipment protection, clear span barns, ventilated barns Florida, livestock-safe construction" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Agricultural Metal Barns Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Custom agricultural barns designed for Florida farming operations and livestock." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://missionmb.com/agricultural-barns" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div 
            className="h-full bg-cover bg-center"
            style={{ backgroundImage: "url('/assets/images/buildings/categorized/barns/B1.webp')" }}
          ></div>
          <div className="absolute inset-0 bg-primary-900/75"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Florida's Premier <span className="text-accent">Agricultural Metal Barns</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Protect your livestock, equipment, and feed with storm-resistant steel barns designed for Florida's agriculture industry. From cattle barns to horse stables, equipment storage to hay preservation - engineered for farming success.
            </p>
            
            {/* Primary CTAs */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-xl px-10 py-6 rounded-lg shadow-xl">
                  🚜 Design Your Farm Building
                </Button>
              </a>
              
              <div className="text-center bg-white/10 rounded-lg p-4">
                <a href="tel:+13219775059" className="block">
                  <div className="text-3xl font-black text-accent">(321) 977-5059</div>
                  <div className="text-lg">Agricultural Building Expert</div>
                </a>
              </div>
            </div>
            
            {/* Farm-Specific Benefits */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="bg-accent rounded-lg p-3">
                <strong>Livestock Safe</strong><br/>Rounded Corners
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <strong>Natural Ventilation</strong><br/>Florida Climate
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <strong>Clear Span</strong><br/>Large Equipment
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <strong>Storm Resistant</strong><br/>Asset Protection
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Why Metal Barns for Florida Agriculture
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Livestock Protection</h3>
              <p className="text-gray-700">
                Provide shelter from Florida's intense heat, storms, and rain. Steel construction offers superior protection for cattle, horses, and other livestock.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Equipment Storage</h3>
              <p className="text-gray-700">
                Protect valuable farm equipment from weather damage. Clear span interiors accommodate large machinery and seasonal storage needs.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Feed & Hay Storage</h3>
              <p className="text-gray-700">
                Keep feed dry and fresh in Florida's humid climate. Proper ventilation options prevent moisture buildup and spoilage.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Storm Resistance</h3>
              <p className="text-gray-700">
                Engineered to withstand hurricane-force winds. Protect your investment in livestock and equipment during severe weather events.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Ventilation Systems</h3>
              <p className="text-gray-700">
                Natural ventilation designs keep animals comfortable. Ridge vents and side openings provide airflow in Florida's hot climate.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Cost-Effective</h3>
              <p className="text-gray-700">
                Lower construction costs compared to traditional barn building. Faster installation means quicker return on investment.
              </p>
            </div>
          </div>

          {/* Barn Types */}
          <div className="bg-neutral-50 rounded-lg p-8">
            <h3 className="font-heading font-bold text-2xl mb-6 text-center text-primary-900">
              Agricultural Building Types
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <h4 className="font-semibold mb-2">Livestock Barns</h4>
                <p className="text-sm text-gray-600">Cattle, horses, sheep housing</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Equipment Storage</h4>
                <p className="text-sm text-gray-600">Tractors, implements, tools</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Hay Storage</h4>
                <p className="text-sm text-gray-600">Round bales, square bales</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Riding Arenas</h4>
                <p className="text-sm text-gray-600">Covered training areas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-100">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Agricultural Barn Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Design Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Large clear span interiors</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Multiple door configurations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Natural ventilation systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Lean-to additions available</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Custom height options</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Agricultural Specific Options</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Livestock-friendly materials</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Sliding barn doors</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Feed storage areas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Tack room additions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Wash rack areas</span>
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
            Build Your Agricultural Facility
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get a free consultation for your farm building project. Designed specifically for Florida's agricultural needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Barns">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Barn Examples
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AgriculturalBarns;
