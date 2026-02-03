
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <span className="text-3xl font-extrabold tracking-tighter text-cyan-400 text-glow">
              CORE<span className="text-white">U</span>
            </span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="hover:text-cyan-400 px-3 py-2 text-sm font-medium transition">Home</a>
              <a href="#services" className="hover:text-cyan-400 px-3 py-2 text-sm font-medium transition">Sectoren</a>
              <a href="#projects" className="hover:text-cyan-400 px-3 py-2 text-sm font-medium transition">Projecten</a>
              <a href="#ai-consultant" className="hover:text-cyan-400 px-3 py-2 text-sm font-medium transition">AI Consultant</a>
              <a href="#contact" className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-cyan-500/20">Neem Contact Op</a>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white focus:outline-none">
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-white hover:bg-slate-800 rounded-md">Home</a>
          <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 rounded-md">Sectoren</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 rounded-md">Projecten</a>
          <a href="#ai-consultant" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 rounded-md">AI Consultant</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-cyan-400">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
