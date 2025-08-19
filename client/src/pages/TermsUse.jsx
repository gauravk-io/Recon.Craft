import React from "react";

const TermsUse = () => {
  return (
    <div className="w-full bg-white text-gray-900">
      {/* ✅ Hero Section */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-400 to-indigo-600 text-white text-center px-6">
        <h1 className="text-4xl font-bold mb-2">Terms of Use</h1>
        <p className="text-lg max-w-2xl">
          These Terms of Use govern your access to and use of Recon Craft's website and services.
        </p>
      </section>

      {/* ✅ Main Content Section */}
      <section className="max-w-5xl mx-auto py-12 px-6 space-y-8">
        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            1. Acceptance of Terms
          </h2>
          <p className="text-gray-700 leading-relaxed">
            By accessing or using our website and services, you agree to comply with these Terms of Use and all applicable laws. If you do not agree, you must not use our services.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            2. Use of Services
          </h2>
          <p className="text-gray-700 leading-relaxed">
            You agree to use our website and services only for lawful purposes. You must not:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mt-2">
            <li>Engage in any fraudulent or illegal activity</li>
            <li>Upload harmful or malicious content</li>
            <li>Interfere with the functionality of our website</li>
            <li>Attempt to gain unauthorized access to our systems</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            3. Intellectual Property
          </h2>
          <p className="text-gray-700 leading-relaxed">
            All content, design, text, graphics, and materials on the Recon Craft website are owned by or licensed to Recon Craft. You may not reproduce, distribute, or create derivative works without explicit permission.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            4. Limitation of Liability
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Recon Craft is not liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our services or website.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            5. Third-Party Links
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Our website may contain links to third-party websites. Recon Craft does not control these websites and is not responsible for their content or practices.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            6. Modifications to Terms
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We may revise these Terms of Use at any time. Changes will be posted on this page, and continued use of the website constitutes acceptance of the updated terms.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            7. Contact Information
          </h2>
          <p className="text-gray-700 leading-relaxed">
            For questions regarding these Terms of Use, contact us at:
          </p>
          <p className="mt-2 text-gray-800 font-semibold">
            📧 info@reconcraft.com <br />
            📞 +91 99999 99999
          </p>
        </div>
      </section>
    </div>
  );
};

export default TermsUse;
