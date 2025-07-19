import { useEffect } from 'react';
import { useMobileOptimizations } from '@/hooks/use-mobile-optimizations';

const WebVitalsOptimizer = () => {
  const { isMobile, connectionSpeed } = useMobileOptimizations();

  useEffect(() => {
    // Optimize based on device and connection
    const optimizeForDevice = () => {
      const root = document.documentElement;

      if (isMobile) {
        // Mobile optimizations
        root.style.setProperty('--scroll-behavior', 'smooth');
        document.body.style.touchAction = 'manipulation';
        
        // Reduce image quality on slow connections
        if (connectionSpeed === 'slow') {
          root.style.setProperty('--image-quality', '75');
          document.body.classList.add('reduced-motion');
        }
      }

      // Preload critical fonts
      const fontLink = document.createElement('link');
      fontLink.rel = 'preload';
      fontLink.href = 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2';
      fontLink.as = 'font';
      fontLink.type = 'font/woff2';
      fontLink.crossOrigin = 'anonymous';
      document.head.appendChild(fontLink);
    };

    optimizeForDevice();

    // Implement intersection observer for lazy loading optimization
    const observerOptions = {
      threshold: 0.1,
      rootMargin: isMobile ? '50px' : '100px'
    };

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    }, observerOptions);

    // Observe all images with data-src
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach((img) => imageObserver.observe(img));

    // Resource hints for better loading
    const addResourceHints = () => {
      // DNS prefetch for external domains
      const domains = [
        'design.missionmb.com',
        'docs.google.com',
        'fonts.googleapis.com',
        'fonts.gstatic.com'
      ];

      domains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = `//${domain}`;
        document.head.appendChild(link);
      });

      // Preconnect to critical domains
      const preconnectDomains = [
        'https://fonts.googleapis.com',
        'https://fonts.gstatic.com'
      ];

      preconnectDomains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      });
    };

    addResourceHints();

    // Performance monitoring for images
    const monitorImagePerformance = () => {
      if ('PerformanceObserver' in window) {
        const imageObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.initiatorType === 'img' && entry.duration > 1000) {
              console.warn('🐌 Slow image load:', entry.name, `${entry.duration.toFixed(2)}ms`);
            }
          }
        });

        imageObserver.observe({ entryTypes: ['resource'] });
      }
    };

    monitorImagePerformance();

    return () => {
      imageObserver.disconnect();
    };
  }, [isMobile, connectionSpeed]);

  // Optimize CSS loading
  useEffect(() => {
    // Load non-critical CSS asynchronously
    const loadCSS = (href: string) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.media = 'print';
      link.onload = () => {
        link.media = 'all';
      };
      document.head.appendChild(link);
    };

    // Add any non-critical stylesheets here
    // loadCSS('/path/to/non-critical.css');
  }, []);

  return null;
};

export default WebVitalsOptimizer;