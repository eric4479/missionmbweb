import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { ChevronDown } from "lucide-react";

const HeroBanner = () => {
  const { scrollToSection } = useSmoothScroll();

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
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight">
            Florida's #1 <span className="text-accent">Hurricane-Resistant</span> Metal Buildings
          </h1>
          <p className="text-lg md:text-xl mb-6 leading-relaxed">
            Trusted by 5,000+ customers statewide. Get instant quotes with our 3D Designer, professional installation, and buildings engineered for Florida's demanding climate.
          </p>
          
          {/* Trust Signals */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm">
            <div className="bg-white/10 rounded-lg px-4 py-2">⭐ A+ BBB Rating</div>
            <div className="bg-white/10 rounded-lg px-4 py-2">🛡️ Licensed & Insured</div>
            <div className="bg-white/10 rounded-lg px-4 py-2">🌀 170 MPH Wind Rated</div>
            <div className="bg-white/10 rounded-lg px-4 py-2">⚡ Quick Installation</div>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg px-8 py-6 shadow-xl">
                🏗️ Get Instant Quote - 3D Designer
              </Button>
            </a>
            <a href="tel:+13219775059" className="inline-block">
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-white hover:bg-neutral-200 text-primary-900 text-lg px-8 py-6 border-2 border-white font-bold"
              >
                📞 Call (321) 977-5059
              </Button>
            </a>
            <Button 
              variant="ghost" 
              size="lg" 
              className="text-white hover:bg-white/10 text-lg border border-white/30"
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
