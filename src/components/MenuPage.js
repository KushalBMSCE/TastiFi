import React from 'react';
import { Plus } from 'lucide-react';
import { burgerItems, friesItems } from '../data/mockData';

const MenuPage = ({ restaurants, setSelectedRestaurant, setCurrentPage }) => {
  const handleRestaurantClick = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setCurrentPage('restaurant');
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-orange-500 mb-4">Burgers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {burgerItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                        <p className="font-bold text-lg">Rs.{item.price}/-</p>
                      </div>
                      <div className="w-20 h-20 bg-orange-100 rounded-lg flex items-center justify-center ml-4">
                        <span className="text-3xl">{item.image}</span>
                      </div>
                    </div>
                    <button className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors ml-auto">
                      <Plus size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-orange-500 mb-4">Fries</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {friesItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                        <p className="font-bold text-lg">Rs.{item.price}/-</p>
                      </div>
                      <div className="w-20 h-20 bg-orange-100 rounded-lg flex items-center justify-center ml-4">
                        <span className="text-3xl">{item.image}</span>
                      </div>
                    </div>
                    <button className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors ml-auto">
                      <Plus size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-orange-500 mb-6">Restaurants</h2>
            <div className="space-y-4">
              {restaurants.map((restaurant) => (
                <div 
                  key={restaurant.id}
                  onClick={() => handleRestaurantClick(restaurant)}
                  className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer transform hover:scale-105"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 ${restaurant.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                        {restaurant.logo === "🍟" ? "M" : 
                        restaurant.logo === "🍕" ? "P" : 
                        restaurant.logo === "🍗" ? "KFC" : 
                        restaurant.logo === "⭐" ? "⭐" : 
                        restaurant.logo === "🍔" ? "👑" : "S"}
                    </div>
                    <h3 className="font-semibold text-lg">{restaurant.name}</h3>
                </div>
            </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;