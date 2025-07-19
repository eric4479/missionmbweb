import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { useEffect } from "react";
import SimpleGoogleFormButton from "@/components/SimpleGoogleFormButton";

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Contact Mission Metal Buildings - Get Your Free Quote Today
        </title>
        <meta
          name="description"
          content="Contact Mission Metal Buildings for custom metal structures in Florida. Call (321) 977-5059 or use our 3D Designer for instant quotes."
        />
        <meta
          name="keywords"
          content="contact metal buildings Florida, free quote, custom metal buildings, Florida contractor"
        />
      </Helmet>

      {/* Hero Section - Mobile Optimized */}
      <section
        id="contact"
        className="relative bg-primary-900 text-white py-8 md:py-12"
      >
        {/* Enhanced Background with better contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/images/buildings/categorized/garages/G1.webp')",
          }}
          aria-hidden="true"
        ></div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-3 md:mb-4 leading-tight">
              Get Your Free Quote Today
            </h1>
            <p className="text-base md:text-lg lg:text-xl mb-6 opacity-95">
              Ready to start your metal building project? Use our 3D Designer or
              submit questions through our contact form below.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://design.missionmb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white shadow-lg"
                >
                  🎨 Try 3D Designer
                </Button>
              </a>
              <a href="tel:+13219775059" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-white hover:bg-gray-100 text-primary-900 border-2 border-white shadow-xl font-bold"
                >
                  📞 Call Now
                </Button>
              </a>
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
              <a
                href="tel:+13219775059"
                className="text-accent hover:underline"
              >
                Call Now
              </a>
            </div>

            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">
                Submit Questions
              </h3>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-accent underline hover:no-underline transition-colors"
              >
                Use the contact form for all inquiries
              </a>
              <br />
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-primary-600 underline hover:no-underline transition-colors font-medium"
              >
                All inquiries welcome
              </a>
            </div>

            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">
                Business Hours
              </h3>
              <p className="text-gray-700">Monday - Friday</p>
              <p className="text-gray-700">8:00 AM - 5:00 PM</p>
            </div>

            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">
                Service Areas
              </h3>
              <p className="text-gray-700">Throughout Florida</p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-accent text-sm underline hover:no-underline transition-colors"
              >
                Titusville, Orlando, Cocoa, Daytona, Ocala, Tampa
              </a>
            </div>
          </div>

          {/* 3D Designer CTA */}
          <div className="bg-neutral-100 rounded-lg p-8 mb-16">
            <div className="text-center">
              <h2 className="font-heading font-bold text-3xl mb-4 text-primary-900">
                Design & Quote in Real-Time
              </h2>
              <p className="text-lg mb-6 max-w-2xl mx-auto">
                Use our interactive 3D Designer to create your perfect building
                and get an instant price quote. No waiting, no hassle - design
                and price your building in minutes.
              </p>
              <a
                href="https://design.missionmb.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white font-semibold shadow-lg"
                >
                  🎨 Launch 3D Designer
                </Button>
              </a>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">
                Free Consultation
              </h3>
              <p className="text-gray-700">
                No obligation consultation to discuss your project needs and
                requirements.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">
                Florida Experts
              </h3>
              <p className="text-gray-700">
                Local expertise in Florida building codes, weather requirements,
                and permits.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading font-bold text-xl mb-3 text-primary-900">
                Fast Response
              </h3>
              <p className="text-gray-700">
                Quick turnaround on quotes and project timelines to get you
                building faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <SimpleGoogleFormButton />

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
