import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="bg-primary-900 rounded-lg shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* CTA Image */}
            <div 
              className="h-64 lg:h-auto bg-cover bg-center" 
              style={{ backgroundImage: "url('/assets/images/buildings/categorized/commercial/M2.webp')" }}
              aria-hidden="true"
            ></div>
            
            {/* CTA Content */}
            <div className="p-8 lg:p-12 bg-white">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 text-primary-900">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg mb-6 text-black font-medium">
                Contact us today for a free consultation and quote. We're ready to help you create the perfect metal building solution for your needs.
              </p>
              
              <div className="flex justify-center">
                <Link href="/contact">
                  <Button className="bg-accent hover:bg-accent/90 text-white">
                    Get Your Free Quote
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
