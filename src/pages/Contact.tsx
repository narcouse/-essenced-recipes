import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin, Globe, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { COMPANY_INFO } from '../lib/constants';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO 
        title="Contact Us | Start Your Food Media Project" 
        description="Ready to elevate your food brand? Get in touch with MIACOOK LLC for custom recipe content, media strategies, and digital publishing inquiries."
      />

      <section className="section-padding bg-brand-cream relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-dark/5 clip-path-slant" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl font-black text-brand-dark mb-8 leading-tight">
                Let's cook up something <span className="text-brand-orange font-serif italic">extraordinary</span> together.
              </h1>
              <p className="text-text-gray text-lg mb-12 max-w-lg leading-relaxed">
                Whether you're a food brand, agency, or digital publisher, we're ready to scale your culinary presence with high-performance content.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-lg shadow-brand-orange/10 group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-brand-dark text-sm uppercase tracking-widest mb-1">Office Location</h4>
                    <p className="text-text-gray font-medium">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-lg shadow-brand-orange/10 group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-brand-dark text-sm uppercase tracking-widest mb-1">Email Inquiry</h4>
                    <p className="text-text-gray font-medium">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-lg shadow-brand-orange/10 group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-brand-dark text-sm uppercase tracking-widest mb-1">Service Area</h4>
                    <p className="text-text-gray font-medium">Remote-First / Global Collaboration</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 p-8 bg-brand-dark rounded-[2.5rem] text-white">
                <h5 className="font-bold text-lg mb-4 italic">Response Time Guarantee</h5>
                <p className="text-gray-400 text-sm">We typically respond to all project inquiries within 1–2 business days.</p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl border border-brand-beige"
            >
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-black text-brand-dark uppercase tracking-widest ml-1">Full Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        required 
                        placeholder="John Doe"
                        className="w-full px-6 py-4 rounded-xl bg-brand-cream border border-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-orange/40 transition-all font-medium text-brand-dark"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-black text-brand-dark uppercase tracking-widest ml-1">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        required 
                        placeholder="john@company.com"
                        className="w-full px-6 py-4 rounded-xl bg-brand-cream border border-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-orange/40 transition-all font-medium text-brand-dark"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-xs font-black text-brand-dark uppercase tracking-widest ml-1">Company Name</label>
                      <input 
                        type="text" 
                        id="company" 
                        placeholder="Food Brand Co."
                        className="w-full px-6 py-4 rounded-xl bg-brand-cream border border-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-orange/40 transition-all font-medium text-brand-dark"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-xs font-black text-brand-dark uppercase tracking-widest ml-1">Service Interested In</label>
                      <select 
                        id="service" 
                        className="w-full px-6 py-4 rounded-xl bg-brand-cream border border-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-orange/40 transition-all font-medium text-brand-dark h-[58px]"
                      >
                        <option>Recipe Content</option>
                        <option>Full Media Strategy</option>
                        <option>Food Blog Setup</option>
                        <option>Social Media Media</option>
                        <option>Other / Custom</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="budget" className="text-xs font-black text-brand-dark uppercase tracking-widest ml-1">Budget Range</label>
                    <select 
                      id="budget" 
                      className="w-full px-6 py-4 rounded-xl bg-brand-cream border border-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-orange/40 transition-all font-medium text-brand-dark h-[58px]"
                    >
                      <option>$1k - $5k</option>
                      <option>$5k - $15k</option>
                      <option>$15k - $50k</option>
                      <option>$50k+</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-black text-brand-dark uppercase tracking-widest ml-1">Your Message</label>
                    <textarea 
                      id="message" 
                      rows={5} 
                      required 
                      placeholder="Tell us about your culinary goals..."
                      className="w-full px-6 py-5 rounded-xl bg-brand-cream border border-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-orange/40 transition-all font-medium text-brand-dark resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-5 bg-brand-dark text-white rounded-2xl font-black text-lg hover:bg-brand-orange transition-all shadow-xl shadow-brand-dark/10 flex items-center justify-center gap-3 group"
                  >
                    Send Message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <div className="text-center py-20 px-8">
                  <div className="w-24 h-24 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange mx-auto mb-10 shadow-inner">
                    <CheckCircle2 size={48} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-4xl font-black text-brand-dark mb-6 italic">Message Received!</h3>
                  <p className="text-text-gray font-medium leading-relaxed mb-12 max-w-sm mx-auto">
                    The MIACOOK strategy team has received your inquiry. We'll be in touch within 24–48 hours to discuss your project.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-brand-orange font-black text-sm uppercase tracking-widest border-b-2 border-brand-orange"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
