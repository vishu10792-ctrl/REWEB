import Link from 'next/link';
import { Building, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { companyDetails } from '@/lib/data';

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 py-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Building className="w-8 h-8 text-[var(--color-gold-500)]" />
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Skyline Crest
              </span>
            </Link>
            <p className="text-sm text-stone-400 max-w-xs">
              {companyDetails.tagline} {companyDetails.description.split('.')[0]}.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href={companyDetails.contact.social.instagram} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-[var(--color-gold-400)] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={companyDetails.contact.social.facebook} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-[var(--color-gold-400)] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[{name: 'Home', path: '/'}, {name: 'Properties', path: '/properties'}, {name: 'About Us', path: '/about'}, {name: 'Contact', path: '/contact'}].map(link => (
                <li key={link.name}>
                  <Link href={link.path} className="text-sm hover:text-[var(--color-gold-400)] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-[var(--color-gold-500)] flex-shrink-0" />
                <span className="text-stone-400">{companyDetails.offices.head}</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-[var(--color-gold-500)] flex-shrink-0" />
                <a href={`tel:${companyDetails.contact.mobile}`} className="text-stone-400 hover:text-white transition-colors">{companyDetails.contact.mobile}</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-[var(--color-gold-500)] flex-shrink-0" />
                <a href={`mailto:${companyDetails.contact.email}`} className="text-stone-400 hover:text-white transition-colors">{companyDetails.contact.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-sm text-stone-400 mb-4">Subscribe to receive updates on premium properties.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-2.5 bg-stone-900 border border-stone-800 text-white rounded-md focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] transition-all"
                required
              />
              <button 
                type="submit" 
                className="w-full px-4 py-2.5 bg-[var(--color-gold-600)] text-white hover:bg-[var(--color-gold-500)] rounded-md font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-stone-800 text-center text-sm text-stone-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Skyline Crest Realty. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
