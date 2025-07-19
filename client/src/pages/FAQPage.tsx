import { Helmet } from "react-helmet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { faqItems } from "@/lib/constants";
import { useEffect } from "react";

const FAQPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Metal Buildings FAQ Florida | Common Questions</title>
        <meta 
          name="description" 
          content="Get answers about Florida metal buildings: installation, pricing, permits, customization options. Common questions about steel structures answered."
        />
        <link rel="canonical" href="/faq" />
      </Helmet>
      
      <div className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-6">
              {faqItems.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border border-neutral-200 rounded-lg px-6 py-2 shadow-sm"
                >
                  <AccordionTrigger className="font-heading font-bold text-xl text-primary text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-neutral-700 pt-2">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            <div className="mt-16 bg-neutral-100 rounded-lg p-8 shadow-md">
              <h2 className="font-heading font-bold text-2xl text-primary mb-4">
                Still Have Questions?
              </h2>
              <p className="text-neutral-700 mb-6">
                Our team is ready to answer any additional questions you may have about our metal buildings, the installation process, or anything else.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contact#contact">
                  <Button className="bg-accent hover:bg-accent/90 text-white w-full sm:w-auto">
                    Contact Us
                  </Button>
                </a>
                <a href="/contact#contact">
                  <Button variant="outline" className="border-primary-900 bg-white text-primary-900 hover:bg-primary-900 hover:text-white w-full sm:w-auto font-bold shadow-lg">
                    📞 Contact Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQPage;
