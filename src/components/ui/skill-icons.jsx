import React from 'react';

export const SKILL_PRESETS = [
  {
    id: 'canva',
    label: 'Canva',
    color: '#00C4CC',
    category: 'Design & Visual',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <circle cx="24" cy="24" r="22" fill="url(#canva-grad)" />
        <path
          d="M26.4 30.8c-3.6 0-6.4-2.8-6.4-6.8 0-4.6 3.4-8 7.6-8 2.4 0 4.2 1.1 4.8 2.6.2.5-.1.9-.6 1.1-.5.2-.9 0-1.2-.4-.6-.8-1.7-1.4-3-1.4-3 0-5.4 2.6-5.4 6 0 2.9 2 4.9 4.6 4.9 1.8 0 3.2-.8 4-2 .2-.4.7-.5 1.1-.3.4.2.5.7.3 1.1-.9 1.8-2.8 3.2-5.8 3.2z"
          fill="#FFFFFF"
        />
        <defs>
          <linearGradient id="canva-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'figma',
    label: 'Figma',
    color: '#F24E1E',
    category: 'UI/UX Design',
    icon: (
      <svg viewBox="0 0 38 57" className="w-full h-full" fill="none">
        <path d="M19 28.5C19 33.7467 14.7467 38 9.5 38C4.25329 38 0 33.7467 0 28.5C0 23.2533 4.25329 19 9.5 19H19V28.5Z" fill="#0ACF83"/>
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#1ABCFE"/>
        <path d="M19 0H9.5C4.25329 0 0 4.25329 0 9.5C0 14.7467 4.25329 19 9.5 19H19V0Z" fill="#F24E1E"/>
        <path d="M19 0H28.5C33.7467 0 38 4.25329 38 9.5C38 14.7467 33.7467 19 28.5 19H19V0Z" fill="#FF7262"/>
        <path d="M38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5Z" fill="#A259FF"/>
      </svg>
    )
  },
  {
    id: 'photoshop',
    label: 'Photoshop',
    color: '#31A8FF',
    category: 'Graphic Design',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect width="48" height="48" rx="10" fill="#001E36" />
        <path
          d="M13 15h6.8c3.8 0 6.2 2 6.2 5.2 0 3.4-2.5 5.3-6.4 5.3H16.6V33H13V15zm3.6 7.4h3c2 0 3.1-.9 3.1-2.3 0-1.4-1.1-2.2-3.1-2.2h-3v4.5zm11.8 4.8c1 0 2 .3 2.9.8l-.8 2.7c-.8-.4-1.6-.7-2.3-.7-1.1 0-1.8.5-1.8 1.3 0 .8.6 1.2 2 1.7 2.4.9 3.4 2 3.4 3.7 0 2.4-1.9 4-4.8 4-1.4 0-2.8-.4-3.7-1l.9-2.7c.9.6 1.9.9 2.9.9 1.2 0 2-.6 2-1.4 0-.8-.7-1.3-2.1-1.8-2.3-.9-3.2-2.1-3.2-3.6 0-2.3 1.8-4 4.6-4z"
          fill="#31A8FF"
        />
      </svg>
    )
  },
  {
    id: 'premiere',
    label: 'Premiere Pro',
    color: '#9999FF',
    category: 'Video Editing',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect width="48" height="48" rx="10" fill="#00005B" />
        <path
          d="M13 15h6.8c3.8 0 6.2 2 6.2 5.2 0 3.4-2.5 5.3-6.4 5.3H16.6V33H13V15zm3.6 7.4h3c2 0 3.1-.9 3.1-2.3 0-1.4-1.1-2.2-3.1-2.2h-3v4.5zm12.3 10.6h-3.4V22.2h3.2v2.2c.8-1.5 2.1-2.4 3.8-2.4.7 0 1.3.1 1.8.4l-.8 3.1c-.5-.2-1-.3-1.6-.3-1.8 0-3 1.3-3 3.6V33z"
          fill="#EA77FF"
        />
      </svg>
    )
  },
  {
    id: 'vscode',
    label: 'VS Code',
    color: '#007ACC',
    category: 'Code Editor',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path d="M35.6 4.3L15.3 20.9 9.8 16.7 4 20l7.2 4-7.2 4 5.8 3.3 5.5-4.2 20.3 16.6 8.4-4V8.3l-8.4-4zm0 29.5L20.2 24 35.6 14.2v19.6z" fill="#007ACC" />
        <path d="M35.6 14.2v19.6L44 30V18l-8.4-3.8z" fill="#1F9CF0" />
      </svg>
    )
  },
  {
    id: 'notion',
    label: 'Notion',
    color: '#000000',
    category: 'Productivity',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect width="48" height="48" rx="10" fill="#18181B" />
        <path
          d="M13.2 13.8l16.7-2.6c1.3-.2 2.3.8 2.3 2.1v21.5c0 1.2-1 2.2-2.3 2.4l-16.7 2.6c-1.3.2-2.3-.8-2.3-2.1V15.9c0-1.2 1-2.2 2.3-2.1z"
          fill="#FFFFFF"
        />
        <path
          d="M19.5 17.5l9 12.2V16.8h2.6v15.6h-2.4l-9.2-12.4v12.4h-2.6V17.5h2.6z"
          fill="#18181B"
        />
      </svg>
    )
  },
  {
    id: 'capcut',
    label: 'CapCut',
    color: '#FFFFFF',
    category: 'Video Editing',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect width="48" height="48" rx="10" fill="#000000" />
        <path d="M9 14l11 10-11 10h6.5l11-10-11-10H9zm17.5 0l11 10-11 10H33l11-10-11-10h-6.5z" fill="#FFFFFF"/>
      </svg>
    )
  },
  {
    id: 'github',
    label: 'GitHub',
    color: '#FFFFFF',
    category: 'Version Control',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect width="48" height="48" rx="10" fill="#18181B" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 10C16.3 10 10 16.3 10 24c0 6.2 4 11.4 9.6 13.3.7.1 1-.3 1-.7v-2.4c-3.9.8-4.7-1.9-4.7-1.9-.6-1.6-1.5-2.1-1.5-2.1-1.3-.9.1-.9.1-.9 1.4.1 2.2 1.5 2.2 1.5 1.3 2.2 3.3 1.5 4.1 1.2.1-.9.5-1.5.9-1.9-3.1-.4-6.4-1.6-6.4-7 0-1.5.5-2.8 1.4-3.8-.1-.4-.6-1.8.1-3.7 0 0 1.2-.4 3.9 1.5 1.1-.3 2.3-.5 3.5-.5 1.2 0 2.4.2 3.5.5 2.7-1.9 3.9-1.5 3.9-1.5.8 1.9.3 3.3.1 3.7.9 1 1.4 2.3 1.4 3.8 0 5.4-3.3 6.6-6.4 7 .5.4 1 1.3 1 2.6v3.8c0 .4.3.8 1 .7C34 35.4 38 30.2 38 24c0-7.7-6.3-14-14-14z"
          fill="#FFFFFF"
        />
      </svg>
    )
  },
  {
    id: 'react',
    label: 'React',
    color: '#61DAFB',
    category: 'Frontend Library',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect width="48" height="48" rx="10" fill="#20232A" />
        <ellipse cx="24" cy="24" rx="14" ry="5.5" stroke="#61DAFB" strokeWidth="1.8" />
        <ellipse cx="24" cy="24" rx="14" ry="5.5" stroke="#61DAFB" strokeWidth="1.8" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="14" ry="5.5" stroke="#61DAFB" strokeWidth="1.8" transform="rotate(120 24 24)" />
        <circle cx="24" cy="24" r="2.8" fill="#61DAFB" />
      </svg>
    )
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    color: '#38BDF8',
    category: 'CSS Framework',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect width="48" height="48" rx="10" fill="#0F172A" />
        <path
          d="M17 19.5c1.6-4.5 4.8-6.5 9.6-6 4 .5 6.4 3 8.4 5.5 2 2.5 4 4.5 8 5-1.6 4.5-4.8 6.5-9.6 6-4-.5-6.4-3-8.4-5.5-2-2.5-4-4.5-8-5zm-12 11c1.6-4.5 4.8-6.5 9.6-6 4 .5 6.4 3 8.4 5.5 2 2.5 4 4.5 8 5-1.6 4.5-4.8 6.5-9.6 6-4-.5-6.4-3-8.4-5.5-2-2.5-4-4.5-8-5z"
          fill="#38BDF8"
        />
      </svg>
    )
  }
];

export function getSkillIconElement(item) {
  if (item.iconSrc) {
    return (
      <img
        src={item.iconSrc}
        alt={item.label}
        className="w-full h-full object-contain"
        draggable={false}
      />
    );
  }
  const matched = SKILL_PRESETS.find(
    (p) => p.id === item.preset || p.label.toLowerCase() === (item.label || '').toLowerCase()
  );
  if (matched) {
    return matched.icon;
  }
  // Fallback initial badge
  return (
    <div className="w-full h-full rounded-xl bg-neutral-800 text-white flex items-center justify-center font-display font-black text-sm">
      {item.label?.charAt(0) || '★'}
    </div>
  );
}
