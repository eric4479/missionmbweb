import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram } from "lucide-react";

const AboutUs = () => {
  return (
    <section id="about" className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
              About Mission Metal Buildings
            </h2>
            <p className="text-lg mb-6">
              Mission Metal Buildings is a premier provider of high-quality metal structures throughout Florida. Led by owner Christian Hale, our team is committed to delivering exceptional buildings that stand the test of time.
            </p>
            
            <p className="text-lg mb-6">
              Our focus is on creating durable, customized metal buildings that meet the unique needs of Florida residents and businesses. We use only the highest quality materials and craftsmanship for every project.
            </p>
            
            <p className="text-lg mb-6">
              With years of experience in the industry, we understand the specific challenges of Florida's climate and build structures designed to withstand hurricanes, heavy rain, and other severe weather conditions.
            </p>
            
            <div className="flex items-center space-x-4">
              <a 
                href="https://www.facebook.com/MissionMB" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="https://www.instagram.com/MissionMB" 
                className="text-white hover:text-accent transition-colors"
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <Link href="/contact">
                <Button className="bg-accent hover:bg-accent/90 text-white">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
          
          <div>
            <img 
              src="/assets/images/buildings/categorized/commercial/M1.webp" 
              alt="Metal building constructed by Mission Metal Buildings" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
