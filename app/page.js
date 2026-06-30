import SearchFilters from '@/src/components/SearchFilters';
import PropertyCard from '@/src/components/PropertyCard';
import Link from 'next/link';

const mockProperties = [
  {
    id: '1',
    title: 'Modern Luxury Villa with Ocean View',
    price: '$2,450,000',
    type: 'Sale',
    beds: 4,
    baths: 3,
    sqft: 3200,
    location: 'Beverly Hills, CA',
  },
  {
    id: '2',
    title: 'Penthouse Suite — Downtown Skyline',
    price: '$8,500',
    type: 'Rent',
    beds: 3,
    baths: 2,
    sqft: 2100,
    location: 'Los Angeles, CA',
  },
  {
    id: '3',
    title: 'Contemporary Hillside Estate',
    price: '$3,890,000',
    type: 'Sale',
    beds: 5,
    baths: 4,
    sqft: 4500,
    location: 'Hollywood Hills, CA',
  },
  {
    id: '4',
    title: 'Beachfront Villa — Private Access',
    price: '$12,000',
    type: 'Rent',
    beds: 4,
    baths: 3,
    sqft: 2800,
    location: 'Malibu, CA',
  },
  {
    id: '5',
    title: 'Mediterranean-Style Mansion',
    price: '$5,200,000',
    type: 'Sale',
    beds: 6,
    baths: 5,
    sqft: 5800,
    location: 'Santa Monica, CA',
  },
  {
    id: '6',
    title: 'Luxury Condo — Marina View',
    price: '$6,200',
    type: 'Rent',
    beds: 2,
    baths: 2,
    sqft: 1500,
    location: 'Newport Beach, CA',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-dark-950 via-dark-900 to-dark-800 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-amber-500/5" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24 pb-20">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wide uppercase mb-6">
            Premium Real Estate Services
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
            Find Your{' '}
            <span className="text-amber-500">Dream Home</span>
            {' '}with Aurelia
          </h1>
          <p className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            From luxurious estates to modern city apartments — discover
            curated properties that match your lifestyle and vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/25"
            >
              Explore Properties
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-dark-600 text-dark-200 font-semibold hover:border-amber-500 hover:text-amber-500 transition-colors"
            >
              Contact an Agent
            </Link>
          </div>
        </div>
      </section>

      {/* Search Filters — overlaps hero */}
      <section className="relative z-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SearchFilters />
      </section>

      {/* Featured Properties */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
          <div>
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider">
              Featured Listings
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 mt-1">
              Discover Our Picks
            </h2>
          </div>
          <Link
            href="/properties"
            className="mt-4 sm:mt-0 inline-flex items-center text-sm font-semibold text-dark-600 hover:text-amber-600 transition-colors"
          >
            View All Properties
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {mockProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Trust / Stats Section */}
      <section className="bg-dark-50 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
            <div>
              <p className="text-3xl lg:text-4xl font-bold text-amber-500">200+</p>
              <p className="text-dark-500 text-sm font-medium mt-1">Properties Listed</p>
            </div>
            <div>
              <p className="text-3xl lg:text-4xl font-bold text-amber-500">150+</p>
              <p className="text-dark-500 text-sm font-medium mt-1">Happy Clients</p>
            </div>
            <div>
              <p className="text-3xl lg:text-4xl font-bold text-amber-500">98%</p>
              <p className="text-dark-500 text-sm font-medium mt-1">Satisfaction Rate</p>
            </div>
            <div>
              <p className="text-3xl lg:text-4xl font-bold text-amber-500">12+</p>
              <p className="text-dark-500 text-sm font-medium mt-1">Years Experience</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}