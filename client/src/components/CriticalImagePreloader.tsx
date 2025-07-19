import { useEffect } from 'react';

interface CriticalImagePreloaderProps {
  images: string[];
}

const CriticalImagePreloader = ({ images }: CriticalImagePreloaderProps) => {
  useEffect(() => {
    // Preload critical images with high priority
    images.forEach((src) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      link.setAttribute('fetchpriority', 'high');
      document.head.appendChild(link);
    });

    // Cleanup
    return () => {
      images.forEach((src) => {
        const existingLink = document.querySelector(`link[href="${src}"]`);
        if (existingLink && existingLink.parentNode) {
          existingLink.parentNode.removeChild(existingLink);
        }
      });
    };
  }, [images]);

  return null;
};

export default CriticalImagePreloader;