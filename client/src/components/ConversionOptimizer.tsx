import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Calculator } from "lucide-react";
import { trackEvent } from "@/hooks/use-analytics";

const ConversionOptimizer = () => {
  const [timeOnPage, setTimeOnPage] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showUrgency, setShowUrgency] = useState(false);

  useEffect(() => {
    // Track time on page
    const timer = setInterval(() => {
      setTimeOnPage(prev => prev + 1);
    }, 1000);

    // Track scroll percentage
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      setScrollPercent(scrolled);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Show urgency message after 30 seconds or 50% scroll
    if (timeOnPage > 30 || scrollPercent > 50) {
      setShowUrgency(true);
    }
  }, [timeOnPage, scrollPercent]);

  const handleUrgencyClick = (action: string) => {
    trackEvent('urgency_conversion', 'engagement', action);
    
    if (action === 'quote') {
      window.open('https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform', '_blank');
    } else if (action === 'call') {
      window.location.href = 'tel:+13219775059';
    } else if (action === 'designer') {
      window.open('https://design.missionmb.com/', '_blank');
    }
  };

  // Exit-intent detection
  useEffect(() => {
    let hasShownExitIntent = false;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownExitIntent && timeOnPage > 10) {
        hasShownExitIntent = true;
        trackEvent('exit_intent', 'engagement', 'detected');
        
        // Show exit-intent modal or offer
        const confirmed = confirm(
          "Wait! Before you go... Get your FREE quote in under 2 minutes! Our 3D designer makes it easy to visualize your perfect steel building."
        );
        
        if (confirmed) {
          trackEvent('exit_intent', 'conversion', 'accepted');
          window.open('https://design.missionmb.com/', '_blank');
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [timeOnPage]);

  if (!showUrgency) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-sm">
      <div className="bg-accent text-white p-4 rounded-lg shadow-xl animate-pulse">
        <div className="text-sm font-medium mb-3">
          🔥 Limited Time: Free 3D Design Service!
        </div>
        <div className="text-xs mb-4 opacity-90">
          Over 50 Florida customers got quotes this week. Don't miss out on our free design consultation!
        </div>
        
        <div className="grid grid-cols-3 gap-2">
          <Button
            size="sm"
            variant="secondary"
            className="text-xs p-2 h-auto"
            onClick={() => handleUrgencyClick('designer')}
          >
            <Calculator className="h-3 w-3 mb-1" />
            3D Design
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="text-xs p-2 h-auto"
            onClick={() => handleUrgencyClick('quote')}
          >
            <MessageSquare className="h-3 w-3 mb-1" />
            Free Quote
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="text-xs p-2 h-auto"
            onClick={() => handleUrgencyClick('call')}
          >
            <Phone className="h-3 w-3 mb-1" />
            Call Now
          </Button>
        </div>
        
        <button
          className="absolute top-1 right-2 text-white/70 hover:text-white text-lg leading-none"
          onClick={() => setShowUrgency(false)}
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ConversionOptimizer;