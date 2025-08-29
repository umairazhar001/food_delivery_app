import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, Clock, Leaf, ChefHat } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useNavigate } from 'react-router-dom';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface MenuPageProps {
  onOrderClick: (item: any) => void;
  user: any;
}

const MenuPage: React.FC<MenuPageProps> = ({ onOrderClick, user }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [categorizedItems, setCategorizedItems] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isVegetarianOnly, setIsVegetarianOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const categories = ['All', 'Main Course', 'Pizza', 'Pasta', 'Burgers', 'Snacks', 'Rice', 'Bread', 'Desserts', 'Beverages', 'Appetizers'];
  const popularSearchTerms = ['butter chicken', 'biryani', 'pizza', 'burger', 'paneer', 'naan', 'pasta', 'tikka', 'samosa', 'pani puri'];

  // Define image mapping for different dishes
  const getImageForItem = (item) => {
    const imageMap = {
      'Butter Chicken': 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXR0ZXIlMjBjaGlja2VuJTIwY3Vycnl8ZW58MXx8fHwxNzU2MzEzNDczfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'Chicken Biryani': 'https://images.unsplash.com/photo-1714611626323-5ba6204453be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGluZGlhbiUyMGZvb2R8ZW58MXx8fHwxNzU2MzgyMzY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'Margherita Pizza': 'https://images.unsplash.com/photo-1652539616341-93a908bcca2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emElMjBpdGFsaWFufGVufDF8fHx8MTc1NjI4MzM3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      'Classic Burger': 'https://images.unsplash.com/photo-1755435702339-95ae70fa6fc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwYnVyZ2VyJTIwYW1lcmljYW58ZW58MXx8fHwxNzU2MzgyMzc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'Samosa': 'https://images.unsplash.com/photo-1697155836252-d7f969108b5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1vc2ElMjBpbmRpYW4lMjBzbmFja3N8ZW58MXx8fHwxNzU2MzgyMzgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'Pani Puri': 'https://images.unsplash.com/photo-1674669520816-c3c5615dfe51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5pJTIwcHVyaSUyMHN0cmVldCUyMGZvb2R8ZW58MXx8fHwxNzU2MzgyMzg1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    };
    
    return imageMap[item.name] || `https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`;
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  useEffect(() => {
    categorizeItems();
  }, [menuItems, selectedCategory, isVegetarianOnly]);

  const fetchMenuItems = async () => {
    try {
      // First try to initialize the server data
      try {
        await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/init-data`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`
            }
          }
        );
      } catch (initError) {
        console.log('Server initialization may have already occurred:', initError);
      }

      // Fetch menu items from all restaurants
      const restaurantIds = ['rest_1', 'rest_2', 'rest_3', 'rest_4'];
      const allItems: any[] = [];

      for (const restaurantId of restaurantIds) {
        try {
          const response = await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/restaurants/${restaurantId}/menu`,
            {
              headers: {
                'Authorization': `Bearer ${publicAnonKey}`
              }
            }
          );

          if (response.ok) {
            const data = await response.json();
            const itemsWithRestaurant = data.menuItems.map((item: any) => ({
              ...item,
              restaurantId
            }));
            allItems.push(...itemsWithRestaurant);
          }
        } catch (restaurantError) {
          console.error(`Error fetching menu for ${restaurantId}:`, restaurantError);
        }
      }

      if (allItems.length === 0) {
        // Fallback data if server is not available
        console.log('Using fallback menu data');
        const fallbackItems = [
          { id: 'fallback_1', name: 'Butter Chicken', description: 'Tender chicken in rich tomato and butter curry', price: 320, category: 'Main Course', isVegetarian: false, rating: 4.9, restaurantId: 'rest_1' },
          { id: 'fallback_2', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella and basil', price: 399, category: 'Pizza', isVegetarian: true, rating: 4.8, restaurantId: 'rest_2' },
          { id: 'fallback_3', name: 'Classic Burger', description: 'Beef patty with lettuce, tomato, and special sauce', price: 249, category: 'Burgers', isVegetarian: false, rating: 4.7, restaurantId: 'rest_3' },
          { id: 'fallback_4', name: 'Samosa', description: 'Crispy pastry with spiced potato filling', price: 25, category: 'Snacks', isVegetarian: true, rating: 4.6, restaurantId: 'rest_4' }
        ];
        setMenuItems(fallbackItems);
      } else {
        setMenuItems(allItems);
      }
    } catch (error) {
      console.error('Error fetching menu items:', error);
      // Set fallback data on error
      const fallbackItems = [
        { id: 'fallback_1', name: 'Butter Chicken', description: 'Tender chicken in rich tomato and butter curry', price: 320, category: 'Main Course', isVegetarian: false, rating: 4.9, restaurantId: 'rest_1' },
        { id: 'fallback_2', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella and basil', price: 399, category: 'Pizza', isVegetarian: true, rating: 4.8, restaurantId: 'rest_2' }
      ];
      setMenuItems(fallbackItems);
    } finally {
      setIsLoading(false);
    }
  };

  const categorizeItems = () => {
    let filtered = [...menuItems];

    // Filter by vegetarian
    if (isVegetarianOnly) {
      filtered = filtered.filter(item => item.isVegetarian);
    }

    // Group items by category
    const grouped = filtered.reduce((acc, item) => {
      const category = item.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {});

    setCategorizedItems(grouped);
  };

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handlePopularSearch = (term: string) => {
    setSearchQuery(term);
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    if (category !== 'All') {
      const element = document.getElementById(`category-${category}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const getVisibleCategories = () => {
    if (selectedCategory === 'All') {
      return Object.keys(categorizedItems);
    }
    return [selectedCategory].filter(cat => categorizedItems[cat]);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading delicious menu items...</p>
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
            Explore Our <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Menu</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Discover delicious dishes from our partner restaurants, all available for delivery
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto bg-white rounded-full p-2 shadow-lg border border-gray-200 mb-6">
            <div className="flex items-center">
              <Search className="h-6 w-6 text-gray-400 ml-4" />
              <input
                type="text"
                placeholder="Search for dishes like 'butter chicken', 'biryani', 'pizza'..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 px-4 py-3 text-gray-700 bg-transparent focus:outline-none"
              />
              <Button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full"
              >
                Search
              </Button>
            </div>
          </form>
          
          {/* Popular Search Terms */}
          <div className="mb-8">
            <p className="text-sm text-gray-600 mb-3">Popular searches:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {popularSearchTerms.map((term) => (
                <button
                  key={term}
                  onClick={() => handlePopularSearch(term)}
                  className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-3 py-1 rounded-full text-sm transition-all duration-200"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filters and Stats */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              <div className="flex flex-wrap items-center gap-4">
                {/* Category Filter */}
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => handleCategoryFilter(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Vegetarian Filter */}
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

              <div className="text-sm text-gray-600 font-medium">
                <ChefHat className="h-4 w-4 inline mr-2" />
                {Object.values(categorizedItems).flat().length} delicious dishes available
              </div>
            </div>
          </div>
        </div>

        {/* Categorized Menu Items */}
        {Object.keys(categorizedItems).length > 0 ? (
          <div className="space-y-16">
            {getVisibleCategories().map((category) => (
              <div key={category} id={`category-${category}`}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {category}
                    <span className="text-orange-500 ml-2">({categorizedItems[category]?.length || 0})</span>
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {categorizedItems[category]?.map((item) => (
                    <Card key={item.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="relative h-56 overflow-hidden">
                        <ImageWithFallback
                          src={getImageForItem(item)}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                        
                        {item.isVegetarian && (
                          <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center shadow-lg">
                            <Leaf className="h-3 w-3 mr-1" />
                            Veg
                          </div>
                        )}
                        
                        <div className="absolute top-3 right-3 bg-white bg-opacity-95 backdrop-blur-sm rounded-full px-3 py-1 flex items-center shadow-lg">
                          <Star className="h-4 w-4 text-yellow-500 mr-1 fill-current" />
                          <span className="text-sm font-bold text-gray-800">{item.rating}</span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-orange-600 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                          {item.description || 'Delicious and freshly prepared dish'}
                        </p>
                        
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                            ₹{typeof item.price === 'number' ? item.price.toFixed(2) : String(item.price)}
                          </span>
                          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                            {item.category}
                          </span>
                        </div>
                        
                        <Button
                          onClick={() => onOrderClick(item)}
                          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 rounded-lg transform transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-6">
              <Search className="h-20 w-20 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No items found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Try adjusting your filters or use the search above to find specific dishes.
            </p>
            <div className="space-x-4">
              <Button
                onClick={() => {
                  setSelectedCategory('All');
                  setIsVegetarianOnly(false);
                }}
                variant="outline"
                className="px-6 py-3"
              >
                Clear Filters
              </Button>
              <Button
                onClick={() => handlePopularSearch('butter chicken')}
                className="bg-orange-500 hover:bg-orange-600 px-6 py-3"
              >
                Try Popular Search
              </Button>
            </div>
          </div>
        )}

        {/* Quick Search Section */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-4">Looking for something specific?</h2>
            <p className="text-xl mb-6">
              Use our search to find exactly what you're craving
            </p>
          </div>
          
          {/* Quick Search Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Indian Curries', search: 'curry' },
              { name: 'Biryani & Rice', search: 'biryani' },
              { name: 'Bread & Naan', search: 'naan' },
              { name: 'Vegetarian', search: 'paneer' }
            ].map((category) => (
              <button
                key={category.name}
                onClick={() => handlePopularSearch(category.search)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-lg text-center transition-all duration-200"
              >
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm opacity-90">Search {category.search}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-white rounded-2xl p-8 shadow-sm border">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Can't find what you're looking for?</h2>
          <p className="text-xl text-gray-600 mb-6">
            Browse our restaurants directly or contact us for special requests
          </p>
          <div className="space-x-4">
            <Button
              onClick={() => navigate('/restaurants')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Browse Restaurants
            </Button>
            <Button
              onClick={() => navigate('/contact')}
              variant="outline"
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;