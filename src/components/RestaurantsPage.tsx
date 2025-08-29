import React, { useState, useEffect } from 'react';
import { Star, Clock, MapPin, Phone, Search, Filter } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface RestaurantsPageProps {
  onOrderClick: (item: any) => void;
}

const RestaurantsPage: React.FC<RestaurantsPageProps> = ({ onOrderClick }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [isLoading, setIsLoading] = useState(true);

  const cuisines = ['All', 'American', 'Italian', 'Mexican', 'Coffee & Beverages', 'Indian', 'Japanese', 'Chinese'];

  // Real restaurant data with actual brands and websites
  const realRestaurants = [
    {
      id: 'burger_king',
      name: 'Burger King',
      cuisine: 'American',
      rating: 4.2,
      deliveryTime: '15-25 min',
      image: 'https://images.unsplash.com/photo-1610970878459-a0e464d7592b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBraW5nJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NTYzODI0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      address: 'Multiple locations',
      phone: '1-866-394-2493',
      website: 'https://www.bk.com',
      description: 'Home of the Whopper'
    },
    {
      id: 'dominos',
      name: "Domino's Pizza",
      cuisine: 'Italian',
      rating: 4.1,
      deliveryTime: '20-30 min',
      image: 'https://images.unsplash.com/photo-1663316096144-245765748264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb21pbm9zJTIwcGl6emElMjByZXN0YXVyYW50fGVufDF8fHx8MTc1NjM4MjQ4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      address: 'Multiple locations',
      phone: '1-800-DOMINOS',
      website: 'https://www.dominos.com',
      description: 'Oh yes we did!'
    },
    {
      id: 'mcdonalds',
      name: "McDonald's",
      cuisine: 'American',
      rating: 4.0,
      deliveryTime: '10-20 min',
      image: 'https://images.unsplash.com/photo-1647527445337-776d3983653c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtY2RvbmFsZHMlMjByZXN0YXVyYW50fGVufDF8fHx8MTc1NjM4MjQ5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      address: 'Multiple locations',
      phone: '1-800-244-6227',
      website: 'https://www.mcdonalds.com',
      description: "I'm lovin' it"
    },
    {
      id: 'kfc',
      name: 'KFC',
      cuisine: 'American',
      rating: 4.3,
      deliveryTime: '15-25 min',
      image: 'https://images.unsplash.com/photo-1703642227315-a768d3271193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZmMlMjByZXN0YXVyYW50JTIwY2hpY2tlbnxlbnwxfHx8fDE3NTYzODI0OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      address: 'Multiple locations',
      phone: '1-800-CALL-KFC',
      website: 'https://www.kfc.com',
      description: "It's finger lickin' good"
    },
    {
      id: 'pizza_hut',
      name: 'Pizza Hut',
      cuisine: 'Italian',
      rating: 4.1,
      deliveryTime: '25-35 min',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      address: 'Multiple locations',
      phone: '1-800-PIZZAHUT',
      website: 'https://www.pizzahut.com',
      description: 'No one outpizzas the Hut'
    },
    {
      id: 'subway',
      name: 'Subway',
      cuisine: 'American',
      rating: 4.0,
      deliveryTime: '10-20 min',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      address: 'Multiple locations',
      phone: '1-800-888-4848',
      website: 'https://www.subway.com',
      description: 'Eat fresh'
    },
    {
      id: 'taco_bell',
      name: 'Taco Bell',
      cuisine: 'Mexican',
      rating: 3.9,
      deliveryTime: '15-25 min',
      image: 'https://images.unsplash.com/photo-1565299585323-38174c4a6706?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      address: 'Multiple locations',
      phone: '1-800-TACO-BELL',
      website: 'https://www.tacobell.com',
      description: 'Live más'
    },
    {
      id: 'starbucks',
      name: 'Starbucks',
      cuisine: 'Coffee & Beverages',
      rating: 4.4,
      deliveryTime: '5-15 min',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      address: 'Multiple locations',
      phone: '1-800-STARBUC',
      website: 'https://www.starbucks.com',
      description: 'To inspire and nurture the human spirit'
    }
  ];

  useEffect(() => {
    // Use real restaurant data instead of fetching from server
    setRestaurants(realRestaurants);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    filterAndSortRestaurants();
  }, [restaurants, searchQuery, selectedCuisine, sortBy]);

  const filterAndSortRestaurants = () => {
    let filtered = [...restaurants];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by cuisine
    if (selectedCuisine !== 'All') {
      filtered = filtered.filter(restaurant => restaurant.cuisine === selectedCuisine);
    }

    // Sort restaurants
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'deliveryTime':
          return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredRestaurants(filtered);
  };

  const handleViewMenu = (restaurant) => {
    // In a real app, this would navigate to restaurant details page
    onOrderClick({ restaurant: restaurant.name, ...restaurant });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading restaurants...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Partner <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Restaurants</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing restaurants in your area, each carefully selected for quality and taste
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search restaurants or cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={selectedCuisine}
                  onChange={(e) => setSelectedCuisine(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {cuisines.map(cuisine => (
                    <option key={cuisine} value={cuisine}>{cuisine}</option>
                  ))}
                </select>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="rating">Sort by Rating</option>
                <option value="deliveryTime">Sort by Delivery Time</option>
                <option value="name">Sort by Name</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredRestaurants.length} of {restaurants.length} restaurants
            {searchQuery && ` for "${searchQuery}"`}
            {selectedCuisine !== 'All' && ` in ${selectedCuisine} cuisine`}
          </p>
        </div>

        {/* Restaurants Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative h-52 overflow-hidden">
                  <ImageWithFallback
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                  <div className="absolute top-4 right-4 bg-white bg-opacity-95 backdrop-blur-sm rounded-full px-3 py-2 flex items-center shadow-lg">
                    <Star className="h-4 w-4 text-yellow-500 mr-1 fill-current" />
                    <span className="text-sm font-bold text-gray-800">{restaurant.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-orange-600 transition-colors">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
                    <p className="text-sm text-gray-500 italic">"{restaurant.description}"</p>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-5 w-5 mr-3 text-orange-500" />
                      <span className="text-sm font-medium">{restaurant.deliveryTime}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-5 w-5 mr-3 text-orange-500" />
                      <span className="text-sm font-medium">{restaurant.address}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone className="h-5 w-5 mr-3 text-orange-500" />
                      <span className="text-sm font-medium">{restaurant.phone}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Button 
                      onClick={() => handleViewMenu(restaurant)}
                      className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      View Menu
                    </Button>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline"
                        onClick={() => window.open(restaurant.website, '_blank')}
                        className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50 font-medium"
                      >
                        Visit Website
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => window.location.href = '/map'}
                        className="px-4 border-orange-300 text-orange-600 hover:bg-orange-50"
                      >
                        <MapPin className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters to find restaurants.
            </p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setSelectedCuisine('All');
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-6 text-center">
            <Star className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
            <p className="text-gray-600">All partner restaurants are verified for quality and hygiene standards</p>
          </Card>
          
          <Card className="p-6 text-center">
            <Clock className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Most orders delivered within 30 minutes of ordering</p>
          </Card>
          
          <Card className="p-6 text-center">
            <MapPin className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Wide Coverage</h3>
            <p className="text-gray-600">Serving multiple neighborhoods with expanding coverage</p>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">Want to partner with us?</h2>
          <p className="text-xl mb-6">
            Join our network of successful restaurants and grow your business
          </p>
          <Button
            onClick={() => window.location.href = '/contact'}
            className="bg-white text-orange-600 hover:bg-gray-100"
          >
            Apply for Partnership
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantsPage;