import React, { useState } from 'react';
import { Clock, MapPin, Plus, Minus, Trash2 } from 'lucide-react';

const CartPage = () => {
  const [orderData, setOrderData] = useState({
    items: [
      { id: 1, name: 'Spaghetti Carbonara', price: 249, quantity: 1, image: '🍝' },
      { id: 2, name: 'Grilled Steak', price: 389, quantity: 2, image: '🥩' },
      { id: 3, name: 'Farm House Xtreme Pizza', price: 328, quantity: 1, image: '🍕' },
      { id: 4, name: 'Royal Cheese Burger', price: 119, quantity: 1, image: '🍔' }
    ],
    subtotal: 1265,
    deliveryFee: 79,
    packagingFee: 15,
    gst: 63,
    total: 1422
  });

  const [activeTab, setActiveTab] = useState('delivery');

  const updateQuantity = (id, change) => {
    setOrderData(prev => {
      const updatedItems = prev.items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0);
      
      const subtotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const gst = Math.round(subtotal * 0.05);
      const total = subtotal + prev.deliveryFee + prev.packagingFee + gst;
      
      return {
        ...prev,
        items: updatedItems,
        subtotal,
        gst,
        total
      };
    });
  };

  const removeItem = (id) => {
    setOrderData(prev => {
      const updatedItems = prev.items.filter(item => item.id !== id);
      const subtotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const gst = Math.round(subtotal * 0.05);
      const total = subtotal + prev.deliveryFee + prev.packagingFee + gst;
      
      return {
        ...prev,
        items: updatedItems,
        subtotal,
        gst,
        total
      };
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Background Illustrations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 opacity-10 transform rotate-12">
          <div className="text-6xl">🍕</div>
        </div>
        <div className="absolute top-40 right-20 opacity-10 transform -rotate-12">
          <div className="text-5xl">🍔</div>
        </div>
        <div className="absolute bottom-40 left-20 opacity-10 transform rotate-45">
          <div className="text-4xl">🥗</div>
        </div>
        <div className="absolute bottom-20 right-40 opacity-10 transform -rotate-30">
          <div className="text-5xl">🍝</div>
        </div>
        <div className="absolute top-60 left-1/2 opacity-10 transform rotate-90">
          <div className="text-4xl">🍗</div>
        </div>
        <div className="absolute top-80 right-10 opacity-10 transform -rotate-45">
          <div className="text-3xl">🧄</div>
        </div>
        <div className="absolute bottom-60 right-10 opacity-10 transform rotate-20">
          <div className="text-4xl">🥕</div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b">
                <h1 className="text-4xl font-jockey font- text-gray-800">
                  My <span className="text-orange-500">Orders</span>
                </h1>
                <div className="flex space-x-8 mt-4">
                  <button 
                    onClick={() => setActiveTab('delivery')}
                    className={`pb-2 font-semibold transition-colors ${
                      activeTab === 'delivery' 
                        ? 'text-orange-500 border-b-2 border-orange-500' 
                        : 'text-gray-600 hover:text-orange-500'
                    }`}
                  >
                    Delivery
                  </button>
                  <button 
                    onClick={() => setActiveTab('dinein')}
                    className={`pb-2 font-semibold transition-colors ${
                      activeTab === 'dinein' 
                        ? 'text-orange-500 border-b-2 border-orange-500' 
                        : 'text-gray-600 hover:text-orange-500'
                    }`}
                  >
                    Dine-in
                  </button>
                  <button 
                    onClick={() => setActiveTab('takeaway')}
                    className={`pb-2 font-semibold transition-colors ${
                      activeTab === 'takeaway' 
                        ? 'text-orange-500 border-b-2 border-orange-500' 
                        : 'text-gray-600 hover:text-orange-500'
                    }`}
                  >
                    Takeaway
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {/* Delivery Address */}
                <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      No 68, Ranau Arcade, Gubbalala
                    </h2>
                    <p className="text-gray-600 text-sm">Bengaluru, Karnataka 560037</p>
                    <div className="flex items-center text-gray-600 mt-2">
                      <Clock size={16} className="mr-2" />
                      <span className="mr-4">45 mins</span>
                      <MapPin size={16} className="mr-2" />
                      <span>4.8 kms</span>
                    </div>
                  </div>
                  <button className="text-orange-500 hover:text-orange-600 p-2">
                    <span className="text-xl">✏️</span>
                  </button>
                </div>
                
                {/* Cart Items */}
                <div className="space-y-4 mb-8">
                  {orderData.items.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">🛒</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        Your cart is empty
                      </h3>
                      <p className="text-gray-600">Add some delicious items to get started!</p>
                    </div>
                  ) : (
                    orderData.items.map((item) => (
                      <div 
                        key={item.id} 
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow"
                      >
                        <div className="flex items-center flex-1">
                          <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                            <span className="text-2xl">{item.image}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800">{item.name}</h3>
                            <p className="text-orange-500 font-semibold">₹{item.price}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <span className="text-gray-600 mr-4 text-sm">Quantity</span>
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="mx-3 font-semibold min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-red-500 hover:text-red-600 p-2 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                
                {/* Add More Items */}
                {orderData.items.length > 0 && (
                  <button className="w-full py-3 border-2 border-dashed border-orange-300 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors font-semibold">
                    + Add more items
                  </button>
                )}
              </div>
            </div>
          </div>
          
          {/* Order Summary Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm sticky top-8">
              <div className="p-6 border-b">
                <h2 className="text-xl font-bold text-gray-800">Order Summary</h2>
              </div>
              
              <div className="p-6">
                {orderData.items.length === 0 ? (
                  <p className="text-center text-gray-500">No items in cart</p>
                ) : (
                  <>
                    {/* Order Items Summary */}
                    <div className="space-y-3 mb-6">
                      {orderData.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-gray-600">
                            {item.name} x{item.quantity}
                          </span>
                          <span className="font-semibold">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <hr className="my-4" />
                    
                    {/* Price Breakdown */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-semibold">₹{orderData.subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Delivery Fee</span>
                        <span className="font-semibold">₹{orderData.deliveryFee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Packaging Fee</span>
                        <span className="font-semibold">₹{orderData.packagingFee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">GST (5%)</span>
                        <span className="font-semibold">₹{orderData.gst}</span>
                      </div>
                    </div>
                    
                    <hr className="my-4" />
                    
                    {/* Total */}
                    <div className="flex justify-between text-lg font-bold mb-6">
                      <span>Total</span>
                      <span className="text-orange-500">₹{orderData.total}</span>
                    </div>
                    
                    {/* Coupon Section */}
                    <div className="mb-6">
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          placeholder="Enter coupon code"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                          Apply
                        </button>
                      </div>
                    </div>
                    
                    {/* Payment Method */}
                    <div className="mb-6">
                      <h3 className="font-semibold mb-3">Payment Method</h3>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input type="radio" name="payment" className="mr-3" defaultChecked />
                          <span>Cash on Delivery</span>
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="payment" className="mr-3" />
                          <span>Online Payment</span>
                        </label>
                      </div>
                    </div>
                    
                    {/* Place Order Button */}
                    <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                      Place Order - ₹{orderData.total}
                    </button>
                    
                    {/* Estimated Delivery */}
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600">
                        🕐 Estimated delivery: <span className="font-semibold">45-50 mins</span>
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;