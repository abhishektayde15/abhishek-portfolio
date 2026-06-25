import React from 'react';
import headDownPhoto from '../assets/abhishek_head_down.png';

const AboutMe = () => {
  return (
    <section id="about" className="relative pt-24 pb-48 bg-red-600 flex flex-col md:flex-row items-center justify-center gap-24">
      
      {/* Animated Floating & Tilted ID Card Frame - Mathematically Aligned to Hero Buttons */}
      <div className="w-full md:w-[50%] flex justify-center md:justify-start px-8 md:pl-24 relative z-20" data-aos="fade-up">
        {/* Alignment Wrapper */}
        <div className="flex items-start">
          
          {/* Dummy Button to exactly match the width of "View My Work" (Hidden on Mobile) */}
          <div className="hidden md:block px-8 py-4 font-bold text-lg invisible pointer-events-none whitespace-nowrap">
            View My Work
          </div>
          {/* Half Gap (Hero uses gap-4 which is 16px, so half is 8px = w-2) (Hidden on Mobile) */}
          <div className="hidden md:block w-2"></div>
          
          {/* ID Card Wrapper - Perfectly centered on mobile, mathematically aligned on desktop */}
          <div className="relative animate-float ml-0 md:-ml-[160px] mt-0 md:mt-[-50px]">
            
            {/* Lanyard String extending UP and fading out before shooting past the gap (Visible on mobile too!) */}
            <div className="absolute bottom-[95%] left-1/2 -translate-x-1/2 w-3 h-[180px] lg:h-[220px] bg-gradient-to-t from-[#222] via-[#222] to-transparent z-[-1] rounded-t-full shadow-lg"></div>
            
            {/* Top Clip Area */}
            <div className="absolute top-[-15px] left-1/2 -translate-x-1/2 w-20 h-8 bg-[#1a1a1a] rounded-full border-[3px] border-black z-10 shadow-lg flex justify-center items-center">
              <div className="w-10 h-1.5 bg-gray-500 rounded-full"></div>
            </div>
            
            {/* Tilted Card Frame */}
            <div className="w-64 md:w-80 rounded-[30px] border-[12px] border-[#1a1a1a] bg-white shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform duration-500">
              <img 
                src={headDownPhoto} 
                alt="Abhishek Resting" 
                className="w-full h-auto object-cover rounded-[18px]"
              />
            </div>

          </div>
        </div>
      </div>

      {/* About Text */}
      <div className="w-full md:w-2/3 text-white px-8 md:px-0 text-center md:text-left flex flex-col items-center md:items-start" data-aos="fade-left">
        <h2 className="text-5xl font-extrabold mb-8">About <span className="text-black">Me</span></h2>
        <p className="text-2xl leading-relaxed font-medium opacity-90 max-w-2xl mb-6">
          I build fast, scalable, and intelligent web applications using React, Node.js, and modern AI Models.
        </p>
        <div className="bg-red-700/50 p-6 rounded-2xl border border-red-500 shadow-inner max-w-2xl">
          <h3 className="text-xl font-bold text-yellow-400 mb-2">Education</h3>
          <p className="text-lg mb-1 font-semibold">Master of Computer Application (5 years)</p>
          <p className="text-md opacity-80 mb-3">IIPS, Devi Ahilya University, Indore (2022 - 2027) | CGPA: 8.51/10</p>
        </div>
      </div>
      
      {/* Perfect Leeshark-style Curved SVG Hill Divider at the Bottom */}
      <div className="absolute bottom-0 left-0 w-full leading-none z-30 pointer-events-none">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="block w-full h-[80px] md:h-[150px] lg:h-[200px]">
          <path fill="#ffffff" d="M0,320 L0,160 Q720,0 1440,160 L1440,320 Z"></path>
        </svg>
      </div>

    </section>
  );
};

export default AboutMe;
