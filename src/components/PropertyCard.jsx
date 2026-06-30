import Link from 'next/link';

export default function PropertyCard({ property }) {
  const {
    id = '1',
    title = 'Modern Luxury Villa',
    price = '$2,450,000',
    type = 'For Sale',
    beds = 4,
    baths = 3,
    sqft = 3200,
    location = 'Beverly Hills, CA',
    image = '/property-placeholder.jpg',
  } = property || {};

  const isRent = type?.toLowerCase() === 'rent';

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-dark-200 transition-all duration-300">
      {/* Image Container */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-dark-100">
        {/* Placeholder gradient when no image */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-amber-50 to-dark-200" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-16 h-16 text-dark-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>

        {/* Badge */}
        <span
          className={`absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
            isRent
              ? 'bg-emerald-500 text-white'
              : 'bg-amber-500 text-white'
          }`}
        >
          {isRent ? 'For Rent' : 'For Sale'}
        </span>

        {/* Favorite */}
        <button className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors">
          <svg className="w-4 h-4 text-dark-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-dark-400 font-medium">{location}</span>
        </div>

        <h3 className="text-lg font-semibold text-dark-900 mb-1 group-hover:text-amber-600 transition-colors">
          {title}
        </h3>

        <p className="text-xl font-bold text-amber-600 mb-4">
          {isRent ? `${price}/mo` : price}
        </p>

        <div className="flex items-center gap-4 pb-4 mb-4 border-b border-dark-100 text-sm text-dark-500">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>{beds} Beds</span>
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{baths} Baths</span>
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            <span>{sqft.toLocaleString()} sqft</span>
          </span>
        </div>

        <Link
          href={`/properties/${id}`}
          className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-lg border border-dark-200 text-dark-700 text-sm font-semibold hover:bg-dark-50 hover:border-amber-500 hover:text-amber-600 transition-all"
        >
          View Details
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}