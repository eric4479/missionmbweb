import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, Star } from "lucide-react";

const CompetitorComparison = () => {
  const features = [
    {
      feature: "Free 3D Design Tool",
      mission: true,
      competitor1: false,
      competitor2: false
    },
    {
      feature: "Hurricane Engineering Included",
      mission: true,
      competitor1: false,
      competitor2: true
    },
    {
      feature: "Same-Day Quotes",
      mission: true,
      competitor1: false,
      competitor2: false
    },
    {
      feature: "20+ Years Experience",
      mission: true,
      competitor1: true,
      competitor2: false
    },
    {
      feature: "Licensed & Insured",
      mission: true,
      competitor1: true,
      competitor2: true
    },
    {
      feature: "Custom Sizes Available",
      mission: true,
      competitor1: true,
      competitor2: false
    },
    {
      feature: "Permit Assistance",
      mission: true,
      competitor1: false,
      competitor2: true
    },
    {
      feature: "Foundation Plans Included",
      mission: true,
      competitor1: false,
      competitor2: false
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Mission Metal Buildings?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how we compare to other steel building contractors in Florida.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden">
            <CardHeader className="bg-accent text-white text-center">
              <CardTitle className="text-2xl">
                <Star className="h-6 w-6 inline-block mr-2" />
                Feature Comparison
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="text-left p-4 font-medium text-gray-900">Features</th>
                      <th className="text-center p-4 font-medium text-accent">
                        Mission Metal Buildings
                      </th>
                      <th className="text-center p-4 font-medium text-gray-600">
                        Competitor A
                      </th>
                      <th className="text-center p-4 font-medium text-gray-600">
                        Competitor B
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-4 font-medium text-gray-900">
                          {item.feature}
                        </td>
                        <td className="p-4 text-center">
                          {item.mission ? (
                            <Check className="h-6 w-6 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-red-500 mx-auto" />
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {item.competitor1 ? (
                            <Check className="h-6 w-6 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-gray-400 mx-auto" />
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {item.competitor2 ? (
                            <Check className="h-6 w-6 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-gray-400 mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 bg-accent/10 rounded-lg p-6 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Ready to experience the Mission Metal Buildings difference?
            </h3>
            <p className="text-gray-600 mb-4">
              Get your free quote today and see why customers choose us over the competition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Get Free Quote
              </a>
              <a
                href="tel:+13219775059"
                className="bg-white hover:bg-gray-50 text-accent border-2 border-accent px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Call (321) 977-5059
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitorComparison;