import React from 'react';
import { Search, CheckCircle2, AlertCircle, RefreshCw, Eye, Bell, Sun, Moon, ChevronDown } from 'lucide-react';

export default function AdminHeader({
  searchQuery,
  setSearchQuery,
  saveStatus,
  saveType,
  theme = 'light',
  toggleTheme,
  username = 'nuril'
}) {
  const isDark = theme === 'dark';

  return (
    <header className="px-6 py-4 flex items-center justify-between bg-[#171c2f] text-white border-b border-white/5 select-none transition-colors duration-200">
      {/* Search Input Box (Matching Gambar 1 Search Box) */}
      <div className="relative w-full max-w-sm md:max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-2 rounded-xl text-xs font-sans bg-[#232942] border border-white/10 text-white placeholder-white/40 focus:border-[#fabf35] focus:outline-none transition-all shadow-inner"
        />
      </div>

      {/* Right Controls: Save Status, Notifications, Theme, & User Profile Pill */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Real-time Save status indicator */}
        {saveStatus && (
          <div
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium animate-fadeIn ${
              saveType === 'success'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : saveType === 'error'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}
          >
            {saveType === 'success' && <CheckCircle2 className="w-3.5 h-3.5" />}
            {saveType === 'error' && <AlertCircle className="w-3.5 h-3.5" />}
            {saveType === 'loading' && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
            <span>{saveStatus}</span>
          </div>
        )}

        {/* Live Site Shortcut */}
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          title="Buka Website Publik"
          className="p-2 rounded-xl bg-[#232942] hover:bg-[#2c3454] text-white/70 hover:text-white border border-white/5 transition-colors"
        >
          <Eye className="w-4 h-4" />
        </a>

        {/* Theme Toggle */}
        {toggleTheme && (
          <button
            onClick={() => toggleTheme(isDark ? 'light' : 'dark')}
            title={`Ganti ke mode ${isDark ? 'terang' : 'gelap'}`}
            className="p-2 rounded-xl bg-[#232942] hover:bg-[#2c3454] text-white/70 hover:text-white border border-white/5 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-sky-300" />}
          </button>
        )}

        {/* Notification Bell */}
        <button
          title="Notifikasi"
          className="p-2 rounded-xl bg-[#232942] hover:bg-[#2c3454] text-white/70 hover:text-white border border-white/5 transition-colors relative"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
        </button>

        {/* User Profile Pill (Matching Gambar 1 "Sarah Snow ▾ [Avatar]") */}
        <div className="flex items-center gap-2 pl-2 py-1 pr-1.5 rounded-full bg-[#232942] border border-white/10 hover:border-white/20 transition-all cursor-pointer">
          <span className="font-display font-semibold text-xs text-white capitalize pl-2">
            {username}
          </span>
          <ChevronDown className="w-3 h-3 text-white/40" />
          <img
            src="/fotocard.png"
            alt={username}
            className="w-7 h-7 rounded-full object-cover ring-2 ring-[#fabf35]/60 shadow-sm"
          />
        </div>
      </div>
    </header>
  );
}
