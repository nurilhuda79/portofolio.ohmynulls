import React, { useState } from 'react';
import { Wrench, Plus, Trash2, X, Save, Check } from 'lucide-react';

export default function ServicesTab({
  servicesList = [],
  setServicesList,
  handleSaveServices,
  isSaving,
  theme = 'light'
}) {
  const isDark = theme === 'dark';

  const [newToolInputs, setNewToolInputs] = useState({});

  const handleTitleChange = (index, newTitle) => {
    const updated = [...servicesList];
    updated[index].title = newTitle;
    setServicesList(updated);
  };

  const handleAddTool = (index) => {
    const text = (newToolInputs[index] || '').trim();
    if (!text) return;
    const updated = [...servicesList];
    if (!updated[index].tools) updated[index].tools = [];
    if (!updated[index].tools.includes(text)) {
      updated[index].tools.push(text);
      setServicesList(updated);
    }
    setNewToolInputs({ ...newToolInputs, [index]: '' });
  };

  const handleRemoveTool = (catIndex, toolIndex) => {
    const updated = [...servicesList];
    updated[catIndex].tools.splice(toolIndex, 1);
    setServicesList(updated);
  };

  const handleAddCategory = () => {
    setServicesList([
      ...servicesList,
      {
        id: `cat-${Date.now()}`,
        number: `0${servicesList.length + 1}`,
        title: 'New Service Discipline',
        tools: ['Tool 1', 'Tool 2']
      }
    ]);
  };

  const handleRemoveCategory = (index) => {
    if (!window.confirm('Hapus kategori layanan ini?')) return;
    const updated = [...servicesList];
    updated.splice(index, 1);
    setServicesList(updated);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg">What I Do & Skillsets</h3>
          <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
            Kelola kategori layanan dan badge teknologi/tools yang kamu kuasai
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAddCategory}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              isDark
                ? 'bg-dark-800 border-white/10 hover:bg-dark-700 text-white'
                : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kategori</span>
          </button>

          <button
            onClick={handleSaveServices}
            disabled={isSaving}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 active:scale-95 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Layanan'}</span>
          </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="space-y-4">
        {servicesList.map((service, catIndex) => (
          <div
            key={service.id || catIndex}
            className={`p-6 rounded-3xl border transition-all ${
              isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3 flex-1">
                <span className="font-mono text-xs font-bold text-emerald-500 px-2 py-1 rounded-md bg-emerald-500/10">
                  {service.number || `0${catIndex + 1}`}
                </span>
                <input
                  type="text"
                  value={service.title}
                  onChange={(e) => handleTitleChange(catIndex, e.target.value)}
                  className={`flex-1 font-display font-bold text-sm px-3 py-1.5 rounded-xl border outline-none ${
                    isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <button
                onClick={() => handleRemoveCategory(catIndex)}
                className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                title="Hapus Kategori"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Tools Chip Builder */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {(service.tools || []).map((tool, toolIndex) => (
                  <span
                    key={toolIndex}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium ${
                      isDark ? 'bg-white/5 text-white/90 border border-white/10' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span>{tool}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTool(catIndex, toolIndex)}
                      className="hover:text-rose-500 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Add Tool Input */}
              <div className="flex items-center gap-2 max-w-sm">
                <input
                  type="text"
                  value={newToolInputs[catIndex] || ''}
                  onChange={(e) => setNewToolInputs({ ...newToolInputs, [catIndex]: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTool(catIndex))}
                  placeholder="Ketik tool baru (cth: Docker, Figma)..."
                  className={`flex-1 px-3 py-1.5 rounded-xl text-xs border outline-none ${
                    isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => handleAddTool(catIndex)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600"
                >
                  Tambah
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
