import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ChefHat, 
  Video, 
  Camera, 
  BarChart3, 
  Users, 
  CheckCircle2,
  TrendingUp,
  Play
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { ROUTES } from '../lib/constants';

const Home = () => {
  return (
    <>
      <SEO 
        title="MIACOOK LLC | Recipe Content & Food Media Agency" 
        description="MIACOOK LLC specializes in recipe content, food blog systems, social media posts, and digital food media for food brands and online publishers."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-brand-cream lg:border-b lg:border-brand-beige">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] w-full min-h-screen">
          {/* Content side */}
          <div className="flex flex-col justify-center p-8 md:p-16 lg:p-24 lg:border-r lg:border-brand-beige">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-8">
                Premium Food Media Agency
              </div>
              <h1 className="editorial-heading text-[60px] md:text-[84px] lg:text-[100px] mb-8">
                Delicious Recipes for Every Occasion
              </h1>
              <p className="text-lg text-text-gray max-w-md leading-relaxed mb-12">
                At MIACOOK LLC, we bring food to life with mouth-watering recipes and digital food content strategies that dominate rankings.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link
                  to={ROUTES.CONTACT}
                  className="pill-btn py-4 px-10 text-base"
                >
                  Start Your Project
                </Link>
                <Link
                  to={ROUTES.SERVICES}
                  className="px-8 py-4 rounded-full border border-brand-dark text-brand-dark text-sm font-semibold hover:bg-brand-dark hover:text-white transition-all text-center"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-24 pt-8 border-t border-brand-beige">
                <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black mb-4">Market Presence</div>
                <div className="flex items-center gap-8">
                  <div>
                    <div className="text-2xl font-bold text-brand-dark">500k+</div>
                    <div className="text-[10px] uppercase tracking-widest text-text-gray">Monthly Reach</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-brand-dark">12M+</div>
                    <div className="text-[10px] uppercase tracking-widest text-text-gray">Total Impressions</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Media side */}
          <div className="bg-brand-beige relative flex items-center justify-center p-8 md:p-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-lg"
            >
              {/* Stats Card 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="stats-card absolute top-0 right-0 z-20 w-48 -mr-4 -mt-4"
              >
                <div className="text-[10px] uppercase tracking-widest text-brand-orange font-black mb-1">SEO Efficiency</div>
                <div className="text-2xl font-bold text-brand-dark">+45.2%</div>
                <div className="text-[10px] text-text-gray">Organic Reach Growth</div>
              </motion.div>

              {/* Stats Card 2 */}
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="stats-card absolute bottom-12 left-0 z-20 w-56 -ml-8 rotate-[-3deg]"
              >
                <div className="text-[10px] uppercase tracking-widest text-brand-dark font-black mb-1">Short-Form Video</div>
                <div className="text-2xl font-bold text-brand-dark">1.2M+</div>
                <div className="text-[10px] text-text-gray">Aggregate Recipe Views</div>
              </motion.div>

              {/* Main Image Container */}
              <div className="w-full aspect-[4/5] bg-brand-dark rounded-[40px] overflow-hidden shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800" 
                  alt="Delicious Food" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12 text-white">
                  <div className="inline-block bg-brand-orange px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 w-fit">
                    Digital Media
                  </div>
                  <h3 className="text-3xl font-serif italic mb-2 tracking-tight">Editorial Food Media Strategy</h3>
                  <p className="text-sm text-gray-300 font-medium max-w-xs">
                    Curating elevated visual experiences for global culinary brands and digital publishers.
                  </p>
                </div>
              </div>

              {/* Decorative mini cards */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-5 rounded-2xl bg-white/40 border border-white/20 backdrop-blur-sm shadow-sm group hover:bg-white/60 transition-all">
                  <div className="text-[10px] font-black uppercase tracking-widest mb-1 text-brand-dark opacity-40">Service Focus</div>
                  <div className="text-sm font-bold text-brand-dark">Recipe Content Creation</div>
                </div>
                <div className="p-5 rounded-2xl bg-white/40 border border-white/20 backdrop-blur-sm shadow-sm group hover:bg-white/60 transition-all">
                  <div className="text-[10px] font-black uppercase tracking-widest mb-1 text-brand-dark opacity-40">Growth Strategy</div>
                  <div className="text-sm font-bold text-brand-dark">Social Media Visibility</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-6">Full-Service Food Media</h2>
            <p className="text-text-gray text-lg">We provide end-to-end content production for brands that want to dominate the culinary digital space.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <ChefHat className="text-brand-orange" />,
                title: "Recipe Content",
                desc: "Original, tested, and high-conversion recipes tailored to your brand voice."
              },
              {
                icon: <Video className="text-brand-orange" />,
                title: "Short-Form Video",
                desc: "Viral Reel, TikTok, and YouTube Short concepts that stop the scroll."
              },
              {
                icon: <Camera className="text-brand-orange" />,
                title: "Visual Media",
                desc: "Stunning food photography and Pinterest-ready visual assets."
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-10 bg-brand-cream rounded-3xl border border-brand-beige hover:border-brand-orange/30 transition-all group"
              >
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4">{service.title}</h3>
                <p className="text-text-gray leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-dark text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: "100+", label: "Recipes Published" },
              { val: "50+", label: "Food Brands" },
              { val: "12M+", label: "Total Views" },
              { val: "98%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-black text-brand-orange mb-2">{stat.val}</div>
                <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-brand-cream">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-brand-dark rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange rounded-full blur-3xl opacity-20 -ml-16 -mt-16" />
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">Ready to boost your <br /><span className="text-brand-orange">food brand?</span></h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">Join the leading food brands that trust MIACOOK LLC for premium content creation and media strategies.</p>
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex items-center gap-3 bg-brand-orange text-white px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-xl shadow-brand-orange/30"
            >
              Get a Custom Quote <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
