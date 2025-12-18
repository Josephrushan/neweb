
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Plus, ChevronRight, ChevronLeft, X, Check } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

// --- Data: Service Categories ---
const serviceCategories: Record<string, string[]> = {
  "Mobile App Development": [
    "Prototyping", 
    "Native App Development", 
    "Cross-Platform Development", 
    "Backend Development"
  ],
  "Web Development": [
    "Landing Page", 
    "Web Applications", 
    "Dashboard Design", 
    "Web Design", 
    "Dynamic Website", 
    "E-commerce Website"
  ],
  "Animation": [
    "Explainer Videos", 
    "2D Animation", 
    "Logo Animation", 
    "3D Animation", 
    "Stop-Motion Animation", 
    "Product Demonstration", 
    "Educational Content"
  ],
  "3D Visualization": [
    "Product Rendering",
    "Architectural Visualization",
    "3D Assets"
  ],
  "Brand Design": [
    "Logo Design", 
    "Brand Identity Design", 
    "Packaging Design", 
    "Environmental Design"
  ],
  "Photography": [
    "Product Photography",
    "Commercial Shoot",
    "Event Photography"
  ]
};

// --- Particle System Logic ---

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

const colors = [
  '#ffffff', // White
  '#e4e4e7', // Zinc 200
  '#a1a1aa', // Zinc 400
  '#52525b', // Zinc 600
];

const getCaretCoordinates = (element: HTMLInputElement | HTMLTextAreaElement, position: number) => {
  const div = document.createElement('div');
  const style = window.getComputedStyle(element);
  
  // Copy all font and layout properties to mirror the input exactly
  const properties = [
    'direction', 'boxSizing', 'width', 'height', 'overflowX', 'overflowY',
    'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
    'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
    'fontStyle', 'fontVariant', 'fontWeight', 'fontStretch', 'fontSize', 'fontSizeAdjust', 'lineHeight', 'fontFamily', 'textAlign', 'textTransform', 'textIndent', 'textDecoration', 'letterSpacing', 'wordSpacing', 'tabSize', 'MozTabSize'
  ];

  properties.forEach(prop => {
    // @ts-ignore
    div.style[prop] = style[prop];
  });

  // Reset positioning for the mirror
  div.style.position = 'absolute';
  div.style.top = '0px';
  div.style.left = '0px';
  div.style.visibility = 'hidden';
  div.style.zIndex = '-1000';
  
  // Important: match wrapping behavior
  if (element.tagName === 'TEXTAREA') {
    div.style.whiteSpace = 'pre-wrap';
    div.style.wordWrap = 'break-word';
  } else {
    div.style.whiteSpace = 'pre';
    div.style.overflow = 'hidden';
  }

  // Mirror text content up to the cursor
  div.textContent = element.value.substring(0, position);
  
  // Create a marker span for the cursor position
  const span = document.createElement('span');
  span.textContent = element.value.substring(position) || '.';
  div.appendChild(span);
  
  document.body.appendChild(div);
  
  const coordinates = {
    top: span.offsetTop + parseFloat(style.borderTopWidth),
    left: span.offsetLeft + parseFloat(style.borderLeftWidth),
    height: parseFloat(style.fontSize) * 1.2
  };

  coordinates.top -= element.scrollTop;
  coordinates.left -= element.scrollLeft;

  document.body.removeChild(div);

  return coordinates;
};


// --- Enhanced Input Component ---

interface AnimatedInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  isTextArea?: boolean;
}

const AnimatedInput: React.FC<AnimatedInputProps> = ({ label, value, onChange, type = "text", isTextArea = false }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const particleIdCounter = useRef(0);
  const isActive = isFocused || value.length > 0;

  // Cleanup particles
  useEffect(() => {
    if (particles.length > 0) {
      const timer = setTimeout(() => {
        setParticles(prev => prev.filter(p => p.life > 0)); 
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [particles]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e);

    if (inputRef.current) {
      const coords = getCaretCoordinates(inputRef.current, inputRef.current.selectionEnd || 0);
      
      const newParticles: Particle[] = [];
      const particleCount = 8 + Math.random() * 6;

      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 6;
        
        newParticles.push({
          id: particleIdCounter.current++,
          x: coords.left, 
          y: coords.top + (coords.height / 2),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 3,
          life: 1.0
        });
      }

      setParticles(prev => [...prev, ...newParticles]);
    }
  };

  return (
    <motion.div 
      className="relative group w-full"
      initial={false}
      animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <motion.div
        className={`absolute left-6 transition-all duration-300 pointer-events-none z-20 ${
          isActive 
            ? 'top-3 text-[10px] uppercase tracking-widest text-zinc-500 font-bold' 
            : 'top-7 text-base text-zinc-500'
        }`}
      >
        {label}
      </motion.div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl z-30">
        <AnimatePresence>
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{ x: p.x, y: p.y, scale: 1, opacity: 1 }}
                    animate={{ 
                        x: p.x + p.vx * 15,
                        y: p.y + p.vy * 15 + 20,
                        scale: 0, 
                        opacity: 0 
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{ backgroundColor: p.color }}
                    className="absolute rounded-full shadow-[0_0_8px_currentColor]"
                    onAnimationComplete={() => {
                        setParticles(prev => prev.filter(particle => particle.id !== p.id));
                    }}
                >
                    <div style={{ width: p.size, height: p.size }} />
                </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {isTextArea ? (
        <textarea
          // @ts-ignore
          ref={inputRef}
          value={value}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={4}
          className={`relative z-10 w-full bg-zinc-900/30 border rounded-2xl px-6 pt-7 pb-3 text-white focus:outline-none transition-all resize-none ${
            isFocused 
              ? 'border-white/40 bg-zinc-900/60 shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
              : 'border-white/10 hover:border-white/20'
          }`}
        />
      ) : (
        <input
          // @ts-ignore
          ref={inputRef}
          type={type}
          value={value}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`relative z-10 w-full bg-zinc-900/30 border rounded-2xl px-6 pt-7 pb-3 text-white focus:outline-none transition-all ${
            isFocused 
              ? 'border-white/40 bg-zinc-900/60 shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
              : 'border-white/10 hover:border-white/20'
          }`}
        />
      )}
    </motion.div>
  );
};

const RequestQuote: React.FC = () => {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    details: '',
    budget: ''
  });
  
  // Service Selection State
  const [isServiceMenuOpen, setIsServiceMenuOpen] = useState(false);
  const [serviceMenuStep, setServiceMenuStep] = useState<'categories' | 'services'>('categories');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleServiceSelect = (service: string) => {
      if (selectedServices.includes(service)) {
          setSelectedServices(prev => prev.filter(s => s !== service));
      } else {
          setSelectedServices(prev => [...prev, service]);
      }
      // Note: Menu stays open for multiple selections
  };

  const handleCategorySelect = (category: string) => {
      setSelectedCategory(category);
      setServiceMenuStep('services');
  };

  const resetServiceMenu = () => {
      setServiceMenuStep('categories');
      setSelectedCategory(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
        alert("Please select at least one product/service.");
        return;
    }
    setFormState('submitting');
    
    try {
      await addDoc(collection(db, "inquiries"), {
        name: formData.name,
        email: formData.email,
        details: formData.details,
        budget: formData.budget,
        services: selectedServices,
        timestamp: new Date()
      });

      setFormState('success');
    } catch (error) {
      console.error("Form submission failed:", error);
      setFormState('error');
    }
  };

  // Typewriter variants
  const sentence = "Ready to start?";
  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative w-full bg-black py-32 px-6 overflow-hidden border-t border-zinc-900">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header with Typewriter Effect */}
        <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16 text-center"
        >
            <motion.h2 
                className="text-5xl md:text-8xl font-light bg-gradient-to-r from-white via-zinc-400 to-zinc-600 bg-clip-text text-transparent mb-6 tracking-tight"
                variants={{
                    hidden: { opacity: 1 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 }
                    }
                }}
            >
                {sentence.split("").map((char, index) => (
                    <motion.span key={index} variants={letter}>
                        {char}
                    </motion.span>
                ))}
            </motion.h2>
            <p className="text-zinc-400 text-lg md:text-xl font-light">
                Tell us about your project. We'll get back to you within 24 hours.
            </p>
        </motion.div>

        <AnimatePresence mode='wait'>
          {formState === 'success' ? (
              <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-zinc-900/30 border border-white/10 rounded-[2rem] p-12 text-center backdrop-blur-md"
              >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                  <h3 className="text-3xl text-white font-light mb-4">Request Received</h3>
                  <p className="text-zinc-400">Thank you for contacting us. We will be in touch shortly.</p>
                  <button 
                      onClick={() => {
                          setFormState('idle');
                          setFormData({ name: '', email: '', details: '', budget: '' });
                          setSelectedServices([]);
                          setSelectedCategory(null);
                      }}
                      className="mt-8 text-white border-b border-white/30 hover:border-white pb-1 transition-colors"
                  >
                      Send another request
                  </button>
              </motion.div>
          ) : (
              <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-8"
              >
                   {formState === 'error' && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3">
                      <AlertCircle className="w-5 h-5" />
                      <span>Something went wrong. Please try again or email us directly at info@visualmotion.co.za</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <AnimatedInput 
                        label="Name" 
                        value={formData.name} 
                        onChange={handleInputChange('name')} 
                      />
                      <AnimatedInput 
                        label="Email" 
                        value={formData.email} 
                        onChange={handleInputChange('email')}
                        type="email"
                      />
                  </div>

                  {/* --- Custom Product/Service Selector --- */}
                  <div className="relative z-50">
                        <div 
                            className={`relative w-full bg-zinc-900/30 border rounded-2xl px-6 py-4 flex items-center justify-between cursor-pointer transition-all hover:bg-zinc-900/50 hover:border-white/20 ${isServiceMenuOpen ? 'border-white/40' : 'border-white/10'}`}
                            onClick={() => setIsServiceMenuOpen(!isServiceMenuOpen)}
                        >
                            <div className="flex flex-col items-start overflow-hidden">
                                <span className={`text-[10px] uppercase tracking-widest font-bold mb-1 ${selectedServices.length > 0 ? 'text-zinc-500' : 'text-zinc-400'}`}>
                                    What product?
                                </span>
                                <span className="text-white text-base truncate w-full pr-8 block">
                                    {selectedServices.length > 0 ? selectedServices.join(", ") : "Select products..."}
                                </span>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                                <Plus className={`w-4 h-4 transition-transform duration-300 ${isServiceMenuOpen ? 'rotate-45' : ''}`} />
                            </div>
                        </div>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                            {isServiceMenuOpen && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                                    className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                                >
                                    <div className="p-4">
                                        {/* Header inside dropdown */}
                                        <div className="flex items-center justify-between mb-4 px-2">
                                            {serviceMenuStep === 'services' ? (
                                                <button 
                                                    onClick={(e) => { e.stopPropagation(); resetServiceMenu(); }}
                                                    className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white uppercase tracking-wider"
                                                >
                                                    <ChevronLeft className="w-3 h-3" /> Back to Categories
                                                </button>
                                            ) : (
                                                <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Select Category</span>
                                            )}
                                            
                                            {/* Close Button */}
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); setIsServiceMenuOpen(false); }}
                                                className="text-zinc-500 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full"
                                                type="button"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="max-h-[300px] overflow-y-auto space-y-1 custom-scrollbar">
                                            {serviceMenuStep === 'categories' ? (
                                                // CATEGORIES LIST
                                                Object.keys(serviceCategories).map((category) => (
                                                    <button
                                                        key={category}
                                                        type="button"
                                                        onClick={(e) => { e.stopPropagation(); handleCategorySelect(category); }}
                                                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-white/5 text-zinc-300 hover:text-white flex items-center justify-between group transition-colors"
                                                    >
                                                        {category}
                                                        <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-white" />
                                                    </button>
                                                ))
                                            ) : (
                                                // SERVICES LIST
                                                selectedCategory && serviceCategories[selectedCategory].map((service) => {
                                                    const isSelected = selectedServices.includes(service);
                                                    return (
                                                        <button
                                                            key={service}
                                                            type="button"
                                                            onClick={(e) => { e.stopPropagation(); handleServiceSelect(service); }}
                                                            className={`w-full text-left px-4 py-3 rounded-xl hover:bg-white/10 text-white flex items-center justify-between group transition-colors ${isSelected ? 'bg-white/10' : 'bg-white/5'}`}
                                                        >
                                                            {service}
                                                            {isSelected ? (
                                                                <Check className="w-4 h-4 text-green-400" />
                                                            ) : (
                                                                <Plus className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                                                            )}
                                                        </button>
                                                    )
                                                })
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                  </div>

                  {/* Budget Input (Optional) */}
                  <div>
                      <AnimatedInput 
                        label="Estimated Budget (Optional)" 
                        value={formData.budget} 
                        onChange={handleInputChange('budget')}
                        type="text"
                      />
                  </div>

                  <AnimatedInput 
                    label="Project Details" 
                    value={formData.details} 
                    onChange={handleInputChange('details')}
                    isTextArea
                  />

                  <div className="pt-8 flex justify-center">
                      <button 
                          type="submit"
                          disabled={formState === 'submitting' || selectedServices.length === 0}
                          className="group relative bg-white text-black px-12 py-5 rounded-full text-lg font-medium hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto overflow-hidden"
                      >
                           <span className="relative z-10 flex items-center justify-center gap-2">
                              {formState === 'submitting' ? 'Sending...' : 'Send Request'}
                              {!formState && <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                          </span>
                      </button>
                  </div>
              </motion.form>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default RequestQuote;
