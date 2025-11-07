import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignUpPage from './components/SignUpPage';
import Header from './components/Header';
import HomePage from './components/HomePage';
import MenuPage from './components/MenuPage';
import RestaurantPage from './components/RestaurantPage';
import CartPage from './components/CartPage';
import AccountPage from './components/AccountPage';
import SupportPage from './components/SupportPage';
import { restaurants, menuItems } from './data/mockData';
import './App.css';

const TastiFiApp = () => {
  // Start with landing page instead of login
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item, size = 'Medium') => {
    const cartItem = {
      ...item,
      selectedSize: size,
      price: item.prices[size],
      quantity: 1,
      id: Date.now()
    };
    setCartItems([...cartItems, cartItem]);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage setCurrentPage={setCurrentPage} />;
      case 'login':
        return <LoginPage setCurrentPage={setCurrentPage} />;
      case 'signup':
        return <SignUpPage setCurrentPage={setCurrentPage} />;
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'menu':
        return (
          <MenuPage 
            restaurants={restaurants}
            setSelectedRestaurant={setSelectedRestaurant}
            setCurrentPage={setCurrentPage}
          />
        );
      case 'restaurant':
        return (
          <RestaurantPage 
            selectedRestaurant={selectedRestaurant}
            menuItems={menuItems}
            restaurants={restaurants}
            addToCart={addToCart}
            setCurrentPage={setCurrentPage}
          />
        );
      case 'cart':
        return <CartPage cartItems={cartItems} setCartItems={setCartItems} />;
      case 'account':
        return <AccountPage setCurrentPage={setCurrentPage} />;
      case 'support':
        return <SupportPage />;
      default:
        return <LandingPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      {/* Only show header for logged-in pages, not for landing, login, or signup */}
      {currentPage !== 'landing' && currentPage !== 'login' && currentPage !== 'signup' && (
        <Header 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          cartItemsCount={cartItems.length}
        />
      )}
      {renderCurrentPage()}
    </div>
  );
};

export default TastiFiApp;