import React, { useState, useEffect } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase/client';
import { projectId } from '../utils/supabase/info';

interface CartPageProps {
  user: any;
  onLoginRequired: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ user, onLoginRequired }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderMessage, setOrderMessage] = useState('');
  
  const navigate = useNavigate();
  const parsePriceToNumber = (value: any) => {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    const numeric = parseFloat(String(value ?? '').replace(/[^0-9.]/g, ''));
    return Number.isFinite(numeric) ? numeric : 0;
  };

  const formatCurrency = (value: number) => `₹${value.toFixed(2)}`;

  const normalizeCartData = (serverCart: any) => {
    const normalizedItems = Array.isArray(serverCart?.items)
      ? serverCart.items.map((item: any) => ({
          ...item,
          price: parsePriceToNumber((item as any)?.price),
          quantity: Number((item as any)?.quantity ?? 0) || 0,
        }))
      : [];
    const normalizedTotal = normalizedItems.reduce(
      (sum: number, item: any) => sum + parsePriceToNumber((item as any)?.price) * (Number((item as any)?.quantity) || 0),
      0
    );
    return { items: normalizedItems, total: normalizedTotal };
  };

  const computedSubtotal = Array.isArray(cart.items)
    ? cart.items.reduce((sum, item: any) => {
        const price = parsePriceToNumber((item as any)?.price);
        const quantity = Number((item as any)?.quantity ?? 0) || 0;
        return sum + price * quantity;
      }, 0)
    : 0;

  const deliveryFee = computedSubtotal > 500 ? 0 : 40;
  const finalTotal = computedSubtotal + deliveryFee;

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setIsLoading(false);
    }
  }, [user]);

  const fetchCart = async () => {
    if (!user) return;
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/cart/${user.id}`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        setCart(normalizeCartData(data.cart));
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (!user) return;
    
    setIsUpdating(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/cart/${user.id}/update`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`
          },
          body: JSON.stringify({ itemId, quantity: newQuantity })
        }
      );

      if (response.ok) {
        const data = await response.json();
        setCart(normalizeCartData(data.cart));
      }
    } catch (error) {
      console.error('Error updating cart:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const removeItem = (itemId: string) => {
    updateQuantity(itemId, 0);
  };

  const clearCart = async () => {
    if (!user) return;
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/cart/${user.id}/clear`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${session.access_token}`
          }
        }
      );

      if (response.ok) {
        setCart({ items: [], total: 0 });
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const placeOrder = async () => {
    if (!user) {
      onLoginRequired();
      return;
    }

    if (!deliveryAddress.trim()) {
      setOrderMessage('Please enter your delivery address');
      return;
    }

    if (cart.items.length === 0) {
      setOrderMessage('Your cart is empty');
      return;
    }

    setIsOrdering(true);
    setOrderMessage('');

    try {
      const orderData = {
        items: cart.items,
        restaurantId: cart.items[0]?.restaurantId || 'rest_1',
        totalAmount: finalTotal,
        deliveryAddress: deliveryAddress.trim()
      };

      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        setOrderMessage('Session expired. Please login again.');
        return;
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0ae3300e/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`
          },
          body: JSON.stringify(orderData)
        }
      );

      const result = await response.json();

      if (response.ok) {
        setOrderMessage('Order placed successfully! 🎉');
        setCart({ items: [], total: 0 });
        setDeliveryAddress('');
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        setOrderMessage(result.error || 'Failed to place order');
      }
    } catch (error) {
      console.error('Order error:', error);
      setOrderMessage('Failed to place order. Please try again.');
    } finally {
      setIsOrdering(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Please Login to View Cart</h2>
            <p className="text-gray-600 mb-6">
              You need to be logged in to view your shopping cart and place orders.
            </p>
            <Button
              onClick={onLoginRequired}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Login / Sign Up
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            size="sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Button>
          <h1 className="text-4xl font-bold text-gray-900">
            Your <span className="text-orange-600">Cart</span>
          </h1>
        </div>

        {cart.items.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Button
              onClick={() => navigate('/menu')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Browse Menu
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Cart Items ({cart.items.length})</h2>
                <Button
                  onClick={clearCart}
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-300 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Cart
                </Button>
              </div>

              {cart.items.map((item) => (
                <Card key={item.id} className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                        {item.description || 'Delicious dish'}
                      </p>
                      <p className="text-lg font-semibold text-orange-600">{formatCurrency(parsePriceToNumber((item as any)?.price))}</p>
                    </div>
                    
                    <div className="flex flex-col items-end space-y-2">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={isUpdating || item.quantity <= 1}
                          className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 rounded-full p-1"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={isUpdating}
                          className="bg-gray-200 hover:bg-gray-300 disabled:opacity-50 rounded-full p-1"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Subtotal</p>
                        <p className="font-semibold">{formatCurrency(parsePriceToNumber((item as any)?.price) * (Number((item as any)?.quantity) || 0))}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-4">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal ({cart.items.length} items)</span>
                    <span>{formatCurrency(computedSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  {computedSubtotal <= 500 && (
                    <div className="text-sm text-gray-600 bg-orange-50 p-2 rounded">
                      Add {formatCurrency(Math.max(0, 500 - computedSubtotal))} more for free delivery!
                    </div>
                  )}
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span className="text-orange-600">{formatCurrency(finalTotal)}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Address *
                  </label>
                  <textarea
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Enter your complete delivery address..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    rows={3}
                  />
                </div>

                {/* Order Message */}
                {orderMessage && (
                  <div className={`mb-4 p-3 rounded-lg ${
                    orderMessage.includes('successfully') 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {orderMessage}
                  </div>
                )}

                {/* Place Order Button */}
                <Button
                  onClick={placeOrder}
                  disabled={isOrdering || cart.items.length === 0}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3"
                >
                  {isOrdering ? (
                    'Placing Order...'
                  ) : (
                    <>
                      <ShoppingBag className="h-5 w-5 mr-2" />
                      Place Order - {formatCurrency(finalTotal)}
                    </>
                  )}
                </Button>

                <p className="text-xs text-gray-500 mt-3 text-center">
                  By placing your order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;