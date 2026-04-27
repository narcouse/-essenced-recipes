import React from 'react';
import { motion } from 'motion/react';
import { 
  ChefHat, 
  Layout, 
  Instagram, 
  Video, 
  Image, 
  ScrollText, 
  TrendingUp,
  Search,
  CheckCircle2
} from 'lucide-react';
import { SEO } from '../components/SEO';

const services = [
  {
    title: "Recipe Content Creation",
    icon: <ChefHat size={32} />,
    desc: "Bespoke recipe development, meticulous testing, and professional writing that resonates with home cooks and pros alike.",
    benefits: ["Unique Brand Identity", "Thoroughly Tested Steps", "Nutrition Analysis Ready"]
  },
  {
    title: "Food Blog Development",
    icon: <Layout size={32} />,
    desc: "Custom WordPress or bespoke blog setups optimized for SEO, speed, and intuitive user navigation.",
    benefits: ["SEO Optimized Structure", "High Core Web Vitals", "Monetization Ready"]
  },
  {
    title: "Social Media Strategy",
    icon: <Instagram size={32} />,
    desc: "Comprehensive social calendars and engagement strategies for Instagram, Pinterest, and TikTok.",
    benefits: ["Consistent Presence", "Trend-Responsive Content", "Community Growth"]
  },
  {
    title: "Short-Form Video Production",
    icon: <Video size={32} />,
    desc: "Hook-driven video concepts for Reels, TikToks, and Shorts that drive high retention and shares.",
    benefits: ["Viral Hook Concepts", "High Retention Editing", "Multi-Platform Adaptation"]
  },
  {
    title: "Pinterest Media Kits",
    icon: <Image size={32} />,
    desc: "Visual content packs specifically designed for the Pinterest algorithm to drive long-term evergreen traffic.",
    benefits: ["Evergreen Traffic Source", "Click-Through Optimization", "Bulk Asset Creation"]
  },
  {
    title: "Food Brand Content Strategy",
    icon: <ScrollText size={32} />,
    desc: "Long-term content roadmaps focusing on brand positioning, keyword research, and audience growth.",
    benefits: ["Data-Driven Insights", "Competitor Analysis", "ROI Focused Planning"]
  }
];

const Services = () => {
  return (
    <>
      <SEO 
        title="Our Services | Recipe Content & Food Media" 
        description="Comprehensive food media services including recipe creation, blog development, social media strategy, and short-form video concepts."
      />
      
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h1 className="text-5xl font-black text-brand-dark mb-8">What We Do</h1>
            <p className="text-text-gray text-xl">We blend culinary expertise with digital marketing precision to grow your food brand.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-brand-cream rounded-[2.5rem] p-10 border border-brand-beige flex flex-col items-start hover:border-brand-orange/40 transition-all hover:bg-white hover:shadow-xl group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-dark mb-8 group-hover:bg-brand-orange group-hover:text-white transition-all shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4">{service.title}</h3>
                <p className="text-text-gray mb-8 leading-relaxed italic text-sm">{service.desc}</p>
                <ul className="space-y-3 mt-auto">
                  {service.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-3 text-sm font-bold text-brand-dark">
                      <CheckCircle2 size={16} className="text-brand-orange" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Banner */}
      <section className="py-20 bg-brand-dark relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-orange/20 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-brand-orange font-bold text-sm mb-8">
            <Search size={16} />
            <span>SEO Optimized Content</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white max-w-4xl mx-auto leading-tight italic">
            "Your content is only as good as its discoverability. We ensure every recipe reaches its audience."
          </h2>
        </div>
      </section>
    </>
  );
};

export default Services;
