"use client";

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { properties } from '@/lib/data';
import { notFound } from 'next/navigation';
import { MapPin, Building, Activity, CheckCircle2, ChevronLeft, Calendar } from 'lucide-react';
import * as motion from 'motion/react-client';
import { EmiCalculator } from '@/components/EmiCalculator';

export default function PropertyDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const property = properties.find(p => p.id === resolvedParams.id);
  
  if (!property) return notFound();

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* Gallery Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-[50vh] md:h-[70vh]">
        <div className="relative h-full">
          <Image 
            src={property.images[0]} 
            alt={property.name} 
            fill 
            className="object-cover" 
            referrerPolicy="no-referrer"
            priority
          />
        </div>
        <div className="hidden md:grid grid-rows-2 gap-2 h-full">
          {property.images.slice(1, 3).map((img, idx) => (
            <div key={idx} className="relative h-full">
              <Image 
                 src={img} 
                 alt={`${property.name} view ${idx + 2}`} 
                 fill 
                 className="object-cover" 
                 referrerPolicy="no-referrer"
              />
            </div>
          ))}
          {property.images.length < 3 && (
             <div className="bg-stone-200 flex items-center justify-center">
                <span className="font-serif text-stone-400">Skyline Crest</span>
             </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/properties" className="inline-flex items-center text-stone-500 hover:text-stone-900 mb-8 transition-colors font-medium text-sm">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Properties
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Details */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[var(--color-gold-50)] text-[var(--color-gold-700)] rounded-full text-xs font-bold uppercase tracking-wider border border-[var(--color-gold-200)]">
                  {property.type}
                </span>
                <span className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-bold uppercase tracking-wider border border-stone-200">
                  {property.furnishing}
                </span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">{property.name}</h1>
              <div className="flex items-center text-stone-500 text-lg">
                <MapPin className="w-5 h-5 mr-2 text-[var(--color-gold-500)]" /> {property.location}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white p-8 rounded-2xl border border-stone-100 shadow-sm">
               <div className="space-y-1 text-center md:text-left">
                  <div className="text-stone-400 text-sm font-medium uppercase tracking-wider">Area</div>
                  <div className="font-bold text-stone-900 text-lg flex items-center justify-center md:justify-start"><Building className="w-4 h-4 mr-2 text-[var(--color-gold-500)]" /> {property.area}</div>
               </div>
               {property.bedrooms > 0 && <div className="space-y-1 text-center md:text-left border-l border-stone-100 md:pl-6">
                  <div className="text-stone-400 text-sm font-medium uppercase tracking-wider">Bedrooms</div>
                  <div className="font-bold text-stone-900 text-lg flex items-center justify-center md:justify-start"><Activity className="w-4 h-4 mr-2 text-[var(--color-gold-500)]" /> {property.bedrooms}</div>
               </div>}
               {property.bathrooms > 0 && <div className="space-y-1 text-center md:text-left border-t md:border-t-0 md:border-l border-stone-100 pt-6 md:pt-0 md:pl-6">
                  <div className="text-stone-400 text-sm font-medium uppercase tracking-wider">Bathrooms</div>
                  <div className="font-bold text-stone-900 text-lg flex items-center justify-center md:justify-start"><Activity className="w-4 h-4 mr-2 text-[var(--color-gold-500)]" /> {property.bathrooms}</div>
               </div>}
               <div className="space-y-1 text-center md:text-left border-t md:border-t-0 border-l border-stone-100 pt-6 md:pt-0 pl-6">
                  <div className="text-stone-400 text-sm font-medium uppercase tracking-wider">Parking</div>
                  <div className="font-bold text-stone-900 text-lg flex items-center justify-center md:justify-start"><MapPin className="w-4 h-4 mr-2 text-[var(--color-gold-500)]" /> {property.parking}</div>
               </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6">Property Description</h2>
              <div className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm">
                <p className="text-stone-600 leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6">Amenities</h2>
              <div className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {property.amenities.map(amenity => (
                    <div key={amenity} className="flex items-center text-stone-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 mr-3 text-[var(--color-gold-500)]" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <EmiCalculator defaultPropertyPrice={property.priceRaw} />
          </div>

          {/* Sidebar / Inquiry Form */}
          <div>
            <div className="sticky top-28 bg-white p-8 rounded-2xl border border-stone-200 shadow-xl">
              <div className="mb-6 pb-6 border-b border-stone-100">
                 <div className="text-stone-500 font-medium uppercase tracking-wider text-sm mb-1">Asking Price</div>
                 <div className="font-serif text-4xl font-bold text-[var(--color-gold-600)]">{property.price}</div>
              </div>

              <h3 className="font-serif text-xl font-bold text-stone-900 mb-6">Interested in this property?</h3>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)] focus:border-transparent transition-all" placeholder="Demo Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Mobile Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)] focus:border-transparent transition-all" placeholder="+91 98XXX XXXXX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Email (Optional)</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)] focus:border-transparent transition-all" placeholder="demo@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                  <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)] focus:border-transparent transition-all" placeholder="I'm interested in this property..."></textarea>
                </div>
                
                <button type="submit" className="w-full py-4 mt-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold text-lg transition-colors flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" /> Schedule Site Visit
                </button>
                <button type="button" className="w-full py-4 mt-2 bg-[var(--color-gold-50)] text-[var(--color-gold-700)] hover:bg-[var(--color-gold-100)] border border-[var(--color-gold-200)] rounded-xl font-bold transition-colors">
                  WhatsApp Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
