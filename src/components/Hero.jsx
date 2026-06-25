import React, { useRef, useEffect } from 'react';
import heroVideo from '../assets/hero_video.mp4';

const Hero = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let animationFrameId;

    const processFrame = () => {
      if (video.paused || video.ended) {
        animationFrameId = requestAnimationFrame(processFrame);
        return;
      }

      // Skip the corrupted red frames at the very start of the video
      // If we reach the end of the video, loop back to 0.6s instead of 0s
      if (video.currentTime >= video.duration - 0.05) {
        video.currentTime = 0.6;
        video.play();
      }

      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      const width = canvas.width;
      const height = canvas.height;

      if (width > 0 && height > 0) {
        ctx.drawImage(video, 0, 0, width, height);
        const frameData = ctx.getImageData(0, 0, width, height);
        const data = frameData.data;

        // Perfect Real-Time Green Screen Chroma Keying
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          if (g > 80 && g > r * 1.3 && g > b * 1.3) {
            data[i + 3] = 0; // Turn green background completely transparent
          } else if (g > r && g > b) {
            data[i + 1] = (r + b) / 2; // Kill green edges/shadows for a clean blend
          }
        }

        ctx.putImageData(frameData, 0, 0);

        // Surgically erase the PixVerse Watermark from the Top-Right corner!
        // This makes the top-right 250x80 area completely transparent so the red background shows through.
        // Since it ONLY targets the top-right corner, it will NEVER cut off the character's hair.
        ctx.clearRect(width - 250, 0, 250, 80);
      }

      animationFrameId = requestAnimationFrame(processFrame);
    };

    const handlePlay = () => {
      // Force the video to start at 0.6s to bypass the initial red flashing box
      if (video.currentTime < 0.6) {
        video.currentTime = 0.6;
      }
      processFrame();
    };

    // Fallback for custom loop just in case
    const handleEnded = () => {
      video.currentTime = 0.6;
      video.play();
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);
    
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => console.log("Autoplay prevented:", error));
    }

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-[100vh] md:min-h-[90vh] bg-red-600 text-white flex flex-col md:flex-row items-stretch pt-24 md:pt-16 pb-8 md:pb-0 overflow-hidden">
      
      {/* Left Side: Text Area */}
      <div className="w-full md:w-[50%] flex flex-col justify-center items-center md:items-start text-center md:text-left px-4 md:px-8 md:pl-24 pt-4 md:py-24 relative z-10 order-1">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight drop-shadow-xl">
          Hi, I'm a <br />
          <span className="text-yellow-400">Full Stack</span> & <br />
          <span className="text-yellow-400">AI Developer</span>
        </h1>
        
        <p className="text-lg md:text-2xl font-medium max-w-lg opacity-90 drop-shadow-md mt-6">
          I build fast, scalable, and intelligent web applications using React, Node.js, and modern AI Models (LLMs).
        </p>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-4 mt-10 justify-start">
          <a href="#projects" className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl">
            View My Work
          </a>
          <a href="#contact" className="bg-transparent border-4 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-red-600 transition-all shadow-lg">
            Contact Me
          </a>
        </div>
      </div>

      {/* Developer Video - Flowing between text and buttons on mobile! */}
      <div className="relative md:absolute right-0 bottom-0 w-full md:w-[65%] lg:w-[60%] h-[40vh] sm:h-[50vh] md:h-[90vh] z-0 flex items-end justify-center md:justify-end pointer-events-none order-2 mt-4 md:mt-0">
        
        {/* Hidden video source (loop removed for manual custom looping) */}
        <video 
          ref={videoRef}
          src={heroVideo}
          className="hidden"
          autoPlay 
          muted 
          playsInline
          crossOrigin="anonymous"
        />

        {/* Visible Canvas with 100% Transparent Background + Drop Shadow for 3D Pop! */}
        <canvas 
          ref={canvasRef}
          // Shifted UP to align face with "Full Stack". NO MASKS applied, so hair is 100% visible!
          className="w-full h-[100%] md:h-[95%] object-contain object-top md:translate-y-[-8rem] md:scale-[1.15] md:origin-top drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)] transition-transform"
        />
        
        {/* BOTTOM Watermark Hider: Keeps the bottom safe */}
        <div className="absolute inset-x-0 bottom-0 h-10 md:h-14 bg-red-600 pointer-events-none z-10"></div>

      </div>

      {/* Mobile Buttons - Pushed below the video */}
      <div className="flex md:hidden w-full px-4 gap-4 mt-4 justify-center relative z-20 order-3">
        <a href="#projects" className="bg-white text-red-600 px-6 py-3 rounded-full font-bold text-base hover:bg-gray-100 transition-all shadow-xl">
          View My Work
        </a>
        <a href="#contact" className="bg-transparent border-4 border-white text-white px-6 py-3 rounded-full font-bold text-base hover:bg-white hover:text-red-600 transition-all shadow-lg">
          Contact Me
        </a>
      </div>

    </section>
  );
};

export default Hero;