import React, { useState } from 'react';
import { ArrowLeft, Clock, Star, Plus } from 'lucide-react';

const RestaurantPage = ({ 
  selectedRestaurant, 
  menuItems, 
  restaurants, 
  addToCart, 
  setCurrentPage 
}) => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const menuCategories = [
    'Pizzas', 'Garlic Bread', 'Calzone', 'Kebabas', 'Salads', 
    'Cold drinks', 'Happy Meal', 'Desserts', 'Hot drinks', 'Sauces', 'Orbit'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button 
          onClick={() => setCurrentPage('menu')}
          className="flex items-center text-white bg-orange-500 px-4 py-2 rounded-lg mb-6 hover:bg-orange-600 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Restaurants
        </button>
        
        <div className="bg-gray-200 rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-2">Desi Flavours with a blend of Italian aesthetics!</p>
              <h1 className="text-4xl font-bold text-gray-800 mb-6">
                {selectedRestaurant ? selectedRestaurant.name : 'Pipabu Restaurant'} Bengaluru
              </h1>
              
              <div className="flex space-x-4 mb-4">
                <div className="flex items-center bg-red-500 text-white px-4 py-2 rounded-lg">
                  <Clock size={20} className="mr-2" />
                  Delivery in 20-25 Minutes
                </div>
                <div className="flex items-center bg-yellow-500 text-white px-4 py-2 rounded-lg">
                  <Clock size={20} className="mr-2" />
                  Open until 3:00 AM
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-400 rounded-xl p-6 mb-4">
                <div className="text-4xl font-bold text-gray-800">3.4</div>
                <div className="flex justify-center mb-2">
                  {[1,2,3,4].map(i => (
                    <Star key={i} className="text-orange-500 fill-current" size={16} />
                  ))}
                  <Star className="text-gray-300" size={16} />
                </div>
                <p className="text-sm text-gray-600">1,360 reviews</p>
              </div>
              <div className="w-48 h-32 bg-yellow-300 rounded-xl flex items-center justify-center">
                <span className="text-4xl">👩‍🍳</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-4 border-b">
                <div className="flex items-center text-orange-500 mb-4">
                  <span className="text-xl mr-2">🍴</span>
                  <span className="font-semibold">Menu</span>
                </div>
              </div>
              
              <div className="p-0">
                {menuCategories.map((category, index) => (
                  <button
                    key={category}
                    className={`w-full text-left px-6 py-3 hover:bg-orange-50 transition-colors ${
                      index === 0 ? 'bg-orange-500 text-white' : 'text-gray-700'
                    }`}
                    onMouseEnter={() => setHoveredItem(category)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {category}
                    {hoveredItem === category && index !== 0 && (
                      <div className="absolute left-full top-0 ml-2 bg-white border rounded-lg shadow-lg p-4 z-10 min-w-64">
                        <h4 className="font-semibold mb-2">{category} Menu</h4>
                        <p className="text-sm text-gray-600">
                          Explore our delicious {category.toLowerCase()} options
                        </p>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mt-6 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-2 left-2 bg-black/20 text-white px-2 py-1 rounded text-sm">
                -20%
              </div>
              <div className="mb-4">
                <span className="text-orange-400 text-sm">Special Offer</span>
                <h3 className="text-xl font-bold">First Order Discount</h3>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Plus className="text-white" size={24} />
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Order from {selectedRestaurant ? selectedRestaurant.name : 'Restaurant'}
            </h2>
            
            <div className="space-y-6">
              {menuItems.map((item) => (
                <div key={item.id} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                      <div className="flex mb-3">
                        {[...Array(5)].map((_, i) => (
                          <span 
                            key={i} 
                            className={`text-red-500 ${i < item.spiceLevel ? 'opacity-100' : 'opacity-30'}`}
                          >
                            🌶️
                          </span>
                        ))}
                      </div>
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      
                      <div className="flex space-x-3 mb-4">
                        {Object.entries(item.prices).map(([size, price]) => (
                          <button
                            key={size}
                            className={`px-4 py-2 border-2 rounded-lg font-semibold transition-colors ${
                              size === 'Medium' 
                                ? 'bg-green-600 text-white border-green-600' 
                                : 'border-gray-300 text-gray-700 hover:border-green-600'
                            }`}
                          >
                            {size} Rs.{price}
                          </button>
                        ))}
                      </div>
                      
                      <button 
                        onClick={() => addToCart(item)}
                        className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                    
                    <div className="w-32 h-32 bg-orange-100 rounded-full flex items-center justify-center ml-6">
                      <span className="text-4xl">{item.image}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Similar Restaurants</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {restaurants.map((restaurant) => (
                  <div 
                    key={restaurant.id} 
                    className="text-center cursor-pointer hover:transform hover:scale-105 transition-transform"
                  >
                    <div className={`w-20 h-20 ${restaurant.color} rounded-xl flex items-center justify-center text-white text-2xl mb-3 mx-auto`}>
                      {restaurant.logo === "🍟" ? "M" : 
                       restaurant.logo === "🍕" ? "P" : 
                       restaurant.logo === "🍗" ? "KFC" : 
                       restaurant.logo === "⭐" ? "⭐" : 
                       restaurant.logo === "🍔" ? "👑" : "S"}
                    </div>
                    <p className="font-semibold text-sm">{restaurant.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantPage;