import { useEffect } from 'react';

const CriticalCSS = () => {
  useEffect(() => {
    // Inline critical CSS for above-the-fold content
    const criticalCSS = `
      /* Critical styles for hero section and navigation */
      .hero-critical {
        background-color: #1e3a8a;
        color: white;
        min-height: 500px;
        position: relative;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
      }
      
      /* Navigation critical styles */
      .nav-critical {
        position: sticky;
        top: 0;
        z-index: 50;
        background-color: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
      }
      
      /* Button critical styles */
      .btn-critical {
        padding: 0.75rem 1.5rem;
        border-radius: 0.375rem;
        font-weight: 600;
        transition: all 0.2s;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      
      .btn-primary {
        background-color: #f97316;
        color: white;
      }
      
      .btn-primary:hover {
        background-color: #ea580c;
      }
      
      /* Typography critical styles */
      .heading-critical {
        font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
        font-weight: 700;
        line-height: 1.2;
      }
      
      /* Layout critical styles */
      .container-critical {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
      }
      
      /* Mobile optimizations */
      @media (max-width: 768px) {
        .hero-critical {
          min-height: 500px;
        }
        
        .btn-critical {
          width: 100%;
          padding: 1rem 1.5rem;
          font-size: 1.125rem;
        }
        
        .heading-critical {
          font-size: 1.875rem;
        }
      }
      
      /* Font loading optimization */
      @font-face {
        font-family: 'Montserrat';
        font-style: normal;
        font-weight: 400 700;
        font-display: swap;
        src: url('https://fonts.gstatic.com/s/montserrat/v30/JTUSjIg1_i6t8kCHKm459WlhyyTh89Y.woff2') format('woff2');
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
    `;
    
    // Create style element
    const styleElement = document.createElement('style');
    styleElement.textContent = criticalCSS;
    styleElement.setAttribute('data-critical', 'true');
    
    // Insert at the beginning of head for highest priority
    document.head.insertBefore(styleElement, document.head.firstChild);
    
    return () => {
      // Cleanup on unmount
      const criticalStyles = document.querySelectorAll('[data-critical="true"]');
      criticalStyles.forEach(style => style.remove());
    };
  }, []);

  return null;
};

export default CriticalCSS;