import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="relative py-32 bg-[#e50000] overflow-hidden">
      
      {/* Massive Black Background Typography Element */}
      <motion.div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none select-none"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: "-50%", opacity: 0.15 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h1 className="text-[7rem] sm:text-[10rem] md:text-[25rem] font-black text-black leading-none whitespace-nowrap">
          LET'S TALK
        </h1>
      </motion.div>

      {/* Decorative Black Abstract Shape */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-black transform skew-x-[-20deg] translate-x-32 z-0 hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-8 md:px-24 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 justify-between items-center">
          
          {/* Left: Heading & Info */}
          <div className="w-full md:w-1/2 text-white">
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
            >
              Get in <br /> <span className="text-black">Touch.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl font-medium max-w-sm mb-12"
            >
              Have a project in mind? Let's build something incredible together.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h4 className="text-2xl font-bold mb-2">Email</h4>
              <p className="text-lg mb-6 font-medium">
                <a href="mailto:abhishektayde15@gmail.com" className="hover:text-black transition-colors cursor-pointer">
                  abhishektayde15@gmail.com
                </a>
              </p>
              
              <h4 className="text-2xl font-bold mb-2">Phone</h4>
              <p className="text-lg mb-6 font-medium">
                <a href="tel:+918959363901" className="hover:text-black transition-colors cursor-pointer">
                  +91-8959363901
                </a>
              </p>
              
              <h4 className="text-2xl font-bold mb-2">Location</h4>
              <p className="text-lg font-medium">Indore (M.P.), India</p>
            </motion.div>
          </div>

          {/* Right: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
            className="w-full md:w-5/12 bg-black p-10 md:p-14 rounded-[3rem] shadow-2xl relative"
          >
            <form className="flex flex-col gap-8">
              <div>
                <label className="block text-white text-sm font-bold mb-2 uppercase tracking-widest">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b-2 border-gray-600 focus:border-white text-white text-xl py-2 outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-bold mb-2 uppercase tracking-widest">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b-2 border-gray-600 focus:border-white text-white text-xl py-2 outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-bold mb-2 uppercase tracking-widest">Message</label>
                <textarea 
                  rows="4" 
                  className="w-full bg-transparent border-b-2 border-gray-600 focus:border-white text-white text-xl py-2 outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button 
                type="button" 
                className="mt-4 bg-[#e50000] text-white font-black text-xl py-5 rounded-full hover:bg-white hover:text-[#e50000] transform hover:scale-105 transition-all shadow-lg"
              >
                SEND MESSAGE
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;