
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            De Toekomst <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Ontworpen met AI</span> <br />
          </h1>
          <p className="mt-6 text-xl text-slate-400 max-w-lg">
            CoreU transformeert innovatie in realiteit, van autonome schepen tot slimme steden en geavanceerde fabrieksautomatisering.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#services" className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition transform hover:scale-105 shadow-xl shadow-cyan-500/20 flex items-center gap-2">
              Ontdek Onze Oplossingen <i className="fa-solid fa-arrow-right"></i>
            </a>
            <a href="#ai-consultant" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg border border-slate-700 transition">
              Vraag de AI Consultant
            </a>
          </div>
          <div className="mt-12 flex items-center gap-8 opacity-60">
            <div className="flex flex-col">
              <span className="text-3xl font-bold">100+</span>
              <span className="text-sm">Projecten</span>
            </div>
            <div className="w-px h-10 bg-slate-700"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold">25+</span>
              <span className="text-sm">Global Partners</span>
            </div>
            <div className="w-px h-10 bg-slate-700"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold">4</span>
              <span className="text-sm">Kernsectoren</span>
            </div>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000" 
              alt="Technologische Innovatie" 
              className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition duration-700"
            />
            <div className="absolute -bottom-6 -left-6 bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-2xl hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-cyan-600/20 rounded-lg">
                  <i className="fa-solid fa-microchip text-cyan-400 text-xl"></i>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Next-Gen Technologie</p>
                  <p className="font-bold">Edge AI Integratie</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
