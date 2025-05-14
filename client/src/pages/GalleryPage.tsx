import { Helmet } from "react-helmet";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { metalBuildingImages } from "@/lib/constants";

// Add more images to the gallery
const extendedGalleryImages = [
  ...metalBuildingImages,
  {
    src: "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Newly completed metal building",
    category: "Completed Projects"
  },
  {
    src: "https://pixabay.com/get/gfc52ccc48dc0e63a6e71a9bb1a7bbbde5661e36f0ccf6e0a9fd74c7e24ab0a6b2b73c53f6b8ec7d02ffad0daf1eab8f9_1280.jpg",
    alt: "Metal barn with blue roof",
    category: "Barns"
  },
  {
    src: "https://pixabay.com/get/g5e6bef3c83551e19a2e0e17f6b31cc8b44ee695b7fb9cbfaeb26caeb5bdd32e67626b2a8bd6bca0f8c9bce2c89f6e8aa00ea6e8d81a4eadeee44ce9f81a22c80_1280.jpg",
    alt: "Metal RV carport",
    category: "Carports"
  },
  {
    src: "https://images.unsplash.com/photo-1561518776-e76a5e48f731?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Interior of metal workshop",
    category: "Interiors"
  },
  {
    src: "https://images.unsplash.com/photo-1546969025-1c220aaa3621?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Metal building with large doors",
    category: "Commercial"
  },
  {
    src: "https://pixabay.com/get/g6c3f8e2dd7b55d9dd7fb9ca1c0a7ca9f033a94ff097a26af84a5d452c5cef1c22329b9eb429ac41a0f9732af53c4cc7e32aba27c3b3ce0764613c78aa59ce59_1280.jpg",
    alt: "Installation process of metal building",
    category: "Installation"
  }
];

// Categories for filtering
const categories = Array.from(new Set(extendedGalleryImages.map(img => img.category)));

const GalleryPage = () => {
  const [filter, setFilter] = useState("All");
  
  const filteredImages = filter === "All" 
    ? extendedGalleryImages 
    : extendedGalleryImages.filter(img => img.category === filter);

  return (
    <>
      <Helmet>
        <title>Project Gallery | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Browse our gallery of completed metal building projects throughout Florida including barns, garages, workshops, and commercial structures."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Our Project Gallery
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Browse through our completed projects across Florida to get inspired for your own metal building solution.
          </p>
        </div>
      </div>
      
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Button
              variant={filter === "All" ? "default" : "outline"}
              onClick={() => setFilter("All")}
              className={filter === "All" ? "bg-primary" : ""}
            >
              All Projects
            </Button>
            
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
          
          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div key={index} className="group relative overflow-hidden rounded-lg shadow-md h-64">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <p className="text-white font-medium">{image.alt}</p>
                    <p className="text-white/80 text-sm">{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <h2 className="font-heading font-bold text-2xl text-primary mb-4">
              Ready to Start Your Own Project?
            </h2>
            <p className="text-lg text-neutral-700 mb-6 max-w-2xl mx-auto">
              Our team is ready to help you design and build the perfect metal building for your needs.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Request a Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default GalleryPage;
