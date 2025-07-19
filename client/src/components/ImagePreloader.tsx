import { useEffect } from 'react';

interface ImagePreloaderProps {
  images: string[];
  priority?: boolean;
}

const ImagePreloader = ({ images, priority = false }: ImagePreloaderProps) => {
  useEffect(() => {
    if (!priority) {
      // Preload on idle or after initial render
      const preloadOnIdle = () => {
        images.forEach((src) => {
          const img = new Image();
          img.src = src;
        });
      };

      if ('requestIdleCallback' in window) {
        requestIdleCallback(preloadOnIdle);
      } else {
        setTimeout(preloadOnIdle, 100);
      }
    } else {
      // Immediate preload for critical images
      images.forEach((src) => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });
    }
  }, [images, priority]);

  return null;
};

export default ImagePreloader;