import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { metalBuildingImages } from "@/lib/constants";
import LazyImage from "@/components/LazyImage";
import { useAnalytics } from "@/hooks/use-analytics";

// Categories for filtering
const categories = ["All", "Commercial", "Garages", "Barns", "Carports"];

// Group the images by category
const groupedImages = categories.slice(1).reduce((acc, category) => {
  acc[category] = metalBuildingImages.filter(img => img.category === category);
  return acc;
}, {} as Record<string, typeof metalBuildingImages>);

const GalleryPage = () => {
  const [filter, setFilter] = useState("All");
  
  // Handle URL parameters for filtering and scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    if (filterParam && categories.includes(filterParam)) {
      setFilter(filterParam);
    }
  }, []);
  
  const filteredImages = filter === "All" 
    ? metalBuildingImages 
    : metalBuildingImages.filter(img => img.category === filter);

  return (
    <>
      <Helmet>
        <title>Steel Building Gallery Florida | Project Photos</title>
        <meta 
          name="description" 
          content="View completed Florida steel building projects: metal garages, barns, commercial buildings, carports. Real photos of quality construction work."
        />
        <link rel="canonical" href="/gallery" />
      </Helmet>
      
      <div className="py-8 bg-white">
        <div className="container mx-auto px-4">
          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                className={filter === category ? "bg-primary" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
          
          {filter === "All" ? (
            // Show all images grouped by category when "All" is selected
            <>
              {categories.slice(1).map((category) => (
                <div key={category} className="mb-12">
                  <h2 className="text-2xl font-bold text-primary mb-6">{category}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groupedImages[category].map((image, index) => (
                      <div key={index} className="group relative overflow-hidden rounded-lg shadow-md h-64">
                        <LazyImage 
                          src={image.src} 
                          alt={image.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                        <div className="absolute top-0 left-0 bg-primary text-white px-3 py-1 font-bold">
                          {image.code}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                          <div>
                            <p className="text-white font-medium">{image.alt}</p>
                            <p className="text-white/80 text-sm">{image.category} - {image.code}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          ) : (
            // Show filtered images when a specific category is selected
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image, index) => (
                <div key={index} className="group relative overflow-hidden rounded-lg shadow-md h-64">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                  <div className="absolute top-0 left-0 bg-primary text-white px-3 py-1 font-bold">
                    {image.code}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-white font-medium">{image.alt}</p>
                      <p className="text-white/80 text-sm">{image.category} - {image.code}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="text-center mt-16">
            <h2 className="font-heading font-bold text-2xl text-primary mb-4">
              Ready to Start Your Own Project?
            </h2>
            <p className="text-lg text-neutral-800 mb-6 max-w-2xl mx-auto">
              Our team is ready to help you design and build the perfect metal building for your needs.
            </p>
            <a href="/contact#contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Request a Free Quote
              </Button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default GalleryPage;
