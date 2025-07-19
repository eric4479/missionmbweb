
import React, { useState, useEffect } from 'react';

interface CriticalHeroImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

const CriticalHeroImage: React.FC<CriticalHeroImageProps> = ({
  src,
  alt,
  className = '',
  priority = false
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (priority) {
      // Preload critical images immediately
      const img = new Image();
      img.onload = () => setIsLoaded(true);
      img.onerror = () => setHasError(true);
      img.src = src;
    }
  }, [src, priority]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Optimized background image with preload */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-300"
        style={{
          backgroundImage: `url('${src}')`,
          opacity: isLoaded ? 1 : 0.8,
        }}
        aria-hidden="true"
      />
      
      {/* Fallback for failed loads */}
      {hasError && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 to-primary-900" />
      )}
      
      {/* Loading state */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
      )}
      
      {/* Hidden img element for proper loading events */}
      <img
        src={src}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className="absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none"
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
      />
    </div>
  );
};

export default CriticalHeroImage;
