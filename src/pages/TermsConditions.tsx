import React from 'react';
import { SEO } from '../components/SEO';
import { COMPANY_INFO } from '../lib/constants';

const TermsConditions = () => {
  return (
    <>
      <SEO title="Terms & Conditions" description="MIACOOK LLC Terms & Conditions" />
      <section className="section-padding bg-brand-cream">
        <div className="max-w-4xl mx-auto px-4 bg-white p-12 md:p-20 rounded-[3rem] shadow-xl shadow-brand-dark/5">
          <h1 className="text-4xl font-black text-brand-dark mb-10">Terms & Conditions</h1>
          <div className="prose prose-brand max-w-none space-y-8 text-text-gray leading-relaxed">
            <p className="font-bold">Last Updated: April 27, 2026</p>
            
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">1. Acceptance of Terms</h2>
              <p>By accessing the website at essencedrecipes.com, you are agreeing to be bound by these terms of service and all applicable laws and regulations.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">2. Service Scope</h2>
              <p>MIACOOK LLC provides recipe content creation, food media, and digital strategy services. Specific deliverables and timelines are established in individual client agreements.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">3. Intellectual Property</h2>
              <p>All content produced by MIACOOK LLC remains the property of the agency until full payment is received, at which point rights are transferred as per the project contract.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">4. Governing Law</h2>
              <p>These terms are governed by the laws of Montana, USA.</p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsConditions;
