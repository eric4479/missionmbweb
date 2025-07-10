
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const MetalGarages = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Metal Garages Florida | Steel Garage Buildings | Mission Metal Buildings</title>
        <meta name="description" content="Custom metal garages in Florida. Hurricane-resistant steel garage buildings for vehicle protection, storage, and workshops. Free quotes available." />
        <meta name="keywords" content="metal garages Florida, steel garages, car garage buildings, vehicle storage buildings, hurricane resistant garages, custom garage construction Florida" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Metal Garages Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Protect your vehicles with custom metal garages designed for Florida's climate." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://missionmb.com/metal-garages" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              Metal Garages for Florida Vehicle Protection
            </h1>
            <p className="text-xl mb-8">
              Custom steel garages designed to protect your vehicles from Florida's harsh weather. Hurricane-resistant construction with superior durability and value.
            </p>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Design Your Metal Garage
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Why Metal Garages Are Perfect for Florida
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Hurricane Protection</h3>
              <p className="text-gray-700">
                Engineered to withstand Category 5 hurricane winds. Steel frame construction provides maximum protection for your valuable vehicles and equipment.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Weather Resistance</h3>
              <p className="text-gray-700">
                Galvanized steel resists rust, corrosion, and UV damage from Florida's intense sun. Superior protection against rain, hail, and storm debris.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Cost-Effective Storage</h3>
              <p className="text-gray-700">
                More affordable than traditional garage construction. Lower insurance costs due to superior structural integrity and fire resistance.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Quick Installation</h3>
              <p className="text-gray-700">
                Pre-engineered components allow for rapid assembly. Get your vehicles protected faster than conventional construction methods.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Multi-Purpose Use</h3>
              <p className="text-gray-700">
                Use for vehicle storage, workshop space, equipment storage, or hobby areas. Versatile design accommodates multiple functions.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Low Maintenance</h3>
              <p className="text-gray-700">
                Minimal upkeep required. No painting, no termite treatments, no rot concerns. Steel construction maintains its appearance for decades.
              </p>
            </div>
          </div>

          {/* Garage Types */}
          <div className="bg-neutral-50 rounded-lg p-8">
            <h3 className="font-heading font-bold text-2xl mb-6 text-center text-primary-900">
              Garage Configurations Available
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <h4 className="font-semibold mb-2">Single Car Garage</h4>
                <p className="text-sm text-gray-600">12' x 20' - 14' x 24'</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Two Car Garage</h4>
                <p className="text-sm text-gray-600">20' x 20' - 24' x 24'</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Three Car Garage</h4>
                <p className="text-sm text-gray-600">30' x 20' - 36' x 24'</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">RV Garage</h4>
                <p className="text-sm text-gray-600">14' height - Custom sizes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-100">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Garage Features & Options
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Standard Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Galvanized steel frame construction</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>29 gauge steel roof and siding panels</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Overhead garage doors included</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Concrete anchor bolts and hardware</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Wind and snow load certifications</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Available Upgrades</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Insulation packages for climate control</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Windows for natural lighting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Walk-through doors and emergency exits</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Electrical packages and lighting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Custom colors and panel styles</span>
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
            Protect Your Vehicles Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get a free quote for your custom metal garage. Expert installation throughout Florida with hurricane-resistant construction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Garages">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Garage Examples
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default MetalGarages;
