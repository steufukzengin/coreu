
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950 pt-24 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <span className="text-4xl font-extrabold tracking-tighter text-cyan-400 mb-8 block">
              CORE<span className="text-white">U</span>
            </span>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              Wij bouwen de wereld van de toekomst met de slimme systemen van vandaag. 
              Uw betrouwbare partner voor innovaties die grenzen verleggen.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-600 hover:text-white transition group">
                <i className="fa-brands fa-linkedin-in text-xl group-hover:scale-110"></i>
              </a>
              <a href="#" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-600 hover:text-white transition group">
                <i className="fa-brands fa-twitter text-xl group-hover:scale-110"></i>
              </a>
              <a href="#" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-600 hover:text-white transition group">
                <i className="fa-brands fa-instagram text-xl group-hover:scale-110"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Snelle Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-cyan-400 transition">Home</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition">Sectoren</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition">Projecten</a></li>
              <li><a href="#ai-consultant" className="hover:text-cyan-400 transition">AI Consultant</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot mt-1 text-cyan-400"></i>
                <span>Innovation Campus No:42, <br />Sarıyer, Istanbul, Turkije</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-envelope text-cyan-400"></i>
                <span>contact@coreu.systems</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-phone text-cyan-400"></i>
                <span>+90 (212) 555 00 00</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-12 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm">
            © 2024 CoreU Innovation Systems. Alle rechten voorbehouden.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300">Privacybeleid</a>
            <a href="#" className="hover:text-slate-300">Algemene Voorwaarden</a>
            <a href="#" className="hover:text-slate-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
