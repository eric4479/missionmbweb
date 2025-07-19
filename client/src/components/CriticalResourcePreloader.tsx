import { useEffect } from 'react';

const CriticalResourcePreloader = () => {
  useEffect(() => {
    // Preload critical images
    const criticalImages = [
      '/assets/images/steel-building-florida.webp',
      '/assets/images/M3.webp',
      '/assets/images/hero-bg.webp'
    ];

    // Preload critical fonts
    const criticalFonts = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
    ];

    // Create preload links for images
    criticalImages.forEach(src => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      link.fetchPriority = 'high';
      document.head.appendChild(link);
    });

    // Create preconnect links for external domains
    const preconnectDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://www.googletagmanager.com'
    ];

    preconnectDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });

    // DNS prefetch for faster loading
    const dnsPrefetchDomains = [
      'https://docs.google.com',
      'https://design.missionmb.com'
    ];

    dnsPrefetchDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = domain;
      document.head.appendChild(link);
    });

    // Preload critical CSS
    const criticalCSS = `
      .hero-section { min-height: 100vh; }
      .navbar { position: sticky; top: 0; z-index: 50; }
      .btn-primary { background-color: #d97706; color: white; }
      .animate-fade-in { opacity: 0; animation: fadeIn 0.6s ease-in-out forwards; }
      @keyframes fadeIn { to { opacity: 1; } }
    `;

    const style = document.createElement('style');
    style.textContent = criticalCSS;
    document.head.appendChild(style);

  }, []);

  return null;
};

export default CriticalResourcePreloader;