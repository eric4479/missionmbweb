import { useEffect } from 'react';

const PerformanceMonitor = () => {
  useEffect(() => {
    // Monitor Core Web Vitals
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint (LCP)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP:', lastEntry.startTime);
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay (FID)
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.log('FID:', entry.processingStart - entry.startTime);
        }
      });
      fidObserver.observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift (CLS)
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            console.log('CLS:', entry.value);
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      // Resource loading performance
      const resourceObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 100) {
            console.log('Slow resource:', entry.name, entry.duration);
          }
        }
      });
      resourceObserver.observe({ entryTypes: ['resource'] });

      return () => {
        lcpObserver.disconnect();
        fidObserver.disconnect();
        clsObserver.disconnect();
        resourceObserver.disconnect();
      };
    }

    // Monitor viewport changes for mobile optimization
    const handleResize = () => {
      const viewport = {
        width: window.innerWidth,
        height: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio,
        userAgent: navigator.userAgent
      };
      
      // Detect mobile devices and optimize accordingly
      const isMobile = viewport.width <= 768;
      if (isMobile) {
        document.body.classList.add('mobile-optimized');
      } else {
        document.body.classList.remove('mobile-optimized');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Preload critical resources
    const preloadCriticalResources = () => {
      const criticalImages = [
        '/assets/images/buildings/categorized/commercial/M1.webp',
        '/assets/images/buildings/categorized/garages/G1.webp'
      ];

      criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        link.type = 'image/webp';
        document.head.appendChild(link);
      });
    };

    preloadCriticalResources();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return null;
};

export default PerformanceMonitor;