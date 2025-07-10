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
        <title>Metal Building Products - Mission Metal Buildings Florida</title>
        <meta name="description" content="Explore our comprehensive range of metal building products including commercial buildings, garages, barns, and carports. Built for Florida's climate." />
        <meta name="keywords" content="metal buildings, commercial buildings, garages, barns, carports, Florida metal structures" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              Premium Metal Building Products
            </h1>
            <p className="text-xl mb-8">
              Discover our comprehensive range of metal structures designed specifically for Florida's unique climate and requirements.
            </p>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Design Your Building
              </Button>
            </a>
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
                    product.title === "Carports" ? "/carports" :
                    `/gallery?filter=${product.title.split(' ')[0]}`
                  }>
                    <Button variant="outline" className="text-primary-900 border-primary-900 hover:bg-primary-900 hover:text-white">
                      Learn More
                    </Button>
                  </Link>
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

      {/* CTA Section */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote on your metal building project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+13219775059">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Call (321) 977-5059
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary-900">
                Request Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;