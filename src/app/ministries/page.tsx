
'use client';

import { useState } from 'react';

const ministries = [
  { name: "Youth Ministry", category: "Youth", description: "For grades 6-12, focused on faith, fellowship, and service." },
  { name: "Quirky Quilters", category: "Adult", description: "A weekly group for quilting and fellowship." },
  { name: "Stephen Ministry", category: "Support", description: "A support ministry for those in need." },
  { name: "Prayer Chain", category: "Support", description: "A dedicated group for confidential prayer." },
  { name: "Yoga", category: "Adult", description: "Weekly yoga classes for all levels." },
  { name: "Music Ministry", category: "Service", description: "Includes Choir, Handbell Choir, and the Praise Band." },
  { name: "Tecumseh Service Club", category: "Service", description: "A community service group." },
  { name: "Share the Warmth", category: "Service", description: "A community service group providing warm clothing." },
];

const categories = ['All', 'Youth', 'Adult', 'Support', 'Service'];

const MinistriesPage = () => {
  const [filter, setFilter] = useState('All');

  const filteredMinistries = filter === 'All' 
    ? ministries 
    : ministries.filter(m => m.category === filter);

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Ministries</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Get Involved
          </p>
        </div>

        <div className="mt-10 flex justify-center space-x-2 md:space-x-4">
          {categories.map(category => (
            <button 
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${filter === category ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              {category}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredMinistries.map(ministry => (
            <div key={ministry.name} className="bg-gray-50 rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800">{ministry.name}</h3>
              <p className="mt-2 text-base text-gray-600">{ministry.description}</p>
              <p className="mt-4 text-sm font-medium text-blue-600">Category: {ministry.category}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MinistriesPage;
