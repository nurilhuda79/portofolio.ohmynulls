import React, { useState } from 'react';
import { Lock, Shield, Download, RefreshCw, Layers, CheckCircle2 } from 'lucide-react';

export default function SettingsTab({
  authFetch,
  showNotification,
  theme = 'light',
  sections = [],
  loadDashboardData
}) {
  const isDark = theme === 'dark';

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPass, setIsChangingPass] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showNotification('Konfirmasi password tidak cocok!', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showNotification('Password baru minimal 6 karakter', 'error');
      return;
    }

    setIsChangingPass(true);
    try {
      const res = await authFetch('/api/admin/change-password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const data = await res.json();
      if (data.success) {
        showNotification('Password berhasil diperbarui!', 'success');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        showNotification(data.error || 'Gagal mengubah password', 'error');
      }
    } catch (err) {
      showNotification('Network error saat mengganti password', 'error');
    } finally {
      setIsChangingPass(false);
    }
  };

  const handleToggleSection = async (sectionKey, isEnabled) => {
    try {
      const updated = sections.map((s) =>
        s.section_key === sectionKey ? { ...s, is_enabled: isEnabled ? 1 : 0 } : s
      );
      const res = await authFetch('/api/admin/sections', {
        method: 'PUT',
        body: JSON.stringify({ sections: updated })
      });
      const data = await res.json();
      if (data.success) {
        showNotification('Section status updated', 'success');
        loadDashboardData();
      }
    } catch (err) {
      showNotification('Gagal memperbarui status section', 'error');
    }
  };

  const handleExportBackup = async () => {
    try {
      const res = await fetch('/api/public/data');
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nuril-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showNotification('Backup data berhasil diunduh!', 'success');
    } catch (err) {
      showNotification('Gagal mengekspor data backup', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-3xl">
      {/* Top Header */}
      <div>
        <h3 className="font-display font-bold text-lg">Settings & Security</h3>
        <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
          Keamanan akun admin, toggle section website, dan ekspor data backup
        </p>
      </div>

      {/* 1. Change Password */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Ganti Password Admin</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Perbarui kredensial untuk login ke panel admin ini
            </p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Password Saat Ini</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••••••"
              className={`w-full max-w-md px-3.5 py-2.5 rounded-xl border outline-none ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
            <div>
              <label className="block font-semibold mb-1">Password Baru</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Ulangi Password Baru</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password baru"
                className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isChangingPass}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-semibold flex items-center gap-2 shadow-sm transition-all"
          >
            <span>{isChangingPass ? 'Memproses...' : 'Simpan Password Baru'}</span>
          </button>
        </form>
      </div>

      {/* 2. Sections Toggle */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Toggle Section Website</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Aktifkan atau nonaktifkan tampilan bagian tertentu di halaman publik
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {sections.map((sec) => (
            <div
              key={sec.section_key}
              className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${
                isDark ? 'bg-dark-800/50 border-white/5' : 'bg-slate-50 border-slate-100'
              }`}
            >
              <div>
                <span className="font-bold">{sec.title}</span>
                <span className={`text-[10px] font-mono ml-2 ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
                  (key: {sec.section_key})
                </span>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!sec.is_enabled}
                  onChange={(e) => handleToggleSection(sec.section_key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-300 dark:bg-dark-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Backup / Export */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm">Backup Database JSON</h4>
              <p className={`text-xs ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
                Unduh salinan cadangan semua teks, project, dan konfigurasi portofolio
              </p>
            </div>
          </div>

          <button
            onClick={handleExportBackup}
            className="px-4 py-2 rounded-xl border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 text-xs font-semibold flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Backup</span>
          </button>
        </div>
      </div>
    </div>
  );
}
