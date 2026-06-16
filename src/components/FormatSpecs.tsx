import React, { useState } from 'react';
import { FORM_RULES, INTERLINEADO_RULES, OBJECTS_SPEC_DATA, TITLE_SPEC_DATA } from '../data';
import { Eye, BookOpen, AlertCircle, Layout, ArrowRight, Table, Image, BarChart2 } from 'lucide-react';

export default function FormatSpecs() {
  const [activeFormTab, setActiveFormTab] = useState<'margen' | 'interlineado' | 'titulos' | 'objetos'>('margen');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Menu selector - Scratched list style */}
      <div className="lg:col-span-4 bg-white p-5 sketch-border sketch-shadow flex flex-col gap-3">
        <h3 className="font-hand text-2xl text-slate-900 font-bold border-b-2 border-slate-300 pb-2 flex items-center gap-2">
          <span>🎨 Pautas de Forma</span>
        </h3>
        <p className="text-xs text-slate-500 font-sans leading-relaxed">
          Usa los siguientes esquemas interactivos para contrastar rápidamente y aplicar el interlineado, márgenes y títulos de tu informe.
        </p>

        <div className="flex flex-col gap-2 mt-2">
          <button
            id="form-tab-margen"
            onClick={() => setActiveFormTab('margen')}
            className={`w-full text-left font-hand text-lg font-bold p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-2.5 ${
              activeFormTab === 'margen'
                ? 'bg-rose-100 border-slate-800 translate-x-1'
                : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <Layout size={18} className="text-slate-700" />
            <span>Márgenes y Párrafos</span>
          </button>

          <button
            id="form-tab-interlineado"
            onClick={() => setActiveFormTab('interlineado')}
            className={`w-full text-left font-hand text-lg font-bold p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-2.5 ${
              activeFormTab === 'interlineado'
                ? 'bg-[#e0f2fe] border-slate-800 translate-x-1'
                : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <BookOpen size={18} className="text-slate-700" />
            <span>Reglas de Interlineado</span>
          </button>

          <button
            id="form-tab-titulos"
            onClick={() => setActiveFormTab('titulos')}
            className={`w-full text-left font-hand text-lg font-bold p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-2.5 ${
              activeFormTab === 'titulos'
                ? 'bg-amber-100 border-slate-800 translate-x-1'
                : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <Eye size={18} className="text-slate-700" />
            <span>Jerarquía de Títulos</span>
          </button>

          <button
            id="form-tab-objetos"
            onClick={() => setActiveFormTab('objetos')}
            className={`w-full text-left font-hand text-lg font-bold p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-2.5 ${
              activeFormTab === 'objetos'
                ? 'bg-purple-100 border-slate-800 translate-x-1'
                : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <Table size={18} className="text-slate-700" />
            <span>Tablas, Gráficas y Fotos</span>
          </button>
        </div>
      </div>

      {/* Right Canvas Area - Interactive Diagram */}
      <div className="lg:col-span-8 bg-white p-6 md:p-8 sketch-border sketch-shadow flex flex-col gap-6">
        
        {/* Margin Spec Visualization */}
        {activeFormTab === 'margen' && (
          <div className="flex flex-col gap-6">
            <div className="border-b-2 border-slate-200 pb-2">
              <h4 className="font-hand text-2xl text-slate-900 font-bold">Maquetación de Márgenes y Párrafos (Tabla 4)</h4>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Representación a boceto de una página Word redactada de acuerdo a las especificaciones oficiales del IFE.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Simulated Page Draft */}
              <div className="bg-[#faf7f2] p-4 sketch-border relative select-none flex flex-col justify-between h-[360px] shadow-sm overflow-hidden">
                {/* Margin overlays as dashed lines */}
                {/* Left Margin: 4cm */}
                <div className="absolute top-0 bottom-0 left-[25%] border-r-2 border-dashed border-red-400 z-10 flex items-center justify-start pl-1">
                  <span className="font-mono text-[9px] text-red-500 bg-white/90 px-0.5 rounded -rotate-90">Izquierdo: 4 cm</span>
                </div>
                {/* Top Margin: 4cm */}
                <div className="absolute top-[20%] left-0 right-0 border-b-2 border-dashed border-red-400 z-10 flex justify-center">
                  <span className="font-mono text-[9px] text-red-500 bg-white/90 px-1 rounded">Superior: 4 cm</span>
                </div>
                {/* Right Margin: 2.5cm */}
                <div className="absolute top-0 bottom-0 right-[15%] border-l-2 border-dashed border-red-400 z-10 flex items-center justify-end pr-1">
                  <span className="font-mono text-[9px] text-red-500 bg-white/90 px-0.5 rounded rotate-90">Derecho: 2.5 cm</span>
                </div>
                {/* Bottom Margin: 2.5cm */}
                <div className="absolute bottom-[12%] left-0 right-0 border-t-2 border-dashed border-red-400 z-10 flex justify-center">
                  <span className="font-mono text-[9px] text-red-500 bg-white/90 px-1 rounded">Inferior: 2.5 cm</span>
                </div>

                {/* Content mockup respecting the margins */}
                <div className="pt-[22%] pl-[28%] pr-[18%] pb-[14%] flex flex-col justify-between h-full w-full">
                  <div>
                    {/* Centered title of Cap 1 */}
                    <div className="text-center font-sans font-bold text-[9px] text-slate-800 tracking-wider mb-2">
                      INTRODUCCIÓN
                    </div>
                    {/* First line with indentation (1.25 cm) */}
                    <div className="flex gap-1 items-center">
                      <div className="w-[20%] border-t-2 border-dashed border-purple-500 h-1" title="Sangría 1.25 cm"></div>
                      <div className="h-1.5 bg-slate-400 rounded-sm w-[80%]"></div>
                    </div>
                    {/* Regular line justification mockup */}
                    <div className="h-1.5 bg-slate-400 rounded-sm w-full mt-1"></div>
                    <div className="h-1.5 bg-slate-400 rounded-sm w-full mt-1"></div>
                    <div className="h-1.5 bg-slate-400 rounded-sm w-full mt-1"></div>
                    <div className="h-1.5 bg-slate-400 rounded-sm w-[90%] mt-1"></div>

                    {/* Second Paragraph */}
                    <div className="flex gap-1 items-center mt-3">
                      <div className="w-[20%] border-t-1 border-dashed border-purple-500 h-1"></div>
                      <div className="h-1.5 bg-slate-400 rounded-sm w-[80%]"></div>
                    </div>
                    <div className="h-1.5 bg-slate-400 rounded-sm w-full mt-1"></div>
                    <div className="h-1.5 bg-slate-400 rounded-sm w-[70%] mt-1"></div>
                  </div>

                  {/* Paginación - bottom right */}
                  <div className="text-right text-[8px] font-mono font-bold text-slate-700 pr-1 select-none">
                    1
                  </div>
                </div>
              </div>

              {/* Rules descriptions */}
              <div className="flex flex-col gap-4">
                <div className="bg-amber-50 p-4 sketch-border-light text-xs font-sans leading-relaxed">
                  <h5 className="font-hand text-lg font-bold text-slate-900 mb-1 flex items-center gap-1">
                    <span className="text-rose-500">📏</span> Margenes Generales:
                  </h5>
                  <p>Superior e izquierdo a <strong>4.0 cm</strong> para facilitar espaciados y empastados.</p>
                  <p className="mt-1">Inferior y derecho a <strong>2.5 cm</strong>, logrando un marco armónico para la lectura.</p>
                </div>

                <div className="bg-sky-50 p-4 sketch-border-light text-xs font-sans leading-relaxed">
                  <h5 className="font-hand text-lg font-bold text-slate-900 mb-1 flex items-center gap-1">
                    <span className="text-sky-500">✍️</span> Párrafos y Sangría:
                  </h5>
                  <p>Longitud sugerida: de <strong>5 a 7 renglones</strong> por párrafo (párrafos cortos y fluidos).</p>
                  <p className="mt-1">Sangría obligatoria: de <strong>1.25 cm</strong> en la primera línea de cada párrafo nuevo. No se aplica sangría en listados viñetados.</p>
                </div>
              </div>
            </div>
            
            {/* Quick Specs Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              {FORM_RULES.slice(4, 8).map((rule) => (
                <div key={rule.id} className="p-3 bg-slate-50 border-2 border-dashed border-slate-200 rounded text-xs leading-relaxed">
                  <span className="font-mono font-bold text-slate-500 block uppercase tracking-wider text-[10px]">{rule.concept}</span>
                  <span className="text-slate-700 inline-block mt-1 font-sans">{rule.specification}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Spacing Guidelines */}
        {activeFormTab === 'interlineado' && (
          <div className="flex flex-col gap-4">
            <div className="border-b-2 border-slate-200 pb-2">
              <h4 className="font-hand text-2xl text-slate-900 font-bold">Reglas de Espaciado e Interlineado (Anexo 1)</h4>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Especificaciones de separación de renglones y espaciados entre diferentes estructuras tipográficas.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {INTERLINEADO_RULES.map((rule, index) => (
                <div key={index} className="p-3.5 bg-slate-50 hover:bg-slate-100 transition-all border border-slate-200 rounded-lg flex gap-3">
                  <div className="w-1.5 h-auto bg-sky-400 rounded-sm"></div>
                  <div>
                    <h5 className="font-hand text-lg font-bold text-slate-800">{rule.type}</h5>
                    <p className="font-sans text-xs text-slate-600 mt-0.5 leading-relaxed">{rule.specification}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Titles Hierarchy */}
        {activeFormTab === 'titulos' && (
          <div className="flex flex-col gap-4">
            <div className="border-b-2 border-slate-200 pb-2">
              <h4 className="font-hand text-2xl text-slate-900 font-bold">Jerarquía de Títulos en el IFE (Tabla 7 y 8)</h4>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                La UTL evalúa rigurosamente el escalado tipográfico en Word. Recuerda que no se pone punto final al cerrar ningún título.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {TITLE_SPEC_DATA.map((t, idx) => {
                let textSample = "7. RESULTADOS";
                let pyClass = "text-center Arial-14 font-extrabold tracking-wider bg-slate-100 p-2 border border-slate-400 rounded uppercase";
                let visualClass = "text-sm";
                if (idx === 1) {
                  textSample = "4.1 OBJETIVO GENERAL";
                  pyClass = "text-left Arial-12 font-bold tracking-tight bg-slate-50 p-2 border border-slate-300 rounded uppercase";
                  visualClass = "text-xs";
                } else if (idx === 2) {
                  textSample = "4.2.1 Primer objetivo metodológico";
                  pyClass = "text-left Arial-12 font-bold bg-slate-50 p-2 border border-dashed border-slate-300 rounded";
                  visualClass = "text-xs";
                }

                return (
                  <div key={idx} className="p-4 bg-amber-50/50 border border-amber-200 rounded-lg">
                    <span className="font-mono text-amber-800 font-bold text-[10px] block uppercase tracking-wider">TÍTULOS DE {t.level.toUpperCase()}</span>
                    
                    <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed mb-3">
                      Especificación de maquetación: <strong>{t.specs}</strong>
                    </p>

                    <div className="bg-white p-3 border border-slate-300 rounded-md">
                      <span className="block text-[8px] font-mono text-slate-400 font-bold uppercase mb-1">Muestra Visual en el Documento:</span>
                      <div className={pyClass} style={{ fontFamily: 'Arial, sans-serif' }}>
                        {textSample}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Design of Objects and Tables */}
        {activeFormTab === 'objetos' && (
          <div className="flex flex-col gap-5">
            <div className="border-b-2 border-slate-200 pb-2">
              <h4 className="font-hand text-2xl text-slate-900 font-bold">Diseño de Tablas, Imágenes y Gráficas (Tabla 10)</h4>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Especificación rigurosa sobre cómo colocar ilustraciones científicas, bases de datos sintéticas u objetos explicativos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {OBJECTS_SPEC_DATA.map((obj, index) => {
                const isTable = obj.object === 'Tablas';
                const isImg = obj.object === 'Imágenes';
                return (
                  <div key={index} className="p-4 bg-purple-50/40 border border-purple-200 rounded-lg flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center gap-2 border-b border-purple-200 pb-1.5 mb-2">
                        {isTable && <Table className="text-purple-700" size={20} />}
                        {isImg && <Image className="text-purple-700" size={20} />}
                        {!isTable && !isImg && <BarChart2 className="text-purple-700" size={20} />}
                        <h5 className="font-hand text-xl font-bold text-slate-800">{obj.object}</h5>
                      </div>

                      <div className="text-xs leading-relaxed font-sans text-slate-700">
                        <span className="font-mono text-purple-900 font-bold block uppercase text-[9px] mb-1">FORMATO Y TÍTULOS:</span>
                        {obj.format}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-dashed border-purple-200 text-xs text-slate-500 font-sans leading-relaxed italic">
                      <span className="font-mono text-slate-400 font-bold block uppercase text-[8px] not-italic mb-0.5">NOTAS CLAVE:</span>
                      {obj.notes}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
