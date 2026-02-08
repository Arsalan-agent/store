"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, User, X, Search, Heart, ChevronDown, 
  Phone, Mail, ArrowLeft, Star, ShieldCheck, Truck, 
  Facebook, Instagram, Twitter, Menu, Settings, Hammer, 
  Drill, Zap, PenTool, Gavel, Droplets, Construction,
  Lightbulb, Box, Scissors, HardHat, Wrench, Thermometer,
  Facebook as FbIcon, Instagram as IgIcon, Youtube
} from 'lucide-react';

// --- Types & Config ---
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  brand: string;
  desc: string;
  img: string;
}

const Page = () => {
  // Navigation & Cart States
  const [view, setView] = useState<'home' | 'shop' | 'category-items' | 'details' | 'checkout' | 'success'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Data Mapping (20 Categories with Real Industrial Icons)
  const categoriesData = [
    { name: "Power Tools", icon: <Drill size={22}/> },
    { name: "Hand Tools", icon: <Hammer size={22}/> },
    { name: "Safety Gear", icon: <HardHat size={22}/> },
    { name: "Electrical", icon: <Zap size={22}/> },
    { name: "Plumbing", icon: <Droplets size={22}/> },
    { name: "Construction", icon: <Construction size={22}/> },
    { name: "Welding", icon: <Gavel size={22}/> },
    { name: "Painting", icon: <PenTool size={22}/> },
    { name: "Measurement", icon: <Settings size={22}/> },
    { name: "Automotive", icon: <Wrench size={22}/> },
    { name: "Woodworking", icon: <Scissors size={22}/> },
    { name: "Lighting", icon: <Lightbulb size={22}/> },
    { name: "Generators", icon: <Thermometer size={22}/> },
    { name: "Tool Storage", icon: <Box size={22}/> },
    { name: "Fasteners", icon: <Settings size={22}/> },
    { name: "Abrasives", icon: <Wrench size={22}/> },
    { name: "Locks & Keys", icon: <ShieldCheck size={22}/> },
    { name: "Pumps", icon: <Droplets size={22}/> },
    { name: "Gardening", icon: <Construction size={22}/> },
    { name: "Hardware", icon: <Hammer size={22}/> }
  ];

  // 2. Product Engine: 200 Real-styled Products
  const allProducts = useMemo(() => {
    const temp: Product[] = [];
    categoriesData.forEach((cat, cIdx) => {
      for (let i = 1; i <= 10; i++) {
        temp.push({
          id: (cIdx * 10) + i,
          name: `${cat.name} Industrial Pro-${i}`,
          price: Math.floor(Math.random() * 45000) + 1200,
          category: cat.name,
          brand: "Anwer Pro",
          desc: "Industrial grade quality with high durability and long-lasting performance. Certified for heavy-duty use.",
          img: `https://images.unsplash.com/photo-1530124560676-41bc1275d428?w=500&q=80` // Optimized Image Placeholder
        });
      }
    });
    return temp;
  }, []);

  const filteredProducts = allProducts.filter(p => p.category === selectedCategory);
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-white text-[#232f3e] font-sans">
      
      {/* --- TOP BAR --- */}
      <div className="bg-[#e41e26] text-white py-1.5 px-4 md:px-12 flex justify-between items-center text-[11px] font-bold">
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-1.5"><Phone size={12}/> +92 321 4455667</span>
          <span className="hidden sm:flex items-center gap-1.5 border-l border-white/30 pl-6"><Mail size={12}/> sales@anwerhardware.com</span>
        </div>
        <div className="flex gap-4">
          <FbIcon size={14} className="hover:scale-110 cursor-pointer"/>
          <IgIcon size={14} className="hover:scale-110 cursor-pointer"/>
          <Youtube size={14} className="hover:scale-110 cursor-pointer"/>
        </div>
      </div>

      {/* --- MAIN HEADER --- */}
      <header className="sticky top-0 z-[100] bg-white border-b-2 border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="cursor-pointer flex items-center gap-2" onClick={() => setView('home')}>
             <div className="bg-[#232f3e] text-white p-2 rounded text-xl font-black italic">AH</div>
             <h1 className="text-2xl font-black text-[#232f3e] uppercase tracking-tighter">Anwer<span className="text-[#e41e26]">Hardware</span></h1>
          </div>

          {/* Search Box */}
          <div className="w-full md:max-w-xl flex relative">
            <input 
              type="text" 
              placeholder="Search 10,000+ Hardware Products..." 
              className="w-full border-2 border-[#232f3e] rounded-l-md px-5 py-2.5 outline-none focus:border-[#e41e26] text-sm font-medium"
            />
            <button className="bg-[#232f3e] text-white px-8 rounded-r-md hover:bg-[#e41e26] transition-all font-black text-xs uppercase flex items-center gap-2">
              <Search size={18}/> Search
            </button>
          </div>

          {/* User & Cart */}
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center cursor-pointer group relative" onClick={() => setView('checkout')}>
               <div className="relative">
                 <ShoppingBag className="text-[#232f3e] group-hover:text-[#e41e26]" size={28}/>
                 <span className="absolute -top-1 -right-2 bg-[#e41e26] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white shadow-lg">
                   {cart.length}
                 </span>
               </div>
               <span className="text-[9px] font-black mt-1 uppercase text-gray-400">Rs.{cartTotal.toLocaleString()}</span>
            </div>
            <div className="hidden sm:flex flex-col items-center cursor-pointer group">
               <User className="text-[#232f3e] group-hover:text-[#e41e26]" size={28}/>
               <span className="text-[9px] font-black mt-1 uppercase text-gray-400">Account</span>
            </div>
          </div>
        </div>

        {/* --- NAVIGATION MENU --- */}
        <nav className="bg-white border-t border-gray-100 shadow-sm hidden md:block">
          <div className="max-w-7xl mx-auto px-8 flex items-center">
            {/* Mega Menu Toggle */}
            <div 
              onMouseEnter={() => setIsMenuOpen(true)}
              onMouseLeave={() => setIsMenuOpen(false)}
              className="bg-[#232f3e] text-white px-8 py-3.5 flex items-center gap-3 font-black text-xs uppercase cursor-pointer hover:bg-[#e41e26] transition-all relative"
            >
              <Menu size={18}/> All Departments <ChevronDown size={14} className={isMenuOpen ? "rotate-180" : ""}/>
              
              {/* Dropdown Grid */}
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="absolute top-full left-0 w-[800px] bg-white text-[#232f3e] shadow-2xl border-t-4 border-[#e41e26] p-6 grid grid-cols-4 gap-4 z-[200]"
                  >
                    {categoriesData.map(cat => (
                      <div 
                        key={cat.name} 
                        onClick={() => { setView('category-items'); setSelectedCategory(cat.name); }}
                        className="flex items-center gap-3 p-2 hover:bg-gray-50 hover:text-[#e41e26] rounded transition-all cursor-pointer border-b border-gray-50"
                      >
                        <span className="text-gray-400 group-hover:text-[#e41e26]">{cat.icon}</span>
                        <span className="text-[11px] font-black uppercase">{cat.name}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Links */}
            <div className="flex items-center gap-10 ml-10">
               {['Home', 'Shop', 'Brands', 'Wholesale', 'Contact'].map((link) => (
                 <button 
                  key={link} 
                  onClick={() => link === 'Shop' ? setView('shop') : setView('home')}
                  className="text-[12px] font-black uppercase text-[#232f3e] hover:text-[#e41e26] transition-colors tracking-tight py-4"
                 >
                   {link}
                 </button>
               ))}
            </div>
          </div>
        </nav>
      </header>

      {/* --- DYNAMIC PAGE VIEWS --- */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <AnimatePresence mode="wait">

          {/* HOME / HERO VIEW */}
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
               {/* Hero Banner */}
               <div className="w-full h-[400px] bg-[#232f3e] rounded-3xl relative overflow-hidden flex items-center px-12 text-white">
                  <div className="max-w-lg z-10">
                    <h2 className="text-5xl font-black italic leading-none mb-4 uppercase">Heavy Duty Tools <br/><span className="text-[#e41e26]">For Professionals</span></h2>
                    <p className="text-gray-300 text-sm font-medium mb-8 uppercase tracking-widest">Get up to 40% Off on Industrial Power Drills & Welding Kits.</p>
                    <button onClick={() => setView('shop')} className="bg-[#e41e26] text-white px-10 py-4 font-black rounded-lg hover:scale-105 transition-all uppercase text-sm">Shop All Categories</button>
                  </div>
                  <div className="absolute right-[-100px] bottom-[-50px] opacity-20"><Drill size={500}/></div>
               </div>

               {/* Features Grid */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div className="p-6 bg-gray-50 rounded-2xl flex flex-col items-center">
                    <Truck className="text-[#e41e26] mb-4" size={40}/>
                    <h4 className="font-black uppercase text-sm">Free Shipping</h4>
                    <p className="text-xs text-gray-500 mt-1">On orders over Rs. 10,000</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-2xl flex flex-col items-center">
                    <ShieldCheck className="text-[#e41e26] mb-4" size={40}/>
                    <h4 className="font-black uppercase text-sm">1 Year Warranty</h4>
                    <p className="text-xs text-gray-500 mt-1">Official Brand Warranty</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-2xl flex flex-col items-center">
                    <Settings className="text-[#e41e26] mb-4" size={40}/>
                    <h4 className="font-black uppercase text-sm">24/7 Support</h4>
                    <p className="text-xs text-gray-500 mt-1">Dedicated Support Team</p>
                  </div>
               </div>
            </motion.div>
          )}

          {/* SHOP (ALL CATEGORIES) */}
          {view === 'shop' && (
            <motion.div key="shop" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="flex items-center gap-4 mb-10">
                 <h2 className="text-3xl font-black uppercase text-[#232f3e] italic">Shop By Department</h2>
                 <div className="h-1 flex-1 bg-gray-100"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {categoriesData.map((cat) => (
                  <div 
                    key={cat.name} 
                    onClick={() => { setSelectedCategory(cat.name); setView('category-items'); }}
                    className="group bg-white border-2 border-gray-100 p-8 rounded-3xl flex flex-col items-center cursor-pointer hover:border-[#e41e26] hover:shadow-2xl transition-all"
                  >
                    <div className="text-gray-300 group-hover:text-[#e41e26] group-hover:scale-110 transition-all mb-4">{cat.icon}</div>
                    <h3 className="font-black text-xs uppercase text-[#232f3e] text-center">{cat.name}</h3>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* CATEGORY ITEMS LIST */}
          {view === 'category-items' && (
            <motion.div key="cat-items" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
               <button onClick={() => setView('shop')} className="flex items-center gap-2 text-gray-400 font-black mb-8 hover:text-[#e41e26] uppercase text-xs">
                 <ArrowLeft size={16}/> Back to Departments
               </button>
               <h2 className="text-4xl font-black uppercase text-[#232f3e] italic mb-10">{selectedCategory} Collection</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                 {filteredProducts.map((p) => (
                   <div key={p.id} className="bg-white border rounded-2xl overflow-hidden group transition-all hover:shadow-2xl">
                     <div className="aspect-square bg-gray-50 relative overflow-hidden" onClick={() => { setSelectedProduct(p); setView('details'); }}>
                        <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={p.name}/>
                        <div className="absolute top-4 left-4 bg-[#e41e26] text-white text-[10px] font-black px-2 py-1">TOP RATED</div>
                     </div>
                     <div className="p-6 text-center">
                        <p className="text-[10px] font-bold text-gray-400 mb-1">{p.brand}</p>
                        <h3 className="font-black text-[#232f3e] truncate text-sm">{p.name}</h3>
                        <div className="text-xl font-black text-[#e41e26] mt-3">Rs. {p.price.toLocaleString()}</div>
                        <button 
                          onClick={() => setCart([...cart, p])}
                          className="mt-5 w-full bg-[#232f3e] text-white py-3 rounded-lg text-[11px] font-black uppercase hover:bg-[#e41e26] transition-all"
                        >
                          Add to Cart
                        </button>
                     </div>
                   </div>
                 ))}
               </div>
            </motion.div>
          )}

          {/* PRODUCT DETAILS VIEW */}
          {view === 'details' && selectedProduct && (
            <motion.div key="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-12 rounded-3xl border">
               <div className="rounded-2xl overflow-hidden border shadow-lg">
                  <img src={selectedProduct.img} className="w-full h-full object-cover" alt={selectedProduct.name} />
               </div>
               <div className="space-y-6">
                  <div className="text-[#e41e26] font-black text-xs uppercase tracking-[0.2em]">{selectedProduct.category}</div>
                  <h1 className="text-5xl font-black text-[#232f3e] leading-tight">{selectedProduct.name}</h1>
                  <div className="flex items-center gap-2 text-yellow-500"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><span className="text-gray-400 text-xs font-bold">(150+ Reviews)</span></div>
                  <div className="text-4xl font-black text-[#e41e26] pt-4">Rs. {selectedProduct.price.toLocaleString()}</div>
                  <p className="text-gray-500 leading-relaxed pt-6 border-t font-medium">{selectedProduct.desc}</p>
                  <div className="grid grid-cols-2 gap-4 pt-10">
                     <button onClick={() => { setCart([...cart, selectedProduct]); setView('checkout'); }} className="bg-[#e41e26] text-white py-4 font-black rounded-xl uppercase shadow-lg shadow-red-200">Buy It Now</button>
                     <button onClick={() => setCart([...cart, selectedProduct])} className="bg-[#232f3e] text-white py-4 font-black rounded-xl uppercase">Add To Cart</button>
                  </div>
                  <div className="flex gap-8 pt-6 border-t">
                     <div className="flex items-center gap-2 text-[10px] font-black"><Truck size={16} className="text-green-600"/> EXPRESS DELIVERY</div>
                     <div className="flex items-center gap-2 text-[10px] font-black"><ShieldCheck size={16} className="text-blue-600"/> SECURE PAYMENT</div>
                  </div>
               </div>
            </motion.div>
          )}

          {/* CHECKOUT PAGE */}
          {view === 'checkout' && (
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 p-12 bg-white rounded-3xl border shadow-2xl">
               <div>
                  <h2 className="text-2xl font-black uppercase italic mb-8 border-b-2 border-gray-100 pb-4 text-[#232f3e]">Checkout Detail</h2>
                  <div className="space-y-4">
                     <input className="w-full border-2 border-gray-100 p-4 rounded-xl outline-none focus:border-[#e41e26]" placeholder="Full Name"/>
                     <input className="w-full border-2 border-gray-100 p-4 rounded-xl outline-none focus:border-[#e41e26]" placeholder="Shipping Address"/>
                     <input className="w-full border-2 border-gray-100 p-4 rounded-xl outline-none focus:border-[#e41e26]" placeholder="Contact Number (03XX-XXXXXXX)"/>
                     <div className="bg-gray-50 p-4 rounded-xl text-xs font-bold text-gray-500 uppercase tracking-widest border border-dashed border-gray-300">Primary Method: Cash on Delivery</div>
                     <button onClick={() => setView('success')} className="w-full bg-[#e41e26] text-white py-5 rounded-xl font-black text-lg uppercase shadow-xl shadow-red-100 mt-6">Confirm My Order</button>
                  </div>
               </div>
               <div className="bg-gray-50 p-8 rounded-2xl h-fit border">
                  <h3 className="font-black uppercase text-sm mb-6 border-b pb-4">In Your Bag ({cart.length})</h3>
                  <div className="space-y-4 max-h-[300px] overflow-y-auto mb-6">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 bg-white p-3 rounded-lg border">
                         <img src={item.img} className="w-12 h-12 rounded object-cover"/>
                         <div className="flex-1 text-[11px] font-black uppercase text-[#232f3e] truncate">{item.name}</div>
                         <div className="text-[11px] font-black text-[#e41e26]">Rs.{item.price.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 text-xs font-bold border-t pt-4 uppercase">
                     <div className="flex justify-between"><span>Subtotal:</span><span>Rs. {cartTotal.toLocaleString()}</span></div>
                     <div className="flex justify-between text-green-600"><span>Shipping:</span><span>FREE</span></div>
                     <div className="flex justify-between text-xl font-black text-[#232f3e] pt-4"><span>Grand Total:</span><span>Rs. {cartTotal.toLocaleString()}</span></div>
                  </div>
               </div>
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {view === 'success' && (
            <div className="max-w-xl mx-auto text-center py-20 bg-white rounded-3xl border shadow-sm px-10">
               <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg"><ShieldCheck size={50}/></div>
               <h2 className="text-4xl font-black text-[#232f3e] italic uppercase">Congratulations!</h2>
               <p className="text-gray-400 font-bold mt-4 uppercase text-xs tracking-widest leading-loose">Your order ID #AH-88219 has been placed. Our agent will call you within 30 minutes for confirmation.</p>
               <button onClick={() => { setView('home'); setCart([]); }} className="mt-12 bg-[#232f3e] text-white px-12 py-5 rounded-xl font-black hover:bg-[#e41e26] transition-all uppercase shadow-lg shadow-gray-200">Back To Store Home</button>
            </div>
          )}

        </AnimatePresence>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-[#232f3e] text-white pt-20 pb-10 mt-20 border-t-8 border-[#e41e26]">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
           <div className="space-y-6">
              <h1 className="text-3xl font-black uppercase">Anwer<span className="text-[#e41e26]">HW</span></h1>
              <p className="text-xs text-gray-400 leading-relaxed font-bold uppercase">Pakistan's leading industrial hardware and tools supplier since 1995. Quality you can trust, service you can rely on.</p>
              <div className="flex gap-4"><FbIcon/><IgIcon/><Youtube/></div>
           </div>
           <div>
              <h4 className="font-black text-sm uppercase mb-8 text-[#e41e26]">Information</h4>
              <ul className="text-[11px] font-black space-y-4 text-gray-400 uppercase">
                 <li className="hover:text-white cursor-pointer">About Company</li>
                 <li className="hover:text-white cursor-pointer">Shipping Policy</li>
                 <li className="hover:text-white cursor-pointer">Privacy & Security</li>
                 <li className="hover:text-white cursor-pointer">Returns & Refunds</li>
              </ul>
           </div>
           <div>
              <h4 className="font-black text-sm uppercase mb-8 text-[#e41e26]">Our Services</h4>
              <ul className="text-[11px] font-black space-y-4 text-gray-400 uppercase">
                 <li className="hover:text-white cursor-pointer">Bulk Wholesale</li>
                 <li className="hover:text-white cursor-pointer">Machine Repair</li>
                 <li className="hover:text-white cursor-pointer">Custom Hardware</li>
                 <li className="hover:text-white cursor-pointer">Industrial Sales</li>
              </ul>
           </div>
           <div>
              <h4 className="font-black text-sm uppercase mb-8 text-[#e41e26]">Newsletter</h4>
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-4">Get updates on new tools & sales.</p>
              <div className="flex">
                 <input className="bg-white/10 border border-white/20 p-3 text-xs w-full outline-none focus:border-[#e41e26]" placeholder="Email..."/>
                 <button className="bg-[#e41e26] p-3"><Search size={16}/></button>
              </div>
           </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-20 border-t border-white/5 pt-10 text-center">
           <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em]">© 2026 Anwer Hardware Pakistan. All Rights Reserved. Engineered for Excellence.</p>
        </div>
      </footer>

    </div>
  );
};

export default Page;