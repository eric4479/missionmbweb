import React, { useState, useEffect } from "react";
import { Button } from '@/components/ui/button';
import { ChevronUp } from 'lucide-react';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollToTop } = useSmoothScroll();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <Button
      onClick={scrollToTop}
      className="fixed bottom-4 right-4 z-50 bg-accent hover:bg-accent/90 text-white rounded-full p-3 shadow-lg transition-all duration-300"
      size="sm"
      aria-label="Back to top"
    >
      <ChevronUp className="h-5 w-5" />
    </Button>
  );
};

export default BackToTop;