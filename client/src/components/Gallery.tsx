import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { metalBuildingImages } from "@/lib/constants";

const Gallery = () => {
  // Get a sample of images from different categories
  const sampleImages = [
    // Get 2 commercial buildings
    ...metalBuildingImages.filter(img => img.category === "Commercial").slice(0, 2),
    // Get 2 garages
    ...metalBuildingImages.filter(img => img.category === "Garages").slice(0, 2),
    // Get 1 barn
    ...metalBuildingImages.filter(img => img.category === "Barns").slice(0, 1),
    // Get 1 carport
    ...metalBuildingImages.filter(img => img.category === "Carports").slice(0, 1),
  ];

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
          {sampleImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-md h-64">
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-0 left-0 bg-primary text-white px-3 py-1 font-bold">
                {image.code}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-white font-medium">{image.alt}</p>
                  <p className="text-white/80 text-sm">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/gallery">
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
              View More Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
