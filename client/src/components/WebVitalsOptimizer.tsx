import { useEffect } from "react";

interface WebVitalsOptimizerProps {
  children: React.ReactNode;
}

const WebVitalsOptimizer = ({ children }: WebVitalsOptimizerProps) => {
  useEffect(() => {
    // Preconnect to external domains
    const preconnectDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://design.missionmb.com'
    ];

    preconnectDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      document.head.appendChild(link);
    });

    // DNS prefetch for performance
    const dnsPrefetchDomains = [
      'https://docs.google.com',
      'https://www.google.com'
    ];

    dnsPrefetchDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = domain;
      document.head.appendChild(link);
    });

    // Optimize font loading
    const fontOptimization = () => {
      const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
      fontLinks.forEach(link => {
        link.setAttribute('rel', 'preload');
        link.setAttribute('as', 'style');
        link.setAttribute('onload', "this.onload=null;this.rel='stylesheet'");
      });
    };

    // Reduce layout shifts by setting image dimensions
    const optimizeImages = () => {
      const images = document.querySelectorAll('img:not([width]):not([height])');
      images.forEach((img: any) => {
        // Set aspect ratio to prevent layout shift
        img.style.aspectRatio = 'auto';
        img.style.height = 'auto';
      });
    };

    // Intersection Observer for lazy loading optimization
    const observeElements = () => {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const element = entry.target as HTMLElement;
                element.classList.add('animate-fadeInUp');
                observer.unobserve(element);
              }
            });
          },
          { 
            rootMargin: '50px 0px',
            threshold: 0.1 
          }
        );

        // Observe all sections for animation
        const sections = document.querySelectorAll('section');
        sections.forEach(section => observer.observe(section));
      }
    };

    // Optimize critical rendering path
    const optimizeCriticalPath = () => {
      // Move non-critical CSS to end of head
      const nonCriticalStyles = document.querySelectorAll('link[rel="stylesheet"]:not([data-critical])');
      nonCriticalStyles.forEach(link => {
        link.setAttribute('media', 'print');
        link.setAttribute('onload', "this.media='all'; this.onload=null;");
      });
    };

    // Run optimizations
    fontOptimization();
    optimizeImages();
    observeElements();
    optimizeCriticalPath();

    // Performance monitoring
    if ('PerformanceObserver' in window) {
      try {
        // Monitor Largest Contentful Paint (LCP)
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          console.log(`LCP: ${lastEntry.startTime.toFixed(2)}ms`);
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

        // Monitor First Input Delay (FID)
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            console.log(`FID: ${entry.processingStart - entry.startTime}ms`);
          });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });

        // Monitor Cumulative Layout Shift (CLS)
        const clsObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (!entry.hadRecentInput) {
              console.log(`CLS: ${entry.value}`);
            }
          });
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
      } catch (error) {
        console.warn('Performance monitoring not supported');
      }
    }

    // Cleanup function
    return () => {
      // Remove added elements if needed
      const addedLinks = document.querySelectorAll('link[rel="preconnect"], link[rel="dns-prefetch"]');
      addedLinks.forEach(link => {
        if (preconnectDomains.includes(link.getAttribute('href')!) || 
            dnsPrefetchDomains.includes(link.getAttribute('href')!)) {
          link.remove();
        }
      });
    };
  }, []);

  return <>{children}</>;
};

export default WebVitalsOptimizer;