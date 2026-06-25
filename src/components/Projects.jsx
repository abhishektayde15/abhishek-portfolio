import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projectList = [
    {
      id: 1,
      title: "SecureDoc AI",
      desc: "A secure file-sharing web application with AI-powered document analysis to detect sensitive information using Gemini API.",
      tech: ["MERN Stack", "Firebase", "Gemini API"],
      color: "bg-[#e50000] text-white",
      github: "https://github.com/AbhishekTayde",
      live: "#"
    },
    {
      id: 2,
      title: "Face Recognition Attendance",
      desc: "Web-based attendance management using face recognition achieving 95%+ accuracy with automated student enrollment.",
      tech: ["Python", "Flask", "OpenCV"],
      color: "bg-black text-white",
      github: "https://github.com/AbhishekTayde",
      live: "#"
    },
    {
      id: 3,
      title: "HydroWatch (IoT)",
      desc: "Real-time water quality monitoring and automated household water management with SMS and audio alerts.",
      tech: ["Arduino", "C++", "IoT sensors"],
      color: "bg-[#e50000] text-white",
      github: "https://github.com/AbhishekTayde",
      live: "#"
    },
    {
      id: 4,
      title: "Float Chat v1",
      desc: "AI conversational system for exploring oceanographic data using RAG pipeline. Built for Smart India Hackathon.",
      tech: ["Llama 3.2", "LangChain", "ChromaDB"],
      color: "bg-white text-black border-2 border-gray-100",
      github: "https://github.com/AbhishekTayde",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-32 px-8 md:px-24 bg-white overflow-hidden">
      <h2 className="text-5xl md:text-7xl font-black mb-16 md:mb-32 text-center tracking-tighter">
        My <span className="text-[#e50000]">Masterpieces</span>
      </h2>

      {/* Mobile Swipe Indicator */}
      <div className="md:hidden flex justify-end items-center px-6 mb-4 text-gray-400 font-bold text-sm uppercase tracking-widest animate-pulse">
        Swipe to explore 
        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
        </svg>
      </div>

        {/* ... (Previous header and mobile swipe indicator) ... */}
      <div className="max-w-6xl mx-auto flex flex-row md:flex-col overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6 md:gap-16 md:overflow-visible pb-12 md:pb-0 px-4 md:px-0 relative">
        
        {projectList.map((project, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div key={project.id} className={`flex w-[85vw] md:w-full flex-shrink-0 snap-center ${isLeft ? 'justify-start' : 'justify-end'} relative`}>
              
              {/* Project Card (Smaller, sleeker) */}
              <motion.div 
                initial={{ opacity: 0, y: 50, rotate: isLeft ? -4 : 4 }}
                whileInView={{ opacity: 1, y: 0, rotate: isLeft ? -2 : 2 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
                whileHover={{ scale: 1.03, rotate: 0 }}
                className={`w-full md:w-[50%] p-8 md:p-10 rounded-3xl shadow-2xl relative z-20 ${project.color}`}
              >
                <h3 className="text-3xl font-extrabold mb-4 tracking-tight">{project.title}</h3>
                <p className="text-lg opacity-90 mb-6 leading-relaxed font-medium">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((item, i) => (
                    <span key={i} className={`px-4 py-2 rounded-full text-sm font-bold ${project.color.includes('bg-white') ? 'bg-red-50 text-[#e50000]' : 'bg-white/20 text-white'}`}>
                      {item}
                    </span>
                  ))}
                </div>
                
                {/* Action Links */}
                <div className="flex gap-4">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className={`px-6 py-2 rounded-full font-bold text-sm transition-colors border-2 ${project.color.includes('bg-white') ? 'border-black text-black hover:bg-black hover:text-white' : 'border-white text-white hover:bg-white hover:text-black'}`}
                  >
                    GitHub
                  </a>
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noreferrer"
                    className={`px-6 py-2 rounded-full font-bold text-sm transition-colors ${project.color.includes('bg-white') ? 'bg-black text-white hover:bg-gray-800' : 'bg-white text-black hover:bg-gray-200'}`}
                  >
                    Live Demo
                  </a>
                </div>
              </motion.div>

              {/* Hand-drawn Floating Arrow to the Next Project */}
              {index !== projectList.length - 1 && (
                <div className={`hidden md:block absolute top-[75%] ${isLeft ? 'left-[40%]' : 'right-[40%]'} w-[40%] h-32 z-10 pointer-events-none`}>
                  <svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" className="overflow-visible">
                    <defs>
                      <mask id={`mask-proj-${index}`}>
                        <motion.path
                          d={isLeft 
                            ? "M 0,0 C 100,50 150,100 200,150" 
                            : "M 200,0 C 100,50 50,100 0,150"
                          }
                          stroke="white"
                          strokeWidth="30"
                          strokeLinecap="round"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: [0, 1] }}
                          transition={{ 
                            repeat: Infinity, 
                            repeatType: "reverse", 
                            duration: 2, 
                            ease: "easeInOut" 
                          }}
                        />
                      </mask>
                    </defs>
                    <path
                      d={isLeft 
                        ? "M 0,0 C 100,50 150,100 200,150" 
                        : "M 200,0 C 100,50 50,100 0,150"
                      }
                      stroke="#e50000"
                      strokeWidth="6"
                      strokeDasharray="16 16"
                      strokeLinecap="round"
                      mask={`url(#mask-proj-${index})`}
                    />
                    {/* Arrow head */}
                    <motion.path
                      d={isLeft 
                        ? "M 200,150 L 185,130 M 200,150 L 175,145" 
                        : "M 0,150 L 15,130 M 0,150 L 25,145"
                      }
                      stroke="#e50000"
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 1, 0] }}
                      transition={{ 
                        repeat: Infinity, 
                        repeatType: "reverse", 
                        duration: 2,
                        ease: "easeInOut"
                      }}
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;