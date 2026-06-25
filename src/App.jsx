import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Animation ki styling
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Achievements from './components/Achievements';
import IntroScreen from './components/IntroScreen';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  
  // Jaise hi website load hogi, AOS animation chalu ho jayega, 
  // but hum usko 2.5s delay karenge taaki shutter open hone par animations dikhein!
  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.init({
        duration: 1000, // Animation 1 second (1000ms) tak chalega
        once: true,     // Scroll karne par animation sirf ek baar hoga (baar-baar nahi)
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    // overflow-hidden isliye lagaya taaki animation ke time screen hile nahi
    <div className="bg-gray-50 font-sans overflow-hidden">
      {showIntro && <IntroScreen onComplete={() => setShowIntro(false)} />}

      <Navbar />
      <Hero />
      <AboutMe />
      <Projects />
       <Achievements />
      <Contact />
    </div>
  );
}

export default App;