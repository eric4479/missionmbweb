
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const Carports = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Metal Carports Florida | Steel Carport Kits | Mission Metal Buildings</title>
        <meta name="description" content="Custom metal carports in Florida. Hurricane-resistant steel carports for vehicle protection. Open-sided designs with quick installation. Free quotes." />
        <meta name="keywords" content="metal carports Florida, steel carports, carport kits, vehicle protection, hurricane resistant carports, open carports, RV carports Florida" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Metal Carports Florida | Mission Metal Buildings" />
        <meta property="og:description" content="Protect your vehicles with custom metal carports designed for Florida weather." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://missionmb.com/carports" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              Metal Carports for Florida Vehicle Protection
            </h1>
            <p className="text-xl mb-8">
              Affordable steel carports designed for Florida's climate. Open-sided protection from sun, rain, and storms with quick installation and lasting durability.
            </p>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Design Your Carport
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Why Choose Metal Carports in Florida
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Sun Protection</h3>
              <p className="text-gray-700">
                Shield vehicles from Florida's intense UV rays. Prevent interior fading, dashboard cracking, and overheating. Keep cars cooler for comfortable entry.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Storm Resistance</h3>
              <p className="text-gray-700">
                Engineered for Florida wind loads. Protect vehicles from hail, rain, and flying debris during storms while maintaining open access.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Cost-Effective Solution</h3>
              <p className="text-gray-700">
                Most affordable covered parking option. Lower cost than enclosed garages while providing essential weather protection.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Quick Installation</h3>
              <p className="text-gray-700">
                Fast assembly compared to traditional construction. Get vehicle protection quickly with minimal site preparation required.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Easy Access</h3>
              <p className="text-gray-700">
                Open sides provide convenient access from any direction. No doors to open or close. Perfect for multiple vehicles or large equipment.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="font-heading font-bold text-xl mb-4 text-primary-900">Versatile Use</h3>
              <p className="text-gray-700">
                Perfect for cars, RVs, boats, farm equipment, or outdoor gatherings. Multi-purpose covered space for various activities.
              </p>
            </div>
          </div>

          {/* Carport Styles */}
          <div className="bg-neutral-50 rounded-lg p-8">
            <h3 className="font-heading font-bold text-2xl mb-6 text-center text-primary-900">
              Carport Styles Available
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <h4 className="font-semibold mb-2">Single Car</h4>
                <p className="text-sm text-gray-600">12' x 20' standard size</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Double Car</h4>
                <p className="text-sm text-gray-600">20' x 20' or 24' x 24'</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">RV Carports</h4>
                <p className="text-sm text-gray-600">12'-14' height options</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Triple Wide</h4>
                <p className="text-sm text-gray-600">30' x 20' and larger</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-100">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center text-primary-900">
            Carport Features & Options
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Standard Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Galvanized steel tube frame</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>29 gauge steel roof panels</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Concrete anchor system</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Wind and snow load ratings</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Choice of roof colors</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">Available Upgrades</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Gable end panels for extra protection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Side panels for partial enclosure</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Gutters and downspouts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Electrical packages and lighting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Custom dimensions available</span>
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
            Get Your Carport Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Affordable vehicle protection with quick installation. Get a free quote for your custom metal carport.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/gallery?filter=Carports">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                View Carport Examples
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Carports;
