'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-dark-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span
              className={`text-xl font-semibold tracking-tight ${
                scrolled ? 'text-dark-900' : 'text-white'
              }`}
            >
              Aurelia <span className="text-amber-500">Estates</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-amber-500 ${
                scrolled ? 'text-dark-600' : 'text-white/90'
              }`}
            >
              Home
            </Link>
            <Link
              href="/properties"
              className={`text-sm font-medium transition-colors hover:text-amber-500 ${
                scrolled ? 'text-dark-600' : 'text-white/90'
              }`}
            >
              Properties
            </Link>
            <Link
              href="/dashboard"
              className={`text-sm font-medium transition-colors hover:text-amber-500 ${
                scrolled ? 'text-dark-600' : 'text-white/90'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors shadow-sm"
            >
              Contact Agent
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-dark-900' : 'text-white'
            }`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-dark-200 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" className="block px-3 py-2 text-dark-700 font-medium rounded-lg hover:bg-dark-100" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link href="/properties" className="block px-3 py-2 text-dark-700 font-medium rounded-lg hover:bg-dark-100" onClick={() => setMobileOpen(false)}>
              Properties
            </Link>
            <Link href="/dashboard" className="block px-3 py-2 text-dark-700 font-medium rounded-lg hover:bg-dark-100" onClick={() => setMobileOpen(false)}>
              Dashboard
            </Link>
            <Link href="/" className="block px-3 py-2 text-center bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600" onClick={() => setMobileOpen(false)}>
              Contact Agent
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}