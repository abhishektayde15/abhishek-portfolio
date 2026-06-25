import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="w-full bg-red-600 text-white flex justify-between items-center px-8 py-4 fixed top-0 z-50 shadow-md">
        {/* Left side: Logo */}
        <div className="text-2xl font-bold tracking-wider cursor-pointer z-50 relative">
          Abhishek.
        </div>

        {/* Right side: Desktop Navigation Links */}
        <ul className="hidden md:flex gap-8 font-medium">
          <a href="#hero" className="hover:text-red-200 cursor-pointer transition-colors"><li>Home</li></a>
          <a href="#about" className="hover:text-red-200 cursor-pointer transition-colors"><li>About</li></a>
          <a href="#achievements" className="hover:text-red-200 cursor-pointer transition-colors"><li>Achievements</li></a>
          <a href="#projects" className="hover:text-red-200 cursor-pointer transition-colors"><li>Projects</li></a>
          <a href="#contact" className="hover:text-red-200 cursor-pointer transition-colors"><li>Contact</li></a>
        </ul>

        {/* Desktop Hire Me Button */}
        <a href="#contact" className="hidden md:block bg-white text-red-600 px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors">
          Hire Me
        </a>

        {/* Mobile Hamburger Icon */}
        <div 
          className="md:hidden flex flex-col gap-1.5 cursor-pointer z-50 relative p-2" 
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`block w-8 h-1 bg-white transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
          <span className={`block w-8 h-1 bg-white transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-8 h-1 bg-white transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
        </div>
      </nav>

      {/* Mobile Full Screen Menu Overlay */}
      <div className={`fixed inset-0 bg-red-600 z-40 flex flex-col items-center justify-center transition-transform duration-500 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <ul className="flex flex-col gap-10 text-3xl font-black text-center text-white">
          <a href="#hero" onClick={() => setIsOpen(false)} className="hover:text-black transition-colors"><li>Home</li></a>
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-black transition-colors"><li>About</li></a>
          <a href="#achievements" onClick={() => setIsOpen(false)} className="hover:text-black transition-colors"><li>Achievements</li></a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="hover:text-black transition-colors"><li>Projects</li></a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-black transition-colors"><li>Contact</li></a>
        </ul>
      </div>
    </>
  );
};

export default Navbar;