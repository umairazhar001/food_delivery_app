import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import MapPage from './components/MapPage';
import MenuPage from './components/MenuPage';
import RestaurantsPage from './components/RestaurantsPage';
import SearchResults from './components/SearchResults';
import CartPage from './components/CartPage';
import ProfilePage from './components/ProfilePage';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import LoginModal from './components/LoginModal';
import AISearchAssistant from './components/AISearchAssistant';
import FastDelivery from './components/features/FastDelivery';
import QualityFood from './components/features/QualityFood';
import LiveTracking from './components/features/LiveTracking';
import Support24x7 from './components/features/Support24x7';
import { supabase } from './utils/supabase/client';

function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const openOrderModal = (item) => {
    setSelectedItem(item);
    setIsOrderModalOpen(true);
  };

  const closeOrderModal = () => {
    setIsOrderModalOpen(false);
    setSelectedItem(null);
  };

  const openLoginModal = () => {
    setIsLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        <Navbar 
          user={user} 
          onLoginClick={openLoginModal}
          onLogout={() => supabase.auth.signOut()}
        />
        
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                onOrderClick={openOrderModal}
                onLoginClick={openLoginModal}
                user={user}
              />
            } 
          />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/map" element={<MapPage />} />
          <Route 
            path="/menu" 
            element={
              <MenuPage 
                onOrderClick={openOrderModal}
                user={user}
              />
            } 
          />
          <Route 
            path="/restaurants" 
            element={
              <RestaurantsPage 
                onOrderClick={openOrderModal}
              />
            } 
          />
          <Route 
            path="/search" 
            element={
              <SearchResults 
                onOrderClick={openOrderModal}
                user={user}
              />
            } 
          />
          <Route 
            path="/cart" 
            element={
              <CartPage 
                user={user}
                onLoginRequired={openLoginModal}
              />
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProfilePage 
                user={user}
                onLoginRequired={openLoginModal}
              />
            } 
          />
          <Route path="/features/fast-delivery" element={<FastDelivery />} />
          <Route path="/features/quality-food" element={<QualityFood />} />
          <Route path="/features/live-tracking" element={<LiveTracking />} />
          <Route path="/features/support" element={<Support24x7 />} />
          {/* Catch-all route for unmatched paths */}
          <Route 
            path="*" 
            element={
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
                  <p className="text-xl text-gray-600 mb-8">
                    The page you're looking for doesn't exist.
                  </p>
                  <button
                    onClick={() => window.location.href = '/'}
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
                  >
                    Go Home
                  </button>
                </div>
              </div>
            }
          />
        </Routes>

        <Footer />

        {/* AI Search Assistant */}
        <AISearchAssistant />

        {/* Modals */}
        <OrderModal
          isOpen={isOrderModalOpen}
          onClose={closeOrderModal}
          item={selectedItem}
          user={user}
          onLoginRequired={openLoginModal}
        />

        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={closeLoginModal}
        />
      </div>
    </Router>
  );
}

export default App;