import { Helmet } from "react-helmet";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const productCategories = [
  {
    title: "Metal Barns",
    description: "Our metal barns offer durability and versatility for agricultural, storage, or workshop needs. Customizable with various door options, windows, and interior configurations.",
    features: ["Clear span design for maximum usable space", "Multiple roof styles available", "Heavy-duty steel framing", "Engineered to withstand Florida's weather"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    imageAlt: "Metal barn with red exterior"
  },
  {
    title: "Multi-Bay Garages",
    description: "Perfect for vehicle storage, workshops, or creating the ultimate man cave. Our multi-bay garages can be customized to fit your specific needs with various bay configurations.",
    features: ["Multiple bay options (2, 3, or 4+)", "Optional lean-tos or porches", "Variety of door styles and sizes", "Customizable interior layouts"],
    image: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    imageAlt: "Multi-bay metal garage"
  },
  {
    title: "Commercial Buildings",
    description: "Our commercial metal buildings are ideal for businesses that need durable, low-maintenance structures. Perfect for warehouses, retail spaces, offices, and more.",
    features: ["Clear span designs up to 100'", "Insulation options for energy efficiency", "Custom storefronts available", "Engineered to meet commercial building codes"],
    image: "https://pixabay.com/get/ga2e21ac6eb51282fe2bcfec19dde0683dd125fe6e6dc1a05d8bef5f7b1b75bd7f4007287af91239985e63ee17e957973cf6a73bbbe7ad987c1cf66a7f96d9fa7_1280.jpg",
    imageAlt: "Commercial metal building"
  },
  {
    title: "Storage Buildings",
    description: "Our metal storage buildings provide secure, weather-resistant storage solutions for equipment, inventory, vehicles, or personal belongings.",
    features: ["Various size options from small to extra-large", "Roll-up or slide doors", "Optional climate control preparation", "Secure design with quality hardware"],
    image: "https://pixabay.com/get/g577aa8962f15b99b53d3443ba8bf52b112f3777897f8c12e047efeb83ddf048f462ff482bc5dd8da553e693de8493ba52e72c528f7130c04f47610804139e00a_1280.jpg",
    imageAlt: "Metal storage building"
  },
  {
    title: "Custom Designs",
    description: "Have a unique vision? We specialize in custom metal buildings designed to your exact specifications and requirements.",
    features: ["Completely customizable dimensions", "Mixed-use configurations", "Special features and add-ons", "Engineered drawings included"],
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    imageAlt: "Custom metal building"
  }
];

const Products = () => {
  return (
    <>
      <Helmet>
        <title>Metal Building Products | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Explore our range of high-quality metal buildings including barns, garages, commercial structures, and custom designs for Florida's unique climate."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Our Metal Building Solutions
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Discover our range of customizable metal buildings designed specifically for Florida's unique climate and built to withstand hurricane-force winds.
          </p>
        </div>
      </div>
      
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-16">
            {productCategories.map((category, index) => (
              <Card key={index} className="overflow-hidden shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  <div className={`${index % 2 === 1 ? "md:order-2" : ""} h-64 md:h-auto`}>
                    <img 
                      src={category.image} 
                      alt={category.imageAlt}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <CardContent className="p-8">
                    <h2 className="font-heading font-bold text-2xl text-primary mb-4">
                      {category.title}
                    </h2>
                    <p className="text-neutral-700 mb-6">
                      {category.description}
                    </p>
                    <div className="mb-6">
                      <h3 className="font-medium text-primary mb-2">Key Features:</h3>
                      <ul className="list-disc pl-5 space-y-1">
                        {category.features.map((feature, i) => (
                          <li key={i} className="text-neutral-700">{feature}</li>
                        ))}
                      </ul>
                    </div>
                    <Link href="/contact">
                      <Button className="bg-primary hover:bg-primary/90 flex items-center">
                        Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <h2 className="font-heading font-bold text-3xl text-primary mb-4">
              Need Something Special?
            </h2>
            <p className="text-lg text-neutral-700 max-w-3xl mx-auto mb-8">
              We specialize in custom metal building solutions. Contact us to discuss your unique requirements and get a personalized quote.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Contact Us For A Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
