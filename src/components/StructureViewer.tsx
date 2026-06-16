import React, { useState } from 'react';
import { IFE_SECTIONS_DATA } from '../data';
import { IFESection } from '../types';
import { CheckSquare, Square, Info, Sparkles, BookOpen, Clock, Layout } from 'lucide-react';

export default function StructureViewer() {
  const [selectedSectionId, setSelectedSectionId] = useState<string>('portada');
  const [activeCategory, setActiveCategory] = useState<'Todas' | 'Partes preliminares' | 'Cuerpo del trabajo' | 'Partes complementarias'>('Todas');
  
  // Local state for checking off guidelines to keep track of report progress!
  const [completedRules, setCompletedRules] = useState<Record<string, boolean>>({});

  const toggleRule = (sectionId: string, ruleIndex: number) => {
    const key = `${sectionId}-${ruleIndex}`;
    setCompletedRules(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const selectedSection = IFE_SECTIONS_DATA.find(s => s.id === selectedSectionId) || IFE_SECTIONS_DATA[0];

  const filteredSections = IFE_SECTIONS_DATA.filter(s => {
    if (activeCategory === 'Todas') return true;
    return s.category === activeCategory;
  });

  const getStatusBadgeColor = (status: IFESection['requiredStatus']) => {
    switch (status) {
      case 'obligatorio':
        return 'bg-rose-100 hover:bg-rose-200 text-rose-800 border-rose-400';
      case 'opcional':
        return 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border-emerald-400';
      case 'condicional':
        return 'bg-indigo-100 hover:bg-indigo-200 text-indigo-800 border-indigo-400';
      default:
        return 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-400';
    }
  };

  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'Partes preliminares':
        return 'bg-amber-100 text-amber-800 border-amber-400';
      case 'Cuerpo del trabajo':
        return 'bg-sky-100 text-sky-800 border-sky-400';
      case 'Partes complementarias':
        return 'bg-purple-100 text-purple-800 border-purple-400';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-400';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar Selector - Notebook Theme */}
      <div className="lg:col-span-4 bg-white p-5 sketch-border sketch-shadow flex flex-col gap-4">
        <h2 className="font-hand text-2xl text-slate-900 font-bold border-b-2 border-slate-300 pb-2 flex items-center gap-2">
          <span>📓 Secciones del IFE</span>
        </h2>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-1 bg-slate-50 p-1 border-2 border-slate-300 rounded-md">
          {(['Todas', 'Partes preliminares', 'Cuerpo del trabajo', 'Partes complementarias'] as const).map((cat) => (
            <button
              key={cat}
              id={`cat-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-hand font-bold px-2 py-1.5 rounded transition-all cursor-pointer flex-grow text-center ${
                activeCategory === cat
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'Todas' ? 'Todas' : cat.replace(' del trabajo', '').replace('Partes ', '')}
            </button>
          ))}
        </div>

        {/* Section List */}
        <div className="flex flex-col gap-1.5 max-h-[480px] overflow-y-auto pr-1">
          {filteredSections.map((sec) => {
            const isSelected = sec.id === selectedSectionId;
            return (
              <button
                key={sec.id}
                id={`sec-btn-${sec.id}`}
                onClick={() => setSelectedSectionId(sec.id)}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-100 border-slate-800 translate-x-1'
                    : 'bg-white border-transparent hover:border-slate-300 hover:bg-slate-50'
                }`}
                style={{
                  borderRadius: isSelected ? '12px 6px 14px 8px/6px 14px 8px 12px' : '6px',
                }}
              >
                <div className="flex justify-between items-center gap-2">
                  <span className="font-hand text-lg text-slate-900 font-bold truncate">
                    {sec.title}
                  </span>
                  <span className={`text-[9px] font-sans font-bold px-1.5 py-0.5 rounded border ${getStatusBadgeColor(sec.requiredStatus)}`}>
                    {sec.requiredStatus.toUpperCase()}
                  </span>
                </div>
                <div className="flex mt-1 justify-between items-center text-[10px] text-slate-400">
                  <span className="font-mono">Págs: {sec.suggestedLength.split(' ').slice(0, 3).join(' ')}...</span>
                  <span className="font-sans italic">{sec.category.replace('Partes ', '')}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quick progress card */}
        <div className="bg-rose-50 p-4 sketch-border-light mt-2 relative overflow-hidden">
          <div className="absolute top-1 right-1 opacity-10">
            <Sparkles size={40} className="text-rose-900" />
          </div>
          <h4 className="font-hand text-lg font-bold text-rose-900 mb-1">Mi Progreso de Autoevaluación</h4>
          <p className="text-xs text-rose-700/80 font-sans leading-relaxed">
            Hemos identificado sugerencias de redacción para cada hoja. ¡Selecciona las secciones para auditar tus escritos!
          </p>
          <div className="mt-2 flex items-center justify-between text-xs font-mono text-rose-900 font-bold">
            <span>Reglas evaluadas:</span>
            <span>
              {Object.values(completedRules).filter(Boolean).length} completadas
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area - Visual Notebook Page */}
      <div className="lg:col-span-8 bg-amber-50/40 p-6 md:p-8 sketch-border sketch-shadow-lg relative min-h-[580px] bg-[linear-gradient(#f1f5f9_1px,_transparent_1.5px)] bg-[size:100%_2rem]">
        {/* Binder margin line overlay */}
        <div className="absolute top-0 bottom-0 left-6 md:left-10 w-0.5 bg-red-300 z-0"></div>

        <div className="relative z-10 pl-6 md:pl-10">
          {/* Header element within notebook */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-slate-300 pb-4 mb-4">
            <div>
              <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${getCategoryTheme(selectedSection.category)}`}>
                {selectedSection.category}
              </span>
              <h3 className="font-hand text-3xl md:text-4xl text-slate-900 font-extrabold tracking-wide mt-2">
                {selectedSection.title}
              </h3>
            </div>
            
            {/* Badges for status, length, verbal tense */}
            <div className="flex flex-wrap gap-2">
              <div className="bg-white px-2.5 py-1.5 sketch-border-light text-center min-w-[80px]">
                <span className="block text-[8px] font-mono text-slate-400 font-bold uppercase leading-none">ESTADO</span>
                <span className={`font-hand text-sm font-bold block ${
                  selectedSection.requiredStatus === 'obligatorio' 
                    ? 'text-rose-600' 
                    : selectedSection.requiredStatus === 'opcional' 
                      ? 'text-emerald-600' 
                      : 'text-indigo-600'
                }`}>
                  {selectedSection.requiredStatus.toUpperCase()}
                </span>
              </div>

              <div className="bg-white px-2.5 py-1.5 sketch-border-light text-center min-w-[100px]">
                <span className="block text-[8px] font-mono text-slate-400 font-bold uppercase leading-none">EXTENSIÓN</span>
                <span className="font-hand text-xs font-bold text-slate-800 block truncate max-w-[110px]" title={selectedSection.suggestedLength}>
                  {selectedSection.suggestedLength}
                </span>
              </div>

              <div className="bg-white px-2.5 py-1.5 sketch-border-light text-center min-w-[100px]">
                <span className="block text-[8px] font-mono text-slate-400 font-bold uppercase leading-none">TIEMPO VERBAL</span>
                <span className="font-hand text-xs font-bold text-[#005a9c] block truncate max-w-[110px]" title={selectedSection.verbalTense}>
                  {selectedSection.verbalTense}
                </span>
              </div>
            </div>
          </div>

          {/* Section short description inside a handwritten bubble */}
          <div className="bg-white/90 p-4 sketch-border-light sketch-shadow-sm mb-6">
            <p className="font-sans text-sm text-slate-700 italic leading-relaxed">
              &ldquo;{selectedSection.shortDescription}&rdquo; — {selectedSection.longDescription}
            </p>
          </div>

          {/* Key Guidelines - Interactive List */}
          <div className="mb-6">
            <h4 className="font-hand text-2xl text-slate-900 font-bold mb-3 flex items-center gap-1.5">
              <span>📌 Guías de Redacción y Auditoría</span>
              <span className="text-[10px] font-mono text-slate-400 font-normal italic">(Marca cada casilla al revisarlo en tu documento)</span>
            </h4>

            <div className="flex flex-col gap-3">
              {selectedSection.keyInstructions.map((instruction, idx) => {
                const isCompleted = completedRules[`${selectedSection.id}-${idx}`];
                return (
                  <button
                    key={idx}
                    id={`rule-btn-${selectedSection.id}-${idx}`}
                    onClick={() => toggleRule(selectedSection.id, idx)}
                    className={`w-full text-left p-3 rounded-lg border border-slate-200 transition-all cursor-pointer flex items-start gap-3 ${
                      isCompleted 
                        ? 'bg-emerald-50/80 border-emerald-300 text-slate-500' 
                        : 'bg-white hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span className="mt-0.5 text-slate-700">
                      {isCompleted ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-300" />
                      )}
                    </span>
                    <div className="flex-1">
                      <span className={`font-sans text-sm block leading-relaxed ${isCompleted ? 'line-through decoration-emerald-200' : ''}`}>
                        {instruction}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Format Spec for Titles of this section */}
          <div className="bg-[#fff9db] border-l-4 border-amber-500 p-4 rounded-r-md">
            <div className="flex gap-2">
              <Info className="text-amber-600 shrink-0 mt-0.5" size={18} />
              <div>
                <h5 className="font-hand text-lg font-bold text-amber-900">Formato del Título</h5>
                <p className="font-sans text-xs text-amber-800 leading-relaxed mt-0.5">
                  Este apartado requiere titulación con formato: <strong className="font-mono">{selectedSection.titleFormat}</strong>.
                  Recuerda que según la norma compacta de la UTL, los títulos principales no llevan punto final.
                </p>
              </div>
            </div>
          </div>

          {/* Context Advisory block */}
          {selectedSection.id === 'objetivos' && (
            <div className="mt-4 bg-sky-50 border-l-4 border-sky-500 p-4 rounded-r-md">
              <h5 className="font-hand text-lg font-bold text-sky-900">💡 Alerta Académica: Alineación de Objetivos</h5>
              <p className="font-sans text-xs text-sky-800 leading-relaxed mt-1">
                La Universidad Tecnológica de León es sumamente rigurosa con la correlación de títulos. Por favor dirígete a la pestaña de <strong>Alineación de Objetivos</strong> donde hemos diseñado un banco interactivo para ayudarte a verificar la correspondencia entre los títulos de tus Objetivos, Metodología y Resultados.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
