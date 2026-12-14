import React from 'react';
import {
  Bell,
  Sun,
  Moon,
  Video,
  Image as ImageIcon,
  FileText,
  FolderArchive,
  ShieldCheck,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

export default function AdminRightPanel({
  username = 'nuril',
  theme = 'light',
  setTheme,
  stats,
  projectsCount = 0,
  designsCount = 0,
  messagesCount = 0
}) {
  const isDark = theme === 'dark';

  // Calculate simulated storage breakdown
  // 240 frames ~3.5MB + covers ~8MB + database ~1MB
  const videoStorageMB = 3.5;
  const photoStorageMB = (projectsCount * 0.8 + designsCount * 0.6 + 2.5).toFixed(1);
  const docsStorageMB = (0.5 + messagesCount * 0.05).toFixed(1);
  const totalUsedMB = (parseFloat(videoStorageMB) + parseFloat(photoStorageMB) + parseFloat(docsStorageMB)).toFixed(1);
  const maxStorageMB = 100;
  const usedPercent = Math.min(100, Math.round((totalUsedMB / maxStorageMB) * 100));

  return (
    <aside className={`w-80 p-6 flex flex-col justify-between border-l shrink-0 transition-colors duration-200 overflow-y-auto ${
      isDark
        ? 'bg-dark-900 border-white/5 text-white'
        : 'bg-white border-slate-100 text-slate-800 shadow-xs'
    }`}>
      <div className="space-y-6">
        {/* User Profile Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src="/fotocard.png"
                alt={username}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/50 shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-dark-900" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>Hi,</span>
                <span className="font-display font-bold text-sm capitalize">{username}</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-500 font-medium">Administrator</span>
            </div>
          </div>

          {/* Theme Switcher Toggle (Dark / Light) */}
          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
            className={`p-2 rounded-xl transition-all ${
              isDark
                ? 'bg-white/5 hover:bg-white/10 text-amber-400'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Circular Gauge Storage Meter */}
        <div className={`p-5 rounded-3xl border transition-all ${
          isDark
            ? 'bg-dark-800/60 border-white/5'
            : 'bg-slate-50/70 border-slate-100 shadow-inner'
        }`}>
          <div className="flex flex-col items-center justify-center text-center">
            {/* SVG Arc Gauge */}
            <div className="relative w-44 h-24 flex items-end justify-center overflow-hidden">
              <svg viewBox="0 0 100 50" className="w-44 h-24">
                {/* Background arc */}
                <path
                  d="M 10 50 A 40 40 0 0 1 90 50"
                  fill="none"
                  stroke={isDark ? '#26262b' : '#e2e8f0'}
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Cyan to Emerald Gradient Arc */}
                <path
                  d="M 10 50 A 40 40 0 0 1 90 50"
                  fill="none"
                  stroke="url(#gaugeGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="125.6"
                  strokeDashoffset={125.6 - (125.6 * (usedPercent / 100))}
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="40%" stopColor="#f59e0b" />
                    <stop offset="70%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Gauge Number Indicator */}
            <div className="-mt-6 mb-1">
              <div className="font-display font-extrabold text-2xl tracking-tight">
                {totalUsedMB} <span className="text-sm font-semibold text-emerald-500">MB</span>
              </div>
              <div className={`text-[11px] font-mono ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
                of {maxStorageMB} MB capacity ({usedPercent}%)
              </div>
            </div>
          </div>

          {/* Storage Breakdown Categories */}
          <div className="mt-5 space-y-3 pt-4 border-t border-slate-200/60 dark:border-white/5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-rose-500/10 text-rose-500 flex items-center justify-center">
                  <Video className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-medium">Videos & Sequences</div>
                  <div className={`text-[10px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>240 hero frames</div>
                </div>
              </div>
              <span className="font-mono font-semibold text-xs">{videoStorageMB} MB</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <ImageIcon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-medium">Photos & Assets</div>
                  <div className={`text-[10px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>{projectsCount + designsCount} media files</div>
                </div>
              </div>
              <span className="font-mono font-semibold text-xs">{photoStorageMB} MB</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <FileText className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-medium">SQLite Database</div>
                  <div className={`text-[10px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>{messagesCount} messages recorded</div>
                </div>
              </div>
              <span className="font-mono font-semibold text-xs">{docsStorageMB} MB</span>
            </div>
          </div>
        </div>

        {/* System Health / Status Banner */}
        <div className={`p-4 rounded-2xl border transition-all ${
          isDark
            ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300'
            : 'bg-emerald-50 border-emerald-200/60 text-emerald-900'
        }`}>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold">System Status: Active</div>
              <p className={`text-[11px] mt-0.5 leading-snug ${isDark ? 'text-emerald-400/70' : 'text-emerald-700'}`}>
                Portfolio database SQLite & Vite dev server running normally.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quick Link */}
      <div className="pt-4 mt-6 border-t border-slate-100 dark:border-white/5">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <span>Open Public Portfolio</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </aside>
  );
}
