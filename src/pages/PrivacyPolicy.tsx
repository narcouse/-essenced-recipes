import React from 'react';
import { SEO } from '../components/SEO';
import { COMPANY_INFO } from '../lib/constants';

const PrivacyPolicy = () => {
  return (
    <>
      <SEO title="Privacy Policy" description="MIACOOK LLC Privacy Policy" />
      <section className="section-padding bg-brand-cream">
        <div className="max-w-4xl mx-auto px-4 bg-white p-12 md:p-20 rounded-[3rem] shadow-xl shadow-brand-dark/5">
          <h1 className="text-4xl font-black text-brand-dark mb-10">Privacy Policy</h1>
          <div className="prose prose-brand max-w-none space-y-8 text-text-gray leading-relaxed">
            <p className="font-bold">Last Updated: April 27, 2026</p>
            
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">1. Introduction</h2>
              <p>MIACOOK LLC ("we," "our," or "us") respects your privacy and is committed to protecting it through our compliance with this policy.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">2. Information We Collect</h2>
              <p>We collect information you provide directly to us through our contact forms, including your name, email address, company name, and project details.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">3. How We Use Information</h2>
              <p>We use your information to respond to inquiries, provide services, and communicate about project updates. We never sell your personal data to third parties.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">4. Contact Information</h2>
              <p>For any questions regarding this Privacy Policy, please contact us at:</p>
              <address className="not-italic font-bold text-brand-dark">
                {COMPANY_INFO.name}<br />
                {COMPANY_INFO.address}<br />
                Email: {COMPANY_INFO.email}
              </address>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;
