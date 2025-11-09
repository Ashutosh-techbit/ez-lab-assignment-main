import React from 'react';

const pieces = [
  { id: 1, title: 'Canvas of Echoes', medium: 'Mixed Media', mood: 'serene' },
  { id: 2, title: 'Pulse Geometry', medium: 'Digital', mood: 'dynamic' },
  { id: 3, title: 'Rust & Memory', medium: 'Installation', mood: 'nostalgic' },
];

function MoodTag({ mood }) {
  const map = {
    serene: 'bg-green-50 text-green-600',
    dynamic: 'bg-coral-50 text-coral-600',
    nostalgic: 'bg-yellow-50 text-yellow-600'
  };
  return <span className={`px-2 py-1 rounded text-xs font-medium ${map[mood]}`}>{mood}</span>;
}

export default function ArtSection() {
  return (
    <section id="art" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
      <h2 className="text-3xl font-bold mb-10">Art</h2>
      <div className="space-y-6">
        {pieces.map(p => (
          <div key={p.id} className="bg-white border border-peach-200 rounded-xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
            <div>
              <h3 className="font-semibold mb-1">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.medium}</p>
            </div>
            <MoodTag mood={p.mood} />
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-purple-50 to-coral-50 border border-peach-200">
        <p className="text-sm text-gray-700">Curating expression and visual storytelling beyond frames.</p>
      </div>
    </section>
  );
}
