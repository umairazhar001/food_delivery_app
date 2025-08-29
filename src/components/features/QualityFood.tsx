import React from 'react';
import { ChefHat, Award, Leaf, Shield, CheckCircle, ArrowLeft, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { useNavigate } from 'react-router-dom';

const QualityFood: React.FC = () => {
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
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full mb-6">
            <ChefHat className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Premium Quality Food
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We partner only with the finest restaurants and ensure every dish meets 
            our strict quality standards before it reaches your table.
          </p>
        </div>

        {/* Quality Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: Award,
              title: "4.8/5 Rating",
              description: "Average customer satisfaction",
              color: "text-yellow-500"
            },
            {
              icon: Shield,
              title: "100% Fresh",
              description: "Fresh ingredients guarantee",
              color: "text-green-500"
            },
            {
              icon: Star,
              title: "Top Restaurants",
              description: "Curated partner network",
              color: "text-blue-500"
            }
          ].map((metric, index) => (
            <Card key={index} className="p-6 text-center">
              <metric.icon className={`h-12 w-12 mx-auto mb-4 ${metric.color}`} />
              <h3 className="text-xl font-semibold mb-2">{metric.title}</h3>
              <p className="text-gray-600">{metric.description}</p>
            </Card>
          ))}
        </div>

        {/* Quality Standards */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Our Quality Standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Leaf,
                title: "Fresh Ingredients",
                description: "All our partner restaurants source fresh, high-quality ingredients daily. We conduct regular quality audits to ensure consistency."
              },
              {
                icon: ChefHat,
                title: "Expert Chefs",
                description: "Our restaurants employ skilled chefs with years of experience in their respective cuisines, ensuring authentic and delicious meals."
              },
              {
                icon: Shield,
                title: "Food Safety",
                description: "Strict hygiene protocols and food safety standards are maintained. All kitchens are regularly inspected and certified."
              },
              {
                icon: Award,
                title: "Quality Control",
                description: "Every dish is checked for quality, temperature, and presentation before packaging. We maintain zero compromise on standards."
              }
            ].map((standard, index) => (
              <Card key={index} className="p-6">
                <standard.icon className="h-8 w-8 text-green-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{standard.title}</h3>
                <p className="text-gray-600">{standard.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Restaurant Partnership */}
        <Card className="p-8 mb-12 bg-gradient-to-r from-green-50 to-emerald-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Carefully Selected Restaurant Partners
          </h2>
          <p className="text-gray-700 mb-6">
            We don't partner with just anyone. Each restaurant in our network goes through 
            a rigorous selection process to ensure they meet our high standards for food quality, 
            kitchen hygiene, and customer service.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Minimum 4.5-star customer ratings",
              "FSSAI certification and compliance",
              "Regular kitchen and hygiene inspections",
              "Professional chef training programs",
              "Quality ingredient sourcing verification",
              "Consistent food temperature maintenance"
            ].map((requirement, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{requirement}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Customer Reviews */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            What Our Customers Say About Quality
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                rating: 5,
                text: "The food quality is consistently excellent. Every order arrives fresh and exactly as ordered.",
                author: "Priya S."
              },
              {
                rating: 5,
                text: "I've never been disappointed with Khushamadeed. The restaurants they partner with are top-notch.",
                author: "Rahul M."
              },
              {
                rating: 5,
                text: "Fresh ingredients, perfect taste, and amazing presentation. This is what quality looks like!",
                author: "Anjali K."
              },
              {
                rating: 5,
                text: "As someone who's particular about food quality, Khushamadeed never fails to meet my expectations.",
                author: "Vikash T."
              }
            ].map((review, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-3 italic">"{review.text}"</p>
                <p className="text-gray-500 font-semibold">- {review.author}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Taste the Quality Difference
          </h2>
          <p className="text-xl mb-6">
            Experience premium food quality with every order from Khushamadeed
          </p>
          <div className="space-x-4">
            <Button
              onClick={() => navigate('/menu')}
              className="bg-white text-green-600 hover:bg-gray-100"
            >
              Explore Menu
            </Button>
            <Button
              onClick={() => navigate('/restaurants')}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-600"
            >
              View Partner Restaurants
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityFood;