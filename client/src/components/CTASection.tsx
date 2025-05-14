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
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518733057094-95b53143d2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600')" }}
              aria-hidden="true"
            ></div>
            
            {/* CTA Content */}
            <div className="p-8 lg:p-12 text-white">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg mb-6">
                Contact us today for a free consultation and quote. We're ready to help you create the perfect metal building solution for your needs.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/contact">
                  <Button className="bg-accent hover:bg-accent/90 text-white">
                    Get Your Free Quote
                  </Button>
                </Link>
                <a href="tel:+1234567890">
                  <Button variant="outline" className="bg-white hover:bg-neutral-200 text-primary border-white w-full sm:w-auto">
                    Call Us Now
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
