import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Header({ currentTab, setCurrentTab }: HeaderProps) {
  const tabs = [
    { id: 'estructura', label: 'Estructura del IFE', icon: BookOpen },
    { id: 'alineacion', label: 'Alineación de Objetivos', icon: GraduationCap },
    { id: 'formato', label: 'Formato y Estilo', icon: GraduationCap },
    { id: 'tiempos', label: 'Verbal y Extensión', icon: BookOpen }
  ];

  return (
    <div className="relative mb-8 pt-6">
      {/* Visual ring binders binder-effect dots */}
      <div className="absolute top-0 left-0 right-0 h-4 flex justify-around px-8 z-20 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-slate-300 border-2 border-slate-800 shadow-inner"></div>
            <div className="w-1.5 h-6 bg-slate-400 -mt-1 border-x border-slate-700 rounded-sm"></div>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 sketch-border sketch-shadow-lg p-6 pt-10 text-slate-800 relative overflow-hidden">
        {/* Decorative Grid Lines to make it look like paper */}
        <div className="absolute inset-0 bg-transparent pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(#e5e7eb .1rem, transparent .1rem)', 
               backgroundSize: '100% 1.5rem' 
             }}>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="font-sans text-[10px] tracking-widest text-[#005a9c] font-bold block mb-1">
              UNIVERSIDAD TECNOLÓGICA DE LEÓN — EXPRESIÓN ORAL Y ESCRITA
            </span>
            <h1 className="font-hand text-4xl md:text-5xl lg:text-5xl text-slate-900 font-bold tracking-wide select-none">
              Guía de Informe Final de Estadías (IFE)
            </h1>
            <p className="font-sans text-xs text-slate-500 mt-1 max-w-xl">
              Diseño Instruccional Adaptativo para Alumnos Universitarios. Sigue estrictamente esta pauta interactiva para afinar la redacción y maquetación de tu informe técnico.
            </p>
          </div>

          <div className="bg-white/80 p-3 sketch-border-light text-right max-w-xs self-stretch md:self-auto flex flex-col justify-center">
            <span className="font-sans font-bold text-[10px] text-slate-600 block">ACTUALIZACIÓN ACADÉMICA</span>
            <span className="font-hand text-lg text-rose-600 font-bold block">Academia Expresión O. y E.</span>
            <span className="font-sans text-[9px] text-slate-400">Mayo de 2025</span>
          </div>
        </div>

        {/* Hand-drawn styled Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-8 z-10 relative">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 font-hand text-lg font-bold transition-all duration-150 rounded-t-lg border-b-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#ffe4e6] text-rose-900 border-2 border-slate-800 translate-y-[2px] z-10 pb-3 -mt-[2px]'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-2 border-slate-300 hover:border-slate-800'
                }`}
                style={{
                  borderRadius: '12px 12px 0px 0px',
                }}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
