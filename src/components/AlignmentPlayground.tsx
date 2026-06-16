import React, { useState } from 'react';
import { ArrowRight, HelpCircle, Lightbulb, Play, Layers, Check, AlertTriangle } from 'lucide-react';

interface PrebuiltExample {
  verb: string;
  noun: string;
  product: string;
  subject: string;
}

export default function AlignmentPlayground() {
  const [selectedVerb, setSelectedVerb] = useState<string>('Elaborar');
  const [customVerb, setCustomVerb] = useState<string>('');
  const [subjectInput, setSubjectInput] = useState<string>('un manual de capacitación para seguridad industrial');
  const [itemsCount, setItemsCount] = useState<number>(3);

  // Mappings for prebuilt alignment logic based on verbs
  const verbToNounMap: Record<string, string> = {
    'Elaborar': 'Elaboración',
    'Construir': 'Construcción',
    'Crear': 'Creación',
    'Diseñar': 'Diseño',
    'Implementar': 'Implementación',
    'Analizar': 'Análisis',
    'Establecer': 'Establecimiento'
  };

  const getDerivedNoun = (verb: string) => {
    const trimmed = verb.trim();
    if (verbToNounMap[trimmed]) return verbToNounMap[trimmed];
    // Simple heuristic fallback for verbs ending in ar/er/ir
    if (trimmed.endsWith('ar')) {
      return trimmed.slice(0, -2) + 'ación';
    } else if (trimmed.endsWith('ir')) {
      return trimmed.slice(0, -2) + 'ición';
    } else if (trimmed.endsWith('er')) {
      return trimmed.slice(0, -2) + 'ción';
    }
    return trimmed + ' (procesamiento)';
  };

  const cleanSubjectForProduct = (text: string) => {
    let cleaned = text.trim();
    // Remove leading articles
    const articles = [/^(un|una|unos|unas)\s+/i, /^(el|la|los|las)\s+/i];
    for (const regex of articles) {
      if (regex.test(cleaned)) {
        cleaned = cleaned.replace(regex, '');
        break;
      }
    }
    // Capitalize first letter
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  };

  const currentVerb = selectedVerb === 'custom' ? customVerb : selectedVerb;
  const currentNoun = getDerivedNoun(currentVerb || 'Elaborar');
  const cleanedProduct = cleanSubjectForProduct(subjectInput || 'pautas de seguridad');

  const prebuiltItems: PrebuiltExample[] = [
    { verb: 'Elaborar', noun: 'Elaboración', product: 'Manual', subject: 'un manual de capacitación' },
    { verb: 'Construir', noun: 'Construcción', product: 'Prototipo', subject: 'un prototipo de alarma industrial' },
    { verb: 'Crear', noun: 'Creación', product: 'Menú', subject: 'un menú balanceado para el comedor' }
  ];

  const handleLoadExample = (ex: PrebuiltExample) => {
    setSelectedVerb(ex.verb);
    setSubjectInput(ex.subject);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Overview Card */}
      <div className="bg-[#e0f2fe] border-3 border-slate-800 p-6 sketch-shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="bg-sky-400 p-4 sketch-border text-slate-900 rounded-full">
          <Layers size={32} />
        </div>
        <div>
          <h2 className="font-hand text-3xl text-slate-900 font-extrabold">La Regla de Oro de la Alineación Crítica (Tabla 3)</h2>
          <p className="font-sans text-sm text-slate-700 leading-relaxed mt-1">
            En la Universidad Tecnológica de León, la coherencia lógica interna se evalúa de forma idéntica en tres puntos: el apartado de <strong>Objetivos</strong>, el desglose de **Metodología** y los apartados de **Resultados**. El número de objetivos coincide exactamente con el de pasos metodológicos y desarrollos de resultados. Además, la terminología verbal debe seguir una transición morfológica específica.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Sandbox Simulator */}
        <div className="xl:col-span-7 bg-white p-6 sketch-border sketch-shadow flex flex-col gap-6">
          <div className="border-b-2 border-slate-200 pb-3">
            <h3 className="font-hand text-2xl text-slate-900 font-bold flex items-center gap-2">
              <span className="text-rose-500">⚡</span>
              <span>Laboratorio de Coherencia de Redacción</span>
            </h3>
            <p className="text-xs text-slate-500 font-sans mt-0.5">
              Experimenta interactuando con los campos para ver cómo cambia la sintaxis de acuerdo a las exigencias regulatorias.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-600 mb-1">VERBO EN OBJETIVOS (INFINITIVO)</label>
              <select
                id="sandbox-verb-select"
                value={selectedVerb}
                onChange={(e) => setSelectedVerb(e.target.value)}
                className="w-full font-hand text-lg p-2 bg-slate-50 border-2 border-slate-400 rounded-md focus:border-slate-800 outline-none"
              >
                <option value="Elaborar">Elaborar (ar)</option>
                <option value="Crear">Crear (ar)</option>
                <option value="Construir">Construir (ir)</option>
                <option value="Diseñar">Diseñar (ar)</option>
                <option value="Implementar">Implementar (ar)</option>
                <option value="Analizar">Analizar (ar)</option>
                <option value="custom">Escribir verbo personalizado...</option>
              </select>

              {selectedVerb === 'custom' && (
                <input
                  type="text"
                  id="sandbox-custom-verb"
                  placeholder="Ej: Automatizar"
                  value={customVerb}
                  onChange={(e) => setCustomVerb(e.target.value)}
                  className="w-full mt-2 font-hand text-lg p-2 bg-white border-2 border-slate-400 rounded-md outline-none"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-600 mb-1">TEMA O OBJETO DE ACCIÓN</label>
              <input
                type="text"
                id="sandbox-subject-input"
                value={subjectInput}
                onChange={(e) => setSubjectInput(e.target.value)}
                placeholder="Ej: un manual de seguridad escolar"
                className="w-full font-sans text-sm p-2 bg-slate-50 border-2 border-slate-400 rounded-md focus:border-slate-800 outline-none"
              />
            </div>
          </div>

          {/* Dynamic Correlation Output - Hand drawn blackboard style */}
          <div className="bg-slate-900 text-white p-5 rounded-xl border-3 border-slate-800 shadow-[inset_0px_2px_8px_rgba(0,0,0,0.6)] relative overflow-hidden">
            <div className="absolute top-2 right-2 flex gap-1 pointer-events-none opacity-20">
              <span className="w-2 h-2 rounded-full bg-red-400"></span>
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
            </div>
            
            <h4 className="font-hand text-rose-300 text-xl font-bold mb-4 border-b border-slate-700 pb-1 flex items-center gap-1.5">
              <span>📋 Tu alineación según las Normas del IFE</span>
            </h4>

            <div className="flex flex-col gap-5">
              {/* Box 1: Objectives */}
              <div className="relative pl-4 border-l-2 border-amber-300">
                <span className="text-[10px] text-amber-200 font-mono font-bold block uppercase tracking-wider">Capítulo 4. OBJETIVOS METODOLÓGICOS (Infinitivo)</span>
                <span className="font-hand text-lg text-amber-100 font-semibold mt-1 block">
                  {currentVerb || 'Elaborar'} {subjectInput || 'el manual de procesos'}
                </span>
              </div>

              {/* Box 2: Methodology */}
              <div className="relative pl-4 border-l-2 border-sky-300">
                <span className="text-[10px] text-sky-200 font-mono font-bold block uppercase tracking-wider">Capítulo 6. METODOLOGÍA (Sustantivo derivado)</span>
                <span className="font-hand text-lg text-sky-100 font-semibold mt-1 block">
                  {currentNoun} de {subjectInput || 'el manual de procesos'}
                </span>
                <span className="text-[9px] text-sky-300 font-mono block italic mt-0.5">
                  Terminación morfológica sugerida usando el sufijo &ldquo;ción&rdquo; u homólogos.
                </span>
              </div>

              {/* Box 3: Results */}
              <div className="relative pl-4 border-l-2 border-emerald-300">
                <span className="text-[10px] text-emerald-200 font-mono font-bold block uppercase tracking-wider">Capítulo 7. RESULTADOS (Producto simple sin verbo)</span>
                <span className="font-hand text-lg text-emerald-100 font-semibold mt-1 block">
                  {cleanedProduct || 'Manual de procesos'}
                </span>
                <span className="text-[9px] text-emerald-300 font-mono block italic mt-0.5">
                  Se descarta totalmente el verbo original para dejar únicamente el producto final terminado.
                </span>
              </div>
            </div>
          </div>

          {/* Quick loads examples to click */}
          <div>
            <span className="block text-xs font-mono font-bold text-slate-400 mb-2">PULSA PARA CARGAR UN EJEMPLO OFICIAL DE LA TABLA 3:</span>
            <div className="flex flex-col md:flex-row gap-2">
              {prebuiltItems.map((ex, i) => (
                <button
                  key={i}
                  id={`example-loader-${i}`}
                  onClick={() => handleLoadExample(ex)}
                  className="flex-grow text-left p-2 border-2 border-dashed border-slate-300 hover:border-slate-800 hover:bg-slate-50 transition-all rounded cursor-pointer text-xs"
                >
                  <span className="font-hand text-slate-800 font-bold block">{ex.verb} ...</span>
                  <span className="text-[10px] text-slate-500 font-mono block truncate">{ex.subject}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right side - The Alignment Audit Board (Audit Checklists of numbers) */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          {/* Rule of numbers matching card */}
          <div className="bg-amber-50 p-6 sketch-border sketch-shadow">
            <h3 className="font-hand text-2xl text-slate-900 font-bold mb-2 flex items-center gap-1">
              <span>🔢 Regla de Correspondencia Numérica</span>
            </h3>
            
            <p className="font-sans text-xs text-slate-700 leading-relaxed mb-4">
              El número total de elementos debe concordar a la perfección en las tres secciones de forma exacta. Si tienes 3 objetivos de método, debes reportar 3 pasos metodológicos y 3 productos.
            </p>

            {/* Simulated Table 3 columns layout */}
            <div className="bg-white p-3 sketch-border-light text-xs">
              <div className="grid grid-cols-3 border-b-2 border-slate-800 pb-1.5 mb-1.5 font-bold font-hand text-slate-900 text-sm">
                <div>Cap 4. Objetivos</div>
                <div>Cap 6. Metodología</div>
                <div>Cap 7. Resultados</div>
              </div>
              <div className="flex flex-col gap-1.5 font-mono text-[9px] text-slate-600">
                <div className="grid grid-cols-3 pt-1 border-b border-dashed border-slate-100">
                  <div>1. Elaborar un manual...</div>
                  <div>1. Elaboración del manual...</div>
                  <div>1. Manual de...</div>
                </div>
                <div className="grid grid-cols-3 pt-1 border-b border-dashed border-slate-100">
                  <div>2. Construir un prototipo...</div>
                  <div>2. Construcción de prototipo...</div>
                  <div>2. Prototipo de...</div>
                </div>
                <div className="grid grid-cols-3 pt-1">
                  <div>3. Crear un menú...</div>
                  <div>3. Creación de un menú...</div>
                  <div>3. Menú para...</div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-emerald-50 border border-emerald-300 p-3 rounded text-xs flex gap-2">
              <span className="font-bold text-emerald-800 text-lg">✓</span>
              <p className="text-emerald-700 font-sans leading-tight">
                <strong>Consejo de corrección:</strong> Al revisar el índice de tu IFE antes de entregarlo, verifica que haya el mismo número de apartados numerados bajo Metodología (Capítulo 6) y Resultados (Capítulo 7).
              </p>
            </div>
          </div>

          {/* Mistake vs Correct table (La Pizarra de la Verdad) */}
          <div className="bg-slate-800 text-slate-100 p-5 sketch-border sketch-shadow">
            <h4 className="font-hand text-xl text-yellow-300 font-bold mb-3">⚠️ Lo que NO debes hacer (Evita Errores)</h4>
            
            <div className="flex flex-col gap-3 text-xs">
              <div className="p-2.5 bg-slate-700/50 rounded border-l-2 border-red-400">
                <span className="font-mono text-red-300 font-bold block">❌ ERROR COMÚN EN METODOLOGÍA:</span>
                <span className="font-sans text-[11px] text-slate-300 italic block mt-0.5">
                  &ldquo;6.1. Elaborar el manual de usuario paso a paso...&rdquo;
                </span>
                <span className="font-sans text-[11px] text-emerald-300 font-semibold block mt-1">
                  ✓ FORMA CORRECTA: &ldquo;6.1. Elaboración del manual de usuario...&rdquo; (Sustantivo derivado).
                </span>
              </div>

              <div className="p-2.5 bg-slate-700/50 rounded border-l-2 border-red-400">
                <span className="font-mono text-red-300 font-bold block">❌ ERROR COMÚN EN RESULTADOS:</span>
                <span className="font-sans text-[11px] text-slate-300 italic block mt-0.5">
                  &ldquo;7.1. Se creó el prototipo y se entregó al área de sistemas...&rdquo;
                </span>
                <span className="font-sans text-[11px] text-emerald-300 font-semibold block mt-1">
                  ✓ FORMA CORRECTA: &ldquo;7.1. Prototipo de control de almacenamiento&rdquo; (Nombre del producto simple).
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
