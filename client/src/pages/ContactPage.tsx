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
      
      <div className="pt-3">
        <ContactForm />
      </div>
    </>
  );
};

export default ContactPage;
