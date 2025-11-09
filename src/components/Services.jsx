import React from 'react';

export default function Services() {
  const services = [
    {
      title: 'Cinematic Production',
      description: 'Creating compelling visual narratives that capture hearts and minds through expert cinematography and storytelling',
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
          <rect x="8" y="16" width="48" height="32" rx="4" stroke="currentColor" strokeWidth="3" fill="none"/>
          <circle cx="20" cy="32" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="44" cy="32" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M8 24 L56 24 M8 40 L56 40" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      color: 'from-purple-100 via-purple-50 to-white',
      borderColor: 'border-purple-400'
    },
    {
      title: 'Brand Storytelling',
      description: 'Transforming your brand vision into compelling visual narratives that resonate with your audience',
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
          <path d="M32 12 L44 28 L56 28 L42 40 L48 56 L32 46 L16 56 L22 40 L8 28 L20 28 Z" 
            stroke="currentColor" strokeWidth="3" fill="none"/>
          <circle cx="32" cy="32" r="6" fill="currentColor"/>
        </svg>
      ),
      color: 'from-coral-100 via-coral-50 to-white',
      borderColor: 'border-coral-500'
    },
    {
      title: 'Creative Direction',
      description: 'Guiding your project with artistic vision and technical expertise to achieve stunning visual results',
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
          <rect x="12" y="8" width="40" height="48" rx="2" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path d="M20 20 L28 32 L36 24 L44 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="38" cy="18" r="3" fill="currentColor"/>
        </svg>
      ),
      color: 'from-yellow-100 via-yellow-50 to-white',
      borderColor: 'border-yellow-500'
    }
  ];

  return (
    <section id="services" className="bg-gradient-to-b from-white via-peach-50 to-white py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-20">
          <span className="text-coral-500 font-semibold text-sm uppercase tracking-wider">What We Do Best</span>
          <h2 className="text-5xl font-bold text-gray-800 mb-6 mt-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transforming ideas into visual masterpieces through innovative storytelling and cinematic excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className={`relative p-10 rounded-3xl bg-gradient-to-br ${service.color} transform hover:scale-105 transition-all duration-500 hover:shadow-2xl group backdrop-blur-sm`}
            >
              <div className="flex justify-center mb-8 text-gray-700 transform group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">{service.title}</h3>
              <p className="text-gray-600 text-center leading-relaxed">{service.description}</p>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <svg width="40" height="40" viewBox="0 0 40 40" className="text-gray-600">
                  <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <circle cx="20" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="1"/>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Team section */}
        <div className="mt-32 text-center">
          <span className="text-coral-500 font-semibold text-sm uppercase tracking-wider">Our Team</span>
          <h3 className="text-3xl font-bold mt-4 mb-12 text-gray-800">Meet Our Creative Visionaries</h3>
          <div className="flex justify-center items-center gap-12 flex-wrap">
            {[
              { role: 'Creative Director', specialty: 'Film & Production' },
              { role: 'Brand Strategist', specialty: 'Visual Identity' },
              { role: 'Art Director', specialty: 'Creative Design' }
            ].map((member, i) => (
              <div key={i} className="relative group">
                <div className="w-40 h-40 rounded-2xl bg-gradient-to-br from-coral-100 via-purple-100 to-yellow-100 flex items-center justify-center border border-white shadow-xl transform group-hover:scale-105 transition-all duration-500 hover:shadow-2xl overflow-hidden backdrop-blur-sm">
                  <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all duration-500"></div>
                  <svg className="w-20 h-20 text-gray-600/80" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="24" r="10" stroke="currentColor" strokeWidth="2.5"/>
                    <path d="M16 54 C16 44 22 40 32 40 C42 40 48 44 48 54" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="mt-4">
                  <p className="font-bold text-gray-800">{member.role}</p>
                  <p className="text-sm text-gray-600 mt-1">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
