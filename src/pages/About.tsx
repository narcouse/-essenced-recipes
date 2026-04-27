import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Mail, Globe, Users, Trophy, Zap } from 'lucide-react';
import { SEO } from '../components/SEO';
import { COMPANY_INFO } from '../lib/constants';

const About = () => {
  return (
    <>
      <SEO 
        title="About MIACOOK LLC | Our Vision & Mission" 
        description="Learn more about MIACOOK LLC, our mission to bring food to life through digital content, and our remote-first food media service model."
      />

      <section className="section-padding bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl font-black text-brand-dark mb-10 leading-tight">
                Who is <span className="text-brand-orange">MIACOOK LLC?</span>
              </h1>
              <div className="space-y-6 text-text-gray text-lg leading-relaxed">
                <p>
                  MIACOOK LLC is a specialized food media and content agency dedicated to the art of culinary digital storytelling. We don't just write recipes; we build identities for food brands.
                </p>
                <p>
                  Based in Kalispell, Montana, our remote-first model allows us to collaborate with world-class chefs, videographers, and SEO strategists to deliver high-performance content globally.
                </p>
              </div>

              <div className="mt-12 space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-brand-beige">
                  <div className="bg-brand-dark p-2 rounded-xl text-white"><MapPin size={20} /></div>
                  <span className="font-bold text-brand-dark">{COMPANY_INFO.address}</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-brand-beige">
                  <div className="bg-brand-orange p-2 rounded-xl text-white"><Mail size={20} /></div>
                  <span className="font-bold text-brand-dark">{COMPANY_INFO.email}</span>
                </div>
              </div>
            </motion.div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" 
                  alt="Food Content Creation" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass-morphism p-8 rounded-3xl shadow-2xl max-w-xs">
                <div className="flex items-center gap-2 text-brand-orange font-black text-4xl mb-2">100%</div>
                <div className="text-sm font-bold text-text-dark">Remote-First Model Optimized for Global Scale</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-brand-dark mb-4">Values & Vision</h2>
            <p className="text-text-gray max-w-2xl mx-auto">The core principles that drive our culinary content production.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Zap className="text-brand-orange" />,
                title: "Innovation First",
                desc: "Constant exploration of new media formats like AI-enhanced recipe generation and interactive food blogs."
              },
              {
                icon: <Users className="text-brand-orange" />,
                title: "Authentic Connection",
                desc: "Our recipes aren't just lists of ingredients; they are invitations to create memories around the table."
              },
              {
                icon: <Trophy className="text-brand-orange" />,
                title: "Excellence in Craft",
                desc: "Meticulous testing and high-quality photography ensure every piece of content is industry-leading."
              }
            ].map((cur, i) => (
              <div key={i} className="text-center p-8">
                <div className="w-20 h-20 bg-brand-cream rounded-3xl flex items-center justify-center mx-auto mb-8">
                  {cur.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4">{cur.title}</h3>
                <p className="text-text-gray leading-relaxed">{cur.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
