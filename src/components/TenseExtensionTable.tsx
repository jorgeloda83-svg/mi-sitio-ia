import React, { useState } from 'react';
import { VERBAL_TENSE_DATA, IFE_SECTIONS_DATA } from '../data';
import { Search, Info, HelpCircle } from 'lucide-react';

export default function TenseExtensionTable() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [tenseFilter, setTenseFilter] = useState<string>('todos');

  // Unified list combining extension and verb tense for easy search & audit
  const auditData = IFE_SECTIONS_DATA.map(sec => {
    const verbObj = VERBAL_TENSE_DATA.find(v => v.section.trim().toUpperCase() === sec.title.trim().toUpperCase()) || { tense: 'No se detalla / Variable' };
    return {
      id: sec.id,
      title: sec.title,
      category: sec.category,
      length: sec.suggestedLength,
      tense: verbObj.tense,
      required: sec.requiredStatus
    };
  });

  const uniqueTenses = ['todos', 'Pasado', 'Presente', 'Infinitivo', 'Tiempo pasado o presente'];

  const filteredData = auditData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (tenseFilter === 'todos') return matchesSearch;
    return matchesSearch && item.tense.toLowerCase().includes(tenseFilter.toLowerCase());
  });

  return (
    <div className="bg-white p-6 md:p-8 sketch-border sketch-shadow flex flex-col gap-6">
      
      {/* Table Header */}
      <div className="border-b-2 border-slate-200 pb-3">
        <h3 className="font-hand text-3xl text-slate-900 font-extrabold flex items-center gap-2">
          <span>🧠 Panel de Auditoría: Tiempos Verbales y Extensión</span>
        </h3>
        <p className="text-xs text-slate-500 font-sans mt-0.5">
          Matriz unificada que cruza las especificaciones de las Tablas 5 y 6 del manual para auditar rápidamente los capítulos de tu borrador.
        </p>
      </div>

      {/* Inputs / Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50 p-4 sketch-border-light text-xs font-sans">
        <div className="relative w-full md:w-72">
          <input
            type="text"
            id="audit-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar apartado o capítulo..."
            className="w-full p-2.5 pl-8 text-xs bg-white border border-slate-300 rounded focus:border-slate-800 outline-none"
          />
          <Search size={14} className="absolute left-2.5 top-3.5 text-slate-400" />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="font-mono text-slate-500 shrink-0">Filtrar por tiempo verbal:</span>
          <select
            id="audit-tense-select"
            value={tenseFilter}
            onChange={(e) => setTenseFilter(e.target.value)}
            className="p-2 bg-white border border-slate-300 rounded focus:border-slate-800 outline-none flex-grow md:flex-grow-0"
          >
            {uniqueTenses.map((t, idx) => (
              <option key={idx} value={t}>
                {t === 'todos' ? 'Ver Todos (General)' : t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid view of comparative data table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse select-none" id="audit-matrix-table">
          <thead>
            <tr className="border-b-2 border-slate-850 font-hand text-lg text-slate-900 bg-slate-100">
              <th className="p-3">Sección / Capítulo</th>
              <th className="p-3">Categoría de Estructura</th>
              <th className="p-3">Extensión Requerida (Tabla 5)</th>
              <th className="p-3">Tiempo de Redacción (Tabla 6)</th>
              <th className="p-3 text-center">Estado</th>
            </tr>
          </thead>
          <tbody className="font-sans text-xs text-slate-700 divide-y divide-slate-105">
            {filteredData.length > 0 ? (
              filteredData.map((item, idx) => {
                const isHeading = item.title.includes('.') || item.title === 'PORTADA' || item.title === 'RESUMEN' || item.title === 'INTRODUCCIÓN' || item.title === 'CONCLUSIONES' || item.title === 'REFERENCIAS' || item.title === 'GLOSARIO' || item.title === 'ANEXOS';
                return (
                  <tr key={idx} className={`hover:bg-slate-50 transition-colors ${isHeading ? 'font-semibold text-slate-850' : 'text-slate-600 bg-slate-50/20'}`}>
                    <td className="p-3 font-mono font-bold">{item.title}</td>
                    <td className="p-3 italic text-slate-500">{item.category}</td>
                    <td className="p-3">{item.length}</td>
                    <td className="p-3 font-semibold text-sky-800">{item.tense}</td>
                    <td className="p-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold border uppercase ${
                        item.required === 'obligatorio' 
                          ? 'bg-rose-50 text-rose-700 border-rose-200' 
                          : item.required === 'opcional' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}>
                        {item.required}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400 italic">
                  No se encontraron capítulos con los criterios sugeridos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Advisory block */}
      <div className="bg-sky-50 border-l-4 border-sky-500 p-4 rounded-md flex gap-2">
        <Info className="text-sky-600 shrink-0 mt-0.5" size={18} />
        <div className="text-xs text-sky-800 leading-relaxed font-sans">
          <h5 className="font-hand text-lg font-bold text-sky-900 leading-none mb-1">💡 Advertencia Académica sobre el Tiempo Pasado</h5>
          <p>
            Tanto el apartado de <strong>RESUMEN</strong> como las secciones de <strong>METODOLOGÍA</strong> y <strong>RESULTADOS</strong> deben ser redactados enteramente en pasado, debido a que representan acciones técnicas que el estudiante ya culminó con éxito en el periodo de estadía laboral. ¡Cuidado con mezclar tiempos verbales dentro de un mismo párrafo!
          </p>
        </div>
      </div>
    </div>
  );
}
