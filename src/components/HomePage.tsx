import React, { useEffect, useState } from 'react';
import { ChefHat, Clock, Star, Truck, Users, MapPin, Search, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useNavigate } from 'react-router-dom';

interface HomePageProps {
  onOrderClick: (item: any) => void;
  onLoginClick: () => void;
  user: any;
}

const HomePage: React.FC<HomePageProps> = ({ onOrderClick, onLoginClick, user }) => {
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [popularDishes, setPopularDishes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Mock data for featured restaurants
    setFeaturedRestaurants([
      {
        id: 1,
        name: "Spice Palace",
        cuisine: "Indian",
        rating: 4.8,
        deliveryTime: "25-30 min",
        image: "indian restaurant food",
        featured: true
      },
      {
        id: 2,
        name: "Pasta Corner",
        cuisine: "Italian",
        rating: 4.6,
        deliveryTime: "20-25 min",
        image: "italian restaurant pasta",
        featured: true
      },
      {
        id: 3,
        name: "Burger Hub",
        cuisine: "American",
        rating: 4.7,
        deliveryTime: "15-20 min",
        image: "burger restaurant american",
        featured: true
      },
      {
        id: 4,
        name: "Snack Street",
        cuisine: "Street Food",
        rating: 4.5,
        deliveryTime: "10-15 min",
        image: "indian street food snacks",
        featured: true
      }
    ]);

    // Diverse popular dishes including snacks with proper pricing and images
    setPopularDishes([
      // Indian Main Course
      {
        id: 'dish_1',
        name: "Butter Chicken",
        price: 320,
        restaurant: "Spice Palace",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXR0ZXIlMjBjaGlja2VuJTIwaW5kaWFuJTIwY3Vycnl8ZW58MXx8fHwxNzU2MzAyNjI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Tender chicken in rich tomato and butter curry"
      },
      {
        id: 'dish_11',
        name: "Paneer Butter Masala",
        price: 249,
        restaurant: "Spice Palace",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1708793873401-e8c6c153b76a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5lZXIlMjBidXR0ZXIlMjBtYXNhbGElMjBpbmRpYW58ZW58MXx8fHwxNzU2MzQ3MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Soft paneer cubes in rich tomato gravy"
      },
      {
        id: 'dish_3',
        name: "Chicken Biryani",
        price: 299,
        restaurant: "Spice Palace",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYmlyeWFuaSUyMHJpY2UlMjBpbmRpYW58ZW58MXx8fHwxNzU2MzgwNzcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Aromatic basmati rice with tender chicken and spices"
      },
      
      // Street Food & Snacks
      {
        id: 'snack_1',
        name: "Pani Puri",
        price: 45,
        restaurant: "Snack Street",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1551717256-7a2f62a2c781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5pJTIwcHVyaSUyMGdvbGdhcHBhJTIwaW5kaWFuJTIwc3RyZWV0JTIwZm9vZHxlbnwxfHx8fDE3NTYzODA3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Crispy shells with spiced water and fillings"
      },
      {
        id: 'snack_14',
        name: "Pav Bhaji",
        price: 89,
        restaurant: "Snack Street",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1619193100179-af4cc742ed3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXYlMjBiaGFqaSUyMGluZGlhbiUyMHN0cmVldCUyMGZvb2R8ZW58MXx8fHwxNzU2MzgwNzc4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Spiced vegetable curry with bread rolls"
      },
      {
        id: 'snack_8',
        name: "Samosa",
        price: 25,
        restaurant: "Snack Street",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1586981114766-708f09a71e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1vc2ElMjBpbmRpYW4lMjBzbmFjayUyMGZyaWVkfGVufDF8fHx8MTc1NjM4MDc4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Crispy pastry with spiced potato filling"
      },

      // South Indian
      {
        id: 'snack_18',
        name: "Masala Dosa",
        price: 95,
        restaurant: "Snack Street",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1607786221722-a7cde2cdb5e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNhbGElMjBkb3NhJTIwc291dGglMjBpbmRpYW4lMjBjcmVwZXxlbnwxfHx8fDE3NTYzODA3ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Crispy crepe with spiced potato filling"
      },
      {
        id: 'snack_19',
        name: "Idli Sambhar",
        price: 65,
        restaurant: "Snack Street",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1730191843435-073792ba22bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpZGxpJTIwc2FtYmhhciUyMHNvdXRoJTIwaW5kaWFuJTIwYnJlYWtmYXN0fGVufDF8fHx8MTc1NjM4MDc5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Steamed rice cakes with lentil curry"
      },

      // International
      {
        id: 'dish_39',
        name: "Margherita Pizza",
        price: 399,
        restaurant: "Pasta Corner",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1667207394004-acb6aaf4790e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emElMjBpdGFsaWFuJTIwY2hlZXNlfGVufDF8fHx8MTc1NjM4MDc5NXww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Classic pizza with fresh mozzarella and basil"
      },
      {
        id: 'dish_45',
        name: "Classic Burger",
        price: 249,
        restaurant: "Burger Hub",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1591970078371-c8f2a31f3a77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwaGFtYnVyZ2VyJTIwYW1lcmljYW4lMjBiZWVmfGVufDF8fHx8MTc1NjM4MDc5OXww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Beef patty with lettuce, tomato, and special sauce"
      },

      // Modern Snacks
      {
        id: 'snack_29',
        name: "Chicken Popcorn",
        price: 145,
        restaurant: "Snack Street",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1704007573697-6a516da421ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcG9wY29ybiUyMGZyaWVkJTIwY3Jpc3B5fGVufDF8fHx8MTc1NjM4MDgwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Bite-sized crispy chicken pieces"
      },
      {
        id: 'snack_26',
        name: "French Fries",
        price: 65,
        restaurant: "Snack Street",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1734774797087-b6435057a15e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMGdvbGRlbiUyMGNyaXNweXxlbnwxfHx8fDE3NTYzMTU3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Crispy golden potato fries"
      }
    ]);
  }, []);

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

  const popularSearchTerms = ['butter chicken', 'biryani', 'pizza', 'burger', 'pani puri', 'samosa', 'dosa', 'naan'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Delicious Food
              <span className="block text-yellow-300">Delivered Fast</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Experience the finest cuisines from top restaurants in your city. 
              Fresh, fast, and always delicious - from street food to fine dining.
            </p>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto bg-white rounded-full p-2 shadow-2xl">
              <div className="flex items-center">
                <MapPin className="h-6 w-6 text-gray-400 ml-4" />
                <input
                  type="text"
                  placeholder="Search for dishes like 'butter chicken', 'pani puri', 'pizza'..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 px-4 py-3 text-gray-700 bg-transparent focus:outline-none"
                />
                <Button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Find Food
                </Button>
              </div>
            </form>
            
            {/* Popular Search Terms */}
            <div className="mt-6">
              <p className="text-sm text-white mb-3">Popular searches:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {popularSearchTerms.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      navigate(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-3 py-1 rounded-full text-sm transition-all duration-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Khushamadeed?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to delivering not just food, but an exceptional experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Clock,
                title: "Fast Delivery",
                description: "Average delivery time of 25 minutes",
                color: "text-blue-500",
                route: "/features/fast-delivery"
              },
              {
                icon: ChefHat,
                title: "Quality Food",
                description: "Fresh ingredients from top restaurants",
                color: "text-green-500",
                route: "/features/quality-food"
              },
              {
                icon: Truck,
                title: "Live Tracking",
                description: "Track your order in real-time",
                color: "text-orange-500",
                route: "/features/live-tracking"
              },
              {
                icon: Users,
                title: "24/7 Support",
                description: "Always here to help you",
                color: "text-purple-500",
                route: "/features/support"
              }
            ].map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 text-center hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                onClick={() => navigate(feature.route)}
              >
                <feature.icon className={`h-12 w-12 mx-auto mb-4 ${feature.color}`} />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Featured Restaurants
              </h2>
              <p className="text-xl text-gray-600">
                Discover the best dining experiences in your area
              </p>
            </div>
            <Button 
              variant="outline" 
              className="hidden md:flex items-center"
              onClick={() => navigate('/restaurants')}
            >
              View All <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1 fill-current" />
                    <span className="text-sm font-semibold">{restaurant.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{restaurant.name}</h3>
                  <p className="text-gray-600 mb-4">{restaurant.cuisine} Cuisine</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      <span className="text-sm">{restaurant.deliveryTime}</span>
                    </div>
                    <Button 
                      size="sm"
                      className="bg-orange-500 hover:bg-orange-600"
                      onClick={() => navigate('/restaurants')}
                    >
                      View Menu
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Popular Dishes
            </h2>
            <p className="text-xl text-gray-600">
              From street food favorites to restaurant specialties
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularDishes.map((dish) => (
              <Card key={dish.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                  />
                  {dish.price <= 50 && (
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs">
                      Budget Friendly
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 line-clamp-1">{dish.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{dish.restaurant}</p>
                  <p className="text-gray-600 text-xs mb-3 line-clamp-2">{dish.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold text-orange-600">₹{typeof dish.price === 'number' ? dish.price.toFixed(2) : String(dish.price)}</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1 fill-current" />
                      <span className="text-sm font-semibold">{dish.rating}</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    onClick={() => onOrderClick(dish)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button 
              onClick={() => navigate('/menu')}
              className="bg-orange-500 hover:bg-orange-600 px-8 py-3"
            >
              View Full Menu (50+ Dishes)
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to order your favorite meal?
          </h2>
          <p className="text-xl mb-8">
            Join thousands of food lovers who trust Khushamadeed for their daily meals
          </p>
          {user ? (
            <Button 
              size="lg"
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg"
              onClick={() => navigate('/restaurants')}
            >
              Start Ordering Now
            </Button>
          ) : (
            <Button 
              size="lg"
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg"
              onClick={onLoginClick}
            >
              Sign Up & Get Started
            </Button>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;