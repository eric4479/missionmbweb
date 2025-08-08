import { Helmet } from "react-helmet";

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Privacy Policy for Mission Metal Buildings website and services, in compliance with FIPA and FDBR regulations."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Information about how we collect, use, and protect your personal data.
          </p>
        </div>
      </div>
      
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <p>
              Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            
            <h2>Introduction</h2>
            <p>
              Mission Metal Buildings ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or communicate with us.
            </p>
            
            <h2>Information We Collect</h2>
            <p>
              We may collect the following types of personal information:
            </p>
            <ul>
              <li><strong>Contact Information:</strong> Name, email address, phone number, and mailing address.</li>
              <li><strong>Inquiry Information:</strong> Details about the type of metal building you're interested in, location information, project specifications, and other information you provide when requesting a quote or contacting us.</li>
              <li><strong>Technical Information:</strong> IP address, browser type, operating system, and other information collected through cookies and similar technologies.</li>
            </ul>
            
            <h2>How We Use Your Information</h2>
            <p>
              We may use the information we collect for various purposes, including:
            </p>
            <ul>
              <li>To respond to your inquiries and provide quotes</li>
              <li>To provide, maintain, and improve our services</li>
              <li>To communicate with you about your project, our services, and other relevant information</li>
              <li>To comply with legal obligations</li>
              <li>To analyze website traffic and optimize user experience</li>
            </ul>
            
            <h2>Information Sharing and Disclosure</h2>
            <p>
              We may share your information in the following circumstances:
            </p>
            <ul>
              <li><strong>Service Providers:</strong> We may share your information with third-party vendors, contractors, and service providers who perform services on our behalf, such as installation partners.</li>
              <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities.</li>
              <li><strong>Business Transfers:</strong> If we are involved in a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.</li>
            </ul>
            
            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect the personal information we collect and process. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
            
            <h2>Your Rights</h2>
            <p>
              Under Florida law, specifically the Florida Information Protection Act (FIPA) and the Florida Digital Bill of Rights (FDBR), you have certain rights regarding your personal information:
            </p>
            <ul>
              <li>The right to access your personal information</li>
              <li>The right to correct inaccurate personal information</li>
              <li>The right to delete your personal information</li>
              <li>The right to opt-out of the sale of your personal information</li>
              <li>The right to opt-out of targeted advertising</li>
              <li>The right to opt-out of profiling</li>
            </ul>
            
            <h2>Cookies and Similar Technologies</h2>
            <p>
              Our website may use cookies and similar tracking technologies to enhance your experience. You can set your browser to refuse all or some browser cookies, but this may limit your ability to use certain features of our website.
            </p>
            
            <h2>Children's Privacy</h2>
            <p>
              Our website is not intended for children under 13 years of age, and we do not knowingly collect personal information from children under 13.
            </p>
            
            <h2>Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
            
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <div className="mt-4">
              <a href="/contact#contact">
                <button className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Contact Us
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
