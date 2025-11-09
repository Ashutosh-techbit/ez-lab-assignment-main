import React from 'react';

export default function SingleStorySection() {
  return (
    <section id="story" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
      <h2 className="text-3xl font-bold mb-6">One Story</h2>
      <div className="bg-white border border-peach-200 rounded-2xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h3 className="text-xl font-semibold mb-4 md:mb-0">The Dawn of Colors</h3>
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full bg-coral-500 text-white text-xs font-semibold">Short Film</span>
            <span className="px-3 py-1 rounded-full bg-purple-500 text-white text-xs font-semibold">2024</span>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">A visual meditation on how memory attaches itself to shades and gradients. Shot across 5 early mornings, the film follows an artist mixing pigments while the city wakes.</p>
        <p className="text-gray-600 text-sm mb-6">We wanted to explore not just color theory, but emotional resonance—inviting the viewer to feel warmth and distance through saturation shifts.</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {['Concept', 'Production', 'Grade'].map(tag => (
            <div key={tag} className="bg-peach-50 border border-peach-200 rounded-xl p-4 flex items-center justify-center text-sm font-medium text-gray-700">
              {tag}
            </div>
          ))}
        </div>
        <div className="p-6 rounded-xl bg-gradient-to-r from-yellow-50 via-peach-50 to-purple-50 border border-peach-200">
          <p className="text-sm text-gray-700">Quote: <span className="italic">"Color is the first memory we inherit, and the last we let go."</span></p>
        </div>
      </div>
    </section>
  );
}
