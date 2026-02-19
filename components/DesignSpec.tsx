
import React from 'react';
import { ChatBotDesign } from '../types';

interface DesignSpecProps {
  spec?: ChatBotDesign;
}

const DesignSpec: React.FC<DesignSpecProps> = ({ spec }) => {
  // Placeholder spec if none provided
  const displaySpec: ChatBotDesign = spec || {
    name: "CustomerCare 2.0",
    purpose: "Provide 24/7 technical support for our SaaS platform",
    audience: "Professional developers and IT admins",
    domain: "closed",
    techStack: {
      framework: "Rasa Open Source",
      nlu: "HuggingFace Transformers (RoBERTa)",
      backend: "Python FastAPI",
      database: "PostgreSQL with Vector Extensions"
    },
    features: [
      "Multi-turn context memory",
      "API integration for ticket lookup",
      "Sentiment-aware tone adjustment",
      "Rich media responses (Charts/Logs)"
    ],
    safetyMeasures: [
      "PII Anonymization",
      "Harmful content filtering",
      "Human-in-the-loop escalation"
    ]
  };

  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">Project Specification</h2>
            <p className="text-slate-400 mt-2">The blueprint of your conversational AI agent.</p>
          </div>
          <button className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-2 rounded-xl border border-slate-700 transition-all text-sm font-medium flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Export PDF</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-effect p-6 rounded-2xl border border-slate-700">
            <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">Core Identity</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-slate-500 font-bold uppercase">Bot Name</label>
                <p className="text-lg font-semibold text-slate-200">{displaySpec.name}</p>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 font-bold uppercase">Purpose</label>
                <p className="text-sm text-slate-300 leading-relaxed">{displaySpec.purpose}</p>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 font-bold uppercase">Target Audience</label>
                <p className="text-sm text-slate-300">{displaySpec.audience}</p>
              </div>
            </div>
          </div>

          <div className="glass-effect p-6 rounded-2xl border border-slate-700">
            <h3 className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4">Technology Stack</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold">FRAMEWORK</p>
                <p className="text-xs text-slate-300 font-medium">{displaySpec.techStack.framework}</p>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold">NLU ENGINE</p>
                <p className="text-xs text-slate-300 font-medium">{displaySpec.techStack.nlu}</p>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold">BACKEND</p>
                <p className="text-xs text-slate-300 font-medium">{displaySpec.techStack.backend}</p>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold">DATABASE</p>
                <p className="text-xs text-slate-300 font-medium">{displaySpec.techStack.database}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-effect p-6 rounded-2xl border border-slate-700">
            <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4">Key Features</h3>
            <ul className="space-y-3">
              {displaySpec.features.map((f, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm text-slate-300">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-effect p-6 rounded-2xl border border-slate-700">
            <h3 className="text-sm font-bold text-red-400 uppercase tracking-widest mb-4">Safety & Ethics</h3>
            <ul className="space-y-3">
              {displaySpec.safetyMeasures.map((s, i) => (
                <li key={i} className="flex items-start space-x-3 text-sm text-slate-300">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignSpec;
