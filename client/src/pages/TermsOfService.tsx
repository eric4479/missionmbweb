
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Terms of Service - Mission Metal Buildings</title>
        <meta name="description" content="Terms of Service for Mission Metal Buildings - Legal terms and conditions for our services." />
      </Helmet>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl mb-8 text-primary-900">Terms of Service</h1>
          <p className="text-gray-600 mb-8">Last updated: January 2025</p>

          <div className="prose max-w-none space-y-8">
            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Acceptance of Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                By accessing and using the Mission Metal Buildings website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Services</h2>
              <p className="text-gray-700 leading-relaxed">
                Mission Metal Buildings provides design, manufacturing, and installation services for metal buildings throughout Florida. Our services include but are not limited to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
                <li>Custom metal building design and engineering</li>
                <li>Manufacturing of pre-engineered metal buildings</li>
                <li>Installation and construction services</li>
                <li>Building permits and code compliance assistance</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Quotes and Pricing</h2>
              <p className="text-gray-700 leading-relaxed">
                All quotes and estimates are valid for 30 days unless otherwise specified. Pricing is subject to change based on material costs, site conditions, and project specifications. Final pricing will be confirmed in writing before project commencement.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Payment Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                Payment schedules and terms will be specified in individual contracts. Typical payment structure includes:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
                <li>Deposit upon contract signing</li>
                <li>Progress payments based on project milestones</li>
                <li>Final payment upon project completion</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Warranties</h2>
              <p className="text-gray-700 leading-relaxed">
                We provide warranties on our workmanship and materials as specified in individual contracts. Warranty terms vary by project type and components used. Details will be provided in writing with each project agreement.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Limitation of Liability</h2>
              <p className="text-gray-700 leading-relaxed">
                Mission Metal Buildings' liability is limited to the contract value of services provided. We are not responsible for consequential or indirect damages. Our liability does not extend beyond the scope of work specified in written agreements.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Contact Information</h2>
              <p className="text-gray-700 leading-relaxed">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="mt-4 p-4 bg-neutral-50 rounded-lg">
                <p className="text-gray-700"><strong>Email:</strong> info@missionmb.com</p>
                <p className="text-gray-700"><strong>Phone:</strong> (321) 977-5059</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfService;
