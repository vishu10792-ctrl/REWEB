"use client";

import Image from 'next/image';
import { companyDetails } from '@/lib/data';
import * as motion from 'motion/react-client';
import { CheckCircle2, TrendingUp, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <div className="bg-stone-950 py-24 px-4 relative overflow-hidden -mt-20">
        <div className="absolute inset-0 bg-[url('https://images.openai.com/static-rsc-4/RT21WzvFYniaPRwYmdzpCOEugO95wbFOdjyI0t9u6fXxFm4-7r7c_qCfN1XsnCbXyl-Zay9nBArggDvNV5GgGugkfkixbIu4nJt2epP3GdIW2zKminTpxesExycsO4oKCeUZ3orb69uXyEoaYZfMZPYKz0cICgKXcvJP2eFgAUfWlFBSUPo9hRVWpTxRR6q2?purpose=fullsize')] opacity-20 mix-blend-overlay object-cover" />
        <div className="max-w-7xl mx-auto pt-20 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Our <span className="text-[var(--color-gold-400)] italic">Story</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-stone-300 max-w-2xl mx-auto text-lg md:text-xl font-light"
          >
            Building a legacy of trust and excellence in the luxury real estate market since inception.
          </motion.p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://images.openai.com/static-rsc-4/9E2gFagDJevr-c7AqxBPHnBPkvYjf5T3SllC9Z9AtZfgxPb_KISRlYp8k0HegwMqb1aVZlaiqtgkuK08U6F1tH-Ib3QPA0_qjKdWjbbcpw37SyneI7Pp7GAhUJyCYC24bbTbQNWENAoRLSbcsAEEt2c9Enq3cFoONTrDINd0t764zIa1o23MnC5FHrccEkY7?purpose=fullsize"
                  alt="Corporate Office"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl hidden md:block border border-stone-100">
                 <div className="font-serif text-6xl font-bold text-[var(--color-gold-500)] mb-2">12+</div>
                 <div className="text-stone-600 font-medium uppercase tracking-wider text-sm">Years of Excellence</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <span className="text-[var(--color-gold-600)] font-semibold uppercase tracking-wider text-sm mb-4 block">About Skyline Crest</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-6 leading-tight">Redefining Luxury Real Estate Experiences.</h2>
                <p className="text-stone-600 text-lg leading-relaxed mb-6">
                  {companyDetails.description}
                </p>
                <p className="text-stone-600 text-lg leading-relaxed">
                  We believe that a property is more than just walls and a roof; it's a foundation for memories, a symbol of achievement, and a cornerstone for future generations. Unmatched transparency, verified documentation, and personalized virtual tours set us apart in a crowded market.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-stone-200">
                {[
                  { title: 'Verified Properties', icon: CheckCircle2 },
                  { title: 'High ROI Investments', icon: TrendingUp },
                  { title: 'Expert Consultants', icon: Users },
                  { title: 'Award-Winning Service', icon: Award },
                ].map(({title, icon: Icon}) => (
                  <div key={title} className="flex items-center">
                     <div className="w-12 h-12 rounded-full bg-[var(--color-gold-50)] flex items-center justify-center mr-4">
                       <Icon className="w-6 h-6 text-[var(--color-gold-600)]" />
                     </div>
                     <span className="font-bold text-stone-900">{title}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[var(--color-gold-600)] font-semibold uppercase tracking-wider text-sm mb-2 block">Our Experts</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900">Leadership Team</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {companyDetails.team.map((member, idx) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden mb-6 bg-stone-100">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="text-center">
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mb-1">{member.name}</h3>
                  <div className="text-[var(--color-gold-600)] font-medium uppercase tracking-wider text-sm mb-3">{member.role}</div>
                  <div className="text-stone-500 text-sm">{member.specialty} • {member.experience}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
