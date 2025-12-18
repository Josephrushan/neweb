
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  tiers?: PricingTier[]; // Optional, if not provided default generic tiers are used
}

const defaultTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$999",
    description: "Essential features for small businesses and startups.",
    features: ["Core Design System", "Basic Functionality", "1 Revision Round", "Email Support"]
  },
  {
    name: "Professional",
    price: "$2,499",
    description: "Advanced solutions for growing companies.",
    features: ["Advanced UX/UI", "Full Interactivity", "3 Revision Rounds", "Priority Support", "SEO Optimization"],
    recommended: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored infrastructure for large-scale operations.",
    features: ["Custom Architecture", "Dedicated Project Manager", "Unlimited Revisions", "24/7 SLA Support", "Analytics Integration"]
  }
];

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, title, description, tiers = defaultTiers }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-12">
              <div className="text-center mb-12">
                <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/10 text-zinc-300 text-xs tracking-widest uppercase font-semibold mb-4">
                    Pricing & Options
                </span>
                <h2 className="text-3xl md:text-5xl font-light text-white mb-6">{title}</h2>
                <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed">{description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tiers.map((tier, index) => (
                  <div 
                    key={index}
                    className={`relative p-8 rounded-2xl border flex flex-col ${
                      tier.recommended 
                        ? 'bg-white/5 border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]' 
                        : 'bg-zinc-900/50 border-white/5'
                    }`}
                  >
                    {tier.recommended && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full">
                        Recommended
                      </div>
                    )}

                    <div className="mb-6">
                      <h3 className="text-white text-xl font-light mb-2">{tier.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl md:text-4xl font-semibold text-white">{tier.price}</span>
                        {tier.price !== 'Custom' && <span className="text-zinc-500 text-sm">/project</span>}
                      </div>
                      <p className="text-zinc-500 text-sm mt-3 leading-relaxed">
                        {tier.description}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8 flex-grow">
                      {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                          <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button className={`w-full py-3 rounded-xl font-medium transition-colors ${
                      tier.recommended 
                        ? 'bg-white text-black hover:bg-zinc-200' 
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}>
                      Select Plan
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PricingModal;
