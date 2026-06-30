'use client';

import { useState } from 'react';
import DashboardSidebar from '@/src/components/DashboardSidebar';

export default function AddPropertyPage() {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    type: 'Sale',
    beds: '',
    baths: '',
    sqft: '',
    location: '',
    description: '',
    features: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // In production, upload image to Supabase Storage first,
    // then insert property record into Supabase DB.
    //
    // const { data: imageData, error: imageError } = await supabase.storage
    //   .from('property-images')
    //   .upload(`public/${imageFile.name}`, imageFile);
    //
    // const { error } = await supabase.from('properties').insert([{
    //   title, price, type, beds, baths, sqft, location, description,
    //   features: features.split(',').map(f => f.trim()),
    //   image_url: imageData?.path,
    // }]);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log('Property submitted:', formData);
    setSuccess(true);
    setFormData({
      title: '',
      price: '',
      type: 'Sale',
      beds: '',
      baths: '',
      sqft: '',
      location: '',
      description: '',
      features: '',
    });
    setSubmitting(false);
  };

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-dark-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="flex gap-8">
          <DashboardSidebar />

          <div className="flex-1 min-w-0">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-dark-900">Add Property</h1>
              <p className="text-dark-500 mt-1">
                Fill in the details below to list a new property on the platform.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-dark-200 shadow-sm p-6 sm:p-8">
              {success ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-dark-900 mb-2">Property Added Successfully!</h2>
                  <p className="text-dark-500 mb-6">Your property has been listed on the platform.</p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors"
                  >
                    Add Another Property
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="sm:col-span-2">
                      <label htmlFor="title" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                        Property Title
                      </label>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="e.g., Modern Luxury Villa with Ocean View"
                      />
                    </div>

                    {/* Price */}
                    <div>
                      <label htmlFor="price" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                        Price
                      </label>
                      <input
                        type="text"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="$2,450,000"
                      />
                    </div>

                    {/* Type */}
                    <div>
                      <label htmlFor="type" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                        Property Type
                      </label>
                      <select
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 rounded-lg border border-dark-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      >
                        <option value="Sale">For Sale</option>
                        <option value="Rent">For Rent</option>
                      </select>
                    </div>

                    {/* Beds */}
                    <div>
                      <label htmlFor="beds" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                        Bedrooms
                      </label>
                      <input
                        type="number"
                        id="beds"
                        name="beds"
                        value={formData.beds}
                        onChange={handleChange}
                        required
                        min="0"
                        className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="4"
                      />
                    </div>

                    {/* Baths */}
                    <div>
                      <label htmlFor="baths" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                        Bathrooms
                      </label>
                      <input
                        type="number"
                        id="baths"
                        name="baths"
                        value={formData.baths}
                        onChange={handleChange}
                        required
                        min="0"
                        className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="3"
                      />
                    </div>

                    {/* Sqft */}
                    <div>
                      <label htmlFor="sqft" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                        Square Feet
                      </label>
                      <input
                        type="number"
                        id="sqft"
                        name="sqft"
                        value={formData.sqft}
                        onChange={handleChange}
                        required
                        min="0"
                        className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="3200"
                      />
                    </div>

                    {/* Location */}
                    <div className="sm:col-span-2">
                      <label htmlFor="location" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                        Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Beverly Hills, CA"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="description" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                      placeholder="Describe the property in detail..."
                    />
                  </div>

                  {/* Features */}
                  <div>
                    <label htmlFor="features" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                      Features (comma-separated)
                    </label>
                    <input
                      type="text"
                      id="features"
                      name="features"
                      value={formData.features}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="Ocean View, Infinity Pool, Smart Home"
                    />
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
                      Property Images
                    </label>
                    <div className="border-2 border-dashed border-dark-200 rounded-lg p-6 text-center hover:border-amber-400 transition-colors cursor-pointer">
                      <svg className="w-8 h-8 mx-auto text-dark-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-sm text-dark-500">
                        <span className="font-semibold text-amber-600">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-dark-400 mt-1">PNG, JPG up to 10MB</p>
                      <input type="file" className="hidden" accept="image/*" multiple />
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="flex items-center gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? 'Publishing...' : 'Publish Property'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          title: '', price: '', type: 'Sale', beds: '', baths: '', sqft: '',
                          location: '', description: '', features: '',
                        })
                      }
                      className="px-6 py-2.5 rounded-lg border border-dark-200 text-dark-600 font-semibold hover:bg-dark-50 transition-colors"
                    >
                      Clear Form
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}