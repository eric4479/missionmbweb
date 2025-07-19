import { useState } from "react";

interface SEOOptimizedImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  caption?: string;
  lazy?: boolean;
}

const SEOOptimizedImage = ({ 
  src, 
  alt, 
  title, 
  className = "", 
  width, 
  height,
  priority = false,
  caption,
  lazy = true
}: SEOOptimizedImageProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Generate WebP and fallback sources
  const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  const fallbackSrc = src;

  return (
    <figure className={`relative ${className}`}>
      {!imageError ? (
        <picture>
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={fallbackSrc}
            alt={alt}
            title={title}
            width={width}
            height={height}
            loading={priority ? "eager" : lazy ? "lazy" : "eager"}
            fetchPriority={priority ? "high" : "auto"}
            onLoad={handleImageLoad}
            onError={handleImageError}
            className={`transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            } ${className}`}
            style={{
              maxWidth: '100%',
              height: 'auto',
            }}
          />
        </picture>
      ) : (
        <div 
          className={`bg-neutral-200 flex items-center justify-center text-neutral-500 ${className}`}
          style={{ width: width || '100%', height: height || 200 }}
        >
          <span className="text-sm">Image unavailable</span>
        </div>
      )}
      
      {caption && (
        <figcaption className="text-sm text-neutral-600 mt-2 text-center italic">
          {caption}
        </figcaption>
      )}
      
      {/* Placeholder while loading */}
      {!imageLoaded && !imageError && (
        <div 
          className="absolute inset-0 bg-neutral-200 animate-pulse"
          style={{ 
            width: width || '100%', 
            height: height || '100%' 
          }}
        />
      )}
    </figure>
  );
};

export default SEOOptimizedImage;