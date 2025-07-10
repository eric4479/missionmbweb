import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/constants";

const testimonials = [
  {
    name: "David Rodriguez",
    location: "Tampa, FL",
    business: "Rodriguez Distribution Center",
    rating: 5,
    review: "Mission Metal Buildings delivered exactly what they promised. Our 40,000 sq ft warehouse was completed in just 3 weeks and has withstood two major hurricanes without any issues. The clear span design maximizes our storage capacity perfectly.",
    project: "Commercial Warehouse"
  },
  {
    name: "Jennifer Martinez",
    location: "Orlando, FL", 
    business: "Sunshine Equestrian Farm",
    rating: 5,
    review: "We needed a horse barn that could handle Florida's weather and provide proper ventilation. The team designed a beautiful 60x120 barn with natural airflow that keeps our horses comfortable year-round. Professional installation and fair pricing.",
    project: "Agricultural Barn"
  },
  {
    name: "Robert Thompson",
    location: "Jacksonville, FL",
    business: "Thompson Auto Group",
    rating: 5,
    review: "After Hurricane Ian damaged our old building, we needed a solution fast. Mission Metal Buildings had our new service center up in 10 days. The 170 mph wind rating gives us confidence for future storms. Excellent work!",
    project: "Commercial Building"
  },
  {
    name: "Lisa Chen",
    location: "Titusville, FL",
    rating: 5,
    review: "The 3D designer tool made it so easy to visualize our garage before ordering. Installation was quick and clean. Our RV and boat are finally protected from the Florida sun. Great investment for our property value.",
    project: "Metal Garage"
  },
  {
    name: "Carlos Mendez",
    location: "Ocala, FL",
    business: "Mendez Cattle Ranch",
    rating: 5,
    review: "We've built 3 barns with Mission Metal Buildings over the past 5 years. Quality is consistent, prices are fair, and they understand Florida agriculture needs. The cattle love the shade and ventilation design.",
    project: "Livestock Barns"
  },
  {
    name: "Amanda Foster",
    location: "Daytona Beach, FL",
    rating: 5,
    review: "Simple carport installation but professional service. They helped us choose the right size and the installation crew was courteous and efficient. Our cars stay so much cooler now!",
    project: "Steel Carport"
  }
];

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
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-accent font-semibold text-sm bg-accent/10 px-3 py-1 rounded-full">
                  {testimonial.project}
                </span>
              </div>
              <p className="text-gray-700 mb-4 italic leading-relaxed">"{testimonial.review}"</p>
              <div className="border-t pt-4">
                <div className="font-bold text-primary-900">{testimonial.name}</div>
                {testimonial.business && (
                  <div className="text-sm text-accent font-medium">{testimonial.business}</div>
                )}
                <div className="text-sm text-gray-600">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;