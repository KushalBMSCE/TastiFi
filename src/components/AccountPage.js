import React, { useState } from 'react';
import { User, Heart, ShoppingBag, Settings, LogOut, Edit, Camera } from 'lucide-react';

const AccountPage = ({ setCurrentPage }) => {
  const [activeTab, setActiveTab] = useState('profile');
  
  // Mock user data - in a real app, this would come from your backend/state management
  const [userData, setUserData] = useState({
    name: 'Kushal N',
    email: 'kushalnaidu3590@gmail.com',
    phone: '+91 73385 98202',
    address: 'No 68, Ranau Arcade, Gubbalala',
    profileImage: null,
    totalSpent: 42056.50,
    totalOrders: 23,
    memberSince: 'January 2024'
  });

  const [favoriteItems] = useState([
    {
      id: 1,
      name: 'Margherita Pizza',
      restaurant: 'Pizza Palace',
      price: 210,
      image: '🍕'
    },
    {
      id: 2,
      name: 'Chicken Biryani',
      restaurant: 'Spice Garden',
      price: 198,
      image: '🍛'
    },
    {
      id: 3,
      name: 'Chocolate Cake',
      restaurant: 'Sweet Treats',
      price: 179,
      image: '🍰'
    }
  ]);

  const [orderHistory] = useState([
    {
      id: 'ORD001',
      date: '2024-06-01',
      restaurant: 'Pizza Palace',
      items: 3,
      total: 3509,
      status: 'Delivered'
    },
    {
      id: 'ORD002',
      date: '2024-05-28',
      restaurant: 'Spice Garden',
      items: 2,
      total: 2419,
      status: 'Delivered'
    },
    {
      id: 'ORD003',
      date: '2024-05-25',
      restaurant: 'Burger Junction',
      items: 1,
      total: 1759,
      status: 'Delivered'
    }
  ]);

  const handleLogout = () => {
    // In a real app, you'd clear authentication tokens/session
    setCurrentPage('login');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUserData(prev => ({
          ...prev,
          profileImage: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-start space-x-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              {userData.profileImage ? (
                <img
                  src={userData.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={40} className="text-gray-500" />
              )}
            </div>
            <label className="absolute bottom-0 right-0 bg-orange-500 text-white p-1 rounded-full cursor-pointer hover:bg-orange-600 transition-colors">
              <Camera size={16} />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">{userData.name}</h2>
              <button className="text-orange-500 hover:text-orange-600 flex items-center space-x-1">
                <Edit size={16} />
                <span>Edit</span>
              </button>
            </div>
            <p className="text-gray-600 mt-1">{userData.email}</p>
            <p className="text-gray-600">{userData.phone}</p>
            <p className="text-gray-600 mt-2">{userData.address}</p>
            <p className="text-sm text-gray-500 mt-3">Member since {userData.memberSince}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <ShoppingBag className="w-8 h-8 text-orange-500 mx-auto mb-2" />
          <h3 className="text-2xl font-bold text-gray-900">{userData.totalOrders}</h3>
          <p className="text-gray-600">Total Orders</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="w-8 h-8 text-orange-500 mx-auto mb-2 flex items-center justify-center text-4xl font-bold">₹</div>
          <h3 className="text-2xl font-bold text-gray-900">₹{userData.totalSpent.toFixed(2)}</h3>
          <p className="text-gray-600">Total Spent</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <Heart className="w-8 h-8 text-orange-500 mx-auto mb-2" />
          <h3 className="text-2xl font-bold text-gray-900">{favoriteItems.length}</h3>
          <p className="text-gray-600">Favorites</p>
        </div>
      </div>
    </div>
  );

  const renderFavorites = () => (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Your Favorites</h2>
      </div>
      <div className="p-6">
        {favoriteItems.length === 0 ? (
          <div className="text-center py-8">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No favorites yet</p>
            <button 
              onClick={() => setCurrentPage('menu')}
              className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {favoriteItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                <div className="text-4xl">{item.image}</div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <p className="text-gray-600 text-sm">{item.restaurant}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₹{item.price}</p>
                  <button className="text-orange-500 hover:text-orange-600 text-sm">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Order History</h2>
      </div>
      <div className="p-6">
        {orderHistory.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No orders yet</p>
            <button 
              onClick={() => setCurrentPage('menu')}
              className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Order Now
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orderHistory.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">Order #{order.id}</h3>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    {order.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{order.restaurant} • {order.items} items</p>
                  <p>{new Date(order.date).toLocaleDateString()}</p>
                  <p className="font-semibold text-gray-900">₹{order.total.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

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
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-jockey  text-gray-800">My Account</h1>
          <p className="text-gray-600 mt-2">Manage your profile and preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <div className="bg-white rounded-lg shadow p-4 space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 transition-colors ${
                  activeTab === 'profile' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <User size={20} />
                <span>Profile</span>
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 transition-colors ${
                  activeTab === 'favorites' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Heart size={20} />
                <span>Favorites</span>
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 transition-colors ${
                  activeTab === 'orders' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <ShoppingBag size={20} />
                <span>Order History</span>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 transition-colors ${
                  activeTab === 'settings' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Settings size={20} />
                <span>Settings</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'profile' && renderProfile()}
            {activeTab === 'favorites' && renderFavorites()}
            {activeTab === 'orders' && renderOrders()}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Settings</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-700">Email Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-700">Push Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-gray-700">SMS Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;