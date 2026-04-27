import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Tag } from 'lucide-react';
import { SEO } from '../components/SEO';

const projects = [
  {
    title: "Eco-Friendly Kitchen Blog",
    category: "Recipe Blog Setup",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800",
    tags: ["WordPress", "SEO", "Optimization"]
  },
  {
    title: "Viral Summer Salads",
    category: "Pinterest Content Packs",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    tags: ["Visual Assets", "Evergreen", "Bulk Design"]
  },
  {
    title: "Artisanal Baker Campaign",
    category: "Social Media Campaign",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    tags: ["Instagram", "Reels", "Branding"]
  },
  {
    title: "Pure Organics Media Kit",
    category: "Food Brand Visual Kit",
    image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=800",
    tags: ["Media Production", "Identity", "Color Lab"]
  },
  {
    title: "Plant-Based Mastery",
    category: "SEO Recipe Articles",
    image: "https://images.unsplash.com/photo-1540914124281-342587941389?auto=format&fit=crop&q=80&w=800",
    tags: ["Copywriting", "Keywords", "Testing"]
  },
  {
    title: "Gourmet Grillers",
    category: "Video Concept Lab",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
    tags: ["TikTok", "Concept Art", "Directing"]
  }
];

const Portfolio = () => {
  return (
    <>
      <SEO 
        title="Our Portfolio | Sample Work & Projects" 
        description="Explore the sample projects and food media campaigns delivered by MIACOOK LLC for various food brands and publishers."
      />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 max-w-2xl mx-auto">
            <h1 className="text-5xl font-black text-brand-dark mb-6">Our Work</h1>
            <p className="text-text-gray text-lg">A showcase of the visual and strategic excellence we deliver to our partners.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white p-4 rounded-full text-brand-dark scale-90 group-hover:scale-100 transition-transform">
                      <ExternalLink size={24} />
                    </div>
                  </div>
                  <div className="absolute top-6 left-6">
                    <span className="bg-brand-orange text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-lg">
                      Sample Project
                    </span>
                  </div>
                </div>
                
                <div className="px-4">
                  <div className="flex items-center gap-2 text-brand-orange font-bold text-xs mb-2 italic">
                    <Tag size={12} />
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-black text-brand-dark mb-4">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold text-text-gray bg-brand-beige px-3 py-1 rounded-lg">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;
