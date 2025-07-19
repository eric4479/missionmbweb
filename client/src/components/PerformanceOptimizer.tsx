import { useEffect } from 'react';

const PerformanceOptimizer = () => {
  useEffect(() => {
    // Optimize font loading
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.as = 'font';
    fontLink.type = 'font/woff2';
    fontLink.href = 'https://fonts.gstatic.com/s/montserrat/v30/JTUSjIg1_i6t8kCHKm459WlhyyTh89Y.woff2';
    fontLink.crossOrigin = 'anonymous';
    document.head.appendChild(fontLink);

    // Reduce layout shifts by setting image dimensions
    const style = document.createElement('style');
    style.textContent = `
      .hero-image {
        aspect-ratio: 16/9;
        width: 100%;
        height: auto;
      }
      
      .building-card img {
        aspect-ratio: 4/3;
        width: 100%;
        height: auto;
      }
      
      /* Prevent forced reflows */
      .smooth-transition {
        will-change: transform;
        transform: translateZ(0);
      }
      
      /* Optimize critical rendering path */
      .above-fold {
        contain: layout style paint;
      }
    `;
    document.head.appendChild(style);

    // Optimize images with intersection observer and performance tracking
    const optimizeImages = () => {
      const images = document.querySelectorAll('img[data-src]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.getAttribute('data-src');
            if (src) {
              const startTime = performance.now();
              img.onload = () => {
                const loadTime = performance.now() - startTime;
                if (loadTime > 200) {
                  console.warn(`Slow image load: ${src} took ${loadTime.toFixed(2)}ms`);
                }
              };
              img.src = src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      }, {
        rootMargin: '150px 0px', // Increased preload margin
        threshold: 0.01
      });

      images.forEach((img) => imageObserver.observe(img));
    };

    // Track Core Web Vitals
    const trackCoreWebVitals = () => {
      if ('PerformanceObserver' in window) {
        // LCP tracking
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          const lcp = lastEntry.startTime;
          console.log(`🎯 LCP: ${lcp.toFixed(2)}ms`, lcp > 2500 ? '❌ Needs improvement' : '✅ Good');
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

        // CLS tracking  
        let clsValue = 0;
        const clsObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!(entry as any).hadRecentInput) {
              clsValue += (entry as any).value;
            }
          }
          if (clsValue > 0) {
            console.log(`📐 CLS: ${clsValue.toFixed(4)}`, clsValue > 0.1 ? '❌ Needs improvement' : '✅ Good');
          }
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
      }
    };

    trackCoreWebVitals();

    // Run optimization after page load
    if (document.readyState === 'complete') {
      optimizeImages();
    } else {
      window.addEventListener('load', optimizeImages);
    }

    return () => {
      window.removeEventListener('load', optimizeImages);
    };
  }, []);

  return null;
};

export default PerformanceOptimizer;