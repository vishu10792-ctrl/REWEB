"use client";

import Image from 'next/image';
import Link from 'next/link';
import * as motion from 'motion/react-client';
import { Search, MapPin, Building, Activity, Star, Quote, ChevronRight, MessageCircle } from 'lucide-react';
import { properties, companyDetails } from '@/lib/data';

export default function Home() {
  const featuredProperties = properties.slice(0, 3);
  
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-screen w-full -mt-20 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.openai.com/static-rsc-4/RT21WzvFYniaPRwYmdzpCOEugO95wbFOdjyI0t9u6fXxFm4-7r7c_qCfN1XsnCbXyl-Zay9nBArggDvNV5GgGugkfkixbIu4nJt2epP3GdIW2zKminTpxesExycsO4oKCeUZ3orb69uXyEoaYZfMZPYKz0cICgKXcvJP2eFgAUfWlFBSUPo9hRVWpTxRR6q2?purpose=fullsize" 
            alt="Luxury Property Background"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-stone-900/60" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-6 mt-16 md:mt-0">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-snug md:leading-tight"
          >
            Finding Spaces That <br className="hidden md:block"/> <span className="text-[var(--color-gold-500)] italic pl-2 md:pl-0">Feel Like Home</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-stone-200 mt-6 max-w-2xl mx-auto font-light"
          >
            Discover premium luxury apartments, villas, and commercial properties across India's most prestigious locations.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 bg-white/10 backdrop-blur-md p-4 flex flex-col md:flex-row items-center gap-4 max-w-4xl mx-auto border border-white/20 shadow-2xl rounded-2xl md:rounded-full"
          >
            <div className="flex-1 w-full bg-white rounded-xl md:rounded-full flex items-center px-6 py-3 hover:ring-2 ring-[var(--color-gold-500)] transition-all">
              <Search className="w-5 h-5 text-stone-400 mr-3 flex-shrink-0" />
              <input type="text" placeholder="Location, Property Type, or Keyword" className="w-full bg-transparent focus:outline-none text-stone-900 py-1" />
            </div>
            <button className="w-full md:w-auto px-10 py-4 bg-[var(--color-gold-600)] hover:bg-[var(--color-gold-500)] text-white rounded-xl md:rounded-full font-medium transition-colors flex items-center justify-center whitespace-nowrap shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              Search Properties
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[var(--color-gold-600)] font-semibold uppercase tracking-wider text-sm mb-2 block">Exclusive listings</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900">Featured Properties</h2>
            </div>
            <Link href="/properties" className="group flex items-center text-stone-600 hover:text-[var(--color-gold-600)] font-medium transition-colors">
              View All Properties <ChevronRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, idx) => (
              <motion.div 
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image 
                    src={property.images[0]} 
                    alt={property.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-stone-900 shadow-sm uppercase tracking-wider">
                    {property.type}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div className="bg-stone-900/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                       <span className="font-serif text-xl font-bold text-white block">{property.price}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mb-2 group-hover:text-[var(--color-gold-600)] transition-colors">{property.name}</h3>
                  <div className="flex items-center text-stone-500 text-sm mb-6">
                    <MapPin className="w-4 h-4 mr-1.5 text-[var(--color-gold-500)]" /> {property.location}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-stone-600 border-t border-b border-stone-100 py-5 mb-5">
                     <span className="flex items-center"><Building className="w-4 h-4 mr-2 text-stone-400" /> {property.area}</span>
                     {property.bedrooms > 0 && <span className="flex items-center"><Activity className="w-4 h-4 mr-2 text-stone-400" /> {property.bedrooms} Beds</span>}
                     {property.bathrooms > 0 && <span className="flex items-center opacity-70"><Activity className="w-4 h-4 mr-2" /> {property.bathrooms} Baths</span>}
                     <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-stone-400" /> {property.parking}</span>
                  </div>
                  
                  <div className="mt-auto pt-2">
                    <Link href={`/properties/${property.id}`} className="block w-full text-center py-3.5 rounded-xl border border-stone-200 text-stone-900 font-medium hover:border-[var(--color-gold-500)] hover:bg-[var(--color-gold-50)] hover:text-[var(--color-gold-700)] transition-colors group/btn">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-stone-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.openai.com/static-rsc-4/RT21WzvFYniaPRwYmdzpCOEugO95wbFOdjyI0t9u6fXxFm4-7r7c_qCfN1XsnCbXyl-Zay9nBArggDvNV5GgGugkfkixbIu4nJt2epP3GdIW2zKminTpxesExycsO4oKCeUZ3orb69uXyEoaYZfMZPYKz0cICgKXcvJP2eFgAUfWlFBSUPo9hRVWpTxRR6q2?purpose=fullsize')] opacity-10 mix-blend-overlay object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            {companyDetails.stats.map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 relative group"
              >
                <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl group-hover:bg-white/10 transition-colors" />
                <div className="relative z-10">
                  <div className="font-serif text-5xl md:text-6xl font-bold text-[var(--color-gold-400)] mb-4">{stat.value}</div>
                  <div className="text-stone-300 font-medium uppercase tracking-widest text-xs">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[var(--color-gold-600)] font-semibold uppercase tracking-wider text-sm mb-2 block">Client Stories</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900">What Our Clients Say</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyDetails.testimonials.map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-stone-100 relative group hover:-translate-y-2 transition-transform duration-300"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 text-stone-50 rotate-180 transition-colors group-hover:text-stone-100" />
                <div className="flex text-[var(--color-gold-400)] mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 text-lg mb-8 italic relative z-10 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-serif font-bold text-stone-500">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">{testimonial.author}</div>
                    <div className="text-xs text-stone-500 font-medium uppercase tracking-wider">Verified Buyer</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
