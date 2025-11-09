import React from 'react';

const brands = ['Vernan', 'Aurora', 'Nimbus', 'Solace', 'Orbit', 'Zenio'];

export default function BrandsSection() {
  return (
    <section id="brands" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
      <h2 className="text-3xl font-bold mb-8">Brands</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {brands.map((b) => (
          <div key={b} className="bg-white border border-peach-200 rounded-xl p-4 flex items-center justify-center shadow-sm hover:shadow-md transition">
            <span className="text-gray-700 font-semibold tracking-wide">{b}</span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-gray-600">More than 50+ clients trusted us with films and branding.</p>
    </section>
  );
}
