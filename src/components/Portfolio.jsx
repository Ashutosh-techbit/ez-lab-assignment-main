import React from 'react';
import documentaryBg from '../assets/documentary.jpeg';
import brandsBg from '../assets/brands.jpeg';
import artBg from '../assets/art.jpeg';

export default function Portfolio() {
  const projects = [
    {
      title: 'Documentary Series',
      category: 'Films',
      description: '85+ Stories Shared',
      color: 'bg-purple-100',
      accentColor: 'bg-purple-500',
      backgroundImage: documentaryBg,
      overlayColor: 'bg-purple-900/40'
    },
    {
      title: 'Brand Identities',
      category: 'Brands',
      description: '50+ Happy Clients',
      color: 'bg-coral-100',
      accentColor: 'bg-coral-500',
      backgroundImage: brandsBg,
      overlayColor: 'bg-coral-900/40'
    },
    {
      title: 'Art Exhibitions',
      category: 'Art',
      description: '10+ Curations',
      color: 'bg-yellow-100',
      accentColor: 'bg-yellow-500',
      backgroundImage: artBg,
      overlayColor: 'bg-amber-900/40'
    }
  ];

  return (
    <section id="variant" className="bg-peach-100 py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">The Highlight Reel</h2>
          <p className="text-lg text-gray-600">Watch our stories unfold</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative">
              {/* Film strip frame */}
              <div className="relative rounded-xl overflow-hidden shadow-2xl transform group-hover:scale-105 transition duration-300">
                {/* Background image and overlay */}
                <div className="absolute inset-0">
                  <img src={project.backgroundImage} alt="" className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 ${project.overlayColor} transition-opacity group-hover:opacity-70`}></div>
                </div>

                {/* Film strip effect */}
                <div className="absolute left-0 right-0 top-0 h-4 bg-film-strip"></div>
                <div className="absolute left-0 right-0 bottom-0 h-4 bg-film-strip"></div>

                {/* Content */}
                <div className="px-12 py-16 relative text-white">
                  {/* Play button icon */}
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:bg-coral-500 transition">
                      <svg className="w-10 h-10 text-gray-700 group-hover:text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white text-center mb-2">{project.title}</h3>
                  <p className="text-sm text-white/90 text-center mb-4">{project.category}</p>
                  <div className={`inline-block ${project.accentColor} text-white px-4 py-1 rounded-full text-sm font-semibold w-full text-center backdrop-blur-sm bg-opacity-90`}>
                    {project.description}
                  </div>
                </div>
              </div>

              {/* Decorative sticky note */}
              {idx === 1 && (
                <div className="absolute -top-4 -right-4 px-4 py-1 bg-yellow-300 rounded-full shadow-md">
                  <span className="text-sm font-medium text-gray-900">Featured!</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Latest works section removed */}
      </div>
    </section>
  );
}
