import { Cloud, Code, Database, Download, ExternalLink, FileText, GraduationCap, Layers, Shield, Zap } from 'lucide-react';
import { aboutData, developerInfo } from '../data/portfolioData';

const iconMap = {
  "Backend Development": Code,
  "REST API & Performance": Zap,
  "Security Architecture": Shield,
  "Database Engineering": Database,
  "Integrations & APIs": Layers,
  "Cloud & DevOps": Cloud
};

export default function About() {
  return (
    <section id="about" className="py-24 relative bg-slate-950/60 border-t border-slate-900">
      <div className="container-custom">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            Profile & Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About My <span className="text-cyan-400">Engineering Philosophy</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Delivering robust, testable, and highly secure Java backend infrastructure built for performance under scale.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Column 1: Detailed Bio & Core Principles */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="glass-panel rounded-2xl p-8 space-y-6 h-full flex flex-col justify-between border-slate-800">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {aboutData.headline}
                </h3>
                <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  {aboutData.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="pt-6 border-t border-slate-800 space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                  Education
                </div>
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-900/50 border border-slate-800/80">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex-shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      Bachelor of Computer Applications (BCA)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300">
                      Veer Narmad South Gujarat University (VNSGU)
                    </p>
                    <p className="text-xs font-mono text-cyan-400/90">
                      July 2025 - March 2026
                    </p>
                  </div>
                </div>
              </div>

              {/* Resume Actions Bar */}
              <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-900/40 p-4 rounded-xl border border-slate-800/60">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Curriculum Vitae</div>
                    <div className="text-xs text-slate-400">PDF • Verified Credentials</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 transition-all duration-200"
                    aria-label="View Resume in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Resume
                  </a>
                  <a
                    href="/resume.pdf"
                    download="Mansi_Italiya_Resume.pdf"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700/80 hover:text-white transition-all duration-200"
                    aria-label="Download Resume"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    Download
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: 6 Core Technical Pillars Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutData.pillars.map((pillar, idx) => {
              const IconComponent = iconMap[pillar.title] || Code;
              return (
                <div
                  key={idx}
                  className="glass-panel rounded-xl p-6 border border-slate-800/80 card-hover-effect flex flex-col justify-between group"
                >
                  <div>
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 w-fit mb-4 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
