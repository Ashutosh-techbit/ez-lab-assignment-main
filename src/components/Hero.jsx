import React from 'react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-peach-50 via-white to-peach-100 relative overflow-hidden min-h-[700px]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="lg:flex lg:items-center lg:justify-between py-20 lg:py-32">
          {/* Left side - Logo with Mandala */}
          <div className="lg:w-1/2 flex justify-center lg:justify-start mb-12 lg:mb-0 relative">
            <div className="relative">
              {/* Decorative Mandala Pattern */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20 animate-spin-slow">
                <svg width="400" height="400" viewBox="0 0 200 200" className="text-coral-500">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
                  <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4"/>
                  <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5"/>
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180;
                    const x1 = 100 + 40 * Math.cos(angle);
                    const y1 = 100 + 40 * Math.sin(angle);
                    const x2 = 100 + 80 * Math.cos(angle);
                    const y2 = 100 + 80 * Math.sin(angle);
                    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" opacity="0.4"/>;
                  })}
                </svg>
              </div>
              
              <div className="relative z-10 text-center">
                <h1 className="text-8xl font-bold mb-4 tracking-tight">
                  <span className="text-coral-500">V</span>
                  <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Films</span>
                </h1>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="lg:w-1/2 text-center lg:text-left space-y-10">
            {/* Modern headline with gradient border */}
            <div className="inline-block bg-white px-8 py-6 rounded-2xl shadow-xl border-l-4 border-gradient-to-r from-coral-500 to-yellow-400">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                Crafting Stories That<br /><span className="text-coral-500">Move Hearts</span>
              </h2>
            </div>

            {/* Navigation links */}
            <div className="flex justify-center lg:justify-start items-center space-x-6 text-gray-700 font-medium text-lg">
              <a href="#films" className="hover:text-coral-500 transition-all hover:scale-105">Cinematic</a>
              <span className="text-coral-300">•</span>
              <a href="#brands" className="hover:text-coral-500 transition-all hover:scale-105">Commercial</a>
              <span className="text-coral-300">•</span>
              <a href="#art" className="hover:text-coral-500 transition-all hover:scale-105">Creative</a>
            </div>

            {/* Modern info box */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-xl shadow-lg border border-gray-100">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Since 2020, we've been pioneering visual storytelling that connects, inspires, and transforms. Our passion lies in crafting authentic narratives that resonate with audiences and leave lasting impressions. From commercial projects to artistic ventures, we bring stories to life with creativity and precision.
              </p>
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-coral-500 to-coral-400 text-white px-6 py-2 rounded-full font-medium text-sm">
                <span>Founded by</span>
                <span className="font-semibold">Vijay Kumar</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative corner element */}
      <div className="absolute bottom-4 left-4 opacity-20">
        <svg width="60" height="60" viewBox="0 0 60 60" className="text-coral-500">
          <circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" strokeWidth="1"/>
        </svg>
      </div>
    </section>
  );
}
