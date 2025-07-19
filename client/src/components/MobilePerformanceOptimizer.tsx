import { useEffect } from 'react';
import { useMobileOptimizations } from '@/hooks/use-mobile-optimizations';

const MobilePerformanceOptimizer = () => {
  const { isMobile, connectionSpeed } = useMobileOptimizations();

  useEffect(() => {
    // Optimize for mobile performance
    if (isMobile) {
      // Reduce motion for better performance on mobile
      const reducedMotionMedia = '(prefers-reduced-motion: reduce)';
      if (window.matchMedia(reducedMotionMedia).matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.1s');
      }

      // Optimize scroll performance
      document.body.style.overscrollBehavior = 'none';

      // Disable hover effects on mobile to improve performance
      const style = document.createElement('style');
      style.textContent = `
        @media (pointer: coarse) {
          .hover\\:scale-105:hover { transform: none; }
          .hover\\:shadow-lg:hover { box-shadow: none; }
          .transition-transform { transition: none; }
        }
      `;
      document.head.appendChild(style);
    }

    // Connection-aware optimizations
    if (connectionSpeed === 'slow') {
      // Reduce image quality for slow connections
      const images = document.querySelectorAll('img[data-optimize]');
      images.forEach(img => {
        const src = img.getAttribute('src');
        if (src && src.includes('?')) {
          img.setAttribute('src', src.replace(/q=\d+/, 'q=50'));
        }
      });

      // Disable non-critical animations
      const style = document.createElement('style');
      style.textContent = `
        .animate-pulse,
        .animate-bounce,
        .animate-spin { animation: none; }
        * { transition-duration: 0.1s !important; }
      `;
      document.head.appendChild(style);
    }

    // Optimize viewport for mobile
    if (isMobile) {
      const viewport = document.querySelector('meta[name="viewport"]');
      if (viewport) {
        viewport.setAttribute('content', 
          'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes, viewport-fit=cover'
        );
      }
    }

    // Battery-aware optimizations
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        if (battery.level < 0.2 || battery.charging === false) {
          // Reduce performance-heavy features for low battery
          const style = document.createElement('style');
          style.textContent = `
            .animate-fade-in,
            .animate-slide-up,
            .animate-bounce { animation: none; }
            .transition-all { transition: none; }
            .backdrop-blur { backdrop-filter: none; }
          `;
          document.head.appendChild(style);
        }
      });
    }

  }, [isMobile, connectionSpeed]);

  return null;
};

export default MobilePerformanceOptimizer;