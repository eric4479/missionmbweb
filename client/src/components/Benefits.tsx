import { PencilRuler, Shield, Truck, Wind } from "lucide-react";
import { benefits } from "@/lib/constants";

const Benefits = () => {
  // Map for icon components
  const iconMap = {
    Wind: Wind,
    PencilRuler: PencilRuler,
    Truck: Truck,
    Shield: Shield
  };

  return (
    <section id="benefits" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Why Choose Mission Metal Buildings
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Our buildings are designed specifically for Florida's unique climate and built to last with quality materials and expert craftsmanship.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon as keyof typeof iconMap];
            
            return (
              <div key={index} className="text-center p-6">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {IconComponent && <IconComponent className="h-8 w-8" />}
                </div>
                <h3 className="font-heading font-bold text-xl text-primary mb-2">
                  {benefit.title}
                </h3>
                <p className="text-neutral-700">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
