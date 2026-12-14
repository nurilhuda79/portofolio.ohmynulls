import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const defaultFaqs = [
  {
    id: 1,
    question: 'Berapa lama estimasi pengerjaan suatu project?',
    answer: 'Tergantung kompleksitas dan skala project. Untuk landing page atau UI/UX design biasanya memakan waktu 3-7 hari kerja, sedangkan fullstack web application atau mobile app membutuhkan 2-4 minggu.'
  },
  {
    id: 2,
    question: 'Bagaimana alur kerja sama dan komunikasinya?',
    answer: 'Alurnya diawali dengan discovery session (briefing kebutuhan & target), pembuatan wireframe/konsep visual, tahap development/koding, review berkala, dan final handover. Komunikasi fleksibel via WhatsApp, Google Meet, atau Discord.'
  },
  {
    id: 3,
    question: 'Apakah ada batasan revisi desain / development?',
    answer: 'Setiap project mendapatkan jatah 2-3 kali revisi mayor dan unlimited revisi minor/finishing touches untuk memastikan hasil akhirnya presisi sesuai ekspektasi Anda.'
  },
  {
    id: 4,
    question: 'Apakah bisa hire untuk freelance project, retainer, atau kontrak?',
    answer: 'Sangat bisa! Terbuka untuk pengerjaan freelance per-project, retainer bulanan untuk maintenance & development rutin, maupun kontrak tim jarak jauh (remote).'
  }
];

export default function FAQSection({ faqs = [], content }) {
  const [openIndex, setOpenIndex] = useState(0);

  const items = faqs && faqs.length > 0 ? faqs : defaultFaqs;
  const accentColor = content?.hero_accent_color || '#E50914';
  const tagColor = content?.tag_color || '#38bdf8';

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-28 md:py-36 bg-[#09090b] text-white px-6 md:px-16 border-t border-white/5 overflow-hidden">
      {/* Background Subtle Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[180px] opacity-15 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div
            className="font-mono text-xs uppercase tracking-[0.4em] mb-4 flex items-center justify-center gap-2"
            style={{ color: tagColor }}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{content?.tag_faq || '// 006 - frequently asked questions'}</span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mb-4">
            Pertanyaan Umum.
          </h2>

          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Semua hal yang sering ditanyakan sebelum memulai project. Kalau ada yang belum terjawab, langsung hubungi saya!
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.id || idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white/[0.04] border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
                    : 'bg-white/[0.015] border-white/5 hover:border-white/10 hover:bg-white/[0.03]'
                }`}
                style={isOpen ? { borderColor: `${accentColor}40` } : {}}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: isOpen ? accentColor : 'rgba(255,255,255,0.3)' }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg text-white">
                      {item.question}
                    </span>
                  </div>

                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/10 transition-transform duration-300"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      backgroundColor: isOpen ? `${accentColor}25` : 'transparent',
                      color: isOpen ? accentColor : 'white'
                    }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Answer Collapse */}
                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0 animate-fadeIn">
                    <p className="text-white/75 text-sm sm:text-base leading-relaxed pl-8 border-l-2 border-white/10">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
