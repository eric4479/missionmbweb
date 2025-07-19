import { useCallback } from 'react';

// Easing function for smooth animations
const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
};

// Custom smooth scroll with animation
const animatedScrollTo = (targetPosition: number, duration: number = 800) => {
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime: number | null = null;

  const animation = (currentTime: number) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    
    const easedProgress = easeInOutCubic(progress);
    const currentPosition = startPosition + (distance * easedProgress);
    
    window.scrollTo(0, currentPosition);
    
    if (progress < 1) {
      requestAnimationFrame(animation);
    }
  };
  
  requestAnimationFrame(animation);
};

export const useSmoothScroll = () => {
  const scrollToSection = useCallback((sectionId: string, offset: number = 0) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Dynamic navbar height calculation
      const navbar = document.querySelector('header');
      const navbarHeight = navbar ? navbar.offsetHeight : 60;
      const targetPosition = element.offsetTop - navbarHeight - offset;
      
      animatedScrollTo(targetPosition, 800);
      
      // Add highlight effect to target section
      element.classList.add('scroll-target-highlight');
      setTimeout(() => {
        element.classList.remove('scroll-target-highlight');
      }, 1500);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    animatedScrollTo(0, 600);
  }, []);

  return { scrollToSection, scrollToTop };
};

// Enhanced utility function for handling hash links
export const handleSmoothScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, offset: number = 0) => {
  if (href.startsWith('#')) {
    e.preventDefault();
    const sectionId = href.substring(1);
    const element = document.getElementById(sectionId);
    if (element) {
      const navbar = document.querySelector('header');
      const navbarHeight = navbar ? navbar.offsetHeight : 60;
      const targetPosition = element.offsetTop - navbarHeight - offset;
      
      animatedScrollTo(targetPosition, 800);
      
      // Update URL hash without triggering scroll
      if (history.pushState) {
        history.pushState(null, '', href);
      } else {
        location.hash = href;
      }
      
      // Add highlight effect
      element.classList.add('scroll-target-highlight');
      setTimeout(() => {
        element.classList.remove('scroll-target-highlight');
      }, 1500);
    }
  }
};