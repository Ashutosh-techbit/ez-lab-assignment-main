import React, { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-peach-50 to-peach-100 border-b border-peach-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0">
            <a href="/" className="text-4xl font-bold tracking-tight">
              <span className="text-coral-500">V</span>
              <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Films</span>
            </a>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-700 hover:text-coral-500 text-sm font-medium transition-all hover:scale-105">Our Services</a>
            <a href="#stories" className="text-gray-700 hover:text-coral-500 text-sm font-medium transition-all hover:scale-105">Success Stories</a>
            <a href="#story" className="text-gray-700 hover:text-coral-500 text-sm font-medium transition-all hover:scale-105">Featured Work</a>
            <a href="#variant" className="text-gray-700 hover:text-coral-500 text-sm font-medium transition-all hover:scale-105">Projects</a>
            <a href="#contact" className="bg-gradient-to-r from-coral-500 to-coral-400 border-2 border-coral-500 text-white px-8 py-3 rounded-full text-sm font-semibold hover:from-coral-600 hover:to-coral-500 hover:border-coral-600 shadow-md transition-all hover:scale-105">Start a Project</a>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              aria-controls="mobile-menu"
              aria-expanded={open}
              className="p-2 rounded-md text-gray-700 hover:bg-peach-200 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="md:hidden">
          <div className="px-4 pt-2 pb-4 space-y-2 bg-gradient-to-b from-peach-50 to-white">
            <a href="#services" className="block px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-peach-200 hover:text-coral-500 transition-all">Our Services</a>
            <a href="#stories" className="block px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-peach-200 hover:text-coral-500 transition-all">Success Stories</a>
            <a href="#story" className="block px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-peach-200 hover:text-coral-500 transition-all">Featured Work</a>
            <a href="#variant" className="block px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-peach-200 hover:text-coral-500 transition-all">Projects</a>
            <a href="#contact" className="block mx-3 mt-4 text-center bg-gradient-to-r from-coral-500 to-coral-400 text-white px-6 py-3 rounded-full text-base font-semibold shadow-md hover:from-coral-600 hover:to-coral-500 transition-all">Start a Project</a>
          </div>
        </div>
      )}
    </header>
  );
}
