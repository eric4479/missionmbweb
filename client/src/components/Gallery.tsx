import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { metalBuildingImages } from "@/lib/constants";

const Gallery = () => {
  return (
    <section id="gallery" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Our Project Gallery
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Browse through our completed projects across Florida to get inspired for your own metal building.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metalBuildingImages.map((image, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md h-64">
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform"
              />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/gallery">
            <Button className="bg-primary hover:bg-primary/90 text-white">
              View More Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
