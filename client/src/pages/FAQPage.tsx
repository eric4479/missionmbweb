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

const FAQPage = () => {
  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Find answers to common questions about our metal buildings, installation process, pricing, and specifications for Florida metal structures."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Find answers to common questions about our metal buildings and services.
          </p>
        </div>
      </div>
      
      <div className="py-16 bg-white">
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
                <Link href="/contact">
                  <Button className="bg-accent hover:bg-accent/90 text-white w-full sm:w-auto">
                    Contact Us
                  </Button>
                </Link>
                <a href="tel:+1234567890">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 w-full sm:w-auto">
                    Call (123) 456-7890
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
