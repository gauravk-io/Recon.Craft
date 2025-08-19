import React from "react";

const Privacy = () => {
  return (
    <div className="w-full bg-white text-gray-900">
      {/* ✅ Hero Section (same theme as About.jsx) */}
      <section className="relative w-full h-[40vh] flex flex-col justify-center items-center bg-gradient-to-r from-teal-400 to-indigo-600 text-white text-center px-6">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-lg max-w-2xl">
          Your privacy is important to us at Recon Craft. This policy outlines
          how we handle and protect your personal information.
        </p>
      </section>

      {/* ✅ Main Content Section */}
      <section className="max-w-5xl mx-auto py-12 px-6 space-y-8">
        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            1. Information We Collect
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We may collect personal information such as your name, email address,
            phone number, and project details when you contact us, request an
            estimate, or use our services. Additionally, we collect non-personal
            information such as browser type, IP address, and site usage data.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            2. How We Use Your Information
          </h2>
          <p className="text-gray-700 leading-relaxed">
            The information we collect helps us:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mt-2">
            <li>Provide tailored architectural and construction services</li>
            <li>Communicate project updates and estimates</li>
            <li>Improve our website, services, and customer experience</li>
            <li>Comply with legal and regulatory requirements</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            3. Data Protection
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We implement industry-standard measures to safeguard your personal
            information against unauthorized access, alteration, disclosure, or
            destruction. However, please note that no method of data transmission
            or storage is completely secure.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            4. Sharing of Information
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Recon Craft does not sell, rent, or trade your personal information.
            We may share data only with trusted partners and service providers
            who assist us in operating our business, under strict confidentiality
            agreements.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            5. Your Rights
          </h2>
          <p className="text-gray-700 leading-relaxed">
            You have the right to access, update, or request deletion of your
            personal information. To exercise these rights, please contact us at{" "}
            <span className="text-teal-600 font-semibold">
              info@reconcraft.com
            </span>
            .
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            6. Updates to This Policy
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We may update this Privacy Policy from time to time to reflect
            changes in our practices or for other operational, legal, or
            regulatory reasons. The revised version will always be posted on this
            page.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-teal-600 mb-2">
            7. Contact Us
          </h2>
          <p className="text-gray-700 leading-relaxed">
            If you have any questions or concerns regarding this Privacy Policy,
            feel free to contact us at:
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

export default Privacy;
