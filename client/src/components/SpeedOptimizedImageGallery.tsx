import { useState, useRef, useCallback } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { useMobileOptimizations } from '@/hooks/use-mobile-optimizations';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  thumbnail?: string;
}

interface SpeedOptimizedImageGalleryProps {
  images: GalleryImage[];
  title?: string;
  showCategories?: boolean;
}

const SpeedOptimizedImageGallery = ({ 
  images, 
  title = "Project Gallery",
  showCategories = true 
}: SpeedOptimizedImageGalleryProps) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const galleryRef = useRef<HTMLDivElement>(null);
  const { isMobile, connectionSpeed } = useMobileOptimizations();

  // Intersection observer for lazy loading
  const isVisible = useIntersectionObserver(galleryRef, { 
    threshold: 0.1,
    rootMargin: '200px'
  });

  // Get unique categories
  const categories = ['all', ...new Set(images.map(img => img.category))];

  // Filter images by category
  const filteredImages = activeCategory === 'all' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  // Optimize image quality based on connection speed
  const getOptimizedSrc = useCallback((src: string, isThumb = false) => {
    if (!src.includes('?')) return src;
    
    let quality = 85;
    if (connectionSpeed === 'slow') quality = 60;
    if (isThumb) quality = Math.min(quality, 70);
    
    return src.replace(/q=\d+/, `q=${quality}`);
  }, [connectionSpeed]);

  // Handle image load
  const handleImageLoad = useCallback((index: number) => {
    setLoadedImages(prev => new Set(prev).add(index));
  }, []);

  // Generate responsive srcSet
  const generateSrcSet = useCallback((src: string) => {
    if (!src.includes('.webp')) return '';
    
    const sizes = isMobile ? [400, 600, 800] : [600, 800, 1200, 1600];
    return sizes
      .map(size => `${src}?w=${size}&q=75 ${size}w`)
      .join(', ');
  }, [isMobile]);

  return (
    <div ref={galleryRef} className="w-full">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
        
        {/* Category Filters */}
        {showCategories && (
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {categories.map(category => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Image Grid */}
      {isVisible && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <Card 
              key={index}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden"
              onClick={() => setSelectedImage(index)}
            >
              <CardContent className="p-0 relative aspect-square">
                {/* Loading placeholder */}
                {!loadedImages.has(index) && (
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
                )}
                
                {/* Optimized Image */}
                <img
                  src={getOptimizedSrc(image.thumbnail || image.src, true)}
                  srcSet={generateSrcSet(image.thumbnail || image.src)}
                  sizes={isMobile ? '50vw' : '25vw'}
                  alt={image.alt}
                  className={`
                    w-full h-full object-cover transition-all duration-300
                    group-hover:scale-105
                    ${loadedImages.has(index) ? 'opacity-100' : 'opacity-0'}
                  `}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => handleImageLoad(index)}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <Maximize className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-8 w-8" />
                </div>

                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-accent/90 text-white px-2 py-1 rounded text-xs font-medium capitalize">
                  {image.category}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            {/* Navigation Buttons */}
            {filteredImages.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(prev => prev === 0 ? filteredImages.length - 1 : prev! - 1);
                  }}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(prev => prev === filteredImages.length - 1 ? 0 : prev! + 1);
                  }}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </>
            )}

            {/* Full Size Image */}
            <img
              src={getOptimizedSrc(filteredImages[selectedImage].src)}
              alt={filteredImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpeedOptimizedImageGallery;