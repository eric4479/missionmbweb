
import { Helmet } from 'react-helmet';
import { useLocation } from 'wouter';

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  type?: string;
  structured?: any;
}

const SEOHead = ({ 
  title, 
  description, 
  image = "/assets/images/buildings/download.webp",
  type = "website",
  structured
}: SEOHeadProps) => {
  const [location] = useLocation();
  
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://missionmb.com';
  const fullUrl = `${siteUrl}${location}`;
  
  const defaultTitle = "Mission Metal Buildings - Premium Steel Buildings in Florida";
  const defaultDescription = "Custom steel buildings, carports, garages, and commercial structures in Florida. Quality construction, competitive pricing, and expert installation. Get your free quote today!";
  
  const pageTitle = title ? `${title} | Mission Metal Buildings` : defaultTitle;
  const pageDescription = description || defaultDescription;
  const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="title" content={pageTitle} />
      <meta name="description" content={pageDescription} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content="Mission Metal Buildings" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content="Mission Metal Buildings" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={pageTitle} />
      <meta property="twitter:description" content={pageDescription} />
      <meta property="twitter:image" content={imageUrl} />
      
      {/* Additional SEO */}
      <link rel="canonical" href={fullUrl} />
      <meta name="theme-color" content="#2563eb" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="application-name" content="Mission Metal Buildings" />
      
      {/* Structured Data */}
      {structured && (
        <script type="application/ld+json">
          {JSON.stringify(structured)}
        </script>
      )}
      
      {/* Performance hints */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://design.missionmb.com" />
      <link rel="dns-prefetch" href="https://docs.google.com" />
    </Helmet>
  );
};

export default SEOHead;
