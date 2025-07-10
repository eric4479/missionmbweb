import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { buildingOptions } from "@/lib/constants";

const FeaturedBuildings = () => {
  return (
    <section id="services" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Our Metal Building Solutions
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            We offer a wide range of customizable metal buildings to suit your specific needs - from large sheds and garages to barns and commercial structures.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {buildingOptions.map((building, index) => (
            <Card key={index} className="overflow-hidden transition-transform hover:translate-y-[-5px] bg-white shadow-lg">
              <div className="relative">
                <img 
                  src={building.image} 
                  alt={building.imageAlt}
                  className="w-full h-56 object-cover" 
                />
                <div className="absolute top-0 left-0 bg-primary text-white px-3 py-1 font-bold">
                  {building.code}
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-heading font-bold text-xl text-primary mb-2">
                  {building.title}
                </h3>
                <p className="text-neutral-700 mb-4">
                  {building.description}
                </p>
                <Link href={
                  building.title === "Metal Barns" ? "/agricultural-barns" :
                  building.title === "Multi-Bay Garages" ? "/metal-garages" :
                  "/commercial-buildings"
                }>
                  <Button variant="link" className="p-0 h-auto text-accent font-medium hover:text-accent/80 flex items-center">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/products">
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
              View All Building Options
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBuildings;
