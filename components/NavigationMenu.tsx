
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreHorizontal, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useData } from './DataContext';

const NavigationMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { quoteItems } = useData();

  useEffect(() => { setIsOpen(false); setExpandedItem(null); }, [location]);
  
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const menuItems = [
    { title: "Home", path: "/" },
    { title: "About", path: "/about" },
    { title: "Services", path: "/services", subItems: ["Web Development", "Mobile App Development", "Animation", "Brand Design"] },
    { title: "Products", path: "/products", subItems: ["Books", "Apps", "Productions"] },
    { title: "Industries", path: "/industries", subItems: ["E-Learning", "Healthcare", "Point of Sales"] },
    { title: "Print Shop", path: "/print-shop" },
    { title: "Merchandise", path: "/merchandise" },
    { title: "Check Out", path: "/quote" },
    { title: "Contact", path: "/contact" }
  ];

  const handleMainItemClick = (item: any, e: React.MouseEvent) => {
    if (item.subItems) { e.preventDefault(); setExpandedItem(expandedItem === item.title ? null : item.title); }
    else setIsOpen(false);
  };

  const handleSubItemClick = (path: string, category: string) => {
      setIsOpen(false);
      navigate(`${path}?category=${encodeURIComponent(category)}`);
  };

  const handleViewAllClick = (path: string) => { setIsOpen(false); navigate(path); }

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-[70] w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors focus:outline-none relative"
      >
        {/* Red Dot Notification */}
        {quoteItems.length > 0 && !isOpen && (
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-600 border border-black rounded-full"></span>
        )}

        <AnimatePresence mode="wait">
            {isOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="w-6 h-6" />
                </motion.div>
            ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <MoreHorizontal className="w-6 h-6" />
                </motion.div>
            )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-center justify-center overflow-y-auto">
             <nav className="w-full max-w-lg mx-auto flex flex-col items-center gap-6 py-20 px-6">
                {menuItems.map((item, index) => (
                    <div key={item.title} className="w-full flex flex-col items-center">
                        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * 0.1, duration: 0.5 }} className="relative">
                            {item.subItems ? (
                                <button onClick={(e) => handleMainItemClick(item, e)} className={`group flex items-center justify-center text-4xl md:text-5xl font-light tracking-tight transition-colors ${expandedItem === item.title || location.pathname.includes(item.path) ? 'text-white' : 'text-zinc-500 hover:text-white'}`}>
                                    {item.title}
                                </button>
                            ) : (
                                <Link to={item.path} onClick={() => setIsOpen(false)} className={`relative inline-block text-4xl md:text-5xl font-light tracking-tight transition-colors text-center ${location.pathname === item.path ? 'text-white' : 'text-zinc-500 hover:text-white'}`}>
                                    {item.title}
                                    {item.title === "Check Out" && quoteItems.length > 0 && (
                                        <span className="absolute top-2 -right-4 w-3 h-3 bg-red-600 border border-black rounded-full"></span>
                                    )}
                                </Link>
                            )}
                        </motion.div>
                        <AnimatePresence>
                            {item.subItems && expandedItem === item.title && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden flex flex-col items-center gap-4 mt-4 w-full">
                                    <button onClick={() => handleViewAllClick(item.path)} className="text-lg text-white font-medium hover:text-zinc-300 transition-colors flex items-center justify-center">View All</button>
                                    {item.subItems.map((sub) => (
                                        <button key={sub} onClick={() => handleSubItemClick(item.path, sub)} className="text-lg text-zinc-500 hover:text-white transition-colors">{sub}</button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
             </nav>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="absolute bottom-10 text-zinc-500 text-xs tracking-widest uppercase pointer-events-none">Visualmotion Digital</motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavigationMenu;
