
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, ArrowUpRight } from 'lucide-react';
import RequestQuote from './RequestQuote';
import SEO from './SEO';

const ContactPage: React.FC = () => {
  const contactDetails = [
    {
      icon: Phone,
      label: "Phone",
      value: "+27 81 688 4616",
      link: "tel:+27816884616",
      display: "+27 81 688 4616"
    },
    {
      icon: Mail,
      label: "Email",
      value: "info@visualmotion.co.za",
      link: "mailto:info@visualmotion.co.za",
      display: "info@visualmotion.co.za"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Cape Town, South Africa",
      link: "https://maps.google.com/?q=Kenilworth,+Cape+Town,+South+Africa",
      display: "Kenilworth, Cape Town"
    },
    {
      icon: Globe,
      label: "Website",
      value: "https://www.visualmotion.co.za",
      link: "https://www.visualmotion.co.za",
      display: "www.visualmotion.co.za"
    }
  ];

  return (
    <div className="bg-black min-h-screen font-sans selection:bg-zinc-700 selection:text-white">
        <SEO 
            title="Contact Visualmotion | Web & App Design Studio Cape Town"
            description="Get in touch with Visualmotion in Cape Town (Kenilworth). Call us for mobile app development, web design, and digital marketing services in South Africa."
            keywords="contact web designer Cape Town, animation studio address Kenilworth, mobile app company contact"
        />

        {/* Navigation */}
        <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-end items-center mix-blend-difference pointer-events-none">
            <img 
                src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583385/Vlogo_e3p2gm.svg" 
                alt="Visualmotion Logo" 
                className="h-8 w-auto brightness-0 invert"
            />
        </nav>

        <div className="pt-32">
            {/* Header Section */}
             <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20 md:mb-24">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/10 text-zinc-300 text-xs tracking-widest uppercase font-semibold mb-6">
                        Contact Us
                    </span>
                    <h1 className="text-5xl md:text-9xl font-light text-white mb-8 tracking-tighter">
                        Get in <span className="text-zinc-600">Touch</span>
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed">
                        We are available for new projects, collaborations, and big ideas. Let's create something exceptional together.
                    </p>
                </motion.div>
             </section>

             {/* Contact Cards Grid */}
             <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactDetails.map((item, index) => (
                        <motion.a 
                            href={item.link}
                            target={item.label === 'Location' || item.label === 'Website' ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + (index * 0.1), duration: 0.6 }}
                            className="group block p-8 rounded-[2rem] bg-zinc-900/30 border border-white/5 hover:bg-zinc-800/50 hover:border-white/20 transition-all duration-300 relative overflow-hidden"
                        >
                             {/* Hover Gradient */}
                             <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                                <ArrowUpRight className="w-5 h-5 text-white" />
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-500 border border-white/5 group-hover:border-white/10">
                                <item.icon className="w-5 h-5" />
                            </div>
                            
                            <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-3">
                                {item.label}
                            </h3>
                            <p className="text-white font-light text-lg leading-snug break-words">
                                {item.display}
                            </p>
                        </motion.a>
                    ))}
                </div>
             </section>

             {/* Form Section */}
             <RequestQuote />
        </div>
    </div>
  );
};

export default ContactPage;
