import React from 'react';
import { Users, Phone, MessageCircle, Clock, CheckCircle, ArrowLeft, Headphones, Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { useNavigate } from 'react-router-dom';

const Support24x7: React.FC = () => {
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
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full mb-6">
            <Users className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            24/7 Customer Support
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here for you around the clock. Day or night, our dedicated support team 
            is ready to help with any questions or concerns about your orders.
          </p>
        </div>

        {/* Support Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: Clock,
              title: "24/7 Availability",
              description: "Round-the-clock assistance",
              color: "text-blue-500"
            },
            {
              icon: Phone,
              title: "< 30 Sec Response",
              description: "Average call wait time",
              color: "text-green-500"
            },
            {
              icon: CheckCircle,
              title: "98% Resolution",
              description: "First-call problem solving",
              color: "text-purple-500"
            }
          ].map((stat, index) => (
            <Card key={index} className="p-6 text-center">
              <stat.icon className={`h-12 w-12 mx-auto mb-4 ${stat.color}`} />
              <h3 className="text-xl font-semibold mb-2">{stat.title}</h3>
              <p className="text-gray-600">{stat.description}</p>
            </Card>
          ))}
        </div>

        {/* Contact Methods */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Multiple Ways to Reach Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Phone,
                title: "Phone Support",
                description: "Instant voice support for urgent issues",
                contact: "1800-123-FOOD",
                color: "text-green-500",
                bgColor: "bg-green-50"
              },
              {
                icon: MessageCircle,
                title: "Live Chat",
                description: "Quick text-based assistance",
                contact: "Available on website",
                color: "text-blue-500",
                bgColor: "bg-blue-50"
              },
              {
                icon: Mail,
                title: "Email Support",
                description: "Detailed help for complex queries",
                contact: "help@khushamadeed.com",
                color: "text-purple-500",
                bgColor: "bg-purple-50"
              },
              {
                icon: Headphones,
                title: "App Support",
                description: "In-app help and troubleshooting",
                contact: "Open app menu",
                color: "text-orange-500",
                bgColor: "bg-orange-50"
              }
            ].map((method, index) => (
              <Card key={index} className={`p-6 text-center ${method.bgColor}`}>
                <method.icon className={`h-8 w-8 mx-auto mb-4 ${method.color}`} />
                <h3 className="text-lg font-semibold mb-2">{method.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{method.description}</p>
                <p className="font-semibold text-sm">{method.contact}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* What We Help With */}
        <Card className="p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            How We Can Help You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                category: "Order Issues",
                items: ["Track your delivery", "Modify or cancel orders", "Report missing items", "Handle payment problems"]
              },
              {
                category: "Account Support", 
                items: ["Reset passwords", "Update profile information", "Manage payment methods", "View order history"]
              },
              {
                category: "Restaurant Queries",
                items: ["Find restaurant info", "Check menu availability", "Report food quality issues", "Special dietary requests"]
              },
              {
                category: "Technical Help",
                items: ["App troubleshooting", "Website navigation", "Fix login issues", "Update app features"]
              }
            ].map((section, index) => (
              <div key={index} className="space-y-3">
                <h3 className="text-lg font-semibold text-purple-600">{section.category}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>

        {/* Support Team */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Meet Our Support Heroes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah",
                role: "Order Specialist",
                description: "Expert in order tracking and delivery issues",
                availability: "Mon-Fri, 6AM-6PM"
              },
              {
                name: "Raj",
                role: "Technical Support Lead",
                description: "Handles app issues and technical queries",
                availability: "24/7 Available"
              },
              {
                name: "Maya",
                role: "Customer Success Manager",
                description: "Focuses on account and billing support",
                availability: "Daily, 8AM-10PM"
              }
            ].map((member, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                <p className="text-purple-600 font-medium text-sm mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm mb-3">{member.description}</p>
                <p className="text-xs text-gray-500">{member.availability}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <Card className="p-8 mb-12 bg-gradient-to-r from-purple-50 to-indigo-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                question: "How can I track my order?",
                answer: "Use the order tracking feature in the app or website with your order ID."
              },
              {
                question: "What if my order is delayed?",
                answer: "Contact us immediately and we'll provide updates and compensation if needed."
              },
              {
                question: "Can I modify my order after placing it?",
                answer: "Yes, if the restaurant hasn't started preparing, we can help modify your order."
              },
              {
                question: "How do I report a missing item?",
                answer: "Report through the app or call us directly - we'll process a refund or redelivery."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Need Help Right Now?
          </h2>
          <p className="text-xl mb-6">
            Our support team is standing by to assist you with anything you need
          </p>
          <div className="space-x-4">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-white text-purple-600 hover:bg-gray-100"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Start Live Chat
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600"
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
          </div>
          <p className="text-sm mt-4 opacity-90">
            Average response time: Less than 1 minute
          </p>
        </div>
      </div>
    </div>
  );
};

export default Support24x7;