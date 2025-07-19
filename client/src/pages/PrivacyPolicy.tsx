import { Helmet } from "react-helmet";
import { useEffect } from "react";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Mission Metal Buildings Florida</title>
        <meta name="description" content="Privacy policy for Mission Metal Buildings. Learn how we protect your personal information and data when using our services." />
        <link rel="canonical" href="/privacy-policy" />
      </Helmet>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl mb-8 text-primary-900">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: January 2025</p>

          <div className="prose max-w-none space-y-8">
            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                Mission Metal Buildings ("we," "our," or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                when you visit our website or use our services.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Information We Collect</h2>
              <h3 className="font-semibold text-lg mb-2">Personal Information</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                <li>Contact us via phone, email, or contact forms</li>
                <li>Request quotes or consultations</li>
                <li>Use our 3D Designer tool</li>
                <li>Subscribe to our newsletter or communications</li>
              </ul>

              <h3 className="font-semibold text-lg mb-2">Usage Information</h3>
              <p className="text-gray-700 leading-relaxed">
                We automatically collect certain information about your device and usage patterns, 
                including IP address, browser type, pages visited, and time spent on our site.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">How We Use Your Information</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We use the information we collect to:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Provide and maintain our services</li>
                <li>Process and respond to your inquiries</li>
                <li>Provide quotes and consultations</li>
                <li>Send you relevant information about our services</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Information Sharing</h2>
              <p className="text-gray-700 leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. 
                We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
                <li>With service providers who assist us in operating our business</li>
                <li>When required by law or to protect our rights</li>
                <li>In connection with a business transfer or merger</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Data Security</h2>
              <p className="text-gray-700 leading-relaxed">
                We implement appropriate security measures to protect your personal information. 
                However, no method of transmission over the internet is 100% secure, and we cannot 
                guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Your Rights</h2>
              <p className="text-gray-700 leading-relaxed mb-4">You have the right to:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Access and review your personal information</li>
                <li>Request corrections to your information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Cookies</h2>
              <p className="text-gray-700 leading-relaxed">
                Our website may use cookies to enhance your experience. You can set your browser 
                to refuse cookies, but this may limit some functionality of our site.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed">
                If you have questions about this Privacy Policy, please contact us:
              </p>
              <div className="mt-4 p-4 bg-neutral-50 rounded-lg">
                <p className="text-gray-700"><strong>Contact Form:</strong> Available on our contact page</p>
                <p className="text-gray-700"><strong>Phone:</strong> (321) 977-5059</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;