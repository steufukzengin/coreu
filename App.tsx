
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import AiConsultant from './components/AiConsultant';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <AiConsultant />
      </main>
      <Footer />
      
      {/* Floating Action Button for Top Scroll */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-slate-800 border border-slate-700 text-cyan-400 rounded-full flex items-center justify-center hover:bg-cyan-600 hover:text-white transition-all shadow-xl z-40"
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </div>
  );
}

export default App;
