import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingCart, X } from 'lucide-react';

// Sample menu items for search demonstration
const sampleMenuItems = [
  { id: 1, name: "Farm House Xtreme Pizza", category: "Pizza", price: 328, image: "🍕" },
  { id: 2, name: "Royal Cheese Burger", category: "Burger", price: 119, image: "🍔" },
  { id: 3, name: "Chocolate Brownie", category: "Dessert", price: 125, image: "🍫" },
  { id: 4, name: "Coca Cola", category: "Drink", price: 45, image: "🥤" },
  { id: 5, name: "Chicken Deluxe Burger", category: "Burger", price: 139, image: "🍔" },
  { id: 6, name: "Margherita Pizza", category: "Pizza", price: 249, image: "🍕" },
  { id: 7, name: "Fresh Orange Juice", category: "Drink", price: 85, image: "🍊" },
  { id: 8, name: "Tiramisu", category: "Dessert", price: 149, image: "🍰" }
];

const Header = ({ currentPage, setCurrentPage, cartItemsCount = 0 }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    // Filter items based on name and category
    const filtered = sampleMenuItems.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );

    setSearchResults(filtered);
    setShowResults(true);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowResults(false);
  };

  // Handle item selection
  const handleItemSelect = (item) => {
    setSearchQuery(item.name);
    setShowResults(false);
    // You can add logic here to navigate to item details or add to cart
    console.log('Selected item:', item);
  };

  // Close results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-orange-500 text-2xl mr-2">
              <svg width="42" height="51" viewBox="0 0 52 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_d_222_351)">
                  <path d="M42.25 3.1C42.25 1.475 40.95 0.5 39.65 0.5H39C33.475 0.5 29.25 6.675 29.25 15.775V18.7C29.25 21.95 30.875 24.875 33.8 26.5C32.825 30.4 32.5 34.625 32.5 34.625V47.625C32.5 50.225 34.775 52.5 37.375 52.5C39.975 52.5 42.25 50.225 42.25 47.625V34.625C42.25 33.325 41.925 30.075 41.275 27.15C41.925 26.5 42.25 25.85 42.25 24.875V3.1ZM23.4 0.5H22.75V11.875C22.75 12.85 22.1 13.5 21.125 13.5C20.15 13.5 19.5 12.85 19.5 11.875V2.125C19.5 1.15 18.85 0.5 17.875 0.5C16.9 0.5 16.25 1.15 16.25 2.125V11.875C16.25 12.85 15.6 13.5 14.625 13.5C13.65 13.5 13 12.85 13 11.875V0.5H12.35C11.05 0.5 9.75 1.8 9.75 3.1V15.125C9.75 18.375 11.7 21.3 14.625 22.6C13.325 27.8 13 34.625 13 34.625V47.625C13 50.225 15.275 52.5 17.875 52.5C20.475 52.5 22.75 50.225 22.75 47.625V34.625C22.75 33 22.425 27.15 21.45 22.6C24.05 21.3 26 18.375 26 15.125V3.1C26 1.8 24.7 0.5 23.4 0.5Z" fill="#EB5E12"/>
                </g>
                <defs>
                  <filter id="filter0_d_222_351" x="6.75" y="0.5" width="40.5" height="60" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dx="1" dy="4"/>
                    <feGaussianBlur stdDeviation="2"/>
                    <feComposite in2="hardAlpha" operator="out"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/>
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_222_351"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_222_351" result="shape"/>
                  </filter>
                </defs>
              </svg>
            </span>
            <div className="text-4xl font-jockey text-gray-800">
              Tasti<span className="text-orange-500">Fi</span>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'home' 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('menu')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'menu' 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              Menu
            </button>
            <button 
              onClick={() => setCurrentPage('account')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'account' 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              Account
            </button>
            <button 
              onClick={() => setCurrentPage('support')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'support' 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              Support
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            {/* Search Bar with Dropdown */}
            <div className="relative" ref={searchRef}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search menu items..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent w-64"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Search Results Dropdown */}
              {showResults && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 max-h-64 overflow-y-auto z-50">
                  {searchResults.length > 0 ? (
                    <div className="py-1">
                      <div className="px-3 py-2 text-xs text-gray-500 border-b">
                        {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                      </div>
                      {searchResults.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleItemSelect(item)}
                          className="w-full flex items-center px-3 py-2 hover:bg-gray-50 transition-colors"
                        >
                          <span className="text-xl mr-3">{item.image}</span>
                          <div className="flex-1 text-left">
                            <div className="font-medium text-gray-900">{item.name}</div>
                            <div className="text-sm text-gray-500">{item.category} • ₹{item.price}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="px-3 py-4 text-center text-gray-500">
                      <div className="text-2xl mb-1">🔍</div>
                      <div className="text-sm">No items found</div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button 
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors"
            >
              <ShoppingCart size={24} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;