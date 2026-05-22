"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Building } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isHome = pathname === '/';
  
  const navBg = isHome 
    ? (isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm text-stone-900 border-b border-stone-100' : 'bg-transparent text-white')
    : 'bg-white/90 backdrop-blur-md shadow-sm text-stone-900 border-b border-stone-100';

  const logoColor = (isHome && !isScrolled) ? 'text-white' : 'text-stone-900';
  const logoIconColor = (isHome && !isScrolled) ? 'text-white' : 'text-[var(--color-gold-500)]';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <Building className={`w-8 h-8 transition-colors ${logoIconColor}`} />
              <span className={`font-serif text-2xl font-bold tracking-tight transition-colors ${logoColor}`}>
                Skyline Crest
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[var(--color-gold-500)] ${pathname === link.href ? (isHome && !isScrolled ? 'text-white font-bold tracking-wide' : 'text-black font-bold tracking-wide') : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/contact" 
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${(isHome && !isScrolled) ? 'bg-white text-stone-900 hover:bg-stone-100' : 'bg-stone-900 text-white hover:bg-stone-800'}`}
            >
              Schedule Visit
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -mr-2 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white text-stone-900 border-t border-stone-100 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block px-3 py-3 rounded-md text-base font-medium ${pathname === link.href ? 'bg-stone-50 text-[var(--color-gold-600)]' : 'hover:bg-stone-50 hover:text-[var(--color-gold-600)]'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 px-3">
              <Link 
                href="/contact"
                className="w-full flex justify-center px-4 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-stone-900 hover:bg-stone-800"
                onClick={() => setMobileMenuOpen(false)}
              >
                Schedule Visit
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
