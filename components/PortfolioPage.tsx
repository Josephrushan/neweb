
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import SEO from './SEO';

const projects = [
  {
    id: 1,
    title: "NeoBank Finance",
    category: "Mobile Application",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop",
    description: "A next-generation banking experience focused on minimalism and financial clarity. We redesigned the user journey to reduce friction in daily transactions.",
    year: "2024",
    technologies: ["React Native", "TypeScript", "Redux Toolkit", "Node.js", "Firebase"]
  },
  {
    id: 2,
    title: "Aura Smart Home",
    category: "IoT Dashboard",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop",
    description: "Centralized control hub for connected devices with real-time energy monitoring. The interface prioritizes accessibility and instant device response.",
    year: "2023",
    technologies: ["React", "D3.js", "WebSockets", "Python", "MQTT"]
  },
  {
    id: 3,
    title: "Velvet Fashion",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop",
    description: "Immersive shopping experience merging editorial content with seamless checkout. High-fidelity interactions bring the fabric textures to life on screen.",
    year: "2024",
    technologies: ["Next.js", "Shopify Storefront API", "WebGL/Three.js", "Stripe", "Framer Motion"]
  },
  {
    id: 4,
    title: "Nexus Health",
    category: "Web Platform",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1000&auto=format&fit=crop",
    description: "Telemedicine portal connecting patients with specialists worldwide. Built with security and ease of use as the primary pillars of the design system.",
    year: "2023",
    technologies: ["Vue.js", "WebRTC", "PostgreSQL", "Docker", "AWS"]
  }
];

const PortfolioPage: React.FC = () => {
  return (
    <div className="bg-black min-h-screen font-sans selection:bg-zinc-700 selection:text-white">
        <SEO 
            title="Portfolio | Visualmotion App & Website Showcase"
            description="Explore our latest work in mobile app development, custom web design, and digital transformation for clients in Cape Town and across South Africa."
            keywords="web design portfolio, mobile app showcase, UI/UX case studies, digital agency work"
        />

        {/* Navigation */}
        <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-end items-center mix-blend-difference pointer-events-none">
            <img 
                src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583385/Vlogo_e3p2gm.svg" 
                alt="Visualmotion Logo" 
                className="h-8 w-auto brightness-0 invert"
            />
        </nav>

        <div className="pt-32 px-6 md:px-12 max-w-[1600px] mx-auto pb-20">
             {/* Header */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-24 md:mb-40"
            >
                 <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/10 text-zinc-300 text-xs tracking-widest uppercase font-semibold mb-6">
                    Selected Works
                </span>
                <h1 className="text-5xl md:text-9xl font-light text-white mb-8 tracking-tighter">
                    Our <span className="text-zinc-500 pb-2">Portfolio</span>
                </h1>
                <p className="text-lg md:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed">
                    A collection of digital products crafted with precision, passion, and a focus on user experience.
                </p>
            </motion.div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20 md:gap-y-40">
                {projects.map((project, index) => (
                    <PortfolioItem key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    </div>
  );
};

const PortfolioItem: React.FC<{ project: any, index: number }> = ({ project, index }) => {
    const [isTechOpen, setIsTechOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className={`group flex flex-col ${index % 2 === 1 ? 'md:mt-32' : ''}`} // Staggered grid effect
        >
             <div className="relative aspect-[4/3] bg-zinc-900 overflow-hidden rounded-[2rem] border border-white/5 mb-8">
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity duration-500 z-10" />
                
                <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                />
                
                <div className="absolute top-6 right-6 z-20 bg-black/50 backdrop-blur-md p-3 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-6 h-6 text-white" />
                </div>
             </div>

             <div className="px-2">
                <div className="flex justify-between items-baseline mb-3">
                    <h3 className="text-3xl text-white font-medium group-hover:text-zinc-300 transition-colors">
                        {project.title}
                    </h3>
                    <span className="text-sm font-mono text-zinc-600">
                        {project.year}
                    </span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase border border-zinc-800 px-2 py-1 rounded-md">
                        {project.category}
                    </span>
                </div>

                <p className="text-zinc-400 font-light leading-relaxed max-w-lg group-hover:text-zinc-300 transition-colors mb-6">
                    {project.description}
                </p>

                {/* Collapsible Technologies Section */}
                <div className="border-t border-white/10 pt-4">
                    <button 
                        onClick={() => setIsTechOpen(!isTechOpen)}
                        className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors group/btn focus:outline-none w-full"
                    >
                        {isTechOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        <span className="uppercase tracking-widest text-xs font-semibold text-zinc-500">Technologies Used</span>
                    </button>

                    <AnimatePresence>
                        {isTechOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                            >
                                <ul className="pt-4 flex flex-wrap gap-2">
                                    {project.technologies.map((tech: string, i: number) => (
                                        <li key={i} className="text-[10px] uppercase tracking-wide bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-600 bg-clip-text text-transparent bg-zinc-900/50 border border-white/10 px-3 py-1.5 rounded-full hover:border-white/30 transition-colors cursor-default">
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
             </div>
        </motion.div>
    )
}

export default PortfolioPage;
