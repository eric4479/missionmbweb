import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { faqItems } from "@/lib/constants";

const FAQ = () => {
  return (
    <section id="faq" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Find answers to common questions about our metal buildings and services.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-heading font-bold text-xl text-primary text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-neutral-700 pb-6 border-b border-neutral-200">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-neutral-700 mb-4">Still have questions? We're here to help!</p>
          <Link href="/contact">
            <Button className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg">
              📞 Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
