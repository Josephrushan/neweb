
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import SEO from './SEO';
import RequestQuote from './RequestQuote';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-black min-h-screen font-sans selection:bg-zinc-700 selection:text-white">
      <SEO 
        title="About Visualmotion | Leading Digital Design Agency Cape Town"
        description="Learn about Visualmotion, a premier digital agency in Cape Town. We fuse technology and creativity to build world-class mobile apps and web platforms."
        keywords="about visualmotion, web design agency Cape Town, app developers South Africa team"
      />

      {/* Navigation Logo */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-end items-center mix-blend-difference pointer-events-none">
        <img 
          src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764779653/visualmotionlogo_uw7eyq.svg" 
          alt="Visualmotion Logo" 
          className="h-8 w-auto brightness-0 invert"
        />
      </nav>

      {/* Main Content */}
      <div className="pt-32 md:pt-40">
        
        {/* Header Section */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
             <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/10 text-zinc-300 text-xs tracking-widest uppercase font-semibold mb-8">
                Who We Are
            </span>
            
            {/* Requested Header Image */}
            <div className="w-full max-w-2xl mb-12">
                <img 
                    src="https://visualmotion.co.za/assets/Visualmotion2.png" 
                    alt="Visualmotion Studio" 
                    className="w-full h-auto object-contain brightness-0 invert opacity-90" 
                />
            </div>

            <h1 className="text-4xl md:text-7xl font-light mb-8 tracking-tight max-w-4xl leading-tight bg-gradient-to-r from-white via-zinc-400 to-zinc-600 bg-clip-text text-transparent pb-2">
               Designing the Future of Digital Interaction.
            </h1>
          </motion.div>
        </section>

        {/* Narrative Section */}
        <section className="px-6 md:px-12 max-w-4xl mx-auto mb-32">
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="prose prose-xl prose-invert mx-auto"
            >
                <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed mb-10">
                    Visualmotion is a multidisciplinary digital design studio based in Kenilworth, Cape Town. We exist at the intersection of art and engineering, crafting bespoke digital experiences that empower brands to stand out in a crowded marketplace.
                </p>
                <p className="text-lg text-zinc-500 font-light leading-relaxed mb-8">
                    Since our inception, we have partnered with forward-thinking companies across South Africa—from Johannesburg to Durban—to deliver mobile applications and web platforms that are not only functional but emotionally resonant. Our philosophy is simple: technology should be invisible, leaving only the experience.
                </p>
                <p className="text-lg text-zinc-500 font-light leading-relaxed">
                    Whether we are building a high-performance e-commerce store, a complex fintech dashboard, or an immersive 3D animation, our approach remains grounded in user-centric design principles. We don't just write code; we build digital ecosystems that drive growth and foster connection.
                </p>
            </motion.div>
        </section>

        <div className="border-t border-zinc-900">
             <RequestQuote />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
