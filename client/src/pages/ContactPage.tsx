import { Helmet } from "react-helmet";
import ContactForm from "@/components/ContactForm";

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Contact Mission Metal Buildings for a free quote on metal barns, garages, and custom metal buildings throughout Florida."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Contact Us
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Reach out to us for a free quote or to discuss your metal building project. We're here to help bring your vision to life.
          </p>
        </div>
      </div>
      
      <ContactForm />
    </>
  );
};

export default ContactPage;
