import { useEffect } from 'react';
import { useLocation } from 'wouter';

const AdvancedSEOOptimizer = () => {
  const [location] = useLocation();

  useEffect(() => {
    // Add canonical URLs
    const addCanonical = () => {
      const existing = document.querySelector('link[rel="canonical"]');
      if (existing) existing.remove();
      
      const canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = `https://missionmb.com${location}`;
      document.head.appendChild(canonical);
    };

    // Add alternate hreflang for different locations
    const addHreflang = () => {
      const existingHreflangs = document.querySelectorAll('link[hreflang]');
      existingHreflangs.forEach(link => link.remove());

      const hreflangs = [
        { href: 'https://missionmb.com/', hreflang: 'en-US' },
        { href: 'https://missionmb.com/orlando', hreflang: 'en-US-FL' },
        { href: 'https://missionmb.com/tampa', hreflang: 'en-US-FL' },
        { href: 'https://missionmb.com/jacksonville', hreflang: 'en-US-FL' }
      ];

      hreflangs.forEach(({ href, hreflang }) => {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = hreflang;
        link.href = href;
        document.head.appendChild(link);
      });
    };

    // Add breadcrumb structured data
    const addBreadcrumbSchema = () => {
      const existing = document.querySelector('#breadcrumb-schema');
      if (existing) existing.remove();

      const pathSegments = location.split('/').filter(Boolean);
      const breadcrumbItems = [
        { name: 'Home', url: 'https://missionmb.com/' }
      ];

      let currentPath = '';
      pathSegments.forEach((segment, index) => {
        currentPath += '/' + segment;
        const name = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
        breadcrumbItems.push({
          name: name,
          url: `https://missionmb.com${currentPath}`
        });
      });

      if (breadcrumbItems.length > 1) {
        const breadcrumbSchema = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": breadcrumbItems.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.url
          }))
        };

        const script = document.createElement('script');
        script.id = 'breadcrumb-schema';
        script.type = 'application/ld+json';
        script.text = JSON.stringify(breadcrumbSchema);
        document.head.appendChild(script);
      }
    };

    // Add organization schema
    const addOrganizationSchema = () => {
      const existing = document.querySelector('#organization-schema');
      if (existing) existing.remove();

      const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Mission Metal Buildings",
        "url": "https://missionmb.com",
        "logo": "https://missionmb.com/favicon.svg",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+1-321-977-5059",
          "contactType": "Customer Service",
          "areaServed": "US-FL",
          "availableLanguage": "English"
        },
        "address": {
          "@type": "PostalAddress",
          "addressRegion": "FL",
          "addressCountry": "US"
        },
        "sameAs": [
          "https://www.facebook.com/missionmetalbuildings",
          "https://www.linkedin.com/company/mission-metal-buildings"
        ]
      };

      const script = document.createElement('script');
      script.id = 'organization-schema';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(organizationSchema);
      document.head.appendChild(script);
    };

    // Add robots meta tag dynamically
    const addRobotsMeta = () => {
      const existing = document.querySelector('meta[name="robots"]');
      if (existing) existing.remove();

      const robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
      document.head.appendChild(robots);
    };

    // Execute all optimizations
    addCanonical();
    addHreflang();
    addBreadcrumbSchema();
    addOrganizationSchema();
    addRobotsMeta();

  }, [location]);

  return null;
};

export default AdvancedSEOOptimizer;