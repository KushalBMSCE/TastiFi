import React, { useState, useEffect } from 'react';
import { Star, ChefHat, Clock, Heart, Sparkles, Quote } from 'lucide-react';

const HomePage = ({ setCurrentPage, setSelectedRestaurant, restaurants }) => {
  const [currentAlternative, setCurrentAlternative] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const featuredRecipes = [
    {
      id: 1,
      name: "Spaghetti Carbonara",
      rating: 4.6,
      emoji: "🍝",
      description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
      image: "https://imgs.search.brave.com/jK2smjqjAbGQ7uzbTMslN5HWdYqrYyyJQn591WPYJiQ/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YWxscmVjaXBlcy5j/b20vdGhtYi9kQXhl/ZUI5cmRCZ1FYSDR0/emxRR05fcE5wN009/LzE1MDB4MC9maWx0/ZXJzOm5vX3Vwc2Nh/bGUoKTptYXhfYnl0/ZXMoMTUwMDAwKTpz/dHJpcF9pY2MoKS8y/NDU3NzUtc3BhZ2hl/dHRpLWFsbGEtY2Fy/Ym9uYXJhLXRoZS10/cmFkaXRpb25hbC1p/dGFsaWFuLXJlY2lw/ZS1zdGVwLTUtMzct/M2IzOWJkMDNmNzM0/NDY1YjllMWRiNGI1/YjE0OTM0N2YuanBn",
      restaurantId: 2 // Pipabu Restaurant ID
    },
    {
      id: 2,
      name: "Garden Salad",
      rating: 4.2,
      emoji: "🥗",
      description: "Fresh mixed greens with seasonal vegetables and house dressing.",
      image: "https://imgs.search.brave.com/Q0VcJWcHOeM3z5gW_LZQZpSnKPiFeCNWqBmEwik3HpA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwMS5ueXQuY29t/L2ltYWdlcy8yMDIz/LzA1LzIzL211bHRp/bWVkaWEvanMtZ3Jl/ZW4tc2FsYWQtd2l0/aC1zb3VyLWNyZWFt/LWFuZC1vbmlvbi12/aW5haWdyZXR0ZS13/Z2t0L2pzLWdyZWVu/LXNhbGFkLXdpdGgt/c291ci1jcmVhbS1h/bmQtb25pb24tdmlu/YWlncmV0dGUtd2dr/dC1tZWRpdW1UaHJl/ZUJ5VHdvNDQwLmpw/Zz9xdWFsaXR5PTc1/JmF1dG89d2VicA",
      restaurantId: 4 // Subway ID
    },
    {
      id: 3,
      name: "Margherita Pizza",
      rating: 4.8,
      emoji: "🍕",
      description: "Traditional Italian pizza with fresh mozzarella, tomatoes, and basil.",
      image: "https://imgs.search.brave.com/iwr0QYKL-26Ohv_I8qvEvGD0ONjmoE_VnA5KKeMDGIM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzcxLzEzLzA5/LzM2MF9GXzI3MTEz/MDkyOF9JMnM1YWo2/VlU1cDdBZmFaTUhJ/MVFkSHdPcDZWQVV0/SS5qcGc",
      restaurantId: 2 // Pipabu Restaurant ID
    },
    {
      id: 4,
      name: "Beef Burger",
      rating: 4.5,
      emoji: "🍔",
      description: "Juicy beef patty with fresh lettuce, tomato, and our signature sauce.",
      image: "https://imgs.search.brave.com/Ta-Du2yPUdHn3AL6g8g_47IU8gYtWWVAhd0hVBPzyAQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDgv/Nzc2Lzc4OC9zbWFs/bC9kZWxpY2lvdXMt/Y2hlZXNlYnVyZ2Vy/LXdpdGgtYmVlZi1j/aGVlc2UtdG9tYXRv/LWFuZC1sZXR0dWNl/LXBob3RvLmpwZw",
      restaurantId: 5 // Burger King ID
    },
    {
      id: 5,
      name: "Chicken Tikka",
      rating: 4.7,
      emoji: "🍗",
      description: "Tender marinated chicken grilled to perfection with aromatic spices.",
      image: "https://imgs.search.brave.com/pO5_4TEIQBZtnzNqiW0rF5qnqaO6hhEBHFvlvqM62Dg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzExLzQwLzMzLzg3/LzM2MF9GXzExNDAz/Mzg3NDhfS0ZmTzVm/Q3pTV0ozOFp1ZUhn/RERLdXMya2FvZUJr/cE0uanBn",
      restaurantId: 3 // KFC ID
    }
  ];

  const inspirationalQuotes = [
    {
      text: "Cooking is like love. It should be entered into with abandon or not at all.",
      author: "Harriet van Horne"
    },
    {
      text: "Food is our common ground, a universal experience.",
      author: "James Beard"
    },
    {
      text: "The only thing I like better than talking about food is eating.",
      author: "John Walters"
    },
    {
      text: "Good food is the foundation of genuine happiness.",
      author: "Auguste Escoffier"
    }
  ];

  // Rotate quotes every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % inspirationalQuotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Enhanced recipe click handler with better error handling and user feedback
  const handleRecipeClick = (recipe) => {
    console.log('Recipe clicked:', recipe); // Debug log
    console.log('Available restaurants:', restaurants); // Debug log
    
    // Find the restaurant that serves this recipe
    const restaurant = restaurants?.find(r => r.id === recipe.restaurantId);
    
    console.log('Found restaurant:', restaurant); // Debug log
    
    if (restaurant) {
      // Set the selected restaurant and navigate to restaurant page
      console.log('Setting restaurant and navigating...'); // Debug log
      setSelectedRestaurant(restaurant);
      setCurrentPage('restaurant');
    } else {
      // Enhanced fallback - show user feedback
      console.warn(`Restaurant with ID ${recipe.restaurantId} not found for recipe ${recipe.name}`);
      
      // If no specific restaurant found, try to find a default one or go to menu
      if (restaurants && restaurants.length > 0) {
        // Use the first available restaurant as fallback
        const fallbackRestaurant = restaurants[0];
        console.log('Using fallback restaurant:', fallbackRestaurant);
        setSelectedRestaurant(fallbackRestaurant);
        setCurrentPage('restaurant');
      } else {
        // Ultimate fallback: go to menu page
        console.log('No restaurants available, going to menu');
        setCurrentPage('menu');
      }
    }
  };

  const alternatives = [
    // Option 1: Animated Chef Hat with Stats
    <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4 animate-bounce">
            <ChefHat className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Master Chef Experience</h3>
            <p className="text-purple-200">Culinary excellence awaits</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-lg p-4 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold mb-1">500+</div>
            <div className="text-sm text-purple-200">Recipes</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold mb-1">50K+</div>
            <div className="text-sm text-purple-200">Happy Cooks</div>
          </div>
        </div>
      </div>
    </div>,

    // Option 2: Rotating Inspirational Quotes
    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
      
      <div className="relative z-10">
        <div className="flex items-center mb-4">
          <Quote className="w-8 h-8 mr-3 text-emerald-200" />
          <h3 className="text-lg font-semibold">Food Wisdom</h3>
        </div>
        
        <div className="min-h-[120px] flex items-center">
          <div key={quoteIndex} className="animate-fade-in">
            <p className="text-lg italic mb-4 leading-relaxed">
              "{inspirationalQuotes[quoteIndex].text}"
            </p>
            <p className="text-emerald-200 font-medium">
              — {inspirationalQuotes[quoteIndex].author}
            </p>
          </div>
        </div>
        
        <div className="flex justify-center mt-4 space-x-2">
          {inspirationalQuotes.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === quoteIndex ? 'bg-white w-6' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>,

    // Option 3: Interactive Floating Food Icons
    <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-4 left-4 text-2xl opacity-30 animate-float-1">🍕</div>
        <div className="absolute top-8 right-8 text-xl opacity-40 animate-float-2">🍔</div>
        <div className="absolute bottom-8 left-8 text-lg opacity-35 animate-float-3">🥗</div>
        <div className="absolute bottom-4 right-4 text-2xl opacity-30 animate-float-1">🍝</div>
        <div className="absolute top-1/2 left-1/2 text-sm opacity-25 animate-float-2">🧄</div>
      </div>
      
      <div className="relative z-10 text-center">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <Sparkles className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Taste the Magic</h3>
        <p className="text-rose-100 mb-4">Where every bite tells a story</p>
        <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
          <p className="text-sm italic">
            "Discover flavors that dance on your palate and create memories that last a lifetime."
          </p>
        </div>
      </div>
    </div>,

    // Option 4: Modern Minimalist with Icons
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Why Choose TastiFi?</h3>
      
      <div className="space-y-4">
        <div className="flex items-center p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center mr-4">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-semibold text-gray-800">Quick & Easy</div>
            <div className="text-sm text-gray-600">30-minute recipes</div>
          </div>
        </div>
        
        <div className="flex items-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-4">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-semibold text-gray-800">Healthy Options</div>
            <div className="text-sm text-gray-600">Nutritious & delicious</div>
          </div>
        </div>
        
        <div className="flex items-center p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mr-4">
            <ChefHat className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-semibold text-gray-800">Expert Curated</div>
            <div className="text-sm text-gray-600">Chef-approved recipes</div>
          </div>
        </div>
      </div>
    </div>
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Alternative Selector */}
        <div className="mb-8 text-center">
          <div className="inline-flex bg-white rounded-lg p-1 shadow-md">
            {['Chef Stats', 'Quotes', 'Magic', 'Features'].map((label, index) => (
              <button
                key={index}
                onClick={() => setCurrentAlternative(index)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  currentAlternative === index
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-orange-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Welcome to <span className="text-orange-500">TastiFi!</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              Discover a world of flavors with our curated selection of recipes and culinary delights. Explore, cook, and indulge in the finest tastes.
            </p>
            <button 
              onClick={() => setCurrentPage('menu')}
              className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors transform hover:scale-105"
            >
              Explore now
            </button>
            
            {/* Dynamic Alternative Section */}
            <div className="mt-12">
              {alternatives[currentAlternative]}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Featured Recipes</h3>
            
            <div className="max-h-[40rem] overflow-y-auto pr-2 custom-scrollbar">
              <div className="space-y-4">
                {featuredRecipes.map((recipe) => (
                  <div 
                    key={recipe.id}
                    onClick={() => handleRecipeClick(recipe)}
                    className="bg-white/15 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 cursor-pointer group relative"
                  >
                    {/* Click indicator */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/30 rounded-full p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex items-start mb-4">
                      <div className="w-20 h-20 bg-white/20 rounded-lg flex items-center justify-center mr-4 shadow-lg flex-shrink-0 group-hover:bg-white/30 transition-colors overflow-hidden">
                        {recipe.image ? (
                          <img 
                            src={recipe.image} 
                            alt={recipe.name}
                            className="w-full h-full object-cover rounded-lg"
                            onError={(e) => {
                              // Fallback to emoji if image fails to load
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'block';
                            }}
                          />
                        ) : null}
                        <div className="text-center" style={{ display: recipe.image ? 'none' : 'block' }}>
                          <div className="text-2xl mb-1">{recipe.emoji}</div>
                          <div className="text-xs text-white/70">Recipe</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-2 group-hover:text-yellow-200 transition-colors">{recipe.name}</h4>
                        <div className="flex items-center mb-2">
                          <Star className="text-yellow-400 fill-current" size={16} />
                          <span className="ml-1 font-medium">{recipe.rating}</span>
                        </div>
                        <p className="text-white/90 text-sm leading-relaxed">{recipe.description}</p>
                      </div>
                    </div>
                    
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Custom Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        
        @keyframes float-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        @keyframes float-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-3deg); }
        }
        
        @keyframes float-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(-8deg); }
        }
        
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        .animate-float-1 {
          animation: float-1 3s ease-in-out infinite;
        }
        
        .animate-float-2 {
          animation: float-2 4s ease-in-out infinite;
        }
        
        .animate-float-3 {
          animation: float-3 3.5s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default HomePage;