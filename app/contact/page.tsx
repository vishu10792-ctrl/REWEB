"use client";

import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { companyDetails } from '@/lib/data';
import * as motion from 'motion/react-client';

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      <div className="bg-stone-950 py-24 px-4 relative overflow-hidden -mt-20">
        <div className="max-w-7xl mx-auto pt-20 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Get In <span className="text-[var(--color-gold-400)] italic">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-stone-300 max-w-2xl mx-auto text-lg md:text-xl font-light"
          >
            Schedule a site visit, request a brochure, or speak with our property advisors.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            <div>
              <h2 className="font-serif text-3xl font-bold text-stone-900 mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold-50)] text-[var(--color-gold-600)] flex items-center justify-center mr-6 flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 mb-2">Head Office</h3>
                    <p className="text-stone-600 leading-relaxed max-w-xs">{companyDetails.offices.head}</p>
                    <div className="mt-4 font-semibold text-stone-900 text-sm">Branches: {companyDetails.offices.branches.join(', ')}</div>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold-50)] text-[var(--color-gold-600)] flex items-center justify-center mr-6 flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 mb-2">Phone & WhatsApp</h3>
                    <a href={`tel:${companyDetails.contact.mobile}`} className="text-stone-600 hover:text-[var(--color-gold-600)] block mb-1">{companyDetails.contact.mobile}</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold-50)] text-[var(--color-gold-600)] flex items-center justify-center mr-6 flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900 mb-2">Email Address</h3>
                    <a href={`mailto:${companyDetails.contact.email}`} className="text-stone-600 hover:text-[var(--color-gold-600)] block">{companyDetails.contact.email}</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6">Business Hours</h2>
              <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
                 <ul className="space-y-4">
                   {companyDetails.hours.map((schedule, idx) => (
                     <li key={idx} className="flex justify-between items-center text-stone-600">
                       <span className="flex items-center"><Clock className="w-4 h-4 mr-3 text-stone-400" /> {schedule.day}</span>
                       <span className="font-medium text-stone-900">{schedule.timing}</span>
                     </li>
                   ))}
                 </ul>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-stone-200 shadow-xl">
              <h2 className="font-serif text-3xl font-bold text-stone-900 mb-2">Send an Inquiry</h2>
              <p className="text-stone-500 mb-8">Fill out the form below and our advisors will get back to you within 24 hours.</p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Full Name *</label>
                    <input type="text" className="w-full px-5 py-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] bg-stone-50/50" placeholder="Demo Name" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Mobile Number *</label>
                    <input type="tel" className="w-full px-5 py-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] bg-stone-50/50" placeholder="+91 98XXX XXXXX" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                    <input type="email" className="w-full px-5 py-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] bg-stone-50/50" placeholder="demo@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Interest Type</label>
                    <select className="w-full px-5 py-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] bg-stone-50/50 appearance-none">
                       <option>Site Visit</option>
                       <option>Virtual Tour</option>
                       <option>Brochure Request</option>
                       <option>General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">City Preference</label>
                  <select className="w-full px-5 py-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] bg-stone-50/50 appearance-none">
                     <option value="">Select City</option>
                     <option value="Pune">Pune</option>
                     <option value="Mumbai">Mumbai</option>
                     <option value="Bangalore">Bangalore</option>
                     <option value="Goa">Goa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                  <textarea rows={4} className="w-full px-5 py-3.5 rounded-xl border border-stone-200 focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] bg-stone-50/50" placeholder="Tell us what you are looking for..."></textarea>
                </div>
                
                <button type="submit" className="w-full py-4 bg-[var(--color-gold-600)] hover:bg-[var(--color-gold-500)] text-white rounded-xl font-bold text-lg transition-colors flex items-center justify-center shadow-lg shadow-[var(--color-gold-500)]/20">
                  <Send className="w-5 h-5 mr-2" /> Send Message
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
