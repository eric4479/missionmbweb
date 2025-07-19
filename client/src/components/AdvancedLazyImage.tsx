import { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { useImageOptimization } from '@/hooks/use-image-optimization';

interface AdvancedLazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  quality?: 'low' | 'medium' | 'high';
  placeholder?: 'blur' | 'empty' | 'skeleton';
  onLoad?: () => void;
  onError?: () => void;
  preload?: boolean;
}

const AdvancedLazyImage = ({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
  sizes,
  quality = 'high',
  placeholder = 'blur',
  onLoad,
  onError,
  preload = false
}: AdvancedLazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [hasError, setHasError] = useState(false);
  const [loadAttempts, setLoadAttempts] = useState(0);
  
  const imgRef = useRef<HTMLImageElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  
  const { getOptimizedImageSrc, getImageSrcSet, getSizesAttribute } = useImageOptimization();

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
        rootMargin: '150px 0px', // Start loading earlier for smoother UX
        threshold: 0.01
      }
    );

    const element = placeholderRef.current || imgRef.current;
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [priority, isInView]);

  // Preload critical images
  useEffect(() => {
    if (priority || preload) {
      const optimizedSrc = getOptimizedImageSrc(src, width);
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = optimizedSrc;
      if (sizes) {
        link.setAttribute('imagesizes', getSizesAttribute(sizes));
      }
      document.head.appendChild(link);

      // Cleanup
      return () => {
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      };
    }
  }, [src, priority, preload, width, sizes, getOptimizedImageSrc, getSizesAttribute]);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setLoadAttempts(prev => prev + 1);
    
    // Try fallback formats on error
    if (loadAttempts === 0) {
      // First attempt failed, try JPEG fallback
      const fallbackSrc = src.replace(/\.webp$/i, '.jpg');
      if (imgRef.current && fallbackSrc !== src) {
        imgRef.current.src = fallbackSrc;
        return;
      }
    }
    
    setHasError(true);
    onError?.();
  }, [src, loadAttempts, onError]);

  // Generate optimized sources
  const optimizedSrc = getOptimizedImageSrc(src, width);
  const srcSet = getImageSrcSet(src);
  const sizesAttr = getSizesAttribute(sizes);

  // Progressive blur placeholder
  const blurPlaceholder = `data:image/svg+xml;base64,${btoa(`
    <svg width="${width || 400}" height="${height || 300}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:#f1f5f9;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#e2e8f0;stop-opacity:0.8" />
          <stop offset="100%" style="stop-color:#f1f5f9;stop-opacity:1" />
        </linearGradient>
        <filter id="blur">
          <feGaussianBlur stdDeviation="1"/>
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#shimmer)"/>
      <circle cx="50%" cy="40%" r="12" fill="#cbd5e1" opacity="0.4" filter="url(#blur)"/>
      <rect x="30%" y="60%" width="40%" height="6" rx="3" fill="#cbd5e1" opacity="0.3"/>
      <rect x="25%" y="70%" width="50%" height="4" rx="2" fill="#cbd5e1" opacity="0.2"/>
      <animateTransform attributeName="transform" type="translate" values="-100 0;100 0;-100 0" dur="2s" repeatCount="indefinite"/>
    </svg>
  `)}`;

  // Skeleton placeholder
  const skeletonPlaceholder = (
    <div className="animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer">
      <div className="w-full h-full bg-gray-200 rounded"></div>
    </div>
  );

  // Loading state
  if (!isInView) {
    return (
      <div
        ref={placeholderRef}
        className={cn(
          'relative overflow-hidden bg-gray-100',
          className
        )}
        style={{ width, height }}
        aria-label={`Loading ${alt}`}
      >
        {placeholder === 'blur' && (
          <img
            src={blurPlaceholder}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        )}
        {placeholder === 'skeleton' && skeletonPlaceholder}
        {placeholder === 'empty' && <div className="w-full h-full bg-gray-100"></div>}
      </div>
    );
  }

  // Error state
  if (hasError) {
    return (
      <div
        className={cn(
          'bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400',
          className
        )}
        style={{ width, height }}
        role="img"
        aria-label={`Failed to load: ${alt}`}
      >
        <svg className="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
        <span className="text-xs">Image unavailable</span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Blur placeholder while loading */}
      {!isLoaded && placeholder === 'blur' && (
        <img
          src={blurPlaceholder}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          aria-hidden="true"
        />
      )}
      
      {!isLoaded && placeholder === 'skeleton' && (
        <div className="absolute inset-0">{skeletonPlaceholder}</div>
      )}

      {/* Main optimized image */}
      <picture>
        {/* WebP source for modern browsers */}
        {srcSet && (
          <source
            srcSet={srcSet.replace(/\.jpg/g, '.webp')}
            sizes={sizesAttr}
            type="image/webp"
          />
        )}
        
        {/* JPEG fallback */}
        {srcSet && (
          <source
            srcSet={srcSet}
            sizes={sizesAttr}
            type="image/jpeg"
          />
        )}
        
        {/* Final fallback image */}
        <img
          ref={imgRef}
          src={optimizedSrc}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className={cn(
            'w-full h-full object-cover transition-all duration-500 ease-out',
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          )}
          onLoad={handleLoad}
          onError={handleError}
        />
      </picture>

      {/* Loading indicator */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/20 backdrop-blur-sm">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Performance indicator (development only) */}
      {process.env.NODE_ENV === 'development' && isLoaded && (
        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded opacity-75">
          ✓ Optimized
        </div>
      )}
    </div>
  );
};

export default AdvancedLazyImage;