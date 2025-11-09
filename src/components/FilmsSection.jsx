import React from 'react';

const films = [
  { id: 1, title: 'The Dawn of Colors', year: 2024, length: '12m', tagline: 'Exploring emotion through palettes', awards: 'Festival Shortlist', theme: 'creative' },
  { id: 2, title: 'Echoes of Silence', year: 2023, length: '9m', tagline: 'Every pause tells a story', awards: 'Best Sound Design', theme: 'sound' },
  { id: 3, title: 'Fragments of Light', year: 2025, length: '18m', tagline: 'Hope refracted in urban nights', awards: 'Cinematography Winner', theme: 'light' },
];

function ThemeIcon({ theme }) {
  switch(theme) {
    case 'creative':
      return (
        <svg className="w-6 h-6 text-coral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4" />
          <path d="M12 18v4" />
          <path d="M4.93 4.93l2.83 2.83" />
          <path d="M16.24 16.24l2.83 2.83" />
          <path d="M2 12h4" />
          <path d="M18 12h4" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case 'sound':
      return (
        <svg className="w-6 h-6 text-purple-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="3 11 3 5 9 3 9 14 3 11" />
          <path d="M15 9a4 4 0 0 1 0 6" />
          <path d="M19 7a8 8 0 0 1 0 10" />
        </svg>
      );
    case 'light':
      return (
        <svg className="w-6 h-6 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v2" />
          <path d="M12 19v2" />
          <path d="M5 12H3" />
          <path d="M21 12h-2" />
          <path d="M18.36 5.64l-1.42 1.42" />
          <path d="M7.06 16.94l-1.42 1.42" />
          <path d="M5.64 5.64l1.42 1.42" />
          <path d="M16.94 16.94l1.42 1.42" />
          <circle cx="12" cy="12" r="5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function FilmsSection() {
  return (
    <section id="films" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
      <div className="flex items-center mb-10">
        <h2 className="text-3xl font-bold mr-6">Films</h2>
        <span className="inline-flex items-center space-x-2 bg-white border border-peach-200 px-4 py-2 rounded-full shadow-sm text-sm">
          <span className="text-coral-500 font-semibold">{films.length}</span>
          <span className="text-gray-600">projects</span>
        </span>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {films.map(film => (
          <div key={film.id} className="group relative bg-white rounded-xl border border-peach-200 p-6 shadow-sm hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <ThemeIcon theme={film.theme} />
              <span className="text-xs font-semibold tracking-wide text-gray-500 uppercase">{film.year}</span>
            </div>
            <h3 className="text-lg font-bold mb-2 group-hover:text-coral-500 transition">{film.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{film.tagline}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="px-2 py-1 rounded bg-purple-50 text-purple-600 font-medium">{film.length}</span>
              <span className="text-gray-500 italic">{film.awards}</span>
            </div>
            <div className="absolute -bottom-3 left-6 w-10 h-10 rounded-full bg-gradient-to-br from-coral-500 to-purple-500 opacity-20 group-hover:opacity-40 blur-sm" />
          </div>
        ))}
      </div>
    </section>
  );
}
