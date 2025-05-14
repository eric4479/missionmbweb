import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const HeroBanner = () => {
  return (
    <section className="relative bg-primary-900 text-white">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      
      {/* Background Image */}
      <div 
        className="h-[600px] bg-cover bg-center" 
        style={{ backgroundImage: "url('https://pixabay.com/get/g14cde9ccff601195dfb7ca4544ee12ec1164b0e1b53166eb642923bed616ba97660b013d51fdb3dad67e1a045af030324b6dc166d7deb04447b22d3f79a32c2e_1280.jpg')" }}
        aria-hidden="true"
      ></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 absolute inset-0 z-20 flex items-center">
        <div className="max-w-2xl">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
            Premium Metal Buildings Throughout Florida
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Built to withstand Florida's weather with wind ratings up to 170 MPH. 
            Experience quality, durability, and professional installation.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg">
                Get Your Free Quote
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="outline" size="lg" className="bg-white hover:bg-neutral-200 text-primary text-lg">
                Explore Our Buildings
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
