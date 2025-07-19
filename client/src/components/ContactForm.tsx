import React from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Phone, Mail, Clock, MapPin } from "lucide-react";

interface ContactFormProps {
  initialData?: {
    buildingType?: string;
    message?: string;
  };
}

const ContactForm: React.FC<ContactFormProps> = ({ initialData }) => {
  const { toast } = useToast();

  function handleContactClick() {
    // Redirect to Google Form with pre-filled values
    const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform";
    const params = new URLSearchParams({
      'entry.102321168': 'Yes',
      'entry.1000057': 'I am a new customer'
    });
    
    const finalUrl = `${googleFormUrl}?${params.toString()}`;
    window.open(finalUrl, '_blank');
    
    toast({
      title: "Opening Contact Form",
      description: "We'll respond within 24 hours!",
      variant: "default",
    });
  }

  return (
    <section className="py-16 bg-white">
      <div id="contact" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Submit your questions or request a quote for your metal building project. We'll respond within 24 hours.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-neutral-100 p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="text-blue-800 font-medium">Submit Your Inquiry</p>
                <p className="text-blue-700 text-sm">Click below to open our contact form - we'll respond within 24 hours</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <p className="text-neutral-700 text-lg">
                Ready to get started on your metal building project?
              </p>
              <Button 
                onClick={handleContactClick}
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold shadow-lg py-4 text-lg"
              >
                📧 Open Contact Form
              </Button>
              <p className="text-sm text-neutral-600">
                Opens in a new tab • We respond within 24 hours
              </p>
            </div>
          </div>
          
          {/* Contact Information */}
          <div>
            <div className="bg-primary text-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="font-heading font-bold text-2xl mb-4">Get In Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="text-accent mt-1">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Call Us</p>
                    <p className="text-neutral-200">(321) 977-5059</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-accent mt-1">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Submit Questions</p>
                    <p className="text-neutral-200">Use the contact form for all inquiries</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-accent mt-1">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-neutral-200">Monday - Friday: 8AM - 5PM</p>
                    <p className="text-neutral-200">Saturday & Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-accent text-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="font-heading font-bold text-2xl mb-4">Design Your Building</h3>
              <p className="text-white mb-4">Try our interactive 3D Designer to visualize your perfect metal building before you buy.</p>
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button className="bg-white text-accent hover:bg-neutral-100 font-bold shadow-lg">
                  🎨 Launch 3D Designer
                </Button>
              </a>
            </div>
            
            <div className="bg-neutral-50 p-8 rounded-lg shadow-md">
              <h3 className="font-heading font-bold text-2xl mb-4 text-primary-900">Why Choose Mission Metal Buildings?</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-primary-900">Florida Expertise</p>
                    <p className="text-sm text-neutral-700">Local knowledge of codes and weather requirements</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-primary-900">Quality Materials</p>
                    <p className="text-sm text-neutral-700">Durable steel construction built to last</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-primary-900">Fast Response</p>
                    <p className="text-sm text-neutral-700">Quick turnaround on quotes and installations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;