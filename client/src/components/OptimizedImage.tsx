import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: 'low' | 'medium' | 'high' | 'ultra';
  placeholder?: 'blur' | 'empty';
  onLoad?: () => void;
  onError?: () => void;
}

const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  sizes,
  quality = 'high',
  placeholder = 'blur',
  onLoad,
  onError
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || isInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px 0px', // Start loading 50px before the image comes into view
        threshold: 0.01
      }
    );

    if (placeholderRef.current) {
      observer.observe(placeholderRef.current);
    }

    return () => observer.disconnect();
  }, [priority, isInView]);

  // Generate optimized image sources
  const generateSources = () => {
    const baseSrc = src.replace(/\.(jpg|jpeg|png)$/i, '');
    const extension = src.split('.').pop()?.toLowerCase();
    
    // Quality settings
    const qualityMap = {
      low: 60,
      medium: 75,
      high: 85,
      ultra: 95
    };
    
    const q = qualityMap[quality];
    
    // Generate responsive sizes
    const breakpoints = [320, 640, 768, 1024, 1280, 1536];
    const webpSrcSet = breakpoints
      .map(bp => `${baseSrc}_${bp}w.webp ${bp}w`)
      .join(', ');
    
    const fallbackSrcSet = breakpoints
      .map(bp => `${baseSrc}_${bp}w.${extension} ${bp}w`)
      .join(', ');
    
    return { webpSrcSet, fallbackSrcSet, originalSrc: src };
  };

  // Handle image load
  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  // Handle image error
  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  // Generate sizes attribute
  const generateSizes = () => {
    if (sizes) return sizes;
    
    // Default responsive sizes
    return `
      (max-width: 640px) 100vw,
      (max-width: 768px) 50vw,
      (max-width: 1024px) 33vw,
      25vw
    `.replace(/\s+/g, ' ').trim();
  };

  const { webpSrcSet, fallbackSrcSet, originalSrc } = generateSources();

  // Blur placeholder SVG
  const blurPlaceholder = `data:image/svg+xml;base64,${btoa(`
    <svg width="${width || 400}" height="${height || 300}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f3f4f6;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e5e7eb;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad)"/>
      <circle cx="50%" cy="40%" r="20" fill="#d1d5db" opacity="0.6"/>
      <rect x="20%" y="65%" width="60%" height="8" rx="4" fill="#d1d5db" opacity="0.4"/>
      <rect x="30%" y="78%" width="40%" height="6" rx="3" fill="#d1d5db" opacity="0.3"/>
    </svg>
  `)}`;

  if (!isInView) {
    return (
      <div
        ref={placeholderRef}
        className={cn(
          'bg-gray-200 animate-pulse flex items-center justify-center',
          className
        )}
        style={{ width, height }}
        aria-label={`Loading ${alt}`}
      >
        {placeholder === 'blur' && (
          <img
            src={blurPlaceholder}
            alt=""
            className="w-full h-full object-cover opacity-50"
            aria-hidden="true"
          />
        )}
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className={cn(
          'bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-500 text-sm',
          className
        )}
        style={{ width, height }}
        role="img"
        aria-label={`Failed to load: ${alt}`}
      >
        <svg className="w-8 h-8 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
        Image unavailable
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Blur placeholder */}
      {!isLoaded && placeholder === 'blur' && (
        <img
          src={blurPlaceholder}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        />
      )}

      {/* Optimized image with WebP support */}
      <picture>
        {/* WebP source for modern browsers */}
        <source
          srcSet={webpSrcSet}
          sizes={generateSizes()}
          type="image/webp"
        />
        
        {/* Fallback for older browsers */}
        <source
          srcSet={fallbackSrcSet}
          sizes={generateSizes()}
          type={`image/${src.split('.').pop()}`}
        />
        
        {/* Final fallback */}
        <img
          ref={imgRef}
          src={originalSrc}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            'w-full h-full object-cover transition-opacity duration-300',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
        />
      </picture>

      {/* Loading indicator */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;