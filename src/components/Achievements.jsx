import React from 'react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: "IT Sector Intern",
      subtitle: "Indore Municipal Corporation",
      desc: "Led the project team to build an office locator app with real-time data.",
      bg: "bg-white",
      text: "text-black",
      badgeBg: "bg-black text-white",
      rotate: "-rotate-1"
    },
    {
      id: 2,
      title: "Runner-Up (2nd)",
      subtitle: "GLITCH Hackathon",
      desc: "Built an AI-powered solution to solve complex real-world problems.",
      bg: "bg-[#e50000]",
      text: "text-white",
      badgeBg: "bg-white text-black",
      rotate: "rotate-2"
    },
    {
      id: 3,
      title: "Content Writer",
      subtitle: "IIPS DAVV Social Media",
      desc: "1 year creating engaging content for the university's official social media.",
      bg: "bg-[#FFC107]", // Bold yellow!
      text: "text-black",
      badgeBg: "bg-black text-white",
      rotate: "-rotate-2"
    },
    {
      id: 4,
      title: "IoT Certification",
      subtitle: "UPSYS IT & Marketing",
      desc: "Completed extensive product development certification for IoT hardware.",
      bg: "bg-black",
      text: "text-white",
      badgeBg: "bg-[#e50000] text-white",
      rotate: "rotate-1"
    },
    {
      id: 5,
      title: "HydroWatch",
      subtitle: "Vice Chancellor Recognition",
      desc: "Presented innovative IoT automated water management system.",
      bg: "bg-white",
      text: "text-black",
      badgeBg: "bg-[#FFC107] text-black",
      rotate: "rotate-0"
    }
  ];

  // Pre-calculated top classes for the stacking effect
  // Mobile: Stacks individually (index 0 to 4) with tight spacing
  const topMobile = ['top-[10vh]', 'top-[13vh]', 'top-[16vh]', 'top-[19vh]', 'top-[22vh]'];
  // Desktop: Stacks in pairs (row 0, row 1, row 2)
  const topDesktop = ['md:top-[15vh]', 'md:top-[15vh]', 'md:top-[20vh]', 'md:top-[20vh]', 'md:top-[25vh]'];

  return (
    <section id="achievements" className="relative py-24 md:py-40 px-6 md:px-12 bg-white overflow-visible">
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Aggressive Neo-Brutalism Header */}
        <div className="text-center mb-24 md:mb-48">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-5xl md:text-8xl font-black text-black tracking-tighter uppercase leading-[1.1]"
          >
            My <br className="md:hidden" />
            <span className="inline-block bg-[#e50000] text-white px-4 md:px-6 py-2 md:py-4 -rotate-3 border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] md:shadow-[16px_16px_0_0_rgba(0,0,0,1)] ml-0 md:ml-2 mt-2 md:mt-0">
              Journey
            </span> 
            <br /> & Wins
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-10 text-black text-lg md:text-2xl font-bold max-w-2xl mx-auto border-b-4 border-black inline-block pb-2"
          >
            A track record of building, shipping, and winning.
          </motion.p>
        </div>

        {/* 2-Column Sticky Stacking Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 pb-[30vh] md:pb-[50vh]">
          
          {achievements.map((item, index) => {
            // Center the 5th card on desktop, ensuring it is EXACTLY the same width as the other cards
            const isLastCard = index === 4;
            // In a 2-col grid with gap-12 (3rem), each column is exactly calc(50% - 1.5rem)
            const gridColumnClass = isLastCard ? 'md:col-span-2 md:w-[calc(50%-1.5rem)] md:mx-auto' : 'col-span-1';

            return (
              <div 
                key={item.id}
                className={`sticky ${topMobile[index]} ${topDesktop[index]} ${gridColumnClass} w-full h-auto min-h-[220px] md:min-h-[250px] mb-[10vh] md:mb-[15vh] flex flex-col justify-between p-5 md:p-8 rounded-[2rem] border-[4px] md:border-[6px] border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] md:shadow-[16px_16px_0_0_rgba(0,0,0,1)] ${item.bg} ${item.text} ${item.rotate} transition-transform hover:scale-[1.02] origin-top`}
              >
                {/* Top Section */}
                <div className="flex justify-between items-start mb-4 md:mb-8">
                  <div className={`px-4 py-1.5 md:py-2 text-xs md:text-xl font-black uppercase tracking-widest border-2 md:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] rounded-xl ${item.badgeBg}`}>
                    #0{index + 1}
                  </div>
                </div>

                {/* Bottom Content */}
                <div className="mt-auto">
                  <h4 className="text-xs md:text-xl font-bold uppercase tracking-wide mb-1 md:mb-2 opacity-90">
                    {item.subtitle}
                  </h4>
                  <h3 className="text-2xl md:text-4xl lg:text-5xl font-black leading-[1.1] mb-3 md:mb-4 tracking-tighter">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-lg lg:text-xl font-bold border-t-2 md:border-t-4 border-current pt-3 md:pt-4">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;