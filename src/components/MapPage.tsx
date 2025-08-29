import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Star, Phone, Navigation } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const MapPage: React.FC = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [userLocation, setUserLocation] = useState('Getting your location...');
  const [coordinates, setCoordinates] = useState({ lat: null, lng: null });
  const [locationError, setLocationError] = useState('');

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoordinates({ lat: latitude, lng: longitude });
          
          // Use reverse geocoding to get address (simplified for demo)
          setUserLocation(`Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
          setLocationError('');
        },
        (error) => {
          let errorMessage = 'Location access denied';
          
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'To find restaurants near you, please enable location access in your browser.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information is currently unavailable.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out. Please try again.';
              break;
            default:
              errorMessage = 'Unable to determine your location.';
              break;
          }
          
          // Only log non-permission errors to avoid cluttering console when user denies location
          if (error.code !== error.PERMISSION_DENIED) {
            console.warn('Geolocation warning:', errorMessage, error);
          }
          
          setLocationError(errorMessage);
          setUserLocation('New York City (Default)');
          // Set default coordinates (New York City)
          setCoordinates({ lat: 40.7128, lng: -74.0060 });
        },
        {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 300000 // 5 minutes
        }
      );
    } else {
      setLocationError('Geolocation is not supported by this browser.');
      setUserLocation('New York City (Default)');
      setCoordinates({ lat: 40.7128, lng: -74.0060 });
    }

    // Mock restaurant data with locations
    setRestaurants([
      {
        id: 'rest_1',
        name: 'Spice Palace',
        cuisine: 'Indian',
        rating: 4.8,
        deliveryTime: '25-30 min',
        phone: '+1234567890',
        address: '123 Curry Street, Food District',
        distance: '1.2 km',
        coordinates: { lat: 40.7128, lng: -74.0060 },
        image: 'indian restaurant food'
      },
      {
        id: 'rest_2',
        name: 'Pasta Corner',
        cuisine: 'Italian',
        rating: 4.6,
        deliveryTime: '20-25 min',
        phone: '+1234567891',
        address: '456 Pizza Avenue, Little Italy',
        distance: '0.8 km',
        coordinates: { lat: 40.7589, lng: -73.9851 },
        image: 'italian restaurant pasta'
      },
      {
        id: 'rest_3',
        name: 'Burger Hub',
        cuisine: 'American',
        rating: 4.7,
        deliveryTime: '15-20 min',
        phone: '+1234567892',
        address: '789 Burger Lane, Downtown',
        distance: '2.1 km',
        coordinates: { lat: 40.7614, lng: -73.9776 },
        image: 'burger restaurant american'
      },
      {
        id: 'rest_4',
        name: 'Sushi Zen',
        cuisine: 'Japanese',
        rating: 4.9,
        deliveryTime: '30-35 min',
        phone: '+1234567893',
        address: '321 Sushi Street, Japan Town',
        distance: '1.5 km',
        coordinates: { lat: 40.7505, lng: -73.9934 },
        image: 'japanese sushi restaurant'
      }
    ]);
  }, []);

  const handleGetDirections = (restaurant) => {
    // In a real app, this would open the user's preferred map app
    alert(`Getting directions to ${restaurant.name} at ${restaurant.address}`);
  };

  const requestLocation = () => {
    setUserLocation('Getting your location...');
    setLocationError('');
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoordinates({ lat: latitude, lng: longitude });
          setUserLocation(`Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);
          setLocationError('');
        },
        (error) => {
          let errorMessage = 'Location access denied';
          
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'To find restaurants near you, please enable location access in your browser.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information is currently unavailable.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out. Please try again.';
              break;
            default:
              errorMessage = 'Unable to determine your location.';
              break;
          }
          
          // Only log non-permission errors to avoid cluttering console when user denies location
          if (error.code !== error.PERMISSION_DENIED) {
            console.warn('Geolocation warning:', errorMessage, error);
          }
          
          setLocationError(errorMessage);
          setUserLocation('New York City (Default)');
          setCoordinates({ lat: 40.7128, lng: -74.0060 });
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0 // Force fresh location
        }
      );
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Find <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Restaurants</span> Near You
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Discover great restaurants in your area and get directions to your favorites
          </p>
          
          {/* Location Display */}
          <div className="flex flex-col items-center space-y-3">
            <div className="flex items-center space-x-2 text-gray-600">
              <MapPin className="h-5 w-5 text-orange-600" />
              <span>Your current location: <strong>{userLocation}</strong></span>
            </div>
            
            {locationError && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg flex items-center space-x-3 max-w-md mx-auto">
                <MapPin className="h-4 w-4 text-amber-600 flex-shrink-0" />
                <div className="flex-1 text-sm">
                  <p className="font-medium">Using default location</p>
                  <p className="text-xs text-amber-700 mt-1">{locationError}</p>
                </div>
                <button
                  onClick={requestLocation}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex-shrink-0"
                  title="Enable location access for better recommendations"
                >
                  Enable Location
                </button>
              </div>
            )}
            
            {coordinates.lat && coordinates.lng && (
              <div className="text-xs text-gray-500">
                Coordinates: {coordinates.lat.toFixed(6)}, {coordinates.lng.toFixed(6)}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <Card className="h-96 lg:h-[600px] bg-gray-100 flex items-center justify-center relative overflow-hidden">
              {/* Simulated Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-50 to-green-100">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 400 400">
                    {/* Grid lines to simulate map */}
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Simulated roads */}
                    <path d="M0,100 Q200,120 400,100" stroke="#d1d5db" strokeWidth="8" fill="none" />
                    <path d="M100,0 Q120,200 100,400" stroke="#d1d5db" strokeWidth="6" fill="none" />
                    <path d="M0,200 Q200,180 400,200" stroke="#d1d5db" strokeWidth="6" fill="none" />
                    <path d="M200,0 Q220,200 200,400" stroke="#d1d5db" strokeWidth="8" fill="none" />
                  </svg>
                </div>
              </div>
              
              {/* Restaurant Markers */}
              {restaurants.map((restaurant, index) => (
                <div
                  key={restaurant.id}
                  className={`absolute cursor-pointer transform transition-all duration-200 ${
                    selectedRestaurant?.id === restaurant.id ? 'scale-125 z-10' : 'hover:scale-110'
                  }`}
                  style={{
                    left: `${20 + (index * 15)}%`,
                    top: `${30 + (index * 10)}%`
                  }}
                  onClick={() => setSelectedRestaurant(restaurant)}
                >
                  <div className="bg-orange-500 text-white p-2 rounded-full shadow-lg">
                    <MapPin className="h-6 w-6" />
                  </div>
                  {selectedRestaurant?.id === restaurant.id && (
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white p-3 rounded-lg shadow-lg min-w-48 border">
                      <h4 className="font-semibold text-gray-900">{restaurant.name}</h4>
                      <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm">{restaurant.rating}</span>
                        <span className="text-sm text-gray-400">•</span>
                        <span className="text-sm">{restaurant.distance}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {/* User Location Marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-blue-500 p-3 rounded-full shadow-lg animate-pulse">
                  <Navigation className="h-6 w-6 text-white" />
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-blue-500 text-white px-2 py-1 rounded text-sm">
                  You are here
                </div>
              </div>
            </Card>
            
            <p className="text-center text-gray-500 mt-4 text-sm">
              🗺️ Interactive map showing restaurant locations relative to your position
            </p>
          </div>

          {/* Restaurant List */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Nearby Restaurants</h2>
            
            {restaurants.map((restaurant) => (
              <Card
                key={restaurant.id}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  selectedRestaurant?.id === restaurant.id 
                    ? 'ring-2 ring-orange-500 bg-orange-50' 
                    : 'hover:shadow-lg'
                }`}
                onClick={() => setSelectedRestaurant(restaurant)}
              >
                <div className="flex items-start space-x-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                      alt={restaurant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">{restaurant.name}</h3>
                    <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                    
                    <div className="flex items-center space-x-3 mt-2 text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{restaurant.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{restaurant.distance}</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-gray-500 mt-1 truncate">{restaurant.address}</p>
                    
                    <div className="flex items-center space-x-2 mt-3">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGetDirections(restaurant);
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-xs"
                      >
                        <Navigation className="h-3 w-3 mr-1" />
                        Directions
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = `/restaurants`;
                        }}
                        className="text-xs"
                      >
                        View Menu
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            
            {/* Delivery Info */}
            <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
              <h3 className="font-semibold text-gray-900 mb-2">Delivery Information</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p>• Free delivery on orders above ₹500</p>
                <p>• Average delivery time: 25-30 minutes</p>
                <p>• Delivery fee: ₹40 for orders below ₹500</p>
                <p>• Available 24/7 in most areas</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;