export const restaurants = [
    { id: 1, name: "McDonald's", logo: "🍟", color: "bg-red-600" },
    { id: 2, name: "Papa Johns", logo: "🍕", color: "bg-green-600" },
    { id: 3, name: "KFC", logo: "🍗", color: "bg-red-700" },
    { id: 4, name: "Texas Chicken", logo: "⭐", color: "bg-blue-600" },
    { id: 5, name: "Burger King", logo: "🍔", color: "bg-orange-500" },
    { id: 6, name: "Shaurma 1", logo: "🌯", color: "bg-yellow-500" }
  ];
  
  export const menuItems = [
    {
      id: 1,
      name: "Farm House Xtreme Pizza",
      description: "Loaded with fresh vegetables, cheese, and our signature sauce on crispy base",
      spiceLevel: 4,
      image: "🍕",
      prices: { Small: 234, Medium: 328, Large: 409 }
    },
    {
      id: 2,
      name: "Deluxe Pizza",
      description: "Premium toppings with extra cheese and exotic vegetables",
      spiceLevel: 3,
      image: "🍕",
      prices: { Small: 199, Medium: 299, Large: 389 }
    },
    {
      id: 3,
      name: "Tandoori Pizza",
      description: "Spicy tandoori chicken with bell peppers and onions",
      spiceLevel: 5,
      image: "🍕",
      prices: { Small: 289, Medium: 379, Large: 459 }
    },
    {
      id: 4,
      name: "Margherita Pizza",
      description: "Classic Italian pizza with fresh basil, mozzarella and tomato sauce",
      spiceLevel: 1,
      image: "🍕",
      prices: { Small: 179, Medium: 249, Large: 319 }
    },
    {
      id: 5,
      name: "Pepperoni Special",
      description: "Loaded with pepperoni slices and extra cheese",
      spiceLevel: 2,
      image: "🍕",
      prices: { Small: 259, Medium: 349, Large: 429 }
    }
  ];
  
  export const menuCategories = [
    'Pizzas', 'Garlic Bread', 'Calzone', 'Kebabas', 'Salads', 
    'Cold drinks', 'Happy Meal', 'Desserts', 'Hot drinks', 'Sauces', 'Orbit'
  ];
  
  export const burgerItems = [
    {
      id: 101,
      name: "Royal Cheese Burger with extra Fries",
      description: "Juicy beef patty with cheese, lettuce, tomato and our special sauce",
      price: 119,
      image: "🍔",
      category: "burger"
    },
    {
      id: 102,
      name: "Chicken Deluxe Burger",
      description: "Crispy chicken breast with mayo, lettuce and pickles",
      price: 139,
      image: "🍔",
      category: "burger"
    },
    {
      id: 103,
      name: "BBQ Bacon Burger",
      description: "Beef patty with BBQ sauce, bacon and caramelized onions",
      price: 159,
      image: "🍔",
      category: "burger"
    },
    {
      id: 104,
      name: "Veggie Supreme Burger",
      description: "Plant-based patty with fresh vegetables and tahini sauce",
      price: 129,
      image: "🍔",
      category: "burger"
    }
  ];
  
  export const friesItems = [
    {
      id: 201,
      name: "Large French Fries",
      description: "Crispy golden french fries with special seasoning",
      price: 89,
      image: "🍟",
      category: "fries"
    },
    {
      id: 202,
      name: "Cheese Loaded Fries",
      description: "French fries loaded with melted cheese and herbs",
      price: 129,
      image: "🍟",
      category: "fries"
    },
    {
      id: 203,
      name: "Spicy Masala Fries",
      description: "Fries tossed with Indian spices and chat masala",
      price: 109,
      image: "🍟",
      category: "fries"
    },
    {
      id: 204,
      name: "Peri Peri Fries",
      description: "Crispy fries with tangy peri peri seasoning",
      price: 119,
      image: "🍟",
      category: "fries"
    }
  ];
  
  export const featuredRecipes = [
    {
      id: 301,
      name: "Spaghetti Carbonara",
      description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper",
      rating: 4.6,
      image: "🍝",
      cookTime: "25 mins",
      difficulty: "Medium"
    },
    {
      id: 302,
      name: "Garden Salad",
      description: "Fresh mixed greens with seasonal vegetables and house dressing",
      rating: 4.2,
      image: "🥗",
      cookTime: "10 mins",
      difficulty: "Easy"
    },
    {
      id: 303,
      name: "Grilled Steak",
      description: "Perfectly grilled steak with herbs and garlic butter",
      rating: 4.8,
      image: "🥩",
      cookTime: "20 mins",
      difficulty: "Hard"
    }
  ];
  
  export const drinkItems = [
    {
      id: 401,
      name: "Coca Cola",
      description: "Classic refreshing cola drink",
      price: 45,
      image: "🥤",
      category: "drinks",
      size: "330ml"
    },
    {
      id: 402,
      name: "Fresh Orange Juice",
      description: "Freshly squeezed orange juice with pulp",
      price: 85,
      image: "🍊",
      category: "drinks",
      size: "250ml"
    },
    {
      id: 403,
      name: "Iced Tea",
      description: "Refreshing iced tea with lemon and mint",
      price: 55,
      image: "🧊",
      category: "drinks",
      size: "300ml"
    },
    {
      id: 404,
      name: "Mango Lassi",
      description: "Traditional Indian yogurt drink with mango",
      price: 75,
      image: "🥭",
      category: "drinks",
      size: "250ml"
    }
  ];
  
  export const dessertItems = [
    {
      id: 501,
      name: "Chocolate Brownie",
      description: "Rich chocolate brownie with vanilla ice cream",
      price: 125,
      image: "🍫",
      category: "desserts"
    },
    {
      id: 502,
      name: "Tiramisu",
      description: "Classic Italian coffee-flavored dessert",
      price: 149,
      image: "🍰",
      category: "desserts"
    },
    {
      id: 503,
      name: "Gulab Jamun",
      description: "Traditional Indian sweet dumplings in sugar syrup",
      price: 99,
      image: "🍯",
      category: "desserts"
    }
  ];
  
  export const sauceItems = [
    {
      id: 601,
      name: "Garlic Mayo",
      description: "Creamy garlic mayonnaise sauce",
      price: 25,
      image: "🧄",
      category: "sauces"
    },
    {
      id: 602,
      name: "BBQ Sauce",
      description: "Smoky barbecue sauce",
      price: 30,
      image: "🔥",
      category: "sauces"
    },
    {
      id: 603,
      name: "Hot Sauce",
      description: "Spicy chili sauce",
      price: 35,
      image: "🌶️",
      category: "sauces"
    }
  ];
  
  export const garlicBreadItems = [
    {
      id: 701,
      name: "Classic Garlic Bread",
      description: "Fresh bread with garlic butter and herbs",
      price: 89,
      image: "🥖",
      category: "garlic bread"
    },
    {
      id: 702,
      name: "Cheese Garlic Bread",
      description: "Garlic bread topped with melted cheese",
      price: 119,
      image: "🧀",
      category: "garlic bread"
    }
  ];
  
  export const calzoneItems = [
    {
      id: 801,
      name: "Veggie Calzone",
      description: "Folded pizza with mixed vegetables and cheese",
      price: 199,
      image: "🥟",
      category: "calzone"
    },
    {
      id: 802,
      name: "Chicken Calzone",
      description: "Folded pizza with chicken, cheese and herbs",
      price: 249,
      image: "🥟",
      category: "calzone"
    }
  ];
  
  export const kebabaItems = [
    {
      id: 901,
      name: "Chicken Seekh Kebab",
      description: "Spiced minced chicken grilled on skewers",
      price: 179,
      image: "🍢",
      category: "kebabas"
    },
    {
      id: 902,
      name: "Mutton Kebab",
      description: "Tender mutton pieces marinated and grilled",
      price: 249,
      image: "🍢",
      category: "kebabas"
    }
  ];
  
  export const saladItems = [
    {
      id: 1001,
      name: "Caesar Salad",
      description: "Crisp romaine lettuce with Caesar dressing and croutons",
      price: 149,
      image: "🥗",
      category: "salads"
    },
    {
      id: 1002,
      name: "Greek Salad",
      description: "Fresh vegetables with feta cheese and olive oil",
      price: 169,
      image: "🥗",
      category: "salads"
    }
  ];
  
  export const happyMealItems = [
    {
      id: 1101,
      name: "Kids Burger Meal",
      description: "Mini burger with fries and a toy",
      price: 149,
      image: "🍔",
      category: "happy meal"
    },
    {
      id: 1102,
      name: "Chicken Nuggets Meal",
      description: "6 pieces chicken nuggets with fries and drink",
      price: 159,
      image: "🍗",
      category: "happy meal"
    }
  ];
  
  export const hotDrinksItems = [
    {
      id: 1201,
      name: "Coffee",
      description: "Freshly brewed coffee",
      price: 65,
      image: "☕",
      category: "hot drinks"
    },
    {
      id: 1202,
      name: "Masala Tea",
      description: "Traditional Indian spiced tea",
      price: 45,
      image: "🍵",
      category: "hot drinks"
    },
    {
      id: 1203,
      name: "Hot Chocolate",
      description: "Rich and creamy hot chocolate",
      price: 85,
      image: "🍫",
      category: "hot drinks"
    }
  ];
  
  export const orbitItems = [
    {
      id: 1301,
      name: "Orbit Chewing Gum",
      description: "Sugar-free mint chewing gum",
      price: 10,
      image: "🍃",
      category: "orbit"
    }
  ];
  
  // Sample cart data structure
  export const sampleCartData = {
    items: [
      { id: 1, name: 'Spaghetti Carbonara', price: 249, quantity: 1, image: '🍝' },
      { id: 2, name: 'Grilled Steak', price: 389, quantity: 2, image: '🥩' },
      { id: 3, name: 'Farm House Xtreme Pizza', price: 328, quantity: 1, image: '🍕' },
      { id: 4, name: 'Royal Cheese Burger', price: 119, quantity: 1, image: '🍔' }
    ],
    subtotal: 1264,
    deliveryFee: 79,
    packagingFee: 15,
    gst: 63,
    total: 1421
  };
  
  // Restaurant details
  export const restaurantDetails = {
    id: 1,
    name: "Pipabu Restaurant Bengaluru",
    description: "Desi Flavours with a blend of Italian aesthetics!",
    rating: 3.4,
    reviews: 1360,
    deliveryTime: "20-25 Minutes",
    openUntil: "3:00 AM",
    distance: "4.8 kms",
    image: "👩‍🍳"
  };
  
  // Address data
  export const sampleAddress = {
    street: "No 68, Ranau Arcade, Gubbalala",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560037",
    deliveryTime: "45 mins",
    distance: "4.8 kms"
  };
  
  // All menu items organized by category
  export const allMenuItems = {
    pizzas: menuItems,
    burgers: burgerItems,
    fries: friesItems,
    'garlic bread': garlicBreadItems,
    calzone: calzoneItems,
    kebabas: kebabaItems,
    salads: saladItems,
    'cold drinks': drinkItems,
    'happy meal': happyMealItems,
    desserts: dessertItems,
    'hot drinks': hotDrinksItems,
    sauces: sauceItems,
    orbit: orbitItems
  };
  
  // Helper function to get items by category
  export const getItemsByCategory = (category) => {
    const categoryKey = category.toLowerCase().replace(' ', '');
    return allMenuItems[categoryKey] || [];
  };
  
  // Helper function to get all items
  export const getAllItems = () => {
    return Object.values(allMenuItems).flat();
  };