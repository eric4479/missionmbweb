import { useEffect } from 'react';

const FAQSchema = () => {
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does a steel building cost in Florida?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Steel building costs in Florida typically range from $15-30 per square foot for basic structures, with custom buildings ranging $25-50+ per square foot. Final pricing depends on size, features, and site preparation. Contact us for a free detailed quote."
          }
        },
        {
          "@type": "Question", 
          "name": "Are steel buildings hurricane resistant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, properly engineered steel buildings are highly hurricane resistant. Our buildings are designed to meet Florida's strict wind load requirements and can withstand hurricane-force winds when properly anchored and engineered."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to build a steel building?",
          "acceptedAnswer": {
            "@type": "Answer", 
            "text": "Most steel buildings can be erected in 1-3 days once the foundation is prepared. Total project time including permits, foundation, and construction typically ranges from 2-6 weeks depending on size and complexity."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a permit for a steel building in Florida?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, most steel buildings require building permits in Florida. We assist with the permit process and provide all necessary engineering drawings and documentation required by local building departments."
          }
        },
        {
          "@type": "Question",
          "name": "What foundation is needed for a steel building?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Steel buildings typically require a concrete slab foundation or concrete footings with anchor bolts. The specific foundation requirements depend on building size, local soil conditions, and wind load requirements. We provide detailed foundation plans."
          }
        },
        {
          "@type": "Question",
          "name": "Can steel buildings be insulated?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, steel buildings can be insulated with various options including fiberglass blanket insulation, spray foam, or reflective insulation. Proper insulation improves energy efficiency and prevents condensation."
          }
        },
        {
          "@type": "Question",
          "name": "What warranty comes with steel buildings?",
          "acceptedAnswer": {
            "@type": "Answer", 
            "text": "Our steel buildings come with manufacturer warranties on materials and our workmanship warranty. Paint systems typically have 40-year warranties, and structural steel has lifetime warranties against defects."
          }
        },
        {
          "@type": "Question",
          "name": "Can I customize my steel building design?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely! We specialize in custom steel building designs. You can customize dimensions, door and window placement, colors, roofing, insulation, and additional features to meet your specific needs."
          }
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
};

export default FAQSchema;