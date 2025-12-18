
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from './DataContext';
import { Minus, Plus, Trash2, ArrowRight, CheckCircle, Send, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from './SEO';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const QuotePage: React.FC = () => {
  const { quoteItems, updateQuoteQuantity, removeFromQuote, getCartTotal, clearQuote } = useData();
  const navigate = useNavigate();
  const [step, setStep] = useState<'review' | 'details' | 'success'>('review');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Reference for scrolling
  const detailsRef = useRef<HTMLDivElement>(null);
  
  // User Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const total = getCartTotal();
  const deposit = total * 0.70;

  const handleProceedToDetails = () => {
    setStep('details');
    // Small delay to ensure the DOM has updated with inputs before scrolling
    setTimeout(() => {
        detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleSendOrder = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
        await addDoc(collection(db, "orders"), {
            customer: formData,
            items: quoteItems,
            total: total,
            deposit: deposit,
            status: 'new',
            createdAt: new Date(),
            orderId: `WEB-${Math.floor(Math.random() * 10000)}`
        });

        setStep('success');
        setTimeout(() => {
            clearQuote();
        }, 2000);
    } catch (error) {
        console.error("Error submitting order:", error);
        alert("Failed to send order. Please try again.");
    } finally {
        setIsSubmitting(false);
    }
  };

  if (quoteItems.length === 0 && step !== 'success') {
    return (
        <div className="min-h-screen bg-black text-white pt-32 px-6 flex flex-col items-center justify-center">
            <SEO 
                title="Your Quote | Visualmotion"
                description="Review your selected services and request a formal quote."
            />
            <h2 className="text-3xl font-light mb-4">Your Cart is Empty</h2>
            <p className="text-zinc-400 mb-8">Browse our services and products to build your custom order.</p>
            <Link to="/services" className="bg-white text-black px-8 py-3 rounded-full hover:bg-zinc-200 transition-colors">
                Browse Services
            </Link>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans pt-24 pb-20 selection:bg-zinc-700">
      <SEO 
        title="Request Quote & Checkout | Visualmotion"
        description="Finalize your service selection and request a project quote from Visualmotion."
      />

      {/* Navigation Logo */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-black/80 backdrop-blur-md border-b border-white/10">
         <Link to="/" className="text-sm font-bold tracking-widest uppercase text-white">Visualmotion</Link>
         <div className="flex items-center gap-4">
            <Link to="/services" className="text-sm text-zinc-400 hover:text-white transition-colors">Continue Browsing</Link>
         </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 md:px-12 bg-zinc-900/30 min-h-[80vh] rounded-none md:rounded-[2rem] mt-10 border border-white/10 p-8 md:p-16 relative">
        
        {step === 'success' ? (
             <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-[50vh] text-center"
             >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-6">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-light mb-4 text-white">Order Request Sent</h2>
                <p className="text-zinc-400 max-w-md mb-8">
                    Thank you, {formData.name}. We have received your request and will contact you at {formData.email} shortly to finalize the details.
                </p>
                <button onClick={() => navigate('/')} className="text-white border-b border-white/30 pb-1 hover:text-zinc-300 hover:border-white transition-colors">
                    Return Home
                </button>
             </motion.div>
        ) : (
            <>
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-16">
                    <div className="mb-8 md:mb-0">
                         <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6">
                             <img 
                                src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583385/Vlogo_e3p2gm.svg" 
                                className="w-8 h-auto brightness-0 invert" 
                                alt="Logo"
                             />
                         </div>
                    </div>
                    <div className="text-right">
                        <h1 className="text-xl font-bold mb-1 text-white">Quote Request</h1>
                        <p className="text-zinc-500 text-sm">{new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                {/* Info Columns */}
                <div className="flex flex-col md:flex-row justify-between mb-16 gap-8" ref={detailsRef}>
                    <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-zinc-500">To:</h3>
                        {step === 'details' ? (
                             <motion.div 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-4 max-w-xs"
                             >
                                <input 
                                    type="text" 
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full border-b border-white/20 py-2 focus:outline-none focus:border-white bg-transparent text-white placeholder-zinc-600 transition-colors"
                                    autoFocus
                                />
                                <input 
                                    type="email" 
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                    className="w-full border-b border-white/20 py-2 focus:outline-none focus:border-white bg-transparent text-white placeholder-zinc-600 transition-colors"
                                />
                                <input 
                                    type="tel" 
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                    className="w-full border-b border-white/20 py-2 focus:outline-none focus:border-white bg-transparent text-white placeholder-zinc-600 transition-colors"
                                />
                             </motion.div>
                        ) : (
                            <div className="text-zinc-500 text-sm italic">
                                Guest Customer (Fill details to complete)
                            </div>
                        )}
                    </div>
                    <div className="text-left md:text-right">
                         <h3 className="font-bold text-sm uppercase tracking-wider mb-4 text-zinc-500">From:</h3>
                         <p className="text-white font-medium mb-1">Visual Motion</p>
                         <p className="text-zinc-400 text-sm mb-1">081 688 4616</p>
                         <p className="text-zinc-400 text-sm mb-1">info@visualmotion.co.za</p>
                         <p className="text-zinc-400 text-sm">Cape Town, South Africa</p>
                    </div>
                </div>

                {/* Table Header */}
                <div className="border-b border-white/10 pb-4 mb-4 flex text-xs font-bold uppercase tracking-wider text-zinc-500">
                    <div className="flex-grow">Item</div>
                    <div className="w-24 text-center">Quantity</div>
                    <div className="w-32 text-right">Unit Price</div>
                    <div className="w-32 text-right">Total</div>
                </div>

                {/* Line Items */}
                <div className="space-y-6 mb-12 min-h-[200px]">
                    <AnimatePresence>
                        {quoteItems.map((item) => (
                            <motion.div 
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex items-center text-sm group"
                            >
                                <div className="flex-grow pr-4">
                                    <h4 className="font-medium text-white">{item.title}</h4>
                                    <p className="text-zinc-500 text-xs italic mt-0.5">{item.category}</p>
                                </div>
                                <div className="w-24 flex justify-center items-center gap-2">
                                    <button onClick={() => updateQuoteQuantity(item.id, -1)} className="p-1 hover:bg-white/10 rounded text-zinc-500 hover:text-white transition-colors"><Minus className="w-3 h-3" /></button>
                                    <span className="w-4 text-center text-zinc-300">{item.quantity}</span>
                                    <button onClick={() => updateQuoteQuantity(item.id, 1)} className="p-1 hover:bg-white/10 rounded text-zinc-500 hover:text-white transition-colors"><Plus className="w-3 h-3" /></button>
                                </div>
                                <div className="w-32 text-right text-zinc-400">
                                    {item.price > 0 ? `R${item.price.toFixed(2)}` : 'Custom'}
                                </div>
                                <div className="w-32 text-right font-medium flex items-center justify-end gap-3 text-white">
                                    {item.price > 0 ? `R${(item.price * item.quantity).toFixed(2)}` : 'Custom'}
                                    <button onClick={() => removeFromQuote(item.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-500">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Totals Section */}
                <div className="border-t border-white/10 pt-8 flex flex-col items-end">
                    <div className="w-full md:w-1/2 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-zinc-500">Subtotal</span>
                            <span className="font-medium text-zinc-300">R{total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-2xl font-bold border-t border-white/10 pt-4 mt-4">
                            <span className="text-white">Total</span>
                            <span className="text-white">R{total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Deposit Notice & Banking */}
                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-end items-start gap-12">
                     <div className="w-full md:w-2/3 text-sm text-zinc-500 leading-relaxed ml-auto">
                        <p className="mb-6 text-zinc-400">
                            To begin the project, a <span className="font-bold text-white">70% deposit (R{deposit.toFixed(2)})</span> is required to secure your booking and initiate the work. This deposit confirms your commitment and allows us to allocate the necessary resources to your project.
                        </p>
                        
                        <div className="bg-white/5 border border-white/5 p-8 rounded-2xl">
                            <h4 className="font-bold text-zinc-300 mb-4 text-xs uppercase tracking-wider">Banking Details</h4>
                            <div className="space-y-1 text-zinc-400">
                                <p className="font-bold text-white text-lg">Ms CK Smith</p>
                                <p>Capitec Bank</p>
                                <p className="font-mono text-zinc-500">Acc no: 1540892520</p>
                            </div>
                        </div>
                     </div>
                </div>

                {/* Action Buttons */}
                <div className="fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-xl border-t border-white/10 p-4 md:p-6 z-40 flex justify-center">
                     {step === 'review' ? (
                        <button 
                            onClick={handleProceedToDetails}
                            className="bg-white text-black px-12 py-4 rounded-full text-lg font-medium hover:bg-zinc-200 transition-colors flex items-center gap-3"
                        >
                            Proceed to Details <ArrowRight className="w-5 h-5" />
                        </button>
                     ) : (
                        <div className="flex gap-4">
                             <button 
                                onClick={() => setStep('review')}
                                className="bg-zinc-800 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-zinc-700 transition-colors"
                            >
                                Back
                            </button>
                             <button 
                                onClick={handleSendOrder}
                                disabled={!formData.name || !formData.email || isSubmitting}
                                className="bg-white text-black px-12 py-4 rounded-full text-lg font-medium hover:bg-zinc-200 transition-colors flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>Sending <Loader2 className="w-5 h-5 animate-spin" /></>
                                ) : (
                                    <>Send Order <Send className="w-5 h-5" /></>
                                )}
                            </button>
                        </div>
                     )}
                </div>
            </>
        )}
      </div>
    </div>
  );
};

export default QuotePage;
