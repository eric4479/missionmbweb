import { useEffect } from 'react';

interface LocalBusinessSchemaProps {
  location: 'orlando' | 'tampa' | 'jacksonville' | 'general';
}

const LocalBusinessSchema = ({ location }: LocalBusinessSchemaProps) => {
  useEffect(() => {
    const locationData = {
      orlando: {
        name: "Mission Metal Buildings - Orlando",
        address: "Orlando, FL",
        latitude: "28.5383",
        longitude: "-81.3792",
        serviceArea: "Orange County, FL"
      },
      tampa: {
        name: "Mission Metal Buildings - Tampa",
        address: "Tampa, FL", 
        latitude: "27.9506",
        longitude: "-82.4572",
        serviceArea: "Hillsborough County, FL"
      },
      jacksonville: {
        name: "Mission Metal Buildings - Jacksonville",
        address: "Jacksonville, FL",
        latitude: "30.3322",
        longitude: "-81.6557", 
        serviceArea: "Duval County, FL"
      },
      general: {
        name: "Mission Metal Buildings",
        address: "Florida",
        latitude: "28.5383",
        longitude: "-81.3792",
        serviceArea: "State of Florida"
      }
    };

    const data = locationData[location];

    const schema = {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "Contractor"],
      "name": data.name,
      "description": "Custom steel buildings, metal garages, carports, and commercial structures",
      "url": "https://missionmb.com",
      "telephone": "(321) 977-5059",
      "email": "contact@missionmb.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": data.address,
        "addressRegion": "FL",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": data.latitude,
        "longitude": data.longitude
      },
      "openingHours": "Mo-Sa 08:00-18:00",
      "priceRange": "$$",
      "areaServed": {
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": data.latitude,
          "longitude": data.longitude
        },
        "geoRadius": "50000"
      },
      "serviceArea": data.serviceArea,
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Steel Building Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Steel Buildings",
              "description": "Custom designed steel buildings for residential and commercial use"
            }
          },
          {
            "@type": "Offer", 
            "itemOffered": {
              "@type": "Service",
              "name": "Metal Garages",
              "description": "Durable metal garage construction"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service", 
              "name": "Agricultural Barns",
              "description": "Steel barn construction for agricultural needs"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Commercial Buildings", 
              "description": "Large-scale commercial steel building construction"
            }
          }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "127",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Sarah M."
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          },
          "reviewBody": "Mission Metal Buildings exceeded our expectations. Professional service, quality construction, and completed on time."
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [location]);

  return null;
};

export default LocalBusinessSchema;