import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MobileOptimizedButton from "./MobileOptimizedButton";
import { trackEvent } from "@/hooks/use-analytics";

const SimpleGoogleFormButton = () => {
  const [isOpening, setIsOpening] = useState(false);
  const { toast } = useToast();

  const handleGoogleFormClick = () => {
    setIsOpening(true);
    
    // Track contact form click
    trackEvent('contact_form_click', 'engagement', 'google_form');
    
    try {
      // Open Google Form in new tab
      window.open(
        'https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform',
        '_blank'
      );
      
      toast({
        title: "Opening Contact Form",
        description: "Contact form opened in new window",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to open contact form. Please call us directly.",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => setIsOpening(false), 1000);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Get Your Free Quote Today
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to build your custom metal structure? Contact us for a personalized quote and expert consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Information */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                Contact Information
              </CardTitle>
              <CardDescription>
                Get in touch with our metal building experts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Phone</p>
                  <a href="tel:+13219775059" className="text-gray-600 hover:text-primary transition-colors">(321) 977-5059</a>
                  <p className="text-sm text-gray-500">Mon.-Sat. 8a-6p</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Online Form</p>
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors">Quick quote request form</a>
                  <p className="text-sm text-gray-500">Get response within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Service Area</p>
                  <p className="text-gray-600">Throughout Florida</p>
                  <p className="text-sm text-gray-500">Free delivery within 50 miles</p>
                </div>
              </div>

              {/* 3D Designer Promotion */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-orange-900 mb-2">🎨 Try Our 3D Designer!</h3>
                <p className="text-sm text-orange-800 mb-3">
                  Design your building in real-time with our interactive 3D tool. See exactly how your structure will look before you buy.
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-orange-300 text-orange-700 hover:bg-orange-100"
                  onClick={() => window.open('https://design.missionmb.com/', '_blank')}
                >
                  Open 3D Designer
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Simple Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Request a Quote</CardTitle>
              <CardDescription>
                Fill out our quick form to get a personalized quote for your metal building project
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Quick Quote Form
                </h3>
                
                <p className="text-gray-600 mb-6 max-w-sm mx-auto">
                  Click below to open our quick quote form. It takes less than 2 minutes to complete.
                </p>

                <MobileOptimizedButton
                  onClick={handleGoogleFormClick}
                  disabled={isOpening}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-lg font-semibold"
                >
                  {isOpening ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Opening Form...
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Get Your Quote
                    </>
                  )}
                </MobileOptimizedButton>

                <p className="text-xs text-gray-500 mt-3">
                  Form opens in a new window for your convenience
                </p>
              </div>

              {/* Alternative Contact Methods */}
              <div className="border-t pt-6">
                <p className="text-sm text-gray-600 text-center mb-4">
                  Prefer to speak directly? We're here to help!
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <MobileOptimizedButton
                    onClick={() => window.open('tel:+13219775059')}
                    variant="outline"
                    className="flex-1"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </MobileOptimizedButton>
                  
                  <MobileOptimizedButton
                    onClick={handleGoogleFormClick}
                    variant="outline"
                    className="flex-1"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Quote Form
                  </MobileOptimizedButton>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SimpleGoogleFormButton;