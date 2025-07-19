import { useEffect } from 'react';

interface PerformanceMetrics {
  fcp?: number;
  lcp?: number;
  cls?: number;
  fid?: number;
  ttfb?: number;
}

const PerformanceMonitorEnhanced = () => {
  useEffect(() => {
    let metrics: PerformanceMetrics = {};

    // Measure First Contentful Paint (FCP)
    const observeFCP = () => {
      if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.name === 'first-contentful-paint') {
              metrics.fcp = entry.startTime;
              console.log(`🎨 FCP: ${entry.startTime.toFixed(2)}ms`);
            }
          }
        });
        observer.observe({ entryTypes: ['paint'] });
      }
    };

    // Measure Largest Contentful Paint (LCP)
    const observeLCP = () => {
      if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          metrics.lcp = lastEntry.startTime;
          console.log(`🖼️ LCP: ${lastEntry.startTime.toFixed(2)}ms`);
        });
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
      }
    };

    // Measure Cumulative Layout Shift (CLS)
    const observeCLS = () => {
      if ('PerformanceObserver' in window) {
        let clsValue = 0;
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
            }
          }
          metrics.cls = clsValue;
          console.log(`📏 CLS: ${clsValue.toFixed(4)}`);
        });
        observer.observe({ entryTypes: ['layout-shift'] });
      }
    };

    // Measure Time to First Byte (TTFB)
    const measureTTFB = () => {
      if ('performance' in window && 'getEntriesByType' in performance) {
        const navigationEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
        if (navigationEntries.length > 0) {
          const ttfb = navigationEntries[0].responseStart - navigationEntries[0].requestStart;
          metrics.ttfb = ttfb;
          console.log(`⚡ TTFB: ${ttfb.toFixed(2)}ms`);
        }
      }
    };

    // Measure resource loading times
    const measureResources = () => {
      if ('performance' in window) {
        const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
        
        // Find slow resources (>150ms)
        const slowResources = resources.filter(resource => 
          resource.duration > 150 && 
          (resource.name.includes('.webp') || 
           resource.name.includes('.js') || 
           resource.name.includes('.css'))
        );
        
        slowResources.forEach(resource => {
          console.log(`🐌 Slow resource: ${resource.name}, ${resource.duration.toFixed(2)}ms`);
        });
      }
    };

    // Monitor JavaScript errors that could affect performance
    const monitorErrors = () => {
      window.addEventListener('error', (event) => {
        console.error('⚠️ JavaScript Error:', event.error);
      });

      window.addEventListener('unhandledrejection', (event) => {
        console.error('⚠️ Unhandled Promise Rejection:', event.reason);
      });
    };

    // Initialize all observers
    observeFCP();
    observeLCP();
    observeCLS();
    measureTTFB();
    monitorErrors();

    // Measure resources after load
    window.addEventListener('load', () => {
      setTimeout(measureResources, 1000);
      
      // Log summary after everything loads
      setTimeout(() => {
        console.log('📊 Performance Summary:', metrics);
        
        // Send metrics to analytics if needed
        if (window.gtag) {
          window.gtag('event', 'page_performance', {
            custom_parameter_fcp: metrics.fcp,
            custom_parameter_lcp: metrics.lcp,
            custom_parameter_cls: metrics.cls,
            custom_parameter_ttfb: metrics.ttfb
          });
        }
      }, 2000);
    });

    return () => {
      // Cleanup observers
      // Note: PerformanceObserver doesn't have a direct cleanup method
      // but the observers will be garbage collected when the component unmounts
    };
  }, []);

  return null;
};

export default PerformanceMonitorEnhanced;