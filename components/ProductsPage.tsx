
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, Smartphone, Clapperboard, ShoppingBag, Plus, Check } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import SEO from './SEO';
import { useData, Item } from './DataContext';

const ProductsPage: React.FC = () => {
  const { products, addToQuote } = useData();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const location = useLocation();

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category && categories.includes(category)) setActiveCategory(category);
  }, [location.search, products]);

  const filteredProducts = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);

  const handleAddQuote = (e: React.MouseEvent, product: Item) => {
      e.stopPropagation();
      addToQuote(product);
  };

  return (
    <div className="bg-black min-h-screen font-sans selection:bg-zinc-700 selection:text-white">
      <SEO 
        title="Digital Products & Design Resources | Visualmotion Store"
        description="Shop premium digital assets, UI kits, design books, and 3D templates created by Visualmotion. High-quality resources for creators and developers."
        keywords="UI Kits, Design Books, 3D Assets, Digital Products South Africa, Visualmotion Store, Mobile App Templates"
      />

      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-end items-center mix-blend-difference pointer-events-none">
        <img src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583385/Vlogo_e3p2gm.svg" className="h-8 w-auto brightness-0 invert" alt="Logo" />
      </nav>

      <div className="pt-32 px-6 md:px-12 max-w-[1600px] mx-auto pb-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16 md:mb-24 text-center">
            <h1 className="text-5xl md:text-8xl font-light text-white mb-8 tracking-tighter">Our <span className="text-zinc-500">Products</span></h1>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {categories.map((category) => (
                    <button key={category} onClick={() => setActiveCategory(category)} className={`px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border backdrop-blur-sm transition-all ${activeCategory === category ? 'bg-zinc-900 border-white/20 text-white' : 'bg-white/5 border-white/5 text-zinc-500 hover:text-white'}`}>
                        {category}
                    </button>
                ))}
            </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} onAddQuote={handleAddQuote} />
                ))}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Item; index: number; onAddQuote: (e: React.MouseEvent, p: Item) => void }> = ({ product, index, onAddQuote }) => {
    const [added, setAdded] = useState(false);
    
    const handleClick = (e: React.MouseEvent) => {
        onAddQuote(e, product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    }

    return (
        <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="group relative bg-zinc-900/30 border border-white/5 rounded-[2rem] overflow-hidden hover:bg-zinc-900/50 hover:border-white/20 transition-all duration-500 flex flex-col cursor-pointer">
            <div className="relative aspect-[4/3] overflow-hidden">
                 <img src={product.mediaUrl} alt={product.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                    {product.category === 'Books' ? <Book className="w-4 h-4" /> : product.category === 'Apps' ? <Smartphone className="w-4 h-4" /> : <Clapperboard className="w-4 h-4" />}
                 </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl text-white font-light leading-tight">{product.title}</h3>
                    <span className="inline-block bg-white text-black text-xs font-bold px-3 py-1 rounded-full">{product.priceDisplay || `R${product.price}`}</span>
                </div>
                <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6 flex-grow">{product.description}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                    <button onClick={handleClick} className={`w-full py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${added ? 'bg-green-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                        {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />} {added ? 'Added to Quote' : 'Add to Quote'}
                    </button>
                </div>
            </div>
        </motion.div>
    )
}

export default ProductsPage;
