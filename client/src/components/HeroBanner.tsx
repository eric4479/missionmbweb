import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { useAnalytics } from "@/hooks/use-analytics";
import { ChevronDown } from "lucide-react";

const HeroBanner = () => {
  const { scrollToSection } = useSmoothScroll();
  const { trackCustomEvent } = useAnalytics();

  return (
    <section id="hero" className="relative bg-primary-900 text-white">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      
      {/* Background Image */}
      <div 
        className="h-[600px] bg-cover bg-center" 
        style={{ backgroundImage: "url('/assets/images/buildings/categorized/commercial/M3.webp')" }}
        aria-hidden="true"
      ></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 absolute inset-0 z-20 flex items-center">
        <div className="max-w-2xl">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
            Premium Metal Buildings Throughout Florida
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Experience quality, durability, and professional installation.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={() => trackCustomEvent('click', 'CTA', '3D Designer - Hero')}
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg">
                Try 3D Designer
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-white hover:bg-neutral-200 text-primary text-lg"
              onClick={() => scrollToSection('services')}
            >
              Explore Our Buildings
            </Button>
          </div>
          
          {/* Scroll down indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:text-accent"
              onClick={() => scrollToSection('services')}
            >
              <ChevronDown className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
