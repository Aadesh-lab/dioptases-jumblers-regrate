import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock } from 'lucide-react';

const CarSearch = () => {
  const [searchData, setSearchData] = useState({
    location: '',
    pickupDate: '',
    pickupTime: '',
    returnDate: '',
    returnTime: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!searchData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    if (!searchData.pickupDate) {
      newErrors.pickupDate = 'Pickup date is required';
    }
    if (!searchData.returnDate) {
      newErrors.returnDate = 'Return date is required';
    } else if (new Date(searchData.returnDate) <= new Date(searchData.pickupDate)) {
      newErrors.returnDate = 'Return date must be after pickup date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // TODO: Uncomment when backend is ready
      // const searchCars = async () => {
      //   try {
      //     const response = await fetch('/api/cars/search', {
      //       method: 'POST',
      //       headers: { 'Content-Type': 'application/json' },
      //       body: JSON.stringify(searchData)
      //     });
      //     const results = await response.json();
      //     // Handle search results
      //   } catch (error) {
      //     console.error('Search error:', error);
      //   }
      // };
      // searchCars();

      // Mock search functionality
      console.log('Searching for cars with:', searchData);
      alert('Search functionality will be implemented with backend integration!');
    }
  };

  return (
    <section className="bg-white py-12 -mt-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Find Your Perfect Car</h2>
            <p className="text-gray-600">Search from thousands of available cars</p>
          </div>

          <form onSubmit={handleSearch} className="space-y-6">
            {/* Location */}
            <div className="grid lg:grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <MapPin className="h-4 w-4" />
                  Pickup Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={searchData.location}
                  onChange={handleInputChange}
                  placeholder="Enter city or address"
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                    errors.location ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.location && (
                  <p className="text-red-500 text-sm">{errors.location}</p>
                )}
              </div>
            </div>

            {/* Date and Time Selection */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Pickup Date & Time */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <Calendar className="h-5 w-5" />
                  Pickup
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Date</label>
                    <input
                      type="date"
                      name="pickupDate"
                      value={searchData.pickupDate}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full px-3 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors.pickupDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.pickupDate && (
                      <p className="text-red-500 text-xs">{errors.pickupDate}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Time</label>
                    <input
                      type="time"
                      name="pickupTime"
                      value={searchData.pickupTime}
                      onChange={handleInputChange}
                      className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Return Date & Time */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <Clock className="h-5 w-5" />
                  Return
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Date</label>
                    <input
                      type="date"
                      name="returnDate"
                      value={searchData.returnDate}
                      onChange={handleInputChange}
                      min={searchData.pickupDate || new Date().toISOString().split('T')[0]}
                      className={`w-full px-3 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors.returnDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.returnDate && (
                      <p className="text-red-500 text-xs">{errors.returnDate}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Time</label>
                    <input
                      type="time"
                      name="returnTime"
                      value={searchData.returnTime}
                      onChange={handleInputChange}
                      className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <div className="text-center pt-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-12 py-4 bg-blue-600 text-white font-bold text-lg rounded-xl hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all transform hover:scale-105 shadow-lg"
              >
                <Search className="mr-2 h-5 w-5" />
                Search Cars
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CarSearch;