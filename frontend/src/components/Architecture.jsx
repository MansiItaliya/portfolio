import { ArrowRight, Code2, Cpu, Network } from 'lucide-react';
import { useState } from 'react';
import { architectureData } from '../data/portfolioData';

export default function Architecture() {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <section id="architecture" className="py-24 relative bg-slate-950/70 border-t border-slate-900">
      <div className="container-custom">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Backend Architecture <span className="text-cyan-400">&amp; Request Flow</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Exploring layered Spring Boot architecture, from API requests and security filters to business logic and database operations.
          </p>
        </div>

        {/* Architecture Visual Diagram Container */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-12 relative overflow-hidden">

          {/* Top Bar Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
              <Network className="w-4 h-4 text-cyan-400" />
              <span>Interactive Request Flow Diagram</span>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Core Tier
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400"></span> Security & Auth
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Persistence
              </span>
            </div>
          </div>

          {/* Sequential Layer Flow Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
            {architectureData.flowSteps.map((step, idx) => (
              <div
                key={step.step}
                onClick={() => setSelectedNode(selectedNode === step.step ? null : step.step)}
                className={`arch-node glass-panel rounded-2xl p-5 border cursor-pointer transition-all ${selectedNode === step.step
                  ? 'border-cyan-400 bg-cyan-950/40 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                    Step {step.step}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {step.tech}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {step.desc}
                </p>

                {idx < architectureData.flowSteps.length - 1 && (
                  <div className="mt-4 pt-2 border-t border-slate-800/60 flex items-center justify-end text-slate-500 text-xs font-mono gap-1">
                    <span>Next step</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
