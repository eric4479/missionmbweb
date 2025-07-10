import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { processSteps } from "@/lib/constants";

const ProcessSteps = () => {
  return (
    <section id="process" className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Our Simple Process
          </h2>
          <p className="text-lg max-w-3xl mx-auto">
            Getting your metal building is straightforward and hassle-free. We handle every step of the process to give you peace of mind.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-16 h-16 bg-white text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                {step.number}
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/contact">
            <Button className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg">
              🚀 Start Your Project Today
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
