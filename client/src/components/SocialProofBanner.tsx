import { Star, Users, Award, Clock } from "lucide-react";
import { trackEvent } from "@/hooks/use-analytics";

const SocialProofBanner = () => {
  const handleProofClick = (proofType: string) => {
    trackEvent('social_proof_click', 'engagement', proofType);
  };

  return (
    <section className="bg-gradient-to-r from-accent to-accent/90 text-white py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm md:text-base">
          
          {/* Customer Count */}
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => handleProofClick('customer_count')}
          >
            <Users className="h-5 w-5" />
            <span className="font-medium">500+ Happy Customers</span>
          </div>

          {/* Rating */}
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => handleProofClick('rating')}
          >
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="font-medium">4.9/5 Rating</span>
          </div>

          {/* Experience */}
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => handleProofClick('experience')}
          >
            <Award className="h-5 w-5" />
            <span className="font-medium">20+ Years Experience</span>
          </div>

          {/* Fast Response */}
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => handleProofClick('response_time')}
          >
            <Clock className="h-5 w-5" />
            <span className="font-medium">Same-Day Quotes</span>
          </div>

          {/* Licensed */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">✓</span>
            </div>
            <span className="font-medium">Licensed & Insured</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SocialProofBanner;