import { Helmet } from "react-helmet";

const Accessibility = () => {
  return (
    <>
      <Helmet>
        <title>Accessibility Statement | Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Mission Metal Buildings accessibility statement and commitment to WCAG compliance for all website users."
        />
      </Helmet>
      
      <div className="bg-primary-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Accessibility Statement
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Our commitment to digital accessibility for all users.
          </p>
        </div>
      </div>
      
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <p>
              Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            
            <h2>Our Commitment to Accessibility</h2>
            <p>
              Mission Metal Buildings is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
            </p>
            
            <h2>Conformance Status</h2>
            <p>
              The Web Content Accessibility Guidelines (WCAG) define requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA.
            </p>
            <p>
              Our website strives to conform to WCAG 2.1 Level AA standards. We continually test our website against these guidelines and work to remediate any issues that are identified.
            </p>
            
            <h2>Accessibility Features</h2>
            <p>
              We have implemented the following accessibility features on our website:
            </p>
            <ul>
              <li>Semantic HTML structure for clear content organization</li>
              <li>Keyboard navigation for all site functionality</li>
              <li>Text alternatives for non-text content</li>
              <li>Sufficient color contrast for text and interactive elements</li>
              <li>Resizable text without loss of functionality</li>
              <li>Clear focus indicators for keyboard navigation</li>
              <li>ARIA attributes where appropriate to enhance accessibility</li>
              <li>Readable and simple language</li>
            </ul>
            
            <h2>Compatibility with Browsers and Assistive Technology</h2>
            <p>
              We aim to support the following browsers and assistive technologies:
            </p>
            <ul>
              <li>Latest versions of major browsers including Chrome, Firefox, Safari, and Edge</li>
              <li>Screen readers including JAWS, NVDA, VoiceOver, and TalkBack</li>
              <li>Zoom and magnification tools</li>
              <li>Voice recognition software</li>
              <li>Keyboard-only navigation</li>
            </ul>
            
            <h2>Limitations and Alternatives</h2>
            <p>
              Despite our best efforts to ensure accessibility of our website, there may be some limitations. We are working to address these issues and improve the accessibility of our content.
            </p>
            <p>
              If you encounter an accessibility barrier on our website, please contact us. We'll do our best to address the issue promptly and provide you with the information or assistance you need.
            </p>
            
            <h2>Feedback</h2>
            <p>
              We welcome your feedback on the accessibility of our website. Please let us know if you encounter accessibility barriers:
            </p>
            <div className="mt-4">
              <a href="/contact#contact">
                <button className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Contact Us for Accessibility Feedback
                </button>
              </a>
            </div>
            
            <h2>Evaluation Process</h2>
            <p>
              We use both automated and manual testing methods to evaluate the accessibility of our website. We perform regular audits and address identified issues as quickly as possible.
            </p>
            
            <h2>Formal Approval</h2>
            <p>
              This accessibility statement was last reviewed and approved by Mission Metal Buildings management on {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Accessibility;
