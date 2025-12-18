
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroScrollSequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState(0);

  // Track scroll progress relative to this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll value
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 40,
    restDelta: 0.001
  });

  // --- Video Scrubbing Logic ---
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
        const enableVideo = async () => {
            try {
                await video.play();
                video.pause();
            } catch (err) {
                console.log("Video autoplay prevented", err);
            }
        };
        enableVideo();
    }
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    const updateVideo = () => {
      const video = videoRef.current;
      if (video && duration > 0 && video.readyState >= 1) {
        const currentScroll = smoothProgress.get();
        const targetTime = Math.min(Math.max(currentScroll * duration, 0), duration);
        if (Math.abs(video.currentTime - targetTime) > 0.01) {
             video.currentTime = targetTime;
        }
      }
      animationFrameId = requestAnimationFrame(updateVideo);
    };
    animationFrameId = requestAnimationFrame(updateVideo);
    return () => cancelAnimationFrame(animationFrameId);
  }, [smoothProgress, duration]);


  // --- Animation Transforms ---

  // 1. Lighting Effect (The "Switch On")
  const darknessOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const imageFilter = useTransform(smoothProgress, [0, 0.3], ["brightness(0) grayscale(100%)", "brightness(1) grayscale(0%)"]);
  const videoScale = useTransform(smoothProgress, [0, 0.3], [0.85, 1]);

  // --- Text Layers Animation Ranges ---
  const heroTextOpacity = useTransform(smoothProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const featureTextOpacity = useTransform(smoothProgress, [0.35, 0.4, 0.5, 0.55], [0, 1, 1, 0]);
  const newCardOpacity = useTransform(smoothProgress, [0.6, 0.65, 0.75, 0.8], [0, 1, 1, 0]);
  const finalTextOpacity = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);

  return (
    <div ref={containerRef} className="relative h-[600vh] bg-black">
      
      {/* Fixed Logo - Top Center */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 mix-blend-difference pointer-events-none">
        <img 
          src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583385/Vlogo_e3p2gm.svg" 
          alt="Visualmotion Logo" 
          className="h-8 md:h-10 w-auto"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </div>

      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col bg-black">
        
        {/* --- Top Half: Video Section --- */}
        <div className="relative h-[50dvh] w-full flex items-end justify-center pb-8 px-6 z-10">
            <motion.div 
              className="relative z-10 w-full h-full md:w-auto md:aspect-[9/16] bg-black rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border border-zinc-800"
              style={{ 
                filter: imageFilter,
                scale: videoScale
              }}
            >
              {/* Video Wrapper */}
              <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                <video 
                  ref={videoRef}
                  src="https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764788553/Visualmotion3d_1_tetw5g.mp4" 
                  className="w-full h-full object-cover"
                  muted
                  playsInline
                  preload="auto"
                  onLoadedMetadata={handleLoadedMetadata}
                  onLoadedData={handleLoadedMetadata}
                />
              </div>

              {/* Lighting Overlay - Applied ONLY to Video */}
              <motion.div 
                className="absolute inset-0 z-20 pointer-events-none bg-black"
                style={{ opacity: darknessOpacity }}
              />
            </motion.div>
        </div>


        {/* --- Bottom Half: Text Layers --- */}
        <div className="relative h-[50dvh] w-full z-20 overflow-hidden">
            
            {/* 1. Intro Text */}
            <motion.div 
              className="absolute inset-0 flex flex-col items-center justify-center px-6"
              style={{ opacity: heroTextOpacity }}
            >
                <div className="mb-4 inline-block px-3 py-1 border border-zinc-800 rounded-full bg-zinc-900/50 backdrop-blur-md">
                  <span className="text-zinc-400 text-xs tracking-widest uppercase font-semibold">Digital Agency</span>
                </div>
                <h1 className="text-4xl md:text-7xl font-light tracking-tight text-white mb-4 text-center leading-tight">
                  Building the <br />
                  <span className="font-medium">Digital Future</span>
                </h1>
                <motion.div 
                  animate={{ y: [0, 5, 0] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="opacity-50 text-white mt-2"
                >
                  <ArrowDown className="w-5 h-5" />
                </motion.div>
            </motion.div>

            {/* 2. Feature Text */}
            <motion.div 
              className="absolute inset-0 flex flex-col items-center justify-center px-6"
              style={{ opacity: featureTextOpacity }}
            >
              <div className="max-w-3xl text-center">
                 <div className="inline-flex w-12 h-12 rounded-full bg-zinc-900 items-center justify-center mb-6 border border-zinc-800 mx-auto">
                    <ArrowUpRight className="text-white w-5 h-5" />
                 </div>
                 <h2 className="text-2xl md:text-5xl font-light leading-tight text-white">
                  We craft native apps and web platforms that scale with your vision.
                </h2>
              </div>
            </motion.div>

            {/* 3. New Card Text */}
            <motion.div 
              className="absolute inset-0 flex flex-col items-center justify-center px-6"
              style={{ opacity: newCardOpacity }}
            >
              <div className="max-w-3xl text-center">
                <div className="inline-flex w-12 h-12 rounded-full bg-zinc-900 items-center justify-center mb-6 border border-zinc-800 mx-auto">
                    <Cpu className="text-white w-5 h-5" />
                 </div>
                <h2 className="text-2xl md:text-5xl font-light leading-tight text-white">
                   Precision engineering meets aesthetic perfection. <br />
                   <span className="text-zinc-500">Driven by data.</span>
                </h2>
              </div>
            </motion.div>

            {/* 4. Final CTA */}
            <motion.div 
              className="absolute inset-0 flex flex-col items-center justify-center px-6"
              style={{ opacity: finalTextOpacity }}
            >
                <div className="flex flex-col items-center gap-6 md:gap-8 w-full">
                    <img 
                      src="https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764583146/visualmotionlogo_q4zmr5.svg" 
                      alt="Visualmotion"
                      className="h-5 md:h-12 w-auto invert brightness-0"
                    />
                    <h2 className="text-2xl md:text-4xl font-light leading-tight text-white text-center max-w-2xl">
                      From concept to code, we deliver excellence.
                    </h2>

                    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto px-6">
                      <button className="bg-white text-black px-10 py-4 rounded-full text-sm md:text-base font-medium hover:bg-zinc-200 transition-colors w-full md:w-auto shadow-lg">
                        Start Project
                      </button>
                      <Link to="/services" className="flex items-center justify-center px-10 py-4 rounded-full text-sm md:text-base font-medium border border-zinc-800 hover:bg-zinc-900 text-white transition-colors w-full md:w-auto">
                        View Services
                      </Link>
                    </div>
                </div>
            </motion.div>

        </div>
      </div>
    </div>
  );
};

export default HeroScrollSequence;
