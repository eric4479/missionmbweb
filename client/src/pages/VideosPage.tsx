import { Helmet } from "react-helmet";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

// Comprehensive video collection
const buildingVideos = [
  {
    id: "0XZ9YuMONsg",
    title: "Metal Building Installation Process",
    thumbnail: "https://img.youtube.com/vi/0XZ9YuMONsg/maxresdefault.jpg",
    category: "Installation",
    description: "Watch our professional team install a complete metal building from start to finish."
  },
  {
    id: "Eq4l8jIiRuI",
    title: "Customizable Metal Building Options",
    thumbnail: "https://img.youtube.com/vi/Eq4l8jIiRuI/maxresdefault.jpg",
    category: "Commercial",
    description: "See the many customization options available for commercial metal buildings."
  },
  {
    id: "nJIggw-GHb4",
    title: "Metal Building Garage Construction",
    thumbnail: "https://img.youtube.com/vi/nJIggw-GHb4/maxresdefault.jpg",
    category: "Garages",
    description: "Follow the construction process of a multi-bay metal garage from foundation to final touches."
  },
  {
    id: "Vq9v2NH-JZ8",
    title: "Metal Barn Construction Timelapse",
    thumbnail: "https://img.youtube.com/vi/Vq9v2NH-JZ8/maxresdefault.jpg",
    category: "Barns",
    description: "See how quickly a metal barn can be constructed with our professional installation team."
  },
  {
    id: "gX1UB9iiT4o",
    title: "Florida Metal Buildings: Hurricane Resistant Design",
    thumbnail: "https://img.youtube.com/vi/gX1UB9iiT4o/maxresdefault.jpg",
    category: "Educational",
    description: "Learn about the special features that make our metal buildings resistant to Florida's severe weather."
  },
  {
    id: "6RgMQ92TzhE",
    title: "Metal Carport Installation Process",
    thumbnail: "https://img.youtube.com/vi/6RgMQ92TzhE/maxresdefault.jpg",
    category: "Carports",
    description: "Watch our team install a durable metal carport to protect vehicles from Florida's harsh sun."
  }
];

// Video categories for filtering
const categories = ["All", ...Array.from(new Set(buildingVideos.map(v => v.category)))];

const VideosPage = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  
  const filteredVideos = filter === "All" 
    ? buildingVideos 
    : buildingVideos.filter(video => video.category === filter);

  const openVideo = (videoId: string) => {
    setActiveVideo(videoId);
  };

  const closeVideo = () => {
    setActiveVideo(null);
  };

  return (
    <>
      <Helmet>
        <title>Metal Building Videos | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Watch videos of our metal building installations, construction processes, and completed projects across Florida."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Metal Building Videos
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Watch our collection of videos showcasing metal building installations, construction processes, and finished projects.
          </p>
        </div>
      </div>
      
      <div className="py-16 bg-white">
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
          
          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((video) => (
              <div 
                key={video.id}
                className="overflow-hidden rounded-lg shadow-md bg-white transition-transform hover:-translate-y-1"
              >
                <div 
                  className="relative aspect-video cursor-pointer"
                  onClick={() => openVideo(video.id)}
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="bg-primary/90 text-white rounded-full w-16 h-16 flex items-center justify-center hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-xl text-primary mb-2">{video.title}</h3>
                  <div className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-sm mb-3">
                    {video.category}
                  </div>
                  <p className="text-neutral-600">{video.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          {activeVideo && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={closeVideo}>
              <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
                <Button 
                  variant="ghost" 
                  className="absolute -top-12 right-0 text-white hover:bg-white/20"
                  onClick={closeVideo}
                >
                  Close
                </Button>
                <div className="aspect-video bg-black rounded-lg overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default VideosPage;