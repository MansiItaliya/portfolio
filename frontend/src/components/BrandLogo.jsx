import { useId } from 'react';

export default function BrandLogo({ suffix }) {
  const gradientId = useId();

  return (
    <div className="group flex items-center gap-2.5 text-lg font-mono font-bold tracking-tight text-slate-100 whitespace-nowrap">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 flex items-center justify-center shadow-sm shadow-cyan-500/20 group-hover:border-cyan-400 group-hover:shadow-cyan-500/30 transition-all">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            d="M5 23V9L11.5 17.5L18 9V23"
            stroke={`url(#${gradientId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 9V23M21.5 9H26.5M21.5 23H26.5"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id={gradientId} x1="5" y1="9" x2="18" y2="23" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22D3EE" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span className="tracking-tight">
        <span className="text-white group-hover:text-cyan-100 transition-colors">Mansi</span>{' '}
        <span className="text-cyan-400">Italiya</span>
        {suffix && <span className="text-slate-300"> {suffix}</span>}
      </span>
    </div>
  );
}

