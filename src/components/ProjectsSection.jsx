import React from 'react';
import { Gallery4 } from '@/components/ui/gallery4';

const defaultData = [
  {
    id: 'capstone-bangkit',
    title: 'Capstone Mobile App',
    category: 'MOBILE • BANGKIT ACADEMY',
    year: '2024',
    description: 'Capstone Bangkit Academy bareng tim lintas-disiplin. Android berbasis ML fokus UX yang ramah bagi user dan model on-device biar tetap ngebut offline.',
    href: 'https://github.com',
    image: '/project-bangkit.png',
  },
  {
    id: 'kajen-satu-data',
    title: 'Kajen Satu Data',
    category: 'E-GOV • DISKOMINFO',
    year: '2023',
    description: 'Desain portal Satu Data Pemkab Pekalongan. Ringan, aksesibel, dan vibes-nya birokrasi yang gak bikin pusing, siap jadi rujukan publik.',
    href: 'https://github.com',
    image: '/project-kajen.jpg',
  },
  {
    id: 'idcamp-project',
    title: 'IDCamp Mobile Project',
    category: 'MOBILE • IDCAMP INDOSAT',
    year: '2023',
    description: 'Bootcamp IDCamp Indosat sebagai Mobile Dev. End-to-end dari ide, arsitektur MVVM, sampai siap rilis. Pure Kotlin energy.',
    href: 'https://github.com',
    image: '/project-idcamp.png',
  },
  {
    id: 'secure-sandbox',
    title: 'Secure Web Sandbox',
    category: 'WEB • SECURITY EXP',
    year: '2024',
    description: 'Threat modeling, hardening header, audit dependency, plus smart contract sandbox. Web3 + security experimentation.',
    href: 'https://github.com',
    image: '/project-security.jpg',
  },
];

export default function ProjectsSection({ projects = [], content }) {
  const items = projects && projects.length > 0
    ? projects.map((p) => ({
        id: String(p.id || p.slug),
        title: p.title,
        category: p.category,
        year: p.year,
        description: p.short_description || p.description,
        href: p.live_url || p.repository_url || '#',
        image: p.cover_image || '/project-bangkit.png'
      }))
    : defaultData;

  const tagColor = content?.tag_color || '#38bdf8';
  const tag = content?.tag_projects || '// 003 - selected works & case studies';

  return (
    <Gallery4
      title="Works & Projects."
      description="Kumpulan karya dan project digital, dari Graphic Design, UI/UX, Frontend, sampai Mobile App yang dapat dikelola langsung via Admin."
      tag={tag}
      tagColor={tagColor}
      items={items}
    />
  );
}
