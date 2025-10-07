import React, { useState } from "react";
import { ShoppingBag, Moon } from "lucide-react";

// --- Banner & Contact Card Components ---
function ContactCard() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-sm">
      <h2 className="text-xl font-bold text-gray-800 flex items-center mb-4">
        Meaty Bar Resto
        <span className="ml-2 text-green-500">✔️</span>
      </h2>

      <div className="space-y-3 text-sm text-gray-700">
        <div className="flex items-start">
          <span className="mr-2">📍</span>
          <p>
            1890 Market St
            <br />
            San Francisco, CA 94102
          </p>
        </div>

        <div className="flex items-center cursor-pointer text-blue-600 hover:underline">
          <span className="mr-2">🧭</span>
          <p>Get Directions</p>
        </div>

        <div className="flex items-center">
          <span className="mr-2">📞</span>
          <p>(415) 985-4821</p>
        </div>

        <div className="flex items-center">
          <span className="mr-2">🌐</span>
          <a
            href="https://meatybarresto.com"
            className="text-blue-600 hover:underline"
          >
            meatybarresto.com
          </a>
        </div>

        <div className="flex items-center">
          <span className="mr-2">📧</span>
          <p>Send to your Phone</p>
        </div>
      </div>
    </div>
  );
}

// --- Menu Data ---
const MENU_CATEGORIES = [
  "Popular Dishes", "Salads", "Snaks", "Burgers", "Steaks",
  "Hot Dishes", "Dessert", "Kid Food", "Vegan", "More"
];

const FOOD_ITEMS = [
  { id: 1, name: "Black Burger", description: "Black brioche, marbled beef, barbecue sauce, onion caramel", price: 25, weight: 250, icon: "https://placehold.co/400x300/1e1e1e/fff?text=Black+Burger" },
  { id: 2, name: "Classic Berger", description: "Marbled beef, author's taste, french fries, tomato sauce", price: 18, weight: 250, icon: "https://placehold.co/400x300/FFA500/fff?text=Classic+Burger" },
  { id: 3, name: "Quesadilla Chicken", description: "Cheese tortilla, smoked chicken, cheese, served", price: 18, weight: 250, icon: "https://placehold.co/400x300/F08080/fff?text=Quesadilla+Chicken" },
  { id: 4, name: "Classic Roast Beef", description: "Beef tenderloin served with pickled onions, rye bread slices", price: 18, weight: null, icon: "https://placehold.co/400x300/8B0000/fff?text=Classic+Roast+Beef" },
  { id: 5, name: "Cheese Sticks", description: "Cheese breaded with coen pepper. Served with tartar sauce", price: 25, weight: 250, icon: "https://placehold.co/400x300/D3D3D3/000?text=Cheese+Sticks" },
  { id: 6, name: "Striploin", description: "Premium cut from the lumbar part. Degree of frying medium", price: 25, weight: 250, icon: "https://placehold.co/400x300/556B2F/fff?text=Striploin+Steak" },
  { id: 7, name: "Round Steak", description: "Pork neck steak, chili-based. Served with cabbage in dau", price: 25, weight: null, icon: "https://placehold.co/400x300/A0522D/fff?text=Round+Steak" },
  { id: 8, name: "Cheesy Fries", description: "Crispy fries covered in melted cheddar and bacon bits.", price: 15, weight: 250, icon: "https://placehold.co/400x300/FFD700/000?text=Cheesy+Fries" },
];

// --- Helper Components ---
const MenuTab = ({ category, isActive, onClick }) => (
  <div 
    className="py-2 px-4 cursor-pointer text-sm font-medium transition duration-200"
    onClick={() => onClick(category)}
  >
    <span 
      className={`relative ${isActive ? 'text-purple-600 font-semibold' : 'text-gray-500 hover:text-purple-500'}`}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {category}
      {isActive && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-0.5 bg-purple-600 rounded-full" />
      )}
    </span>
  </div>
);

const FoodCard = ({ item }) => {
  const buttonOrange = '#FF6B3E'; 

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden relative max-w-[300px]"
    >
      {/* Image Area */}
      <div 
        className="h-44 w-full relative"
        style={{
          backgroundImage: `url(${item.icon})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {item.weight && (
          <div className="absolute top-4 left-4 bg-black/50 text-white text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
            {item.weight} g
          </div>
        )}
        <div className="absolute top-4 right-4 text-white bg-black/50 p-1.5 rounded-full backdrop-blur-sm">
          <Moon className="w-4 h-4" />
        </div>
        <div 
          className="absolute bottom-4 left-4 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md"
          style={{ backgroundColor: buttonOrange }}
        >
          ${item.price}
        </div>
        <button 
          className="absolute bottom-4 right-4 p-2 rounded-full text-white transition duration-150 active:scale-95 shadow-lg"
          style={{ backgroundColor: buttonOrange }}
          aria-label="Add to cart"
        >
          <ShoppingBag className="w-5 h-5" />
        </button>
      </div>

      {/* Text Area */}
      <div className="p-4 flex flex-col justify-between min-h-[180px]">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h3>
        <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
};

// --- Merged ProductPage Component ---
export default function ProductPage() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* Banner Section */}
      <div className="flex w-11/12 h-[500px] mx-auto mt-4 overflow-hidden">
        <div className="flex-[3]">
          <img
            src="/abc.png"
            alt="Meaty Bar Resto"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex-[1] flex items-start mt-16">
          <ContactCard />
        </div>
      </div>

      {/* Menu Tabs */}
      <nav className="sticky top-0 z-20 bg-white shadow-md rounded-b-xl py-3 px-4 sm:px-8 max-w-7xl mx-auto mt-8">
        <div className="flex overflow-x-auto space-x-6 whitespace-nowrap scrollbar-hide">
          {MENU_CATEGORIES.map(category => (
            <MenuTab 
              key={category} 
              category={category} 
              isActive={category === activeCategory} 
              onClick={setActiveCategory} 
            />
          ))}
        </div>
      </nav>

      {/* Food Cards Grid */}
      <main className="max-w-7xl mx-auto pt-8 pb-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {FOOD_ITEMS.map(item => (
          <FoodCard key={item.id} item={item} />
        ))}
      </main>

      {/* Professional Footer */}
      
    </div>
  );
}
