import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { supabase } from '../utils/supabase/client';
import { projectId } from '../utils/supabase/info';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: any;
  user: any;
  onLoginRequired: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ 
  isOpen, 
  onClose, 
  item, 
  user, 
  onLoginRequired 
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState('');

  const parsePriceToNumber = (value: any) => {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    const numeric = parseFloat(String(value ?? '').replace(/[^0-9.]/g, ''));
    return Number.isFinite(numeric) ? numeric : 0;
  };

  const formatCurrency = (value: number) => `₹${value.toFixed(2)}`;

  if (!isOpen || !item) return null;

  const unitPrice = parsePriceToNumber(item.price ?? 299);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = async () => {
    if (!user) {
      onLoginRequired();
      return;
    }

    setIsAdding(true);
    setMessage('');

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        setMessage('Session expired. Please login again.');
        return;
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/cart/${user.id}/add`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`
          },
          body: JSON.stringify({ 
            item: {
              ...item,
              price: unitPrice,
              restaurantId: item.restaurantId || 'rest_1'
            }, 
            quantity 
          })
        }
      );

      const result = await response.json();

      if (response.ok) {
        setMessage('Added to cart successfully! 🎉');
        setTimeout(() => {
          onClose();
          setMessage('');
          setQuantity(1);
        }, 1500);
      } else {
        setMessage(result.error || 'Failed to add to cart');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      setMessage('Failed to add to cart. Please try again.');
    } finally {
      setIsAdding(false);
    }
  };

  const handleViewCart = () => {
    onClose();
    window.location.href = '/cart';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Add to Cart</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Item Details */}
          <div className="mb-6">
            <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
            <p className="text-gray-600 mb-2">
              {item.description || 'Delicious food item from our kitchen'}
            </p>
            {item.restaurantName && (
              <p className="text-sm text-orange-600 mb-2">From: {item.restaurantName}</p>
            )}
            <p className="text-lg font-semibold text-orange-600">{formatCurrency(unitPrice)}</p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="bg-gray-200 hover:bg-gray-300 rounded-full p-2"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="bg-gray-200 hover:bg-gray-300 rounded-full p-2"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Price Summary */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total ({quantity} item{quantity > 1 ? 's' : ''})</span>
              <span className="text-xl font-bold text-orange-600">{formatCurrency(totalPrice)}</span>
            </div>
          </div>

          {/* Message */}
          {message && (
            <div className={`mb-4 p-3 rounded-lg ${
              message.includes('successfully') 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {message}
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3"
            >
              {isAdding ? (
                'Adding to Cart...'
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {user ? `Add to Cart - ${formatCurrency(totalPrice)}` : 'Login to Add to Cart'}
                </>
              )}
            </Button>
            
            {user && (
              <Button
                onClick={handleViewCart}
                variant="outline"
                className="w-full border-orange-300 text-orange-600 hover:bg-orange-50"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                View Cart
              </Button>
            )}
          </div>

          {!user && (
            <p className="text-xs text-gray-500 mt-3 text-center">
              Please login to add items to your cart and place orders.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default OrderModal;