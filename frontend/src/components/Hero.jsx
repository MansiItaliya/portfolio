import { ArrowRight, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { developerInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Background Ambient Glow Blobs */}
      <div className="hero-glow-blob w-[500px] h-[500px] bg-cyan-500 top-1/4 -left-32 animate-pulse-slow"></div>
      <div className="hero-glow-blob w-[450px] h-[450px] bg-indigo-600 bottom-10 -right-32 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10 flex justify-center">

        {/* Centered Developer Intro & Call To Actions */}
        <div className="max-w-4xl w-full mx-auto flex flex-col items-center space-y-6 text-center">

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span>{developerInfo.status}</span>  <span className="text-cyan-500">• Surat</span>
          </div>

          {/* Main Titles */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
              {developerInfo.title}
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-cyan-400 font-sans tracking-wide">
              {developerInfo.subtitle}
            </p>
          </div>

          {/* Short Bio */}
          <p className="text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed">
            {developerInfo.bio}
          </p>

          {/* Key Tech Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {['Java 21', 'Spring Boot 3', 'Spring Security', 'PostgreSQL', 'AWS'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Buttons & Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 w-full">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800/80 hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              Contact Me
            </a>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900/90 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              aria-label="View Resume in new tab"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              View Resume
            </a>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Mansi_Italiya_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900/90 border border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-slate-700 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
              aria-label="Download Resume"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              Download Resume
            </a>

            <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
              <a
                href={developerInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={developerInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={developerInfo.email}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 gap-6 sm:gap-12 pt-6 max-w-md w-full mx-auto border-t border-slate-800/80">
            {developerInfo.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1 text-center">
                <div className="text-2xl font-bold font-mono text-cyan-400">{stat.value}</div>
                <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
