import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ROUTES } from '../lib/constants';

const packages = [
  {
    name: "Starter",
    price: "Custom",
    badge: "New Brands",
    desc: "Perfect for emerging food brands starting their digital journey.",
    features: [
      "4 Original Tested Recipes",
      "8 Still Food Photos",
      "Basic SEO Optimization",
      "Pinterest Formatting",
      "1 Content Feedback Cycle"
    ]
  },
  {
    name: "Growth",
    price: "Custom",
    badge: "Popular Choice",
    popular: true,
    desc: "For established brands needing consistent monthly engagement.",
    features: [
      "12 Original Tested Recipes",
      "24 Professional Photos",
      "4 Short-form Video Reels",
      "Social Media Captions",
      "Monthly Strategy Consultation",
      "Advanced SEO Analysis"
    ]
  },
  {
    name: "Premium",
    price: "Custom",
    badge: "Full Scale",
    desc: "White-glove content production and multi-channel strategy.",
    features: [
      "Daily Content Publishing",
      "Full Visual Brand Kit",
      "Viral Video Concepts",
      "Personal Account Manager",
      "Competitor Keyword War-Room",
      "End-to-End Media Management"
    ]
  }
];

const Pricing = () => {
  return (
    <>
      <SEO 
        title="Pricing Plans | Custom Content Solutions" 
        description="Choose from our Starter, Growth, and Premium packages designed for food brands at every stage of growth."
      />
      
      <section className="section-padding bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h1 className="text-5xl font-black text-brand-dark mb-8">Transparent <span className="text-brand-orange">Scalability</span></h1>
            <p className="text-text-gray text-lg">Whether you're starting small or going global, we have a content engine built for your speed.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className={`relative p-12 rounded-[3.5rem] flex flex-col ${
                  pkg.popular 
                    ? 'bg-brand-dark text-white ring-4 ring-brand-orange shadow-2xl shadow-brand-orange/20 scale-105' 
                    : 'bg-white text-brand-dark border border-brand-beige'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-brand-orange text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
                    Most Popular
                  </div>
                )}
                
                <div className={`text-xs font-black uppercase tracking-widest mb-6 ${pkg.popular ? 'text-brand-orange' : 'text-text-gray'}`}>
                  {pkg.badge}
                </div>
                <h3 className="text-4xl font-black mb-4">{pkg.name}</h3>
                <div className={`text-xl font-bold mb-8 ${pkg.popular ? 'text-gray-400' : 'text-text-gray'}`}>
                  {pkg.price}
                </div>
                <p className={`mb-10 text-sm leading-relaxed ${pkg.popular ? 'text-gray-300' : 'text-text-gray'}`}>
                  {pkg.desc}
                </p>
                
                <ul className="space-y-6 mb-12 flex-grow">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <div className={`mt-1 p-0.5 rounded-full ${pkg.popular ? 'bg-brand-orange text-white' : 'bg-brand-dark text-white'}`}>
                        <Check size={12} />
                      </div>
                      <span className="text-sm font-semibold">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={ROUTES.CONTACT}
                  className={`w-full py-5 rounded-2xl font-black text-center transition-all ${
                    pkg.popular 
                      ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30 hover:scale-105' 
                      : 'bg-brand-dark text-white hover:bg-brand-orange hover:shadow-xl hover:shadow-brand-orange/20'
                  }`}
                >
                  Request a Quote
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <h4 className="text-xl font-bold text-brand-dark mb-4">Need a tailored solution?</h4>
            <p className="text-text-gray mb-8 max-w-xl mx-auto italic">We build bespoke team integrations for enterprise-level food media publishers and global FMCG brands.</p>
            <Link to={ROUTES.CONTACT} className="text-brand-orange font-black flex items-center justify-center gap-2 hover:gap-4 transition-all">
              Schedule a Discovery Call <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
