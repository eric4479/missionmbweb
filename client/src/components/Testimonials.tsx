import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/constants";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto">
            Hear from satisfied customers throughout Florida who have trusted Mission Metal Buildings for their projects.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white p-6 shadow-md">
              <CardContent className="p-0">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="fill-yellow-500 text-yellow-500 h-5 w-5" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-4 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div>
                    <p className="font-medium text-primary">{testimonial.name}</p>
                    <p className="text-sm text-neutral-600">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
