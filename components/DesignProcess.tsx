
import React from 'react';
import { motion } from 'framer-motion';
import { Search, Palette, Code, Rocket, ArrowUpRight } from 'lucide-react';

const DesignProcess: React.FC = () => {
    const steps = [
        {
            number: "01",
            title: "Discovery",
            description: "We commence every project with an immersive deep-dive into your business ecosystem. By analyzing market dynamics, user behavior, and your core objectives, we formulate a data-driven strategy that serves as the blueprint for your digital evolution.",
            icon: Search
        },
        {
            number: "02",
            title: "Design",
            description: "Merging aesthetics with functionality, our design team architects pixel-perfect interfaces that captivate and convert. We focus on creating intuitive user journeys and a distinctive visual language that resonates deeply with your target audience.",
            icon: Palette
        },
        {
            number: "03",
            title: "Development",
            description: "Our engineering phase is defined by clean, scalable code and modern architecture. Utilizing cutting-edge frameworks, we build robust applications optimized for speed, security, and seamless performance across all devices and platforms.",
            icon: Code
        },
        {
            number: "04",
            title: "Launch",
            description: "Deployment is just the beginning. We execute rigorous testing and quality assurance protocols to ensure a flawless go-live. Post-launch, we provide comprehensive support and analytics monitoring to ensure your product scales effectively.",
            icon: Rocket
        }
    ];

    return (
        <section className="relative w-full bg-black py-32 px-4 md:px-8 z-20 overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-24 text-center"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs tracking-widest uppercase font-semibold mb-6 backdrop-blur-md">
                        How We Work
                    </span>
                    <h2 className="text-4xl md:text-7xl font-light bg-gradient-to-r from-white via-zinc-400 to-zinc-600 bg-clip-text text-transparent mb-6 tracking-tight pb-2">
                        Our Design Process
                    </h2>
                    <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
                        A collaborative journey transforming abstract concepts into tangible digital reality through precision and creativity.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group relative p-10 md:p-12 rounded-[2.5rem] bg-zinc-900/30 border border-white/5 backdrop-blur-md hover:bg-zinc-800/40 transition-all duration-500"
                        >
                            {/* Hover Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem] pointer-events-none" />

                            <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 group-hover:-translate-y-0 translate-y-2 -translate-x-2">
                                <ArrowUpRight className="text-white w-6 h-6" />
                            </div>
                            
                            <div className="mb-10 flex items-start justify-between relative z-10">
                                {/* Gradient Border Box for Icon - Metallic Grey */}
                                <div className="w-16 h-16 rounded-2xl p-[1px] bg-gradient-to-br from-zinc-500 via-zinc-300 to-zinc-500 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                                    <div className="w-full h-full rounded-2xl bg-zinc-900 flex items-center justify-center">
                                         <step.icon className="w-7 h-7 text-white" />
                                    </div>
                                </div>
                                
                                <span className="text-6xl font-bold font-sans text-white/5 group-hover:text-white/10 transition-colors select-none">
                                    {step.number}
                                </span>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-3xl font-light mb-4 group-hover:translate-x-1 transition-transform duration-300 bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                                    {step.title}
                                </h3>
                                <p className="text-zinc-400 leading-relaxed font-light text-lg group-hover:text-zinc-300 transition-colors">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DesignProcess;
