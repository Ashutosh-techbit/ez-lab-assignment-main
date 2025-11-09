import React from 'react';

const stories = [
  { 
    id: 1, 
    title: 'The Journey Home', 
    summary: 'An emotional exploration of identity and belonging through the eyes of global citizens returning to their roots.', 
    pillar: 'Human Connection',
    color: 'from-purple-100 via-purple-50 to-white',
    icon: '🏠'
  },
  { 
    id: 2, 
    title: 'Crafting Legacy', 
    summary: 'Intimate portraits of master artisans preserving traditional crafts in a modern world.', 
    pillar: 'Cultural Heritage',
    color: 'from-coral-100 via-coral-50 to-white',
    icon: '🎨'
  },
  { 
    id: 3, 
    title: 'Impact Narratives', 
    summary: 'How purpose-driven brands are creating meaningful change through authentic storytelling.', 
    pillar: 'Social Impact',
    color: 'from-yellow-100 via-yellow-50 to-white',
    icon: '✨'
  },
];

export default function StoriesSection() {
  return (
    <section id="stories" className="bg-gradient-to-br from-peach-50 via-white to-peach-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32">
        <div className="text-center mb-16">
          <span className="text-coral-500 font-semibold text-sm uppercase tracking-wider">Our Portfolio</span>
          <h2 className="text-5xl font-bold text-gray-800 mt-4 mb-6">Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover how we bring unique narratives to life through compelling visual storytelling
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <div 
              key={story.id} 
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${story.color} opacity-40 transition-opacity group-hover:opacity-70`} />
              
              <div className="relative">
                <span className="text-4xl mb-6 block">{story.icon}</span>
                <span className="inline-block px-3 py-1 text-sm rounded-full bg-white/80 backdrop-blur-sm text-gray-700 font-medium mb-4">
                  {story.pillar}
                </span>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{story.title}</h3>
                <p className="text-gray-600 leading-relaxed">{story.summary}</p>
                
                <button className="mt-6 text-coral-500 font-medium group-hover:text-coral-600 transition-colors inline-flex items-center">
                  Learn More 
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
