import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, 
  Sparkles, 
  Cpu, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  AlertCircle,
  BrainCircuit,
  Loader2,
  Trash2,
  MapPin,
  Clock
} from "lucide-react";
import { CVAnalysis, AnalysisResponse } from "./types";

export default function App() {
  const [cvText, setCvText] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<CVAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyzeCV = async () => {
    if (!cvText.trim()) return;
    
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch("/api/analyze-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText }),
      });

      const data: AnalysisResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Algo salió mal al analizar el CV.");
      }

      if (data.analysis) {
        setAnalysis(data.analysis);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setCvText("");
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="flex h-screen bg-[#F1F5F9] text-[#0F172A] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[340px] bg-white border-r border-slate-200 flex flex-col p-6 flex-shrink-0 shadow-sm z-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-slate-800">IT TalentScan</h1>
            <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Enterprise AI</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col space-y-6 overflow-hidden">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest"> Target Role </label>
            <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-medium">
              <option>Senior Software Engineer</option>
              <option>Data Scientist</option>
              <option>Product Manager</option>
              <option>DevOps Specialist</option>
            </select>
          </div>

          <div className="flex flex-col gap-2 flex-1 overflow-hidden">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed"> Candidate CV </label>
            <textarea 
              className="flex-1 w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500/10 font-mono text-slate-600 leading-relaxed shadow-inner"
              placeholder="Pega el contenido del CV aquí..."
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            <button 
              onClick={analyzeCV}
              disabled={loading || !cvText.trim()}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Iniciar Análisis</span>
                </>
              )}
            </button>
            <button 
              onClick={clear}
              className="w-full py-3 text-slate-400 hover:text-red-500 hover:bg-red-50 font-semibold rounded-xl transition-all text-xs flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Limpiar Todo
            </button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col p-10 overflow-auto bg-[#F8FAFC]">
        <AnimatePresence mode="wait">
          {!analysis && !loading && (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-200 rounded-[2rem] bg-white/40"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center mb-6 text-slate-300">
                <FileText className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight mb-2">Listo para Evaluar</h2>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                El motor Gemini AI está listo para analizar las competencias y potencial del candidato.
              </p>
            </motion.div>
          )}

          {loading && (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center"
            >
              <div className="relative mb-8">
                <div className="w-24 h-24 border-4 border-indigo-50 border-t-indigo-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BrainCircuit className="text-indigo-600 w-8 h-8" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">Extrayendo Insights...</h3>
              <p className="text-slate-400 text-sm mt-1">El análisis estructural está en curso.</p>
            </motion.div>
          )}

          {analysis && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Header Section */}
              <header className="flex justify-between items-start">
                <div className="space-y-3">
                  <div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-widest ring-1 ring-emerald-200 shadow-sm">
                      Análisis Completado
                    </span>
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Candidato Detectado</h2>
                  <div className="flex gap-4 items-center text-slate-500 text-sm">
                    <div className="flex items-center gap-1.5 font-medium">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{analysis.location || "Ubicación Desconocida"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium border-l border-slate-200 pl-4">
                      <CheckCircle2 className="w-4 h-4 text-slate-400" />
                      <span>{analysis.workPreference || "Preferencia No Especificada"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium border-l border-slate-200 pl-4">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>{analysis.yearsOfExperience} años de experiencia</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6 items-center">
                   <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Compatibilidad</p>
                    <p className="text-5xl font-black text-indigo-600 tracking-tighter">{analysis.vacancyCompatibility}%</p>
                  </div>
                  <div className="w-16 h-16 rounded-3xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-100 rotate-3">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                </div>
              </header>

              {/* Main Analysis Cards */}
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50/50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-4 tracking-widest relative z-10">Professional Summary</h3>
                  <p className="text-slate-700 leading-relaxed text-lg font-medium relative z-10">
                    "{analysis.professionalSummary}"
                  </p>
                </div>

                <div className="col-span-4 bg-indigo-900 p-8 rounded-3xl text-white flex flex-col justify-between shadow-xl shadow-indigo-200 relative overflow-hidden">
                   <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-indigo-800 rounded-full opacity-50 shadow-inner" />
                   <h3 className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest relative z-10">Seniority Level</h3>
                   <div className="relative z-10">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-6xl font-black italic tracking-tighter tabular-nums">{String(analysis.yearsOfExperience).padStart(2, '0')}</span>
                        <span className="text-xl font-medium text-indigo-300">Años</span>
                      </div>
                      <div className="h-1.5 bg-indigo-950 w-full rounded-full mt-4 overflow-hidden border border-indigo-800/30">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(analysis.yearsOfExperience * 8, 100)}%` }}
                          className="bg-indigo-400 h-full shadow-[0_0_8px_rgba(129,140,248,0.5)]" 
                        />
                      </div>
                      <p className="text-[10px] text-indigo-300 mt-4 font-bold uppercase tracking-widest opacity-80">Track Record Extract</p>
                   </div>
                </div>
              </div>

              {/* Functional Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  {/* Technical Skills */}
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-5 tracking-widest flex items-center gap-2">
                      <Cpu className="w-4 h-4" /> Technical Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.technicalSkills.map((skill, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-50 text-slate-700 rounded-xl text-xs font-bold border border-slate-200 shadow-sm hover:border-indigo-200 transition-colors cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Strengths & Weaknesses */}
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                    <div>
                      <h4 className="text-[10px] font-bold text-emerald-600 uppercase mb-3 tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Valor Diferencial
                      </h4>
                      <ul className="space-y-2">
                        {analysis.strengths.slice(0, 3).map((s, i) => (
                          <li key={i} className="text-xs text-slate-600 font-medium bg-emerald-50/30 p-2 rounded-lg border border-emerald-50/50">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-orange-600 uppercase mb-3 tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" /> Riesgos / Gaps
                      </h4>
                      <ul className="space-y-2">
                        {analysis.weaknesses.slice(0, 3).map((w, i) => (
                          <li key={i} className="text-xs text-slate-600 font-medium bg-orange-50/30 p-2 rounded-lg border border-orange-50/50">
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white relative overflow-hidden flex flex-col justify-between shadow-2xl">
                   <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                    <BrainCircuit className="w-40 h-40" />
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-8 tracking-widest flex items-center gap-2 opacity-60">
                      <Sparkles className="w-4 h-4" /> Final Decision Insight
                    </h3>
                    <p className="text-2xl font-serif italic text-slate-200 leading-relaxed font-light">
                      "{analysis.finalRecommendation}"
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between pt-8 border-t border-slate-800 mt-12">
                    <div className="flex gap-2 items-center">
                      <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-xs font-bold text-white uppercase tracking-widest">Hire Strategic</span>
                    </div>
                    <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-[10px] font-bold transition-all uppercase tracking-widest shadow-lg shadow-indigo-900/50">
                      Entrevista Técnica
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-100 p-6 rounded-3xl flex items-start gap-4 mb-8"
            >
              <div className="bg-red-100 p-2 rounded-xl">
                <AlertCircle className="text-red-500 w-5 h-5" />
              </div>
              <div>
                <h4 className="text-red-900 font-bold text-sm mb-1">Error de Análisis</h4>
                <p className="text-sm text-red-700 font-medium opacity-80">{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
