import React, { useState } from 'react';
import Header from './components/Header';
import StructureViewer from './components/StructureViewer';
import AlignmentPlayground from './components/AlignmentPlayground';
import FormatSpecs from './components/FormatSpecs';
import TenseExtensionTable from './components/TenseExtensionTable';
import { Sparkles, HelpCircle, PenTool, BookOpen, AlertCircle, RefreshCw } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('estructura');
  const [showHelperMsg, setShowHelperMsg] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-[#FDFCF0] paper-texture font-sans pb-16 px-4 md:px-8 selection:bg-rose-200">
      <div className="max-w-6xl mx-auto">
        
        {/* Main Header */}
        <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Dynamic educational greeting card (pinned sticky note style) */}
        {showHelperMsg && (
          <div 
            className="mb-8 p-6 bg-pink-100 border-3 border-slate-800 relative shadow-[4px_4px_0px_0px_#333333] flex flex-col md:flex-row gap-4 items-start"
            style={{
              borderRadius: '16px 8px 20px 10px/10px 20px 8px 16px'
            }}
          >
            {/* Visual PIN drawing */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-rose-600 border-2 border-slate-900 shadow-md flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>

            <div className="shrink-0 bg-white p-3 sketch-border-light text-slate-800 rounded-full mt-2 self-center md:self-auto">
              <PenTool size={28} className="text-rose-600" />
            </div>

            <div className="flex-1 mt-2 md:mt-0">
              <h3 className="font-hand text-2xl text-slate-900 font-extrabold flex items-center gap-1.5">
                <span>🎓 ¡Hola, estudiante de la UTL!</span>
                <span className="text-xs bg-slate-800 text-white px-2 py-0.5 rounded-full font-sans uppercase">Guía Práctica</span>
              </h3>
              <p className="font-sans text-xs text-slate-700 leading-relaxed mt-1">
                ¿Estás redactando el borrador para tu estadía laboral en Técnico Superior Universitario (TSU) o Licenciatura/Ingeniería? 
                Esta herramienta interactiva te ayuda a auditar de manera estructurada cada capítulo del **Informe Final de Estadía (IFE)**.
                Navega a través de las pestañas para validar la jerarquía de títulos, comprobar la coherencia de tus objetivos e interlineados, y marcar los requisitos académicos conforme los completes en tu Word. ¡Mucho éxito en tu graduación!
              </p>
            </div>

            <button 
              id="hide-helper-msg-btn"
              onClick={() => setShowHelperMsg(false)}
              className="text-slate-600 hover:text-slate-900 font-hand text-sm font-bold border-2 border-slate-400 hover:border-slate-800 px-3 py-1 bg-white cursor-pointer rounded mt-3 md:mt-0 self-end md:self-auto"
            >
              Entendido
            </button>
          </div>
        )}

        {/* Interactive Tab Switcher View */}
        <div className="mt-4 transition-all duration-150">
          {currentTab === 'estructura' && <StructureViewer />}
          {currentTab === 'alineacion' && <AlignmentPlayground />}
          {currentTab === 'formato' && <FormatSpecs />}
          {currentTab === 'tiempos' && <TenseExtensionTable />}
        </div>

        {/* Footer info card */}
        <div className="mt-12 text-center select-none border-t-2 border-slate-300 pt-8 max-w-md mx-auto">
          <p className="font-hand text-xl text-slate-800 font-bold">
            Universidad Tecnológica de León — Expresión Oral y Escrita
          </p>
          <p className="font-sans text-[10px] text-slate-400 mt-1 uppercase tracking-wider">
            Basado enteramente en la Guía Compacta Oficial de IFE del Programa de Estadías de la UTL
          </p>
          <p className="text-[9px] text-slate-400 mt-0.5 font-mono">
            Sin contenido externo ni referencias bibliográficas de terceros • Actualización 2025
          </p>
        </div>

      </div>
    </div>
  );
}
