"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Star, ArrowLeft, Utensils,
  Play, Wine, ArrowRight
} from 'lucide-react';

// --- Types ---
interface FoodItem {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
  desc: string;
  img: string;
}

const Page = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProduct, setSelectedProduct] = useState<FoodItem | null>(null);
  const [cart, setCart] = useState<FoodItem[]>([]);

  const categories = ["All", "Main Course", "Appetizers", "Desserts", "Wine & Drinks"];

  const foodData = useMemo(() => [
    // --- MAIN COURSE (7) ---
    { id: 1, name: "Grilled Salmon Steak", price: 2450, category: "Main Course", rating: 4.8, desc: "Fresh Atlantic salmon grilled with lemon butter sauce.", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "Truffle Mushroom Pasta", price: 1850, category: "Main Course", rating: 4.9, desc: "Creamy fettuccine with authentic Italian black truffle oil.", img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=600" },
    { id: 5, name: "Wagyu Beef Burger", price: 3200, category: "Main Course", rating: 5.0, desc: "Premium Wagyu beef with aged cheddar and caramelized onions.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600" },
    { id: 6, name: "Herb Roasted Chicken", price: 1950, category: "Main Course", rating: 4.7, desc: "Slow-roasted chicken with organic garden herbs.", img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&q=80&w=600" },
    { id: 7, name: "Lobster Thermidor", price: 5500, category: "Main Course", rating: 4.9, desc: "Classic creamy lobster tail with parmesan crust.", img: "https://images.unsplash.com/photo-1553163147-622ab57b6329?auto=format&fit=crop&q=80&w=600" },
    { id: 8, name: "Rack of Lamb", price: 4200, category: "Main Course", rating: 4.8, desc: "New Zealand lamb chops with mint pesto.", img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=600" },
    { id: 9, name: "Wild Mushroom Risotto", price: 1650, category: "Main Course", rating: 4.6, desc: "Arborio rice with porcini and white wine.", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=600" },

    // --- APPETIZERS (7) ---
    { id: 4, name: "Crispy Calamari", price: 1200, category: "Appetizers", rating: 4.5, desc: "Golden fried squid rings with spicy marinara.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600" },
    { id: 10, name: "Beef Carpaccio", price: 2100, category: "Appetizers", rating: 4.8, desc: "Thinly sliced raw beef with capers and arugula.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=600" },
    { id: 11, name: "Bruschetta Trio", price: 950, category: "Appetizers", rating: 4.4, desc: "Toasted bread with tomato, olive, and pesto toppings.", img: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=600" },
    { id: 12, name: "Dynamite Shrimp", price: 1800, category: "Appetizers", rating: 4.9, desc: "Crispy shrimp tossed in a spicy aioli sauce.", img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&q=80&w=600" },
    { id: 13, name: "Stuffed Mushrooms", price: 1100, category: "Appetizers", rating: 4.5, desc: "Button mushrooms filled with herb garlic cheese.", img: "https://images.unsplash.com/photo-1610450531553-6a9bc2632b0a?auto=format&fit=crop&q=80&w=600" },
    { id: 14, name: "Chicken Satay", price: 1300, category: "Appetizers", rating: 4.6, desc: "Grilled skewers served with peanut sauce.", img: "https://images.unsplash.com/photo-1529663297269-6d349ec39b57?auto=format&fit=crop&q=80&w=600" },
    { id: 15, name: "Cheese Platter", price: 2800, category: "Appetizers", rating: 4.7, desc: "Selection of premium international cheeses.", img: "https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&q=80&w=600" },

    // --- DESSERTS (7) ---
    { id: 16, name: "Golden Lava Cake", price: 1100, category: "Desserts", rating: 5.0, desc: "Dark chocolate fondant with molten center.", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=600" },
    { id: 17, name: "Classic Tiramisu", price: 950, category: "Desserts", rating: 4.8, desc: "Espresso-soaked ladyfingers with mascarpone.", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600" },
    { id: 18, name: "Creme Brulee", price: 850, category: "Desserts", rating: 4.7, desc: "Vanilla custard with a burnt sugar crust.", img: "https://images.unsplash.com/photo-1470124113093-39326e54619d?auto=format&fit=crop&q=80&w=600" },
    { id: 19, name: "New York Cheesecake", price: 1200, category: "Desserts", rating: 4.9, desc: "Creamy cheesecake with berry compote.", img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600" },
    { id: 20, name: "Pistachio Baklava", price: 750, category: "Desserts", rating: 4.6, desc: "Flaky pastry with premium pistachios and honey.", img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=600" },
    { id: 21, name: "Macaron Tower", price: 1500, category: "Desserts", rating: 4.5, desc: "Handcrafted french macarons in assorted flavors.", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600" },
    { id: 22, name: "Fruit Sorbet", price: 650, category: "Desserts", rating: 4.4, desc: "Refreshing seasonal fruit frozen puree.", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600" },

    // --- WINE & DRINKS (7) ---
    { id: 3, name: "Cabernet Sauvignon", price: 4500, category: "Wine & Drinks", rating: 5.0, desc: "Premium aged red wine with notes of black cherry.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=600" },
    { id: 23, name: "Chardonnay White", price: 3800, category: "Wine & Drinks", rating: 4.7, desc: "Crisp white wine with citrus undertones.", img: "https://images.unsplash.com/photo-1553361371-9bb220269711?auto=format&fit=crop&q=80&w=600" },
    { id: 24, name: "Vintage Champagne", price: 8500, category: "Wine & Drinks", rating: 5.0, desc: "Celebration bubbly from the French countryside.", img: "https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&q=80&w=600" },
    { id: 25, name: "Old Fashioned Cocktail", price: 1400, category: "Wine & Drinks", rating: 4.8, desc: "Classic whiskey cocktail with orange zest.", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600" },
    { id: 26, name: "Virgin Mojito", price: 850, category: "Wine & Drinks", rating: 4.5, desc: "Refreshing mint and lime non-alcoholic cooler.", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600" },
    { id: 27, name: "Sparkling Water", price: 450, category: "Wine & Drinks", rating: 4.2, desc: "Premium mineral water with light carbonation.", img: "https://images.unsplash.com/photo-1559839914-17aae19cea9e?auto=format&fit=crop&q=80&w=600" },
    { id: 28, name: "Espresso Martini", price: 1600, category: "Wine & Drinks", rating: 4.9, desc: "Perfect blend of premium coffee and vodka.", img: "https://images.unsplash.com/photo-1545438102-799c3991ffb2?auto=format&fit=crop&q=80&w=600" },
  ], []);

  const filteredMenu = activeCategory === "All" ? foodData : foodData.filter(item => item.category === activeCategory);
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-100 font-sans selection:bg-amber-500/30 scroll-smooth">
      
      {/* --- NAVBAR --- */}
      <nav className="sticky top-0 z-[100] bg-black/40 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-amber-500 rounded-full flex items-center justify-center text-amber-500 font-bold text-xl">V</div>
            <div>
              <h1 onClick={() => scrollToSection('home')} className="text-lg font-bold leading-tight cursor-pointer">VIP Restaurant</h1>
              <p className="text-[10px] text-gray-400">Bold Taste • Premium Vibe</p>
            </div>
          </div>
          
          <div className="hidden md:flex gap-8">
            <button onClick={() => scrollToSection('home')} className="text-sm font-medium hover:text-amber-500 transition-colors">Home</button>
            <button onClick={() => scrollToSection('menu')} className="text-sm font-medium hover:text-amber-500 transition-colors">Menu</button>
            {selectedProduct && <button onClick={() => scrollToSection('details')} className="text-sm font-medium hover:text-amber-500 transition-colors">Details</button>}
            <button onClick={() => scrollToSection('checkout')} className="text-sm font-medium hover:text-amber-500 transition-colors">Checkout</button>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => scrollToSection('menu')} className="hidden sm:block bg-white/10 px-4 py-2 rounded-full text-xs font-semibold hover:bg-white/20 transition-all">Explore Menu</button>
            <div className="relative cursor-pointer bg-amber-500 text-black px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2" onClick={() => scrollToSection('checkout')}>
              Cart {cart.length > 0 && <span className="bg-black text-white px-2 rounded-full text-[10px]">{cart.length}</span>}
            </div>
          </div>
        </div>
      </nav>

      <main className="space-y-32 pb-32">
        
        {/* --- HOME SECTION --- */}
        <section id="home" className="max-w-7xl mx-auto px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-10 pt-10">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">VIP Kitchen • Fresh • Premium</span>
              </div>
              <h2 className="text-7xl md:text-9xl font-black leading-[0.9] tracking-tighter">
                Dining that defines <span className="text-amber-500">YOU</span><br/>
                Taste the <span className="text-green-400">Elite Life.</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
                A premium restaurant experience with bold flavors, elite menu, and modern vibe.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => scrollToSection('menu')} className="bg-gradient-to-r from-amber-500 to-yellow-300 text-black px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform">
                  View Menu
                </button>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-10">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                  <div className="text-3xl font-bold">4.9<Star className="inline ml-1 text-amber-500" size={24} fill="currentColor"/></div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold mt-1">Rating</div>
                </div>
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                  <div className="text-3xl font-bold">25k+</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold mt-1">Orders</div>
                </div>
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                  <div className="text-3xl font-bold">VIP</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold mt-1">Quality</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-[#1a1a1a] rounded-[40px] p-8 border border-white/10 relative overflow-hidden group">
                <h3 className="text-3xl font-bold mb-6">Chef's VIP Pick</h3>
                <div className="rounded-3xl overflow-hidden mb-6 aspect-video">
                  <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Chef Special" />
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex items-start gap-4 mb-4">
                  <div className="text-orange-500 mt-1">🔥</div>
                  <div><h4 className="text-sm font-bold uppercase tracking-wider">Premium Ingredients</h4><p className="text-xs text-gray-500 mt-1">Fresh daily.</p></div>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex items-start gap-4">
                  <div className="text-yellow-500 mt-1">⚡</div>
                  <div><h4 className="text-sm font-bold uppercase tracking-wider">Fast Delivery</h4><p className="text-xs text-gray-500 mt-1">30 minutes delivery.</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- MENU SECTION --- */}
        <section id="menu" className="max-w-7xl mx-auto px-6 scroll-mt-24">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-6xl font-black">Our Signature Menu</h2>
            <div className="flex flex-wrap justify-center gap-6 pt-10">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} 
                className={`text-[10px] uppercase tracking-[0.3em] transition-all pb-2 border-b-2 ${activeCategory === cat ? 'border-amber-500 text-amber-500' : 'border-transparent text-gray-500 hover:text-white'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {filteredMenu.map((item) => (
              <div key={item.id} className="group">
                <div className="aspect-[3/4] overflow-hidden relative mb-4 cursor-pointer rounded-2xl" onClick={() => { setSelectedProduct(item); scrollToSection('details'); }}>
                  <img src={item.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt={item.name}/>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform">
                    <button onClick={(e) => { e.stopPropagation(); setCart([...cart, item]); }} className="w-full bg-white text-black py-3 text-[9px] font-bold uppercase tracking-widest rounded-xl">Add To Cart</button>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <span className="text-amber-500 font-bold text-sm">Rs.{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- DETAILS SECTION --- */}
        {selectedProduct && (
          <section id="details" className="max-w-6xl mx-auto px-6 scroll-mt-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center bg-white/5 p-10 rounded-[40px] border border-white/5">
              <img src={selectedProduct.img} className="w-full h-[500px] object-cover rounded-3xl shadow-2xl" alt={selectedProduct.name} />
              <div className="space-y-8">
                <h1 className="text-6xl font-black">{selectedProduct.name}</h1>
                <p className="text-gray-400 font-light leading-relaxed">{selectedProduct.desc}</p>
                <div className="text-4xl text-amber-500 font-bold">Rs. {selectedProduct.price}</div>
                <button onClick={() => { setCart([...cart, selectedProduct]); scrollToSection('checkout'); }} className="w-full bg-amber-500 text-black py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-white transition-all">Add & Checkout</button>
              </div>
            </div>
          </section>
        )}

        {/* --- CHECKOUT SECTION --- */}
        <section id="checkout" className="max-w-4xl mx-auto px-6 scroll-mt-24">
          <h2 className="text-5xl font-black mb-12">Complete Order</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-4">
              <input className="w-full bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-amber-500" placeholder="Full Name"/>
              <input className="w-full bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-amber-500" placeholder="Address"/>
              <button onClick={() => scrollToSection('success')} className="w-full bg-amber-500 text-black py-5 rounded-xl mt-10 font-bold uppercase tracking-widest">Confirm Order (Rs.{cartTotal})</button>
            </div>
            <div className="bg-white/5 p-10 rounded-3xl space-y-4 border border-white/5">
              {cart.length === 0 ? <p className="text-gray-500">Your cart is empty</p> : 
                cart.map((item, i) => <div key={i} className="flex justify-between text-xs tracking-widest uppercase font-bold text-gray-400"><span>{item.name}</span><span>Rs.{item.price}</span></div>)
              }
              <div className="border-t border-white/10 pt-4 flex justify-between font-bold text-xl text-amber-500"><span>TOTAL</span><span>Rs.{cartTotal}</span></div>
            </div>
          </div>
        </section>

        {/* --- SUCCESS SECTION --- */}
        <section id="success" className="text-center py-20 scroll-mt-24">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 text-black font-bold text-4xl shadow-[0_0_30px_rgba(34,197,94,0.3)]">✓</div>
          <h2 className="text-6xl font-black mb-6 italic">Bon Appétit!</h2>
          <p className="text-gray-500 uppercase tracking-widest text-xs mb-10">Your VIP meal is being prepared.</p>
          <button onClick={() => { scrollToSection('home'); setCart([]); }} className="bg-white text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-amber-500 transition-colors">Order More</button>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-black py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 border border-amber-500 rounded-full flex items-center justify-center text-amber-500 font-bold text-sm">V</div>
            <h1 className="text-xl font-bold">VIP Restaurant</h1>
          </div>
          <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em]">© 2026 VIP Dining Group. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Page;