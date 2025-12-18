
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, Monitor, Film, Palette, 
  Layers, Code, Server, Layout, BarChart, 
  Zap, ShoppingCart, Video, Play, Box, 
  Package, PenTool, BookOpen, MapPin, ArrowUpRight, Plus, Check, Camera
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import SEO from './SEO';
import { useData, Item } from './DataContext';

// Helper to map icon names to components if needed
const getCategoryIcon = (category: string) => {
    if (category.includes('Mobile')) return Smartphone;
    if (category.includes('Web')) return Monitor;
    if (category.includes('Animation')) return Film;
    if (category.includes('3D')) return Box;
    if (category.includes('Photo')) return Camera;
    return Palette;
}

const ServicesPage: React.FC = () => {
  const { services, addToQuote } = useData();
  const [activeCategory, setActiveCategory] = useState("All");
  const location = useLocation();
  const navigate = useNavigate();

  // Distinct categories from data
  const categories = ["All", ...Array.from(new Set(services.map(s => s.category)))];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category && categories.includes(category)) {
      setActiveCategory(category);
    } else {
      setActiveCategory("All");
    }
  }, [location.search, services]);

  const filteredServices = activeCategory === "All" 
    ? services 
    : services.filter(service => service.category === activeCategory);

  const handleAddQuote = (e: React.MouseEvent, service: Item) => {
      e.stopPropagation();
      addToQuote(service);
      // Optional: Navigate to quote or show toast
      // navigate('/quote'); 
  };

  return (
    <div className="bg-black min-h-screen font-sans selection:bg-zinc-700 selection:text-white">
      <SEO 
        title="Web Design, App Development & 3D Animation Cape Town | Visualmotion"
        description="Expert mobile app development, custom web design, and 3D animation services in Cape Town. We build React Native apps, eCommerce sites, and explainer videos."
        keywords="Mobile App Development Cape Town, Web Design Kenilworth, 3D Animation South Africa, React Native Developers Cape Town, eCommerce Website Design, UX/UI Design Agency"
      />

      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-end items-center mix-blend-difference pointer-events-none">
        <img src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583385/Vlogo_e3p2gm.svg" className="h-8 w-auto brightness-0 invert" alt="Logo" />
      </nav>

      <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-6 pt-32 pb-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center z-10">
            <h1 className="text-5xl md:text-8xl font-light mb-6 text-white pb-2">Services</h1>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border backdrop-blur-sm transition-all ${
                            activeCategory === category ? 'bg-zinc-900 border-white/20 text-white' : 'bg-white/5 border-white/5 text-zinc-500 hover:text-white'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </motion.div>
      </section>

      <div className="px-6 md:px-12 max-w-[1600px] mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
                {filteredServices.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} onAddQuote={handleAddQuote} />
                ))}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const ServiceCard: React.FC<{ service: Item; index: number; onAddQuote: (e: React.MouseEvent, s: Item) => void }> = ({ service, index, onAddQuote }) => {
    const Icon = getCategoryIcon(service.category);
    const [added, setAdded] = useState(false);

    const handleClick = (e: React.MouseEvent) => {
        onAddQuote(e, service);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    }

    return (
        <motion.div 
            layout 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group relative bg-zinc-900/30 border border-white/5 rounded-[2rem] overflow-hidden hover:bg-zinc-900/50 hover:border-white/20 transition-all duration-500 flex flex-col cursor-pointer"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-black/50">
                {service.mediaType === 'video' ? (
                    <video src={service.mediaUrl} className="w-full h-full object-cover" autoPlay muted loop playsInline />
                ) : (
                    <img src={service.mediaUrl} alt={service.title} className="w-full h-full object-cover" />
                )}
                <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                    <Icon className="w-4 h-4" />
                </div>
            </div>

            <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl text-white font-light leading-tight mb-4">{service.title}</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6 flex-grow line-clamp-3">{service.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                    <span className="text-white font-mono text-sm">{service.priceDisplay || `R${service.price}`}</span>
                    <button 
                        onClick={handleClick}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                            added ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-zinc-200'
                        }`}
                    >
                        {added ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        {added ? 'Added' : 'Add to Quote'}
                    </button>
                </div>
            </div>
        </motion.div>
    )
}

export default ServicesPage;
