import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';

const posts = [
  {
    title: "How Recipe Content Helps Food Brands Grow",
    excerpt: "Discover why high-quality, original recipes are the most effective way to build trust and recurring engagement for your audience.",
    date: "April 20, 2024",
    author: "MIACOOK Strategy Team",
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800",
    category: "Branding"
  },
  {
    title: "Pinterest Strategy for Recipe Content",
    excerpt: "Pinterest is a goldmine for food media. We break down the algorithm changes you need to know for 2024 and beyond.",
    date: "April 15, 2024",
    author: "MIACOOK Visuals Team",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800",
    category: "Marketing"
  },
  {
    title: "Building a Consistent Food Brand Voice",
    excerpt: "From recipe instruction style to social captions, consistency is key. Learn how to define your brand's unique culinary personality.",
    date: "April 10, 2024",
    author: "MIACOOK Content Team",
    image: "https://images.unsplash.com/photo-1556910602-3884ee0268ec?auto=format&fit=crop&q=80&w=800",
    category: "Strategy"
  }
];

const Blog = () => {
  return (
    <>
      <SEO 
        title="Culinary Media Insights Blog | MIACOOK LLC" 
        description="Read our latest insights on food branding, Pinterest marketing strategies, and recipe content production for digital publishers."
      />

      <section className="section-padding bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 max-w-2xl mx-auto">
            <h1 className="text-5xl font-black text-brand-dark mb-6">Culinary Insights</h1>
            <p className="text-text-gray text-lg">Leading the conversation in food media, digital strategy, and culinary content.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, idx) => (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-brand-dark/5 hover:shadow-2xl hover:shadow-brand-orange/10 transition-all group flex flex-col h-full"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-brand-orange text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest italic">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex items-center gap-6 text-[10px] font-bold text-text-gray mb-6 uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Calendar size={12} className="text-brand-orange" /> {post.date}</span>
                    <span className="flex items-center gap-2"><User size={12} className="text-brand-orange" /> {post.author}</span>
                  </div>
                  <h3 className="text-2xl font-black text-brand-dark mb-6 leading-tight group-hover:text-brand-orange transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-text-gray text-sm leading-relaxed mb-8 flex-grow">
                    {post.excerpt}
                  </p>
                  <button className="flex items-center gap-2 text-brand-dark font-black text-xs hover:gap-4 transition-all uppercase tracking-widest">
                    Read Story <ArrowRight size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
