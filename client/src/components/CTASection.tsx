import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

const CTASection = () => {
  const { scrollToSection } = useSmoothScroll();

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
                Design Your Perfect Building
              </h2>
              <p className="text-lg mb-6 text-black font-medium">
                Use our interactive 3D Designer to visualize and customize your metal building. Then contact us at (321) 977-5059 or info@missionmb.com for a free quote.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://design.missionmb.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button className="bg-accent hover:bg-accent/90 text-white w-full sm:w-auto">
                    Try 3D Designer
                  </Button>
                </a>
                <Link href="/contact">
                  <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white w-full sm:w-auto">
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
