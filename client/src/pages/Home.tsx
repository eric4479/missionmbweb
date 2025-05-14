import { Helmet } from "react-helmet";
import HeroBanner from "@/components/HeroBanner";
import FeaturedBuildings from "@/components/FeaturedBuildings";
import Benefits from "@/components/Benefits";
import ProcessSteps from "@/components/ProcessSteps";
import Gallery from "@/components/Gallery";
import VideoGallery from "@/components/VideoGallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import AboutUs from "@/components/AboutUs";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Mission Metal Buildings | Premium Metal Structures in Florida</title>
        <meta 
          name="description" 
          content="Mission Metal Buildings offers high-quality metal structures, barns, garages, and custom buildings throughout Florida. Built to withstand Florida weather with wind ratings up to 170 MPH."
        />
        <meta 
          name="keywords" 
          content="metal buildings Florida, metal barns, garages, custom metal structures, hurricane resistant buildings"
        />
      </Helmet>
      
      <HeroBanner />
      <FeaturedBuildings />
      <Benefits />
      <ProcessSteps />
      <Gallery />
      <VideoGallery />
      <Testimonials />
      <FAQ />
      <AboutUs />
      <CTASection />
      <ContactForm />
    </>
  );
};

export default Home;
