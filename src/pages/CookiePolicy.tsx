import React from 'react';
import { SEO } from '../components/SEO';

const CookiePolicy = () => {
  return (
    <>
      <SEO title="Cookie Policy" description="MIACOOK LLC Cookie Policy" />
      <section className="section-padding bg-brand-cream">
        <div className="max-w-4xl mx-auto px-4 bg-white p-12 md:p-20 rounded-[3rem] shadow-xl shadow-brand-dark/5">
          <h1 className="text-4xl font-black text-brand-dark mb-10">Cookie Policy</h1>
          <div className="prose prose-brand max-w-none space-y-8 text-text-gray leading-relaxed">
            <p className="font-bold">Last Updated: April 27, 2026</p>
            
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">1. What are Cookies?</h2>
              <p>Cookies are small text files stored on your device that help us improve your experience on our website.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">2. How We Use Cookies</h2>
              <p>We use essential cookies for site functionality and analytical cookies (like Google Analytics) to understand how visitors interact with our content.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">3. Managing Cookies</h2>
              <p>You can manage or disable cookies through your browser settings at any time.</p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default CookiePolicy;
