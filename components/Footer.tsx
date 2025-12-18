
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black py-20 border-t border-zinc-900 text-center relative z-10">
        <div className="max-w-4xl mx-auto px-6">
            
            {/* Navigation Group */}
            <div className="max-w-[400px] mx-auto py-10 px-6 mb-12">
                <h3 className="bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-600 bg-clip-text text-transparent text-xs tracking-[0.2em] uppercase mb-10 font-bold">Innovation First</h3>
                <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-zinc-400">
                     <Link 
                      to="/about" 
                      className="hover:text-white transition-colors"
                    >
                      About
                    </Link>
                    <Link 
                      to="/services" 
                      className="hover:text-white transition-colors"
                    >
                      Services
                    </Link>
                    <Link 
                      to="/products" 
                      className="hover:text-white transition-colors"
                    >
                      Products
                    </Link>
                    <Link 
                      to="/industries?category=E-Learning" 
                      className="hover:text-white transition-colors"
                    >
                      Industries
                    </Link>
                    <Link 
                      to="/print-shop" 
                      className="hover:text-white transition-colors"
                    >
                      Print Shop
                    </Link>
                    <Link 
                      to="/merchandise" 
                      className="hover:text-white transition-colors"
                    >
                      Merchandise
                    </Link>
                    <Link 
                      to="/quote" 
                      className="hover:text-white transition-colors"
                    >
                      Check Out
                    </Link>
                    <Link 
                      to="/contact" 
                      className="hover:text-white transition-colors"
                    >
                      Contact
                    </Link>
                </div>
            </div>

            <div className="text-zinc-700 text-xs flex flex-col gap-2">
                <p>
                  &copy; 2025 Visualmotion. 
                  <Link to="/admin" className="hover:text-zinc-600 transition-colors ml-1">All rights reserved.</Link>
                </p>
                <div className="flex justify-center gap-4 mt-4">
                    <a href="#" className="hover:text-zinc-500">Privacy Policy</a>
                    <a href="#" className="hover:text-zinc-500">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
