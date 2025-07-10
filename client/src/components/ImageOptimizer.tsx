
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface ImageOptimizerProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  quality?: number;
  sizes?: string;
}

const ImageOptimizer = ({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
  quality = 85,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
}: ImageOptimizerProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState('');

  // Generate responsive image URLs
  const generateSrcSet = (originalSrc: string) => {
    const baseSrc = originalSrc.replace(/\.(jpg|jpeg|png|webp)$/i, '');
    const extension = originalSrc.match(/\.(jpg|jpeg|png|webp)$/i)?.[1] || 'webp';
    
    return [
      `${baseSrc}_400w.${extension} 400w`,
      `${baseSrc}_800w.${extension} 800w`,
      `${baseSrc}_1200w.${extension} 1200w`,
      `${baseSrc}_1600w.${extension} 1600w`,
      `${baseSrc}_2000w.${extension} 2000w`
    ].join(', ');
  };

  // Detect WebP support
  const supportsWebP = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  };

  // Convert to WebP if supported
  const optimizeSrc = (originalSrc: string) => {
    if (supportsWebP() && !originalSrc.includes('.webp')) {
      return originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    return originalSrc;
  };

  useEffect(() => {
    setCurrentSrc(optimizeSrc(src));
  }, [src]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
    // Fallback to original format
    if (currentSrc !== src) {
      setCurrentSrc(src);
    }
  };

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Placeholder */}
      <div
        className={cn(
          'absolute inset-0 bg-gray-200 animate-pulse transition-opacity duration-300',
          isLoaded ? 'opacity-0' : 'opacity-100'
        )}
        style={{ width, height }}
      />
      
      {/* Optimized Image */}
      <picture>
        <source
          srcSet={generateSrcSet(optimizeSrc(src))}
          sizes={sizes}
          type="image/webp"
        />
        <img
          src={currentSrc}
          alt={alt}
          className={cn(
            'w-full h-full object-cover transition-opacity duration-300',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={handleLoad}
          onError={handleError}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          width={width}
          height={height}
          style={{ aspectRatio: width && height ? `${width}/${height}` : 'auto' }}
        />
      </picture>
    </div>
  );
};

export default ImageOptimizer;
