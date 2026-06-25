import React, { useState, useEffect } from 'react';

const IntroScreen = ({ onComplete }) => {
  const [isShuttering, setIsShuttering] = useState(false);

  useEffect(() => {
    // Start sliding up after 2.5 seconds
    const shutterTimer = setTimeout(() => {
      setIsShuttering(true);
    }, 2500);

    // Completely remove the component from DOM after 3.5 seconds
    const unmountTimer = setTimeout(() => {
      onComplete();
    }, 3500);

    // Lock body scroll while intro is playing
    document.body.style.overflow = 'hidden';

    return () => {
      clearTimeout(shutterTimer);
      clearTimeout(unmountTimer);
      document.body.style.overflow = 'unset';
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-red-600 flex items-center justify-center transition-transform duration-1000 ease-[cubic-bezier(0.87,0,0.13,1)] ${
        isShuttering ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="relative text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter">
        
        {/* Background text: Distinct Maroon red */}
        <span className="text-[#800000] select-none drop-shadow-sm">
          Abhishek.
        </span>
        
        {/* Foreground text: Pure white, animated from BOTTOM to TOP using clip-path */}
        <span 
          className="absolute left-0 top-0 text-white select-none inline-block animate-text-fill-up"
          style={{ whiteSpace: 'nowrap' }}
        >
          Abhishek.
        </span>
        
      </div>
    </div>
  );
};

export default IntroScreen;
