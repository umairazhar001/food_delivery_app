import React from 'react';
import { Heart, Users, Award, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const AboutUs: React.FC = () => {
  const teamMembers = [
    {
      name: "Ahmed Khan",
      role: "Founder & CEO",
      image: "professional man portrait",
      bio: "Passionate about connecting people with great food experiences"
    },
    {
      name: "Sarah Johnson",
      role: "Head of Operations",
      image: "professional woman portrait",
      bio: "Ensuring smooth operations and exceptional customer service"
    },
    {
      name: "Mohammed Ali",
      role: "Head Chef Consultant",
      image: "chef professional portrait",
      bio: "Working with restaurants to maintain quality standards"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Happy Customers", icon: Users },
    { number: "200+", label: "Partner Restaurants", icon: Award },
    { number: "25 mins", label: "Average Delivery", icon: Clock },
    { number: "4.8/5", label: "Customer Rating", icon: Heart }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Khushamadeed</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded in 2020, Khushamadeed has been connecting food lovers with their favorite restaurants, 
            delivering not just meals but memories to thousands of happy customers.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-6">
              At Khushamadeed, we believe that great food brings people together. Our mission is to make 
              delicious, high-quality meals accessible to everyone, while supporting local restaurants 
              and creating meaningful connections within our community.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Heart className="h-6 w-6 text-red-500 mt-1" />
                <div>
                  <h3 className="font-semibold">Quality First</h3>
                  <p className="text-gray-600">We partner only with restaurants that meet our high standards</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-6 w-6 text-orange-500 mt-1" />
                <div>
                  <h3 className="font-semibold">Fast & Reliable</h3>
                  <p className="text-gray-600">Consistent delivery times you can count on</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-green-500 mt-1" />
                <div>
                  <h3 className="font-semibold">Community Focused</h3>
                  <p className="text-gray-600">Supporting local businesses and building connections</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Team working together"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <stat.icon className="h-8 w-8 mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              The passionate people behind Khushamadeed's success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-orange-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Customer First",
                description: "Every decision we make starts with how it impacts our customers' experience"
              },
              {
                title: "Quality Assurance",
                description: "We maintain strict quality standards across all our restaurant partners"
              },
              {
                title: "Innovation",
                description: "Constantly improving our technology to serve you better"
              },
              {
                title: "Sustainability",
                description: "Committed to environmentally responsible business practices"
              },
              {
                title: "Transparency",
                description: "Open and honest communication with customers and partners"
              },
              {
                title: "Community",
                description: "Building stronger communities through food and connection"
              }
            ].map((value, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;