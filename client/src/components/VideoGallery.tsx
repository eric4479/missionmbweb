import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { useState } from "react";

// Sample video data
const buildingVideos = [
  {
    id: "0XZ9YuMONsg",
    title: "Metal Building Installation Process",
    thumbnail: "https://img.youtube.com/vi/0XZ9YuMONsg/maxresdefault.jpg",
    category: "Installation"
  },
  {
    id: "Eq4l8jIiRuI",
    title: "Customizable Metal Building Options",
    thumbnail: "https://img.youtube.com/vi/Eq4l8jIiRuI/maxresdefault.jpg",
    category: "Commercial"
  },
  {
    id: "nJIggw-GHb4",
    title: "Metal Building Garage Construction",
    thumbnail: "https://img.youtube.com/vi/nJIggw-GHb4/maxresdefault.jpg",
    category: "Garages"
  },
  {
    id: "Vq9v2NH-JZ8",
    title: "Metal Barn Construction Timelapse",
    thumbnail: "https://img.youtube.com/vi/Vq9v2NH-JZ8/maxresdefault.jpg",
    category: "Barns"
  }
];

const VideoGallery = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const openVideo = (videoId: string) => {
    setActiveVideo(videoId);
  };

  const closeVideo = () => {
    setActiveVideo(null);
  };

  return (
    <section id="videos" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Metal Building Videos
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Watch these videos to learn more about our metal building construction process and see completed projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {buildingVideos.map((video) => (
            <div 
              key={video.id} 
              className="relative overflow-hidden rounded-lg shadow-md group cursor-pointer"
              onClick={() => openVideo(video.id)}
            >
              <div className="aspect-video bg-neutral-200">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary/90 text-white rounded-full w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 fill-current" />
                  </div>
                </div>
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-medium text-lg text-primary">{video.title}</h3>
                <p className="text-neutral-600 text-sm">{video.category}</p>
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
    </section>
  );
};

export default VideoGallery;