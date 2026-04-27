import React from 'react';
import { SEO } from '../components/SEO';

const RefundPolicy = () => {
  return (
    <>
      <SEO title="Refund Policy" description="MIACOOK LLC Refund Policy" />
      <section className="section-padding bg-brand-cream">
        <div className="max-w-4xl mx-auto px-4 bg-white p-12 md:p-20 rounded-[3rem] shadow-xl shadow-brand-dark/5">
          <h1 className="text-4xl font-black text-brand-dark mb-10">Refund Policy</h1>
          <div className="prose prose-brand max-w-none space-y-8 text-text-gray leading-relaxed">
            <p className="font-bold">Last Updated: April 27, 2026</p>
            
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">1. Service Nature</h2>
              <p>Due to the customized nature of our creative services (recipe development, media creation, strategy), refunds are generally not provided once work has commenced.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">2. Revisions</h2>
              <p>We offer revision cycles as defined in your package or contract to ensure satisfaction with the final deliverable.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-brand-dark">3. Cancellations</h2>
              <p>Clients may cancel ongoing subscriptions or long-term projects with a 30-day notice period as specified in our service agreements.</p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default RefundPolicy;
