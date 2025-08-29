import React from 'react';
import { Truck, MapPin, Clock, Smartphone, CheckCircle, ArrowLeft, Navigation } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { useNavigate } from 'react-router-dom';

const LiveTracking: React.FC = () => {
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
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mb-6">
            <Truck className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Real-Time Order Tracking
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Know exactly where your order is at every step. From kitchen to your doorstep, 
            track your delivery in real-time with live updates.
          </p>
        </div>

        {/* Tracking Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: Smartphone,
              title: "Live Updates",
              description: "Real-time notifications on your phone",
              color: "text-blue-500"
            },
            {
              icon: Navigation,
              title: "GPS Tracking",
              description: "See your delivery partner's location",
              color: "text-green-500"
            },
            {
              icon: Clock,
              title: "ETA Updates",
              description: "Accurate arrival time predictions",
              color: "text-orange-500"
            }
          ].map((feature, index) => (
            <Card key={index} className="p-6 text-center">
              <feature.icon className={`h-12 w-12 mx-auto mb-4 ${feature.color}`} />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Tracking Journey */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Your Order Journey
          </h2>
          <div className="space-y-6">
            {[
              {
                step: "Order Confirmed",
                description: "Your order has been placed and sent to the restaurant",
                icon: CheckCircle,
                color: "text-green-500"
              },
              {
                step: "Preparing",
                description: "The restaurant is preparing your delicious meal",
                icon: ChefHat,
                color: "text-blue-500"
              },
              {
                step: "Ready for Pickup",
                description: "Your order is ready and waiting for the delivery partner",
                icon: Clock,
                color: "text-yellow-500"
              },
              {
                step: "Out for Delivery",
                description: "Your order is on the way! Track your delivery partner live",
                icon: Truck,
                color: "text-orange-500"
              },
              {
                step: "Delivered",
                description: "Enjoy your meal! Don't forget to rate your experience",
                icon: MapPin,
                color: "text-purple-500"
              }
            ].map((stage, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg border">
                <div className={`p-2 rounded-full bg-gray-100`}>
                  <stage.icon className={`h-6 w-6 ${stage.color}`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{stage.step}</h3>
                  <p className="text-gray-600">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Advanced Tracking Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Real-Time Map View",
                description: "See your delivery partner's exact location on the map as they approach your address"
              },
              {
                title: "SMS & Push Notifications",
                description: "Get instant updates via SMS and app notifications for every status change"
              },
              {
                title: "Delivery Partner Details",
                description: "View your delivery partner's name, photo, and contact information"
              },
              {
                title: "Accurate ETA",
                description: "Dynamic delivery time estimates based on real traffic conditions"
              },
              {
                title: "Order History",
                description: "Access complete tracking history for all your previous orders"
              },
              {
                title: "Contact Support",
                description: "Instant access to customer support if you need assistance during delivery"
              }
            ].map((feature, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Mock Tracking Interface */}
        <Card className="p-8 mb-12 bg-gradient-to-r from-orange-50 to-red-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            See How It Works
          </h2>
          <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm mx-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-100 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-green-800">Out for Delivery</span>
                </div>
                <Clock className="h-4 w-4 text-green-600" />
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-orange-500 rounded-full mx-auto flex items-center justify-center">
                  <Truck className="h-8 w-8 text-white" />
                </div>
                <p className="font-semibold">Rajesh is delivering your order</p>
                <p className="text-sm text-gray-600">ETA: 8 minutes</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Distance remaining</span>
                  <span className="font-semibold">1.2 km</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full w-3/4"></div>
                </div>
              </div>
              
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-sm">
                <MapPin className="h-4 w-4 mr-2" />
                View Live Location
              </Button>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Never Wonder Where Your Food Is Again
          </h2>
          <p className="text-xl mb-6">
            Experience the peace of mind that comes with real-time order tracking
          </p>
          <div className="space-x-4">
            <Button
              onClick={() => navigate('/menu')}
              className="bg-white text-orange-600 hover:bg-gray-100"
            >
              Place Your First Order
            </Button>
            <Button
              onClick={() => navigate('/profile')}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-orange-600"
            >
              View Order History
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChefHat = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a4 4 0 100 8m0-8a4 4 0 110 8m0 0v10m0-10a4 4 0 100-8m0 8a4 4 0 110-8" />
  </svg>
);

export default LiveTracking;