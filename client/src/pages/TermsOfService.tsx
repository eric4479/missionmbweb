
import { Helmet } from "react-helmet";
import { useEffect } from "react";

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Terms of Service | Mission Metal Buildings Florida</title>
        <meta name="description" content="Terms and conditions for Mission Metal Buildings Florida. Review our service terms for steel building construction and installation." />
        <link rel="canonical" href="/terms-of-service" />
      </Helmet>
      
      <div className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-heading font-bold text-4xl text-primary mb-8">Terms of Service</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-neutral-700 mb-6">
                Last updated: {new Date().getFullYear()}
              </p>
              
              <section className="mb-8">
                <h2 className="font-heading font-bold text-2xl text-primary mb-4">1. Acceptance of Terms</h2>
                <p className="text-neutral-700 mb-4">
                  By accessing and using Mission Metal Buildings' services, you accept and agree to be bound by the terms and provision of this agreement.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-heading font-bold text-2xl text-primary mb-4">2. Services</h2>
                <p className="text-neutral-700 mb-4">
                  Mission Metal Buildings provides design, manufacturing, and installation services for metal buildings including commercial structures, garages, barns, and carports throughout Florida.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-heading font-bold text-2xl text-primary mb-4">3. Pricing and Payment</h2>
                <ul className="list-disc list-inside text-neutral-700 mb-4 space-y-2">
                  <li>All prices are subject to change without notice</li>
                  <li>Payment terms will be specified in individual contracts</li>
                  <li>Custom quotes are valid for 30 days unless otherwise specified</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="font-heading font-bold text-2xl text-primary mb-4">4. Warranties</h2>
                <p className="text-neutral-700 mb-4">
                  We provide warranties on our workmanship and materials as specified in individual contracts. Warranty terms may vary by product and service type.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-heading font-bold text-2xl text-primary mb-4">5. Limitation of Liability</h2>
                <p className="text-neutral-700 mb-4">
                  Mission Metal Buildings shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from the use of our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="font-heading font-bold text-2xl text-primary mb-4">6. Contact Information</h2>
                <p className="text-neutral-700 mb-4">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <div className="text-neutral-700">
                  <p>Mission Metal Buildings</p>
                  <p>Phone: (321) 977-5059</p>
                  <p>Contact Form: Available on our contact page</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfService;
