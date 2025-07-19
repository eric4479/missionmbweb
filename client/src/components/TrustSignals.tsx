import { Shield, Award, Clock, Users, Star, CheckCircle } from "lucide-react";

const TrustSignals = () => {
  const trustItems = [
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed contractor with comprehensive insurance coverage"
    },
    {
      icon: Award,
      title: "20+ Years Experience",
      description: "Decades of expertise in Florida steel building construction"
    },
    {
      icon: Clock,
      title: "Fast Installation",
      description: "Efficient project completion with minimal site disruption"
    },
    {
      icon: Users,
      title: "500+ Happy Customers",
      description: "Proven track record of satisfied clients across Florida"
    },
    {
      icon: Star,
      title: "5-Star Reviews",
      description: "Consistent high ratings for quality and customer service"
    },
    {
      icon: CheckCircle,
      title: "Warranty Included",
      description: "Comprehensive warranty on materials and workmanship"
    }
  ];

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-center text-primary mb-4">
          Why Choose Mission Metal Buildings?
        </h2>
        <p className="text-center text-neutral-600 mb-12 max-w-2xl mx-auto">
          Your trusted partner for quality steel building construction across Florida. 
          We deliver excellence in every project with proven reliability.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-primary-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Customer Testimonial Highlight */}
        <div className="mt-16 bg-white rounded-lg p-8 shadow-md max-w-4xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-lg md:text-xl text-neutral-700 mb-6 italic">
              "Mission Metal Buildings exceeded our expectations. Professional service, 
              quality construction, and completed on time. Our steel garage has withstood 
              multiple Florida storms without any issues."
            </blockquote>
            <div className="text-primary-900 font-medium">
              - Sarah M., Orlando Customer
            </div>
            <div className="text-sm text-neutral-600">
              Verified Customer Review
            </div>
          </div>
        </div>

        {/* Certifications & Badges */}
        <div className="mt-12 text-center">
          <h3 className="font-heading font-bold text-xl text-primary-900 mb-6">
            Licensed & Certified
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-75">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2 mx-auto">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm font-medium text-neutral-700">FL Licensed</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-2 mx-auto">
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
              <p className="text-sm font-medium text-neutral-700">Insured</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2 mx-auto">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <p className="text-sm font-medium text-neutral-700">Certified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;