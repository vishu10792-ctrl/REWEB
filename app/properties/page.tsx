"use client";

import Image from 'next/image';
import Link from 'next/link';
import * as motion from 'motion/react-client';
import { Search, MapPin, Building, Activity, ChevronRight, Filter } from 'lucide-react';
import { properties } from '@/lib/data';
import { useState } from 'react';

export default function Properties() {
  const [filter, setFilter] = useState('All');
  
  const filteredProperties = filter === 'All' 
    ? properties 
    : properties.filter(p => p.type.includes(filter) || (filter === 'Commercial' && p.type === 'Commercial Office'));

  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      <div className="bg-stone-950 py-20 px-4 mt-[-20px]">
        <div className="max-w-7xl mx-auto pt-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Our <span className="text-[var(--color-gold-400)] italic">Properties</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-stone-300 max-w-2xl mx-auto text-lg"
          >
            Explore our exclusive collection of luxury residences, elegant villas, and prime commercial spaces.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex bg-white rounded-lg shadow-sm p-1 border border-stone-200 overflow-x-auto w-full md:w-auto">
            {['All', 'Villa', 'Apartment', 'Commercial'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${filter === f ? 'bg-black text-white' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'}`}
              >
                {f}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
             <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-700 shadow-sm hover:bg-stone-50 transition-colors w-full md:w-auto justify-center">
                <Filter className="w-4 h-4" /> More Filters
             </button>
             <div className="relative w-full md:w-64 hidden sm:block">
               <input type="text" placeholder="Search properties..." className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)]" />
               <Search className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, idx) => (
            <motion.div 
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={property.images[0]} 
                  alt={property.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-stone-900 shadow-sm uppercase tracking-wider">
                  {property.type}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900 mb-1 group-hover:text-[var(--color-gold-600)] transition-colors line-clamp-1">{property.name}</h3>
                    <div className="flex items-center text-stone-500 text-sm">
                      <MapPin className="w-4 h-4 mr-1 text-[var(--color-gold-500)]" /> {property.location}
                    </div>
                  </div>
                  <div className="font-serif text-xl font-bold text-[var(--color-gold-600)] whitespace-nowrap">
                    {property.price}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-stone-600 border-t border-b border-stone-100 py-4 mb-4">
                   <span className="flex items-center"><Building className="w-4 h-4 mr-2" /> {property.area}</span>
                   {property.bedrooms > 0 && <span className="flex items-center"><Activity className="w-4 h-4 mr-2" /> {property.bedrooms} Beds</span>}
                   {property.bathrooms > 0 && <span className="flex items-center"><Activity className="w-4 h-4 mr-2" /> {property.bathrooms} Baths</span>}
                   <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> {property.parking}</span>
                </div>
                
                <div className="mt-auto pt-2">
                  <Link href={`/properties/${property.id}`} className="block w-full text-center py-3 rounded-xl border border-stone-200 text-stone-700 font-medium hover:border-[var(--color-gold-500)] hover:bg-[var(--color-gold-50)] hover:text-[var(--color-gold-700)] transition-colors">
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-medium text-stone-500 font-serif">No properties found matching this filter.</h3>
            <button onClick={() => setFilter('All')} className="mt-4 text-[var(--color-gold-600)] hover:underline font-medium">View all properties</button>
          </div>
        )}
      </div>
    </div>
  );
}
