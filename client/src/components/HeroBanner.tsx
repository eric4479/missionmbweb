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
      {/* Enhanced Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 z-10"></div>
      
      {/* Background Image - Mobile optimized height with performance optimization */}
      <div 
        className="h-[500px] md:h-[600px] bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: "url('/assets/images/buildings/categorized/commercial/M3.webp')" }}
        aria-hidden="true"
      ></div>
      
      {/* Preload LCP image for faster loading */}
      <link 
        rel="preload" 
        href="/assets/images/buildings/categorized/commercial/M3.webp" 
        as="image" 
        fetchPriority="high"
        type="image/webp"
      />
      
      {/* Content - Mobile first design */}
      <div className="container mx-auto px-4 absolute inset-0 z-20 flex items-center">
        <div className="max-w-2xl w-full">
          <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-4 leading-tight">
            Premium Metal Buildings Throughout Florida
          </h1>
          <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 opacity-95">
            Design your perfect building with our 3D Designer or submit questions through our contact form.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={() => trackCustomEvent('click', 'CTA', '3D Designer - Hero')}
              className="w-full sm:w-auto"
            >
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white text-base md:text-lg shadow-lg">
                🎨 Try 3D Designer
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto bg-white hover:bg-gray-100 text-primary-900 text-base md:text-lg border-2 border-white shadow-xl font-bold"
              onClick={() => scrollToSection('services')}
            >
              View Buildings
            </Button>
          </div>
          
          {/* Mobile contact info */}
          <div className="mt-6 md:hidden">
            <div className="flex items-center justify-center gap-4 text-sm bg-black/30 rounded-lg p-3 backdrop-blur-sm">
              <a href="tel:+13219775059" className="text-accent font-semibold hover:underline">
                📞 (321) 977-5059
              </a>
              <span className="text-white/60">|</span>
              <span className="text-white/90">Free Quotes</span>
            </div>
          </div>
          
          {/* Scroll down indicator - desktop only */}
          <div className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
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
