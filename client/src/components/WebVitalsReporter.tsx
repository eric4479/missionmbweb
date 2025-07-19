import { useEffect } from 'react';

interface WebVitalsMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
}

const WebVitalsReporter = () => {
  useEffect(() => {
    // Only run in production or when specifically enabled
    if (process.env.NODE_ENV !== 'development') {
      return;
    }

    let cls = 0;
    let lcp = 0;
    let fid = 0;
    let fcp = 0;
    let inp = 0;

    // Cumulative Layout Shift (CLS)
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          cls += (entry as any).value;
        }
      }
      reportMetric('CLS', cls);
    });

    // Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      lcp = lastEntry.startTime;
      reportMetric('LCP', lcp);
    });

    // First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        fid = (entry as any).processingStart - entry.startTime;
        reportMetric('FID', fid);
      }
    });

    // First Contentful Paint (FCP)
    const fcpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          fcp = entry.startTime;
          reportMetric('FCP', fcp);
        }
      }
    });

    // Interaction to Next Paint (INP)
    const inpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        inp = Math.max(inp, (entry as any).processingStart - entry.startTime);
        reportMetric('INP', inp);
      }
    });

    // Start observing
    try {
      clsObserver.observe({ entryTypes: ['layout-shift'] });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      fidObserver.observe({ entryTypes: ['first-input'] });
      fcpObserver.observe({ entryTypes: ['paint'] });
      inpObserver.observe({ entryTypes: ['first-input', 'layout-shift'] });
    } catch (e) {
      console.warn('Web Vitals observation not supported:', e);
    }

    const reportMetric = (name: string, value: number) => {
      const rating = getRating(name, value);
      
      // Log to console in development
      console.log(`📊 ${name}: ${value.toFixed(2)}ms (${rating})`);
      
      // Report to analytics if available
      if (typeof gtag !== 'undefined') {
        gtag('event', name, {
          value: Math.round(value),
          metric_rating: rating,
          custom_map: { metric_value: value }
        });
      }
    };

    const getRating = (metric: string, value: number): 'good' | 'needs-improvement' | 'poor' => {
      const thresholds: Record<string, [number, number]> = {
        'CLS': [0.1, 0.25],
        'LCP': [2500, 4000],
        'FID': [100, 300],
        'FCP': [1800, 3000],
        'INP': [200, 500]
      };

      const [good, poor] = thresholds[metric] || [0, 0];
      
      if (value <= good) return 'good';
      if (value <= poor) return 'needs-improvement';
      return 'poor';
    };

    // Cleanup observers
    return () => {
      clsObserver.disconnect();
      lcpObserver.disconnect();
      fidObserver.disconnect();
      fcpObserver.disconnect();
      inpObserver.disconnect();
    };
  }, []);

  // Monitor resource loading performance
  useEffect(() => {
    const resourceObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.duration > 200) {
          console.warn('🐌 Slow resource:', entry.name, `${entry.duration.toFixed(2)}ms`);
        }
      }
    });

    try {
      resourceObserver.observe({ entryTypes: ['resource'] });
    } catch (e) {
      console.warn('Resource timing observation not supported:', e);
    }

    return () => resourceObserver.disconnect();
  }, []);

  return null;
};

export default WebVitalsReporter;