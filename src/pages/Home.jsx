import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import CarSearch from '../components/CarSearch';
import FeaturedCars from '../components/FeaturedCars';
import Footer from '../components/Footer';

const Home = () => {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Uncomment when backend is ready
    // const fetchFeaturedCars = async () => {
    //   try {
    //     const response = await fetch('/api/cars?featured=true');
    //     const data = await response.json();
    //     setFeaturedCars(data);
    //   } catch (error) {
    //     console.error('Error fetching featured cars:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchFeaturedCars();

    // Mock data for development
    setTimeout(() => {
      const mockFeaturedCars = [
        {
          id: 1,
          name: 'Tesla Model S',
          image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400',
          price: 120,
          rating: 4.8,
          features: ['Electric', 'Autopilot', 'Premium Interior']
        },
        {
          id: 2,
          name: 'BMW X5',
          image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400',
          price: 95,
          rating: 4.6,
          features: ['AWD', 'Luxury', 'Spacious']
        },
        {
          id: 3,
          name: 'Mercedes C-Class',
          image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400',
          price: 85,
          rating: 4.7,
          features: ['Comfort', 'Premium', 'Efficient']
        }
      ];
      setFeaturedCars(mockFeaturedCars);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <HeroBanner />
        <CarSearch />
        <FeaturedCars cars={featuredCars} loading={loading} />
      </main>
      <Footer />
    </div>
  );
};

export default Home;