
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-cyan-400 font-bold tracking-widest uppercase text-sm mb-4">Ons Portfolio</h2>
            <p className="text-4xl md:text-5xl font-bold text-white">Voetafdrukken van <span className="text-slate-600">Innovatie</span></p>
          </div>
          <button className="px-6 py-3 border border-slate-700 rounded-lg hover:bg-slate-800 transition">
            Bekijk Alle Projecten
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/30 transition shadow-2xl">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold border border-slate-700">
                  {project.year}
                </div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="bg-cyan-600 px-3 py-1 rounded-md text-[10px] uppercase font-bold tracking-tighter">
                    {project.industry}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  {project.description}
                </p>
                <button className="flex items-center gap-3 text-cyan-400 font-bold group-hover:text-cyan-300 transition">
                  Bekijk Details <div className="w-8 h-px bg-cyan-400 group-hover:w-12 transition-all"></div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
