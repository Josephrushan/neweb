
import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const VideoScrollSequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState(0);

  // Track scroll progress through the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth the scroll progress for less jittery playback
  // Reduced stiffness and damping for a smoother "gliding" feel rather than snapping
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.0001
  });

  // Force video readiness and handle metadata
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      // Ensure it's paused but ready to be scrubbed
      videoRef.current.pause();
    }
  };

  // Kickstart video on mobile to engage decoder
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
        // We try to play then immediately pause to "wake up" the mobile video element
        const enableVideo = async () => {
            try {
                await video.play();
                video.pause();
            } catch (err) {
                // Autoplay block is common, we just catch it.
                console.log("Video autoplay prevented", err);
            }
        };
        
        // Only run this if not already ready
        if (video.readyState < 3) {
             enableVideo();
        }
    }
  }, []);

  // Optimized Scroll-to-Video-Time Loop using requestAnimationFrame
  useEffect(() => {
    let animationFrameId: number;

    const updateVideo = () => {
      const video = videoRef.current;
      if (video && duration > 0 && video.readyState >= 1) {
        const currentScroll = smoothProgress.get();
        const targetTime = Math.min(Math.max(currentScroll * duration, 0), duration);
        
        // Only update if difference is significant to avoid jitter
        // Threshold lowered slightly for smoother micro-movements
        if (Math.abs(video.currentTime - targetTime) > 0.01) {
             video.currentTime = targetTime;
        }
      }
      animationFrameId = requestAnimationFrame(updateVideo);
    };

    // Start the loop
    animationFrameId = requestAnimationFrame(updateVideo);

    return () => cancelAnimationFrame(animationFrameId);
  }, [smoothProgress, duration]);

  // Visual Transforms
  // Adjusted scale to start larger (0.95) so it feels big immediately
  const scale = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);
  const opacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const yPos = useTransform(smoothProgress, [0, 0.2], [50, 0]);

  return (
    // Increased height to 1000vh to match the "twice as high" feel of the other section
    <div ref={containerRef} className="relative h-[1000vh] bg-black">
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden px-4 md:px-0">
        
        {/* Background Ambient Glow - Monochromatic */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
            <div className="w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-white/5 rounded-full blur-[80px] md:blur-[120px]" />
        </div>

        {/* High-Res Video Card Container */}
        {/* Updated for Mobile: w-full and h-[70vh] to be much larger */}
        <motion.div 
          style={{ scale, opacity, y: yPos }}
          className="relative z-10 w-full h-[70vh] md:w-auto md:h-auto md:aspect-[9/16] md:max-w-[600px] bg-black rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border border-white/10 ring-1 ring-white/5"
        >
            {/* Video Content */}
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                 <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    src="https://res.cloudinary.com/dpjpfxrsl/video/upload/v1764590191/Visualmotion_Promo_Video_egf1nt.mp4"
                    muted
                    loop
                    playsInline
                    autoPlay
                    webkit-playsinline="true"
                    preload="auto"
                    onLoadedMetadata={handleLoadedMetadata}
                    onLoadedData={handleLoadedMetadata}
                 />
            </div>
        </motion.div>

      </div>
    </div>
  );
};

export default VideoScrollSequence;
