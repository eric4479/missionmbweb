import { useEffect } from 'react';

const CriticalCSSInline = () => {
  useEffect(() => {
    // Inline critical CSS for above-the-fold content
    const criticalCSS = `
      /* Critical path CSS for immediate rendering */
      .hero-critical {
        min-height: 100vh;
        min-height: 100dvh;
        background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        text-align: center;
        position: relative;
      }
      
      .nav-critical {
        position: sticky;
        top: 0;
        z-index: 50;
        background: rgba(30, 58, 138, 0.95);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }
      
      .btn-critical {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.75rem 1.5rem;
        background: #f97316;
        color: white;
        border-radius: 0.5rem;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s ease;
        min-height: 44px;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      
      .btn-critical:hover,
      .btn-critical:focus {
        background: #ea580c;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(249, 115, 22, 0.4);
      }
      
      .btn-critical:active {
        transform: translateY(0);
      }
      
      .text-critical {
        font-family: 'Montserrat', sans-serif;
        line-height: 1.4;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      
      .mobile-optimized .btn-critical {
        min-height: 48px;
        padding: 1rem 2rem;
        font-size: 1.1rem;
      }
      
      .container-critical {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
      }
      
      @media (min-width: 768px) {
        .container-critical {
          padding: 0 2rem;
        }
      }
      
      /* Prevent flash of unstyled content */
      .loading-placeholder {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
      }
      
      @keyframes shimmer {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
      
      /* Accessibility improvements */
      .focus-visible:focus-visible {
        outline: 3px solid #f97316;
        outline-offset: 2px;
      }
      
      /* Reduced motion for performance */
      @media (prefers-reduced-motion: reduce) {
        .reduced-motion * {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    `;
    
    // Create and inject style element
    const styleId = 'critical-css-inline';
    let styleElement = document.getElementById(styleId) as HTMLStyleElement;
    
    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = styleId;
      styleElement.textContent = criticalCSS;
      document.head.insertBefore(styleElement, document.head.firstChild);
    }
    
    return () => {
      // Cleanup is handled by component unmount if needed
    };
  }, []);
  
  return null;
};

export default CriticalCSSInline;