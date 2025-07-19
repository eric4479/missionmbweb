import { Helmet } from "react-helmet";
import { useEffect } from "react";

const Accessibility = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Helmet>
        <title>Accessibility | Mission Metal Buildings Florida</title>
        <meta name="description" content="Digital accessibility statement for Mission Metal Buildings. Our commitment to inclusive web design for users with disabilities." />
        <link rel="canonical" href="/accessibility" />
      </Helmet>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-4xl mb-8 text-primary-900">Accessibility Statement</h1>

          <div className="prose max-w-none space-y-8">
            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Our Commitment</h2>
              <p className="text-gray-700 leading-relaxed">
                Mission Metal Buildings is committed to ensuring digital accessibility for people with disabilities. 
                We are continually improving the user experience for everyone and applying the relevant accessibility standards.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Accessibility Standards</h2>
              <p className="text-gray-700 leading-relaxed">
                We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. 
                These guidelines help make web content more accessible to people with disabilities, including:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
                <li>Visual impairments</li>
                <li>Hearing impairments</li>
                <li>Cognitive disabilities</li>
                <li>Motor disabilities</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Accessibility Features</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Our website includes the following accessibility features:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Alt text for images</li>
                <li>Keyboard navigation support</li>
                <li>High contrast color schemes</li>
                <li>Readable fonts and appropriate font sizes</li>
                <li>Descriptive link text</li>
                <li>Proper heading structure</li>
                <li>Form labels and instructions</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Ongoing Efforts</h2>
              <p className="text-gray-700 leading-relaxed">
                We are continuously working to improve accessibility across our website. Our efforts include:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
                <li>Regular accessibility audits and testing</li>
                <li>Staff training on accessibility best practices</li>
                <li>User feedback integration</li>
                <li>Technology updates to support assistive devices</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Assistive Technologies</h2>
              <p className="text-gray-700 leading-relaxed">
                Our website is designed to be compatible with assistive technologies, including:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
                <li>Screen readers</li>
                <li>Voice recognition software</li>
                <li>Keyboard-only navigation</li>
                <li>Screen magnification software</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Alternative Access</h2>
              <p className="text-gray-700 leading-relaxed">
                If you experience difficulty accessing any part of our website, we offer alternative ways to get information:
              </p>
              <div className="mt-4 p-6 bg-neutral-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-3">Contact Options:</h3>
                <p className="text-gray-700 mb-2"><strong>Phone:</strong> (321) 977-5059</p>
                <p className="text-gray-700 mb-2"><strong>Online Form:</strong> Available on our contact page</p>
                <p className="text-gray-700 mb-2"><strong>Hours:</strong> Mon.-Sat. 8a-6p</p>
                <p className="text-gray-700">We're happy to provide information in alternative formats or assist with navigation.</p>
              </div>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Feedback and Assistance</h2>
              <p className="text-gray-700 leading-relaxed">
                We welcome your feedback on the accessibility of our website. Please let us know if you encounter 
                accessibility barriers or have suggestions for improvement. Your input helps us create a better 
                experience for all users.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                We aim to respond to accessibility feedback within 2 business days and will work with you to 
                provide the information or service you need in an accessible format.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-2xl mb-4 text-primary-900">Third-Party Content</h2>
              <p className="text-gray-700 leading-relaxed">
                Some content on our website may be provided by third parties. While we strive to ensure all 
                content meets our accessibility standards, we may not have complete control over third-party 
                accessibility. If you encounter issues with third-party content, please contact us for assistance.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Accessibility;