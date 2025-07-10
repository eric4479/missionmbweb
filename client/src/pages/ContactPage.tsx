import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Clock, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { useEffect } from "react";

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact Mission Metal Buildings Florida | Free Quote (321) 977-5059 | 3D Designer</title>
        <meta name="description" content="Get your FREE metal building quote today! Call (321) 977-5059 for expert consultation or use our 3D Designer for instant pricing. Licensed Florida contractor serving statewide." />
        <meta name="keywords" content="contact metal buildings Florida, free quote metal building, Florida metal building contractor, (321) 977-5059, custom steel buildings Florida, metal building consultation, hurricane resistant buildings Florida, commercial metal buildings quote, agricultural barn quote, metal garage quote, carport quote Florida, 3D building designer, instant metal building pricing, licensed Florida contractor, Tampa metal buildings, Orlando steel buildings, Jacksonville metal structures" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Contact Mission Metal Buildings Florida | Free Quote" />
        <meta property="og:description" content="Get your FREE metal building quote today! Expert consultation and 3D design tools available." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/assets/images/buildings/categorized/commercial/M2.webp" />
        <link rel="canonical" href="https://missionmb.com/contact" />
        <meta name="geo.region" content="US-FL" />
        <meta name="geo.placename" content="Florida" />
        <meta name="contact" content="(321) 977-5059" />
        <meta name="email" content="info@missionmb.com" />
      </Helmet>

      {/* Hero Section */}
      <section id="contact" className="relative bg-primary-900 text-white py-20 overflow-hidden">
        {/* Background with building silhouette */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/images/buildings/categorized/commercial/M2.webp')" }}
          ></div>
          <div className="absolute inset-0 bg-primary-900/80"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Ready to Build? <span className="text-accent">Get Your FREE Quote</span> in Minutes!
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
              Join thousands of satisfied Florida customers. Professional consultation, expert installation, hurricane-resistant construction. Start with our instant 3D designer or call now!
            </p>
            
            {/* Primary Contact CTAs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-accent rounded-lg p-8 shadow-2xl transform hover:scale-105 transition-all duration-200">
                <h3 className="font-bold text-2xl mb-3">🚀 Instant Design & Quote</h3>
                <a 
                  href="https://design.missionmb.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button size="lg" className="bg-white text-accent hover:bg-gray-100 text-lg px-8 py-4 font-bold">
                    Launch 3D Designer
                  </Button>
                </a>
              </div>
              
              <div className="bg-white text-primary-900 rounded-lg p-8 shadow-2xl transform hover:scale-105 transition-all duration-200">
                <h3 className="font-bold text-2xl mb-3">📞 Speak with an Expert</h3>
                <a href="tel:+13219775059" className="block">
                  <div className="text-4xl font-black text-accent mb-2">(321) 977-5059</div>
                  <div className="text-lg font-semibold">Call Now - Free Consultation</div>
                </a>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border-2 border-white/30 transform hover:scale-105 transition-all duration-200">
                <h3 className="font-bold text-2xl mb-3">📧 Email for Quote</h3>
                <a href="mailto:info@missionmb.com" className="block">
                  <div className="text-2xl font-bold text-accent mb-2">info@missionmb.com</div>
                  <div className="text-lg">Quick Response Guaranteed</div>
                </a>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg mb-4">⭐ Trusted by 5,000+ Florida customers | A+ BBB Rating | Licensed & Insured</p>
              <p className="text-accent font-bold text-xl">Get your quote in under 24 hours!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Call Us</h3>
              <p className="text-gray-700 mb-2">(321) 977-5059</p>
              <a href="tel:+13219775059" className="text-accent hover:underline">Call Now</a>
            </div>

            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Email Us</h3>
              <p className="text-gray-700 mb-2">info@missionmb.com</p>
              <a href="mailto:info@missionmb.com" className="text-accent hover:underline">Send Email</a>
            </div>

            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Business Hours</h3>
              <p className="text-gray-700">Monday - Friday</p>
              <p className="text-gray-700">8:00 AM - 5:00 PM</p>
            </div>

            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Service Areas</h3>
              <p className="text-gray-700">Throughout Florida</p>
              <p className="text-gray-700 text-sm">Titusville, Orlando, Cocoa, Daytona, Ocala, Tampa</p>
            </div>
          </div>

          {/* 3D Designer CTA */}
          <div className="bg-neutral-100 rounded-lg p-8 mb-16">
            <div className="text-center">
              <h2 className="font-heading font-bold text-3xl mb-4 text-primary-900">
                Design & Quote in Real-Time
              </h2>
              <p className="text-lg mb-6 max-w-2xl mx-auto">
                Use our interactive 3D Designer to create your perfect building and get an instant price quote. 
                No waiting, no hassle - design and price your building in minutes.
              </p>
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  Launch 3D Designer
                </Button>
              </a>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">Free Consultation</h3>
              <p className="text-gray-700">
                No obligation consultation to discuss your project needs and requirements.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">Florida Experts</h3>
              <p className="text-gray-700">
                Local expertise in Florida building codes, weather requirements, and permits.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">Fast Response</h3>
              <p className="text-gray-700">
                Quick turnaround on quotes and project timelines to get you building faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl mb-8 text-primary-900">
            Follow Us on Social Media
          </h2>
          <div className="flex justify-center space-x-6">
            <a 
              href="https://www.facebook.com/MissionMB" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary-900 text-white p-4 rounded-full hover:bg-accent transition-colors"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a 
              href="https://www.instagram.com/MissionMB" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary-900 text-white p-4 rounded-full hover:bg-accent transition-colors"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a 
              href="https://www.linkedin.com/company/MissionMB" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary-900 text-white p-4 rounded-full hover:bg-accent transition-colors"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;