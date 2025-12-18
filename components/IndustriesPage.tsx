
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, HeartPulse, CreditCard, ArrowUpRight, CheckCircle, Plus } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import SEO from './SEO';
import { useData } from './DataContext';

const IndustriesPage: React.FC = () => {
  const { industries, addToQuote } = useData();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeIndustry, setActiveIndustry] = useState<string>("E-Learning");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category) setActiveIndustry(category);
  }, [location.search]);

  const data = industries.find(i => i.category === activeIndustry) || industries[0];

  if (!data) return <div>Loading...</div>;

  return (
    <div className="bg-black min-h-screen font-sans selection:bg-zinc-700 selection:text-white">
      <SEO title={`${data.title} Solutions | Visualmotion`} description={data.description} />
      
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-end items-center mix-blend-difference pointer-events-none">
        <img src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583385/Vlogo_e3p2gm.svg" className="h-8 w-auto brightness-0 invert" alt="Logo" />
      </nav>

      <div className="pt-32 px-6 md:px-12 max-w-[1600px] mx-auto pb-20">
        <motion.div key={activeIndustry} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-24 text-center md:text-left max-w-5xl">
            <h1 className="text-5xl md:text-8xl font-light text-white mb-6 tracking-tighter">{data.title}</h1>
            <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed">Specialized solutions for {data.category}</p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
            <motion.div key={`${activeIndustry}-img`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="w-full md:w-1/2">
                <div className="relative aspect-[4/5] md:aspect-square bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/5">
                    <img src={data.mediaUrl} alt={data.title} className="w-full h-full object-cover" />
                </div>
            </motion.div>

            <motion.div key={`${activeIndustry}-text`} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="text-3xl text-white font-light mb-6">Tailored for {data.title}</h3>
                <p className="text-zinc-400 text-lg font-light leading-relaxed mb-10">{data.description}</p>
                
                <div className="flex gap-4">
                    <button 
                        onClick={() => { addToQuote(data); navigate('/quote'); }}
                        className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-zinc-200 transition-colors flex items-center gap-2"
                    >
                        Add to Quote <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default IndustriesPage;
