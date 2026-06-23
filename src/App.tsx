'use client';

import { useState, useEffect, useMemo, FormEvent } from 'react';
import { 
  ShoppingBag, 
  Cake, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  Star, 
  Menu as MenuIcon, 
  X, 
  Plus, 
  Minus,
  Coffee,
  CheckCircle2,
  Calendar,
  Upload,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types & Data ---

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Breads' | 'Pastries' | 'Cakes' | 'Coffee' | 'Seasonal';
  image: string;
  dietary?: ('V' | 'VG' | 'GF' | 'Nuts')[];
  isBestseller?: boolean;
  inventory?: number;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Croissant',
    description: '72 layers of pure European butter, golden and flaky, baked fresh every morning.',
    price: 4.50,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    isBestseller: true,
    dietary: ['V'],
    inventory: 5
  },
  {
    id: '2',
    name: 'Artisanal Sourdough',
    description: 'Naturally leavened for 24 hours with a crisp, dark crust and airy, tangy interior.',
    price: 8.00,
    category: 'Breads',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=800',
    isBestseller: true,
    dietary: ['VG'],
    inventory: 3
  },
  {
    id: '3',
    name: 'Pain au Chocolat',
    description: 'Buttery pastry filled with two batons of premium dark chocolate.',
    price: 5.25,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=80&w=800',
    dietary: ['V']
  },
  {
    id: '4',
    name: 'Vanilla Bean Cupcake',
    description: 'Madagascar vanilla sponge topped with our signature buttercream frosting.',
    price: 3.75,
    category: 'Cakes',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=800',
    isBestseller: true,
    dietary: ['V']
  },
  {
    id: '5',
    name: 'Rustic Baguette',
    description: 'Traditional French style with a thin, crunchy crust and soft crumb.',
    price: 4.00,
    category: 'Breads',
    image: 'https://images.unsplash.com/photo-1597079910443-60c43fc4f729?auto=format&fit=crop&q=80&w=800',
    dietary: ['VG']
  },
  {
    id: '6',
    name: 'Seasonal Berry Tart',
    description: 'Sweet pastry shell with vanilla custard and fresh local seasonal berries.',
    price: 6.50,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800',
    dietary: ['V']
  },
  {
    id: '7',
    name: 'Oat Milk Latte',
    description: 'Smooth espresso with creamy steamed oat milk.',
    price: 5.50,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=800',
    dietary: ['VG']
  },
  {
    id: '8',
    name: 'Red Velvet Cake Slice',
    description: 'Velvety cocoa sponge with a hint of tang, layered with cream cheese frosting.',
    price: 7.50,
    category: 'Cakes',
    image: 'https://images.unsplash.com/photo-1586788680434-30d324671ff6?auto=format&fit=crop&q=80&w=800',
    dietary: ['V']
  }
];

const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    text: "The custom cake they made for my daughter's birthday was absolutely stunning and delicious. Everyone asked where we got it!",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Michael Chen",
    text: "Best sourdough in the city, hands down. I come here every Saturday morning for my fresh loaf and a croissant.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=michael"
  },
  {
    name: "Elena Rodriguez",
    text: "The atmosphere is so warm and inviting. It's my favorite place to grab a coffee and a pastry while I work.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=elena"
  }
];

// --- Components ---

const Navbar = ({ onOpenCart, cartCount }: { onOpenCart: () => void, cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Custom Cakes', href: '#custom-cakes' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-paper/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-rustic-brown rounded-full flex items-center justify-center text-buttercream">
            <Cake size={24} />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight hidden sm:block">THE BUTTER & FLOUR</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-rustic-brown transition-colors uppercase tracking-wider">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:bg-rustic-brown/10 rounded-full transition-colors"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-chocolate text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <a href="#menu" className="hidden lg:block bg-rustic-brown text-buttercream px-6 py-2 rounded-full text-sm font-bold hover:bg-chocolate transition-colors">
            ORDER NOW
          </a>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-paper border-t border-rustic-brown/10 shadow-xl p-4 flex flex-col gap-4"
          >
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium py-2 border-b border-rustic-brown/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#custom-cakes" 
              className="bg-soft-pink text-chocolate text-center py-3 rounded-xl font-bold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              CUSTOM CAKE INQUIRY
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1920" 
          alt="Freshly baked bread" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-white">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="handwritten text-3xl text-buttercream mb-4 block">Baked fresh at 4:00 AM today</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Freshly Baked Daily. <br />
            <span className="text-buttercream italic">Crafted with Love.</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-cream/90 max-w-xl">
            Artisanal breads, decadent pastries, and custom cakes made from scratch with the finest local ingredients.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#menu" className="bg-buttercream text-chocolate px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Order Online <ArrowRight size={20} />
            </a>
            <a href="#custom-cakes" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              Custom Cake Inquiry
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
            <div className="flex items-center gap-3">
              <MapPin className="text-buttercream" />
              <div>
                <p className="text-xs uppercase tracking-widest opacity-70">Location</p>
                <p className="font-medium">123 Baker St, Flour City</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="text-buttercream" />
              <div>
                <p className="text-xs uppercase tracking-widest opacity-70">Hours</p>
                <p className="font-medium">Mon-Sat: 7am - 7pm</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-buttercream" />
              <div>
                <p className="text-xs uppercase tracking-widest opacity-70">Call Us</p>
                <a href="tel:5551234567" className="font-medium hover:text-buttercream transition-colors">(555) 123-4567</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating "Fresh Out of the Oven" Notification */}
      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-10 right-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-buttercream hidden lg:flex items-center gap-4 z-20"
      >
        <div className="w-12 h-12 bg-soft-pink rounded-full flex items-center justify-center text-chocolate">
          <Sparkles size={24} />
        </div>
        <div>
          <p className="text-xs font-bold text-rustic-brown uppercase tracking-tighter">Just Now</p>
          <p className="text-sm font-bold">Sourdough is fresh out of the oven!</p>
        </div>
      </motion.div>
    </section>
  );
};

const Bestsellers = ({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) => {
  const bestsellers = MENU_ITEMS.filter(item => item.isBestseller);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="handwritten text-2xl text-rustic-brown">Signature Treats</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">Our Bestsellers</h2>
          <div className="w-24 h-1 bg-buttercream mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bestsellers.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-paper rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  {item.dietary?.map(d => (
                    <span key={d} className="bg-white/90 backdrop-blur-sm text-chocolate text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold">{item.name}</h3>
                  <div className="text-right">
                    <span className="text-xl font-serif text-rustic-brown font-bold block">${item.price.toFixed(2)}</span>
                    {item.inventory && item.inventory < 10 && (
                      <span className="text-[10px] text-red-500 font-bold uppercase tracking-tighter animate-pulse">
                        Only {item.inventory} left!
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-ink/70 mb-6 line-clamp-2">{item.description}</p>
                <button 
                  onClick={() => onAddToCart(item)}
                  className="w-full bg-rustic-brown text-buttercream py-3 rounded-xl font-bold hover:bg-chocolate transition-colors flex items-center justify-center gap-2"
                >
                  <Plus size={18} /> Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#menu" className="inline-flex items-center gap-2 text-rustic-brown font-bold hover:underline">
            View Full Menu <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const FullMenu = ({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) => {
  const categories = ['Breads', 'Pastries', 'Cakes', 'Coffee', 'Seasonal'];
  const [activeCategory, setActiveCategory] = useState('Breads');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="py-24 bg-paper">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">The Daily Menu</h2>
          <p className="text-ink/60 mt-4 max-w-xl mx-auto">Hand-rolled, stone-ground, and baked with patience. Explore our daily selection of artisanal delights.</p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all ${activeCategory === cat ? 'bg-rustic-brown text-buttercream shadow-lg scale-105' : 'bg-white text-ink/60 hover:bg-buttercream/30'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 gap-6 w-full lg:col-span-2"
            >
              {filteredItems.map(item => (
                <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-6 items-center group hover:shadow-md transition-shadow">
                  <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-grow text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        {item.dietary?.map(d => (
                          <span key={d} className="text-[10px] font-bold bg-cream px-2 py-0.5 rounded text-rustic-brown border border-rustic-brown/10">{d}</span>
                        ))}
                        <span className="text-lg font-serif font-bold text-rustic-brown">${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <p className="text-ink/60 text-sm mb-4">{item.description}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <button 
                        onClick={() => onAddToCart(item)}
                        className="bg-buttercream/50 text-chocolate px-6 py-2 rounded-full text-sm font-bold hover:bg-buttercream transition-colors flex items-center gap-2"
                      >
                        <Plus size={16} /> Add to Order
                      </button>
                      {item.category === 'Pastries' && (
                        <span className="text-[10px] text-rustic-brown/60 flex items-center gap-1 italic">
                          <Coffee size={12} /> Pairs well with Oat Milk Latte
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const CustomCakeBuilder = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    size: '8"',
    flavor: 'Vanilla',
    filling: 'Buttercream',
    style: 'Elegant',
    date: '',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section id="custom-cakes" className="py-24 bg-chocolate text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <CheckCircle2 size={80} className="mx-auto text-buttercream mb-6" />
            <h2 className="text-4xl font-bold mb-4">Request Received!</h2>
            <p className="text-xl text-cream/80 mb-8">Thank you! Our cake artist will contact you within 24 hours with a personalized quote for your {formData.size} {formData.flavor} cake.</p>
            <button onClick={() => setIsSubmitted(false)} className="bg-buttercream text-chocolate px-8 py-3 rounded-full font-bold">
              Build Another Cake
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="custom-cakes" className="py-24 bg-chocolate text-white overflow-hidden relative">
      {/* Decorative Flour Dust */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-buttercream rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="handwritten text-3xl text-buttercream">Artistry in Every Layer</span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 mb-8">Your Dream Cake. <br />Baked to Perfection.</h2>
            <p className="text-lg text-cream/70 mb-12">From intimate celebrations to grand weddings, we craft custom cakes that are as beautiful as they are delicious. Use our builder to start your inquiry.</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h4 className="font-bold text-buttercream mb-2">Premium Ingredients</h4>
                <p className="text-sm text-cream/60">We use real butter, organic eggs, and the finest chocolate.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h4 className="font-bold text-buttercream mb-2">Hand-Painted</h4>
                <p className="text-sm text-cream/60">Every detail is meticulously crafted by our expert artists.</p>
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 mb-8">
              <h3 className="text-2xl font-bold text-buttercream mb-6">Pricing Guide</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>6" Round (Serves 8-10)</span>
                  <span className="font-bold text-buttercream">Starts at $45</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>8" Round (Serves 12-15)</span>
                  <span className="font-bold text-buttercream">Starts at $65</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>10" Round (Serves 20-25)</span>
                  <span className="font-bold text-buttercream">Starts at $85</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Tiered Wedding Cakes</span>
                  <span className="font-bold text-buttercream">Starts at $250</span>
                </div>
              </div>
              <p className="text-xs text-cream/40 mt-4 italic">* Final price depends on flavor, filling, and design complexity.</p>
            </div>
          </div>

          <div className="bg-white text-ink p-8 md:p-12 rounded-[2rem] shadow-2xl">
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-rustic-brown mb-2">Cake Size</label>
                    <select 
                      className="w-full bg-paper border-none rounded-xl p-3 focus:ring-2 focus:ring-rustic-brown"
                      value={formData.size}
                      onChange={e => setFormData({...formData, size: e.target.value})}
                    >
                      <option>6" (serves 6-8)</option>
                      <option>8" (serves 10-12)</option>
                      <option>10" (serves 15-20)</option>
                      <option>Sheet Cake (serves 25+)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-rustic-brown mb-2">Base Flavor</label>
                    <select 
                      className="w-full bg-paper border-none rounded-xl p-3 focus:ring-2 focus:ring-rustic-brown"
                      value={formData.flavor}
                      onChange={e => setFormData({...formData, flavor: e.target.value})}
                    >
                      <option>Vanilla Bean</option>
                      <option>Rich Chocolate</option>
                      <option>Red Velvet</option>
                      <option>Lemon Zest</option>
                      <option>Carrot & Spice</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-rustic-brown mb-2">Filling</label>
                    <select 
                      className="w-full bg-paper border-none rounded-xl p-3 focus:ring-2 focus:ring-rustic-brown"
                      value={formData.filling}
                      onChange={e => setFormData({...formData, filling: e.target.value})}
                    >
                      <option>Buttercream</option>
                      <option>Cream Cheese</option>
                      <option>Dark Ganache</option>
                      <option>Raspberry Preserves</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-rustic-brown mb-2">Design Style</label>
                    <select 
                      className="w-full bg-paper border-none rounded-xl p-3 focus:ring-2 focus:ring-rustic-brown"
                      value={formData.style}
                      onChange={e => setFormData({...formData, style: e.target.value})}
                    >
                      <option>Elegant & Minimal</option>
                      <option>Rustic Naked Cake</option>
                      <option>Modern Geometric</option>
                      <option>Whimsical/Kids</option>
                      <option>Classic Wedding</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-rustic-brown mb-2">Event Date</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-paper border-none rounded-xl p-3 focus:ring-2 focus:ring-rustic-brown"
                    onChange={e => setFormData({...formData, date: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-rustic-brown mb-2">Inspiration & Notes</label>
                  <textarea 
                    placeholder="Describe your vision or special requests..."
                    className="w-full bg-paper border-none rounded-xl p-3 h-24 focus:ring-2 focus:ring-rustic-brown"
                    onChange={e => setFormData({...formData, notes: e.target.value})}
                  />
                </div>

                <div className="p-4 bg-soft-pink/30 rounded-xl border border-soft-pink flex items-center gap-4">
                  <Upload size={24} className="text-rustic-brown" />
                  <div>
                    <p className="text-sm font-bold">Upload Inspiration</p>
                    <p className="text-xs text-ink/60">Drag & drop photos of cakes you love</p>
                  </div>
                </div>

                <button type="submit" className="w-full bg-rustic-brown text-buttercream py-4 rounded-xl font-bold text-lg hover:bg-chocolate transition-all shadow-lg">
                  Request a Quote
                </button>

                <p className="text-[10px] text-center text-ink/40 uppercase tracking-widest">
                  AI Preview: Our system is generating a visual mockup...
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000" 
                alt="Baker at work" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-buttercream rounded-full -z-0" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-soft-pink rounded-full -z-0 opacity-50" />
            <div className="absolute top-1/2 -right-8 glass-card p-6 rounded-2xl shadow-xl z-20 hidden md:block">
              <p className="handwritten text-2xl text-rustic-brown">Emily Rose</p>
              <p className="text-xs font-bold uppercase tracking-widest">Head Pastry Chef</p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <span className="handwritten text-3xl text-rustic-brown">Our Story</span>
            <h2 className="text-5xl font-bold mt-4 mb-8 leading-tight">Crafting Sweet Moments Since 2012.</h2>
            <p className="text-lg text-ink/70 mb-6">
              The Butter & Flour Bakery began with a simple dream: to bring the warmth of old-world baking to our neighborhood. Every morning at 4 AM, our ovens fire up to create breads, pastries, and cakes made from scratch with ingredients we're proud to serve.
            </p>
            <p className="text-lg text-ink/70 mb-8">
              Chef Emily Rose, trained at Le Cordon Bleu, leads our team of passionate bakers. We partner with local farms for eggs, dairy, and seasonal fruits. Our flour is stone-ground from regional mills, ensuring that every bite tells a story of quality and community.
            </p>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-serif font-bold text-rustic-brown">100%</h4>
                <p className="text-sm font-bold uppercase tracking-widest text-ink/40">From Scratch</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif font-bold text-rustic-brown">Local</h4>
                <p className="text-sm font-bold uppercase tracking-widest text-ink/40">Sourcing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Wedding', 'Birthday', 'Pastries', 'Interior'];

  const galleryItems = [
    { url: "https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=600", cat: 'Pastries' },
    { url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600", cat: 'Birthday' },
    { url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600", cat: 'Wedding' },
    { url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600", cat: 'Interior' },
    { url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600", cat: 'Pastries' },
    { url: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=600", cat: 'Birthday' },
    { url: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600", cat: 'Wedding' },
    { url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600", cat: 'Interior' }
  ];

  const filteredItems = filter === 'All' ? galleryItems : galleryItems.filter(i => i.cat === filter);

  return (
    <section id="gallery" className="py-24 bg-paper">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">A Feast for the Eyes</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-rustic-brown text-buttercream' : 'bg-white text-ink/40 hover:bg-buttercream/30'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div 
                key={item.url}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-2xl overflow-hidden shadow-sm cursor-pointer group"
              >
                <img 
                  src={item.url} 
                  alt="Bakery gallery" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Mock Instagram Feed */}
        <div className="mt-24 pt-16 border-t border-rustic-brown/10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Instagram size={32} className="text-rustic-brown" />
              <div>
                <h3 className="text-xl font-bold">@butterandflour</h3>
                <p className="text-sm text-ink/60">Follow us for daily fresh bakes</p>
              </div>
            </div>
            <a href="#" className="bg-white border border-rustic-brown/20 px-6 py-2 rounded-full text-sm font-bold hover:bg-rustic-brown hover:text-white transition-all">Follow</a>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-square bg-cream rounded-lg overflow-hidden opacity-60 hover:opacity-100 transition-opacity">
                <img src={`https://picsum.photos/seed/bakery${i}/300/300`} alt="Instagram post" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Loyalty = () => {
  return (
    <section className="py-24 bg-buttercream">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">The Sweet Rewards Club</h2>
            <p className="text-lg text-ink/70 mb-8">Join our loyalty program and earn points with every purchase. Get a free pastry on your birthday, exclusive first looks at seasonal items, and special member-only treats.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-soft-pink rounded-full flex items-center justify-center flex-shrink-0">🎂</div>
                <div>
                  <h4 className="font-bold">Birthday Treat</h4>
                  <p className="text-sm text-ink/60">Free cupcake or pastry on your birthday.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-soft-pink rounded-full flex items-center justify-center flex-shrink-0">☕</div>
                <div>
                  <h4 className="font-bold">10th Coffee Free</h4>
                  <p className="text-sm text-ink/60">Digital punch card for our coffee lovers.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-soft-pink rounded-full flex items-center justify-center flex-shrink-0">🍰</div>
                <div>
                  <h4 className="font-bold">Exclusives</h4>
                  <p className="text-sm text-ink/60">First access to holiday pre-orders.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-soft-pink rounded-full flex items-center justify-center flex-shrink-0">💰</div>
                <div>
                  <h4 className="font-bold">Points System</h4>
                  <p className="text-sm text-ink/60">Earn 1 point per $1 spent.</p>
                </div>
              </div>
            </div>

            <form className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-grow bg-paper border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-rustic-brown"
              />
              <button className="bg-rustic-brown text-buttercream px-8 py-4 rounded-full font-bold hover:bg-chocolate transition-all">
                Join Free
              </button>
            </form>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-64 h-80 bg-rustic-brown rounded-3xl transform rotate-6 shadow-2xl flex flex-col p-6 text-buttercream">
                <div className="flex justify-between items-start mb-8">
                  <Cake size={32} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Member Card</span>
                </div>
                <div className="mt-auto">
                  <p className="text-xs opacity-60 mb-1">Sweet Rewards</p>
                  <p className="text-xl font-serif font-bold tracking-widest">**** **** **** 2026</p>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-soft-pink rounded-3xl -rotate-6 shadow-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-8">Visit Our Bakery</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-rustic-brown mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Address</h4>
                  <p className="text-ink/70">123 Baker Street, Flour City, FC 54321</p>
                  <button className="text-rustic-brown text-sm font-bold mt-2 hover:underline">Get Directions</button>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-rustic-brown mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Hours</h4>
                  <p className="text-ink/70">Mon - Fri: 7:00 AM - 7:00 PM</p>
                  <p className="text-ink/70">Sat: 8:00 AM - 6:00 PM</p>
                  <p className="text-ink/70">Sun: 8:00 AM - 3:00 PM</p>
                  <p className="text-rustic-brown text-xs font-bold mt-2 italic">Fresh bread out of the oven: 9am and 2pm daily</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-rustic-brown mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Phone</h4>
                  <a href="tel:5551234567" className="text-ink/70 hover:text-rustic-brown transition-colors">(555) 123-4567</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-rustic-brown mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Email</h4>
                  <p className="text-ink/70">hello@butterandflour.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] overflow-hidden shadow-2xl h-[400px] lg:h-auto min-h-[400px] bg-paper relative">
            {/* Mock Google Map */}
            <div className="absolute inset-0 bg-cream flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin size={48} className="text-rustic-brown mx-auto mb-4" />
                <p className="font-bold text-xl">Interactive Map</p>
                <p className="text-ink/60">Google Maps would be embedded here</p>
                <div className="mt-6 w-full h-32 bg-white/50 rounded-xl border-2 border-dashed border-rustic-brown/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CartModal = ({ isOpen, onClose, cartItems, onUpdateQuantity, onCheckout }: any) => {
  const total = cartItems.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-paper z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-rustic-brown/10 flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <ShoppingBag /> Your Cart
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-rustic-brown/10 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 text-rustic-brown/30">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="text-ink/60">Your cart is empty.</p>
                  <button onClick={onClose} className="mt-4 text-rustic-brown font-bold hover:underline">Start Shopping</button>
                </div>
              ) : (
                <>
                  {cartItems.map((item: any) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between mb-1">
                          <h4 className="font-bold">{item.name}</h4>
                          <span className="font-serif font-bold text-rustic-brown">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-ink/60 mb-3">${item.price.toFixed(2)} each</p>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-8 h-8 rounded-full border border-rustic-brown/20 flex items-center justify-center hover:bg-rustic-brown hover:text-white transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-8 h-8 rounded-full border border-rustic-brown/20 flex items-center justify-center hover:bg-rustic-brown hover:text-white transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Upsell Section */}
                  <div className="bg-buttercream/30 p-4 rounded-2xl border border-buttercream">
                    <p className="text-xs font-bold text-chocolate uppercase tracking-widest mb-3">Add a Coffee?</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-rustic-brown">
                          <Coffee size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold">Oat Milk Latte</p>
                          <p className="text-xs text-ink/60">$5.50</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onUpdateQuantity('7', 1)}
                        className="bg-rustic-brown text-white p-2 rounded-lg hover:bg-chocolate transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="p-6 bg-white border-t border-rustic-brown/10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-serif font-bold text-rustic-brown">${total.toFixed(2)}</span>
              </div>
              
              {/* Payment Options */}
              <div className="flex items-center justify-center gap-4 mb-6 py-3 border-y border-rustic-brown/5">
                <div className="flex flex-col items-center gap-1 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                  <div className="w-10 h-6 bg-black rounded flex items-center justify-center text-white text-[8px] font-bold">Apple Pay</div>
                </div>
                <div className="flex flex-col items-center gap-1 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                  <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[8px] font-bold">Google Pay</div>
                </div>
                <div className="flex flex-col items-center gap-1 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                  <div className="w-10 h-6 bg-rustic-brown rounded flex items-center justify-center text-white text-[8px] font-bold">VISA</div>
                </div>
              </div>

              <button 
                disabled={cartItems.length === 0}
                onClick={onCheckout}
                className="w-full bg-rustic-brown text-buttercream py-4 rounded-xl font-bold text-lg hover:bg-chocolate transition-all disabled:opacity-50 disabled:cursor-not-allowed mb-4"
              >
                Checkout
              </button>
              <div className="flex items-center justify-center gap-2 text-xs text-ink/40 uppercase tracking-widest">
                <Clock size={12} /> Estimated Pickup: 20-30 mins
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleAddToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setOrderSuccess(true);
    setCart([]);
    setTimeout(() => setOrderSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen">
      <Navbar onOpenCart={() => setIsCartOpen(true)} cartCount={cart.reduce((s, i) => s + i.quantity, 0)} />
      
      <main>
        <Hero />
        <Bestsellers onAddToCart={handleAddToCart} />
        <FullMenu onAddToCart={handleAddToCart} />
        <CustomCakeBuilder />
        <About />
        <Gallery />
        <Loyalty />
        
        {/* Testimonials */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold">What Our Neighbors Say</h2>
              <div className="flex items-center justify-center gap-1 mt-4 text-buttercream">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                <span className="ml-2 text-ink font-bold">4.9/5 (300+ reviews)</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, idx) => (
                <div key={idx} className="bg-paper p-8 rounded-3xl relative">
                  <div className="flex items-center gap-4 mb-6">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-bold">{t.name}</h4>
                      <div className="flex text-buttercream">
                        {[...Array(t.rating)].map((_, i) => <Star key={i} fill="currentColor" size={12} />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-ink/70 italic">"{t.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Contact />

        {/* FAQ */}
        <section className="py-24 bg-paper">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                { q: "Do you offer gluten-free options?", a: "Yes! We have a selection of gluten-free breads and pastries baked in a dedicated area." },
                { q: "How far in advance do I need to order a custom cake?", a: "We recommend at least 1 week for custom cakes, and 2-3 weeks for wedding cakes." },
                { q: "Do you deliver?", a: "We offer local delivery for orders over $50 within a 5-mile radius. Pickup is always free." },
                { q: "Can I place a bulk order for an event?", a: "Absolutely! Contact us at least 1 week in advance for large orders." }
              ].map((faq, idx) => (
                <details key={idx} className="group bg-white rounded-2xl p-6 shadow-sm cursor-pointer">
                  <summary className="font-bold flex justify-between items-center list-none">
                    {faq.q}
                    <ChevronRight size={20} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="mt-4 text-ink/60 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-chocolate text-buttercream py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <a href="#" className="flex items-center gap-2 mb-6">
                <Cake size={32} />
                <span className="font-serif text-2xl font-bold">BUTTER & FLOUR</span>
              </a>
              <p className="text-cream/60 text-sm mb-6">Handcrafting artisanal breads and pastries in the heart of Flour City since 2012.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-buttercream hover:text-chocolate transition-all"><Instagram size={20} /></a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-buttercream hover:text-chocolate transition-all"><Facebook size={20} /></a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-buttercream hover:text-chocolate transition-all"><Twitter size={20} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
              <ul className="space-y-4 text-sm text-cream/60">
                <li><a href="#menu" className="hover:text-buttercream">Our Menu</a></li>
                <li><a href="#custom-cakes" className="hover:text-buttercream">Custom Cakes</a></li>
                <li><a href="#about" className="hover:text-buttercream">Our Story</a></li>
                <li><a href="#" className="hover:text-buttercream">Gift Cards</a></li>
                <li><a href="#" className="hover:text-buttercream">Catering</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Legal</h4>
              <ul className="space-y-4 text-sm text-cream/60">
                <li><a href="#" className="hover:text-buttercream">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-buttercream">Terms of Service</a></li>
                <li><a href="#" className="hover:text-buttercream">Accessibility</a></li>
                <li><a href="#" className="hover:text-buttercream">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
              <p className="text-sm text-cream/60 mb-4">Get fresh-baked updates & exclusive offers.</p>
              <form className="flex gap-2">
                <input type="email" placeholder="Email" className="bg-white/10 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-buttercream" />
                <button className="bg-buttercream text-chocolate px-4 py-2 rounded-lg font-bold text-sm">Join</button>
              </form>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-xs text-cream/40">
            <p>© 2026 The Butter & Flour Bakery. All rights reserved. Crafted with love and flour.</p>
          </div>
        </div>
      </footer>

      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />

      {/* Order Success Toast */}
      <AnimatePresence>
        {orderSuccess && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-chocolate text-buttercream px-8 py-4 rounded-2xl shadow-2xl z-[100] flex items-center gap-4 border border-buttercream"
          >
            <CheckCircle2 className="text-buttercream" />
            <div>
              <p className="font-bold">Order placed successfully!</p>
              <p className="text-xs opacity-80">We'll text you when it's ready for pickup.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
