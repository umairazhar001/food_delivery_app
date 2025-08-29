import React from 'react';
import { Clock, Truck, MapPin, Zap, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { useNavigate } from 'react-router-dom';

const FastDelivery: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          onClick={() => navigate('/')}
          variant="outline"
          className="mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mb-6">
            <Clock className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Lightning Fast Delivery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We pride ourselves on delivering your favorite meals in record time, 
            with an average delivery time of just 25 minutes.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: Zap,
              title: "Average 25 Minutes",
              description: "From order to doorstep",
              color: "text-yellow-500"
            },
            {
              icon: Truck,
              title: "Smart Routing",
              description: "Optimized delivery paths",
              color: "text-green-500"
            },
            {
              icon: MapPin,
              title: "Wide Coverage",
              description: "Serving 50+ areas",
              color: "text-blue-500"
            }
          ].map((stat, index) => (
            <Card key={index} className="p-6 text-center">
              <stat.icon className={`h-12 w-12 mx-auto mb-4 ${stat.color}`} />
              <h3 className="text-xl font-semibold mb-2">{stat.title}</h3>
              <p className="text-gray-600">{stat.description}</p>
            </Card>
          ))}
        </div>

        {/* How It Works */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            How We Deliver So Fast
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Order Placed",
                description: "Your order is instantly sent to the nearest restaurant"
              },
              {
                step: "2", 
                title: "Quick Prep",
                description: "Our partner kitchens prioritize speed without compromising quality"
              },
              {
                step: "3",
                title: "Smart Dispatch",
                description: "AI-powered routing assigns the closest available delivery partner"
              },
              {
                step: "4",
                title: "Fast Delivery",
                description: "Real-time tracking ensures the fastest route to your door"
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 text-white rounded-full mb-4">
                  <span className="font-bold">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What Makes Us Fast</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Pre-positioned delivery partners in high-demand areas",
              "Advanced kitchen management systems",
              "Real-time traffic optimization",
              "Priority preparation for popular items",
              "Weather-adaptive delivery strategies",
              "Multiple pickup points for efficiency"
            ].map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Experience Fast Delivery?
          </h2>
          <p className="text-xl mb-6">
            Order now and see why thousands trust Khushamadeed for quick, reliable delivery
          </p>
          <div className="space-x-4">
            <Button
              onClick={() => navigate('/menu')}
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              Order Now
            </Button>
            <Button
              onClick={() => navigate('/restaurants')}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              Browse Restaurants
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FastDelivery;