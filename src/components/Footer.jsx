import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8 text-center">
        <div className="text-sm text-orange-600 font-medium mb-2">vernita@varnanfilms.co.in &nbsp; | &nbsp; +91 98736 84567</div>
        <div className="text-xs text-gray-500">© {new Date().getFullYear()} VFilms. All rights reserved.</div>
      </div>
    </footer>
  );
}
