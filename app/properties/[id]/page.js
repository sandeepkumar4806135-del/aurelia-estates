'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Mock property data — in production this would come from Supabase
const mockProperty = {
  id: '1',
  title: 'Modern Luxury Villa with Ocean View',
  price: '$2,450,000',
  type: 'For Sale',
  beds: 4,
  baths: 3,
  sqft: 3200,
  location: 'Beverly Hills, CA',
  description:
    'Perched atop the prestigious Beverly Hills slopes, this stunning modern villa offers panoramic ocean views, floor-to-ceiling windows, and impeccable craftsmanship throughout. The open-concept living area features a chef\'s kitchen with marble countertops, a private infinity pool, and lush landscaped gardens.',
  features: [
    'Panoramic Ocean Views',
    'Chef\'s Kitchen with Marble Countertops',
    'Infinity Pool & Spa',
    'Smart Home Automation',
    'Wine Cellar',
    'Home Theater',
    'Private Elevator',
    '4-Car Garage',
  ],
  agent: {
    name: 'Sarah Mitchell',
    title: 'Senior Real Estate Agent',
    phone: '+1 (555) 234-5678',
    email: 'sarah@aureliaestates.com',
    image: null,
  },
  images: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
  ],
};

export default function PropertyDetailPage() {
  const params = useParams();
  const { id } = params;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // In a real app, fetch property by id from Supabase
  const property = mockProperty;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId: id,
          ...formData,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', preferredDate: '', message: '' });
      }
    } catch (err) {
      console.error('Booking submission failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-dark-400">
          <Link href="/" className="hover:text-amber-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/" className="hover:text-amber-600 transition-colors">
            Properties
          </Link>
          <span>/</span>
          <span className="text-dark-700 font-medium">{property.title}</span>
        </nav>
      </div>

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 h-72 sm:h-96 lg:h-[500px] rounded-xl overflow-hidden bg-dark-100">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${property.images[0]})` }}
            />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {property.images.slice(1).map((img, i) => (
              <div
                key={i}
                className="h-36 sm:h-44 lg:h-[238px] rounded-xl overflow-hidden bg-dark-100"
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${img})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left — Property Details */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-semibold">
                {property.type}
              </span>
              <span className="text-dark-400 text-sm">{property.location}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-dark-900 mb-2">
              {property.title}
            </h1>

            <p className="text-2xl font-bold text-amber-600 mb-6">
              {property.price}
            </p>

            <div className="flex flex-wrap items-center gap-6 pb-6 mb-6 border-b border-dark-200 text-dark-500">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="font-medium">{property.beds} Beds</span>
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">{property.baths} Baths</span>
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <span className="font-medium">{property.sqft.toLocaleString()} sqft</span>
              </span>
            </div>

            <h2 className="text-xl font-semibold text-dark-900 mb-3">Description</h2>
            <p className="text-dark-600 leading-relaxed mb-8">{property.description}</p>

            <h2 className="text-xl font-semibold text-dark-900 mb-4">Key Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {property.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-dark-600">
                  <svg className="w-4 h-4 shrink-0 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Agent & Booking */}
          <div className="lg:col-span-1">
            {/* Agent Card */}
            <div className="bg-white rounded-xl border border-dark-200 p-6 mb-6 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-200 to-amber-500 flex items-center justify-center text-white font-bold text-lg">
                  {property.agent.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-dark-900">{property.agent.name}</h3>
                  <p className="text-dark-400 text-sm">{property.agent.title}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-dark-600">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{property.agent.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{property.agent.email}</span>
                </div>
              </div>
            </div>

            {/* Book a Visit Form */}
            <div className="bg-white rounded-xl border border-dark-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-dark-900 mb-4">Book a Visit</h3>

              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-semibold text-dark-900">Request Sent!</p>
                  <p className="text-dark-500 text-sm mt-1">We'll confirm your visit shortly.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-sm text-amber-600 hover:text-amber-700 font-medium"
                  >
                    Book Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="preferredDate" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1">
                      Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                      placeholder="Any specific questions..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-5 py-3 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Submitting...' : 'Book a Visit'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}