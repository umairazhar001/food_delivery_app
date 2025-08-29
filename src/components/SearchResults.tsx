import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Filter, Star, ArrowLeft, Leaf } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface SearchResultsProps {
  onOrderClick: (item: any) => void;
  user: any;
}

const SearchResults: React.FC<SearchResultsProps> = ({ onOrderClick, user }) => {
  const [dishes, setDishes] = useState([]);
  const [filteredDishes, setFilteredDishes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isVegetarianOnly, setIsVegetarianOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating');
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchQuery = new URLSearchParams(location.search).get('q') || '';

  const categories = ['All', 'Main Course', 'Appetizers', 'Rice', 'Bread', 'Pizza', 'Pasta', 'Burgers', 'Desserts', 'Beverages', 'Sides'];

  useEffect(() => {
    if (searchQuery) {
      searchDishes(searchQuery);
    } else {
      setIsLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    filterAndSortDishes();
  }, [dishes, selectedCategory, isVegetarianOnly, sortBy]);

  const searchDishes = async (query: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/search?q=${encodeURIComponent(query)}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        setDishes(data.dishes || []);
      }
    } catch (error) {
      console.error('Error searching dishes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndSortDishes = () => {
    let filtered = [...dishes];

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(dish => dish.category === selectedCategory);
    }

    // Filter by vegetarian
    if (isVegetarianOnly) {
      filtered = filtered.filter(dish => dish.isVegetarian);
    }

    // Sort dishes
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price_low':
          return a.price - b.price;
        case 'price_high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredDishes(filtered);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Searching for delicious dishes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              size="sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Search Results for <span className="text-orange-600">"{searchQuery}"</span>
          </h1>
          
          {dishes.length > 0 && (
            <p className="text-xl text-gray-600">
              Found {filteredDishes.length} of {dishes.length} dishes matching your search
            </p>
          )}
        </div>

        {dishes.length === 0 && searchQuery ? (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No dishes found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any dishes matching "{searchQuery}". Try searching for:
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {['butter chicken', 'biryani', 'pizza', 'burger', 'paneer', 'naan'].map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/search?q=${suggestion}`)}
                  className="text-orange-600 border-orange-300 hover:bg-orange-50"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => navigate('/menu')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Browse All Menu Items
            </Button>
          </div>
        ) : (
          <>
            {/* Filters */}
            <div className="mb-8 bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center space-x-2">
                    <Filter className="h-5 w-5 text-gray-400" />
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="rating">Sort by Rating</option>
                    <option value="price_low">Price: Low to High</option>
                    <option value="price_high">Price: High to Low</option>
                    <option value="name">Sort by Name</option>
                  </select>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="vegetarian"
                      checked={isVegetarianOnly}
                      onChange={(e) => setIsVegetarianOnly(e.target.checked)}
                      className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <label htmlFor="vegetarian" className="flex items-center space-x-1 text-sm font-medium text-gray-700">
                      <Leaf className="h-4 w-4 text-green-500" />
                      <span>Vegetarian Only</span>
                    </label>
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  Showing {filteredDishes.length} results
                </div>
              </div>
            </div>

            {/* Results Grid */}
            {filteredDishes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredDishes.map((dish) => (
                  <Card key={dish.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-48">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                        alt={dish.name}
                        className="w-full h-full object-cover"
                      />
                      {dish.isVegetarian && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs flex items-center">
                          <Leaf className="h-3 w-3 mr-1" />
                          Veg
                        </div>
                      )}
                      <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center">
                        <Star className="h-3 w-3 text-yellow-500 mr-1 fill-current" />
                        <span className="text-xs font-semibold">{dish.rating}</span>
                      </div>
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-lg font-semibold mb-2 line-clamp-1">{dish.name}</h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                        {dish.description}
                      </p>
                      <p className="text-xs text-gray-500 mb-3">
                        From: {dish.restaurantName}
                      </p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl font-bold text-orange-600">₹{dish.price}</span>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {dish.category}
                        </span>
                      </div>
                      
                      <Button
                        onClick={() => onOrderClick(dish)}
                        className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Filter className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No results with current filters</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters to see more results.
                </p>
                <Button
                  onClick={() => {
                    setSelectedCategory('All');
                    setIsVegetarianOnly(false);
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </>
        )}

        {/* Suggestions */}
        {dishes.length > 0 && (
          <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Found what you're looking for?</h2>
            <p className="text-xl mb-6">
              Continue exploring our full menu or check out our restaurants
            </p>
            <div className="space-x-4">
              <Button
                onClick={() => navigate('/menu')}
                className="bg-white text-orange-600 hover:bg-gray-100"
              >
                Browse Full Menu
              </Button>
              <Button
                onClick={() => navigate('/restaurants')}
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600"
              >
                View Restaurants
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;