import { useState } from 'react';
import { cn } from '@/lib/utils';
import LazyImage from './LazyImage';
import { useMobileOptimizations } from '@/hooks/use-mobile-optimizations';

interface SEOOptimizedImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  quality?: 'low' | 'medium' | 'high';
  loading?: 'eager' | 'lazy';
}

const SEOOptimizedImage = ({
  src,
  alt,
  title,
  className,
  width,
  height,
  priority = false,
  sizes,
  quality = 'high',
  loading = 'lazy'
}: SEOOptimizedImageProps) => {
  const { isMobile, connectionSpeed } = useMobileOptimizations();
  const [hasError, setHasError] = useState(false);

  // Generate responsive sizes based on device and connection
  const getResponsiveSizes = () => {
    if (sizes) return sizes;
    
    if (isMobile) {
      return connectionSpeed === 'slow' 
        ? '(max-width: 768px) 90vw, 50vw'
        : '(max-width: 768px) 100vw, 50vw';
    }
    
    return '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw';
  };

  // Optimize src based on device capabilities
  const getOptimizedSrc = () => {
    if (hasError) return src;
    
    // Use WebP if supported, fallback to original
    const supportsWebP = () => {
      if (typeof window === 'undefined') return false;
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };

    if (supportsWebP() && !src.includes('.webp')) {
      return src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    
    return src;
  };

  // Generate srcSet for responsive images
  const generateSrcSet = () => {
    const baseSrc = getOptimizedSrc();
    const extension = baseSrc.split('.').pop();
    const baseName = baseSrc.replace(`.${extension}`, '');
    
    // Generate different sizes for responsive loading
    const sizes = [400, 800, 1200, 1600];
    return sizes
      .map(size => `${baseName}_${size}w.${extension} ${size}w`)
      .join(', ');
  };

  const handleError = () => {
    setHasError(true);
  };

  return (
    <picture className={cn('block', className)}>
      {/* WebP source for modern browsers */}
      <source
        srcSet={generateSrcSet()}
        sizes={getResponsiveSizes()}
        type="image/webp"
      />
      
      {/* Fallback image */}
      <LazyImage
        src={getOptimizedSrc()}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={cn(
          'w-full h-auto',
          'text-crisp',
          quality === 'high' && 'high-contrast',
          className
        )}
        onError={handleError}
      />
      
      {/* Hidden image for SEO (schema.org compliance) */}
      <img
        src={src}
        alt={alt}
        title={title}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        className="sr-only"
        itemProp="image"
        aria-hidden="true"
      />
    </picture>
  );
};

export default SEOOptimizedImage;