import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Fuel, Settings, Heart, ArrowRight } from 'lucide-react';

const FeaturedCars = ({ cars = [], loading = false }) => {
  const CarCardSkeleton = () => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-200"></div>
      <div className="p-6 space-y-4">
        <div className="h-6 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="flex justify-between">
          <div className="h-8 bg-gray-200 rounded w-20"></div>
          <div className="h-10 bg-gray-200 rounded w-24"></div>
        </div>
      </div>
    </div>
  );

  const CarCard = ({ car }) => {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-48 object-cover"
          />
          <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
          </button>
          <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Car Name and Rating */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">{car.name}</h3>
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm font-medium text-gray-700">
                  {car.rating}
                </span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-600">124 reviews</span>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-2">
            {car.features?.slice(0, 3).map((feature, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Car Specs */}
          <div className="grid grid-cols-3 gap-4 py-3 border-t border-gray-100">
            <div className="flex flex-col items-center">
              <Users className="h-5 w-5 text-gray-500 mb-1" />
              <span className="text-sm text-gray-600">5 Seats</span>
            </div>
            <div className="flex flex-col items-center">
              <Settings className="h-5 w-5 text-gray-500 mb-1" />
              <span className="text-sm text-gray-600">Auto</span>
            </div>
            <div className="flex flex-col items-center">
              <Fuel className="h-5 w-5 text-gray-500 mb-1" />
              <span className="text-sm text-gray-600">Petrol</span>
            </div>
          </div>

          {/* Price and Book Button */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-blue-600">${car.price}</span>
              <span className="text-gray-600">/day</span>
            </div>
            <Link
              to={`/cars/${car.id}`}
              className="inline-flex items-center px-6 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Book Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Cars</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of premium vehicles, perfect for any occasion
          </p>
        </div>

        {/* Cars Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CarCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <Link
                to="/cars"
                className="inline-flex items-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl border-2 border-blue-600 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
              >
                View All Cars
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && cars.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <Settings className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No Featured Cars Available
              </h3>
              <p className="text-gray-600 mb-6">
                We're updating our featured car selection. Please check back soon!
              </p>
              <Link
                to="/cars"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
              >
                Browse All Cars
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCars;