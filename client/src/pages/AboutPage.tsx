import { Helmet } from "react-helmet";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Learn about Mission Metal Buildings, a premier provider of high-quality metal structures throughout Florida, led by owner Christian Hale."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            About Mission Metal Buildings
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Learn about our company, our mission, and our commitment to quality metal buildings in Florida.
          </p>
        </div>
      </div>
      
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-heading font-bold text-3xl text-primary mb-6">
                Our Story
              </h2>
              <p className="text-lg text-neutral-700 mb-4">
                Mission Metal Buildings was founded with a clear vision: to provide Florida residents and businesses with premium-quality metal structures that can withstand the state's unique climate challenges while meeting each customer's specific needs.
              </p>
              <p className="text-lg text-neutral-700 mb-4">
                Led by owner Christian Hale, our team brings years of experience in the metal building industry. We understand the importance of quality construction, attention to detail, and outstanding customer service.
              </p>
              <p className="text-lg text-neutral-700">
                We partner with Angels Metal Installations to ensure the highest quality materials and craftsmanship for every project. This partnership allows us to deliver exceptional buildings that stand the test of time.
              </p>
            </div>
            <div>
              <img 
                src="https://pixabay.com/get/g1f46b8773e95f47745fdce13f78fd23862a3d8a311279a8ec8ef3b7a6651e85be1df7e599d7360a412a115f48a243c62652c2de3d84a5ad464d51e3671b3c0ab_1280.jpg" 
                alt="Mission Metal Buildings team" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 lg:order-1">
              <img 
                src="https://pixabay.com/get/gfc52ccc48dc0e63a6e71a9bb1a7bbbde5661e36f0ccf6e0a9fd74c7e24ab0a6b2b73c53f6b8ec7d02ffad0daf1eab8f9_1280.jpg" 
                alt="Metal building installation process" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-heading font-bold text-3xl text-primary mb-6">
                Our Approach
              </h2>
              <p className="text-lg text-neutral-700 mb-4">
                We take a customer-centric approach to every project. From the initial consultation to the final installation, we work closely with our clients to ensure their vision becomes reality.
              </p>
              <p className="text-lg text-neutral-700 mb-4">
                Understanding the unique challenges of Florida's climate, we design and build structures specifically engineered to withstand hurricane-force winds, heavy rain, and the intense Florida sun.
              </p>
              <p className="text-lg text-neutral-700">
                All of our buildings are built to code and designed to pass local building inspections. We take care of the entire process, making it hassle-free for our customers.
              </p>
            </div>
          </div>
          
          <div className="bg-neutral-100 rounded-lg p-8 shadow-md mb-16">
            <h2 className="font-heading font-bold text-3xl text-primary mb-6 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-xl text-primary mb-2">Quality</h3>
                <p className="text-neutral-700">
                  We never compromise on the quality of materials or workmanship. Every building we create is built to last.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-xl text-primary mb-2">Integrity</h3>
                <p className="text-neutral-700">
                  We operate with transparency and honesty in all our dealings, building trust with every customer interaction.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-xl text-primary mb-2">Innovation</h3>
                <p className="text-neutral-700">
                  We continuously seek better solutions and embrace new technologies to improve our buildings and services.
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <h2 className="font-heading font-bold text-3xl text-primary mb-6">
              Connect With Us
            </h2>
            <p className="text-lg text-neutral-700 mb-8 max-w-2xl mx-auto">
              Follow us on social media to see our latest projects, special offers, and more.
            </p>
            <div className="flex justify-center gap-6 mb-8">
              <a 
                href="https://www.facebook.com/profile.php?id=61573634519988" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary text-white hover:bg-primary/80 transition-colors p-4 rounded-full"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="bg-primary text-white hover:bg-primary/80 transition-colors p-4 rounded-full"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
