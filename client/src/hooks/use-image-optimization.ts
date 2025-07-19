import { useState, useEffect } from 'react';

interface ImageOptimizationOptions {
  enableWebP: boolean;
  enableResponsive: boolean;
  quality: 'low' | 'medium' | 'high';
  connectionSpeed: 'slow' | 'fast' | 'unknown';
}

export const useImageOptimization = () => {
  const [options, setOptions] = useState<ImageOptimizationOptions>({
    enableWebP: false,
    enableResponsive: true,
    quality: 'high',
    connectionSpeed: 'unknown'
  });

  useEffect(() => {
    // Detect WebP support
    const supportsWebP = () => {
      if (typeof window === 'undefined') return false;
      
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };

    // Detect connection speed
    const getConnectionSpeed = () => {
      if ('connection' in navigator) {
        const connection = (navigator as any).connection;
        if (connection) {
          const slowConnections = ['slow-2g', '2g', '3g'];
          return slowConnections.includes(connection.effectiveType) ? 'slow' : 'fast';
        }
      }
      return 'unknown';
    };

    // Detect device capabilities
    const getQualityPreference = () => {
      const connection = getConnectionSpeed();
      const isMobile = window.innerWidth <= 768;
      const prefersReducedData = (navigator as any).connection?.saveData;

      if (prefersReducedData || connection === 'slow') return 'low';
      if (isMobile && connection !== 'fast') return 'medium';
      return 'high';
    };

    setOptions({
      enableWebP: supportsWebP(),
      enableResponsive: true,
      quality: getQualityPreference(),
      connectionSpeed: getConnectionSpeed()
    });
  }, []);

  const getOptimizedImageSrc = (originalSrc: string, width?: number) => {
    if (!originalSrc) return originalSrc;

    // Convert to optimized path if available
    const baseSrc = originalSrc.replace(/\.(jpg|jpeg|png)$/i, '');
    const extension = originalSrc.split('.').pop()?.toLowerCase();

    // Use WebP if supported and available
    if (options.enableWebP && !originalSrc.includes('.webp')) {
      const webpSrc = `${baseSrc}.webp`;
      return webpSrc;
    }

    // Use responsive sizing if width specified
    if (width && options.enableResponsive) {
      const sizes = [320, 640, 768, 1024, 1280, 1536];
      const optimalSize = sizes.find(size => size >= width) || sizes[sizes.length - 1];
      
      if (options.enableWebP) {
        return `${baseSrc}_${optimalSize}w.webp`;
      } else {
        return `${baseSrc}_${optimalSize}w.${extension}`;
      }
    }

    return originalSrc;
  };

  const getImageSrcSet = (baseSrc: string) => {
    if (!options.enableResponsive) return undefined;

    const baseWithoutExt = baseSrc.replace(/\.(jpg|jpeg|png|webp)$/i, '');
    const sizes = [320, 640, 768, 1024, 1280, 1536];
    
    const format = options.enableWebP ? 'webp' : 'jpg';
    
    return sizes
      .map(size => `${baseWithoutExt}_${size}w.${format} ${size}w`)
      .join(', ');
  };

  const getSizesAttribute = (fallback?: string) => {
    if (fallback) return fallback;

    // Default responsive sizes based on common layouts
    return `
      (max-width: 640px) 100vw,
      (max-width: 768px) 50vw,
      (max-width: 1024px) 33vw,
      25vw
    `.replace(/\s+/g, ' ').trim();
  };

  return {
    options,
    getOptimizedImageSrc,
    getImageSrcSet,
    getSizesAttribute
  };
};