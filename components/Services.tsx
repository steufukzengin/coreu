
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-cyan-400 font-bold tracking-widest uppercase text-sm mb-4">Onze Expertise</h2>
          <p className="text-4xl md:text-5xl font-bold">Sectoren Die de <span className="text-slate-400 italic">Toekomst Vormgeven</span></p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:bg-slate-800 transition-all hover:-translate-y-2 cursor-pointer">
              <div className="w-16 h-16 bg-cyan-600/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-600/20 transition">
                <i className={`fa-solid ${service.icon} text-3xl text-cyan-400`}></i>
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="text-cyan-400 font-semibold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                Meer Informatie <i className="fa-solid fa-arrow-right"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
