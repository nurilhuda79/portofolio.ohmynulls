import React from 'react';
import {
  LayoutDashboard,
  Home,
  User,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Palette,
  Layers,
  HelpCircle,
  MessageSquare,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  onLogout,
  unreadCount = 0,
  projectsCount = 0,
  designsCount = 0,
  theme = 'light'
}) {
  // Navigation menu items matching Gambar 2 (Home, About, What I Do, Experience, Projects, Design, FAQ, Contact)
  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'services', label: 'What I Do', icon: Briefcase },
    { id: 'experience', label: 'Experience', icon: GraduationCap },
    { id: 'projects', label: 'Projects', icon: FolderGit2, badge: projectsCount },
    { id: 'designs', label: 'Design', icon: Palette, badge: designsCount },
    { id: 'skills', label: 'Skills', icon: Layers },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'contact', label: 'Contact', icon: Mail, badge: unreadCount, badgeColor: 'bg-rose-500 text-white' },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <aside className="w-64 md:w-72 bg-[#171c2f] text-white flex flex-col justify-between shrink-0 select-none border-r border-white/5 transition-all duration-300">
      <div>
        {/* Top Brand Logo Bar (Matching Gambar 1 "ZP articles") */}
        <div className="p-6 pb-4 flex items-center gap-3 border-b border-white/5">
          <div className="w-10 h-10 rounded-xl bg-[#fabf35] text-[#171c2f] flex items-center justify-center font-display font-black text-xl shadow-md transform hover:rotate-3 transition-transform">
            N
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-base tracking-tight text-white leading-tight">
              Nuril
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#fabf35] font-semibold uppercase">
              STUDIO CMS
            </span>
          </div>
        </div>

        {/* Navigation Menu List */}
        <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-190px)] no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold transition-all duration-200 group ${
                  isActive
                    ? 'bg-[#fad4d6] text-[#171c2f] shadow-sm font-bold scale-[1.01]'
                    : 'text-white/65 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-[#842730]' : 'text-white/50 group-hover:text-white'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-[#842730] text-white'
                        : item.badgeColor || 'bg-white/10 text-white/80'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions & Version Tag (Matching Gambar 1) */}
      <div className="p-4 pt-2 border-t border-white/5 space-y-2">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-neon" />
            <span>Lihat Website</span>
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
        </a>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Keluar (Logout)</span>
        </button>

        <div className="text-center pt-1 font-mono text-[10px] text-white/30 tracking-widest">
          Version 1.0.1
        </div>
      </div>
    </aside>
  );
}
