
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Heart, Zap, ShieldCheck, Quote, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import { Product } from '../types';

const Home: React.FC = () => {
  const { products } = useShop();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  
  // Display the first 3 products as featured
  const featuredProducts = products.slice(0, 3);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center px-4 pt-24 md:pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-blue-50 opacity-70" />
        
        {/* Floating Decorative Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/4 left-10 w-24 h-24 bg-pink-200/40 rounded-full blur-2xl hidden lg:block"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-1/4 right-10 w-40 h-40 bg-blue-200/30 rounded-full blur-3xl hidden lg:block"
        />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
              <span className="bg-pink-100 text-pink-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Star className="h-3 w-3 fill-pink-600" /> Best in Town 2024
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black font-serif text-slate-800 leading-[1.1] md:leading-[1] mb-6">
              <span className="font-fancy text-pink-500 font-normal">Creamy</span> Bliss <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 italic">
                In Every Scoop.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-lg mx-auto lg:mx-0 mb-8 md:mb-10 leading-relaxed font-medium">
              Experience the artisan difference with dairyice organic ingredients, handcrafted in small batches for the perfect texture.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/shop" className="w-full sm:w-auto">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-pink-600 text-white px-10 py-5 rounded-[2rem] font-bold text-lg shadow-2xl shadow-pink-200 hover:bg-pink-700 transition-colors flex items-center justify-center gap-2"
                >
                  Order Now <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
              <button className="w-full sm:w-auto bg-white/50 backdrop-blur-md text-slate-700 border border-slate-200 px-10 py-5 rounded-[2rem] font-bold text-lg hover:bg-white transition-colors">
                View Menu
              </button>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 border-t border-slate-100 pt-8">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+10}/100`} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white object-cover" alt="avatar" />
                ))}
              </div>
              <p className="text-sm font-semibold text-slate-400 font-fancy text-lg">
                <span className="text-slate-800">2.5k+</span> Happy Customers <br className="hidden sm:block" />
                joined us this month
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative order-1 lg:order-2 px-6 sm:px-12 lg:px-0"
          >
            <div className="relative z-10 w-full aspect-square max-w-[400px] md:max-w-[500px] mx-auto">
              <motion.img 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover rounded-[3rem] md:rounded-[4rem] shadow-2xl rotate-3 md:rotate-6" 
                alt="Main Ice Cream"
              />
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-2 md:-top-10 md:-right-6 bg-white p-3 md:p-4 rounded-2xl md:rounded-3xl shadow-xl z-20 flex items-center gap-2 md:gap-3 border border-pink-50"
              >
                <div className="bg-orange-100 p-1.5 md:p-2 rounded-lg md:rounded-xl"><Heart className="text-orange-600 h-4 w-4 md:h-5 md:w-5 fill-orange-600" /></div>
                <div>
                  <div className="text-[10px] md:text-xs font-bold text-slate-400 uppercase font-fancy">New Flavor</div>
                  <div className="text-xs md:text-sm font-bold text-slate-800 whitespace-nowrap">Mango Tango</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            { icon: Zap, title: "Speedy Delivery", desc: "Fresh scoops at your doorstep in under 30 minutes, guaranteed.", color: "bg-amber-50 text-amber-600" },
            { icon: ShieldCheck, title: "100% Organic", desc: "We use only natural flavors and locally sourced dairy products.", color: "bg-emerald-50 text-emerald-600" },
            { icon: Heart, title: "Made with Love", desc: "Hand-crafted batches ensures the highest quality in every tub.", color: "bg-pink-50 text-pink-600" }
          ].map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-50 shadow-sm bg-white hover:shadow-xl hover:shadow-slate-100 transition-all text-center md:text-left"
            >
              <div className={`${f.color} w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0`}>
                <f.icon className="h-6 w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 font-serif">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium text-sm md:text-base">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Flavors Section */}
      <section className="py-16 md:py-24 bg-[#FFF9FA] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black font-serif text-slate-800 mb-4 md:mb-6"
            >
              Our Fan <span className="text-pink-600 italic font-fancy font-normal">Favorites</span>
            </motion.h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg font-medium">
              Discover the scoops everyone is talking about. Hand-picked selections from our master creamery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-12 md:mb-16">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <ProductCard product={product} onViewDetails={handleViewDetails} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-900 text-white px-8 md:px-12 py-4 md:py-5 rounded-[2rem] font-bold text-lg md:text-xl shadow-2xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center gap-3 mx-auto"
              >
                Shop All Flavors <ArrowRight className="h-5 w-5 md:h-6 md:w-6 text-pink-500" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800" 
                alt="Ice Cream Crafting" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-6 -left-6 md:-top-10 md:-left-10 w-full h-full bg-pink-100 rounded-[3rem] md:rounded-[4rem] -rotate-3 md:-rotate-6 -z-10" />
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="absolute -bottom-10 -right-6 md:-right-10 bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl max-w-[240px] md:max-w-[280px] z-20 hidden sm:block border border-pink-50"
            >
              <Quote className="text-pink-300 h-8 w-8 md:h-10 md:w-10 mb-4" />
              <p className="text-slate-700 italic font-medium mb-4 text-sm md:text-base font-classic-serif">
                "The best ice cream I've ever had. You can taste the quality in every bite."
              </p>
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/150?u=sarah" className="w-8 h-8 md:w-10 md:h-10 rounded-full" alt="User" />
                <span className="font-bold text-slate-900 text-sm font-fancy text-lg">Sarah Jenkins</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-black font-serif text-slate-800 mb-6 md:mb-8 leading-tight">
              Crafted with <span className="text-pink-600 font-fancy font-normal">Patience</span> and Real Ingredients.
            </h2>
            <div className="space-y-4 md:space-y-6 text-slate-500 text-base md:text-lg leading-relaxed font-medium">
              <p>
                At <span className="font-fancy text-pink-500 text-2xl">dairyice</span>, we believe that the best things in life take time. That's why we slow-churn our ice cream in small batches every morning. 
              </p>
              <p>
                We source our cream from local grass-fed cows and our fruits from organic farms. No artificial colors, just pure, honest goodness.
              </p>
              <div className="pt-6 grid grid-cols-2 gap-6 md:gap-8 max-w-sm mx-auto lg:mx-0">
                <div>
                  <div className="text-3xl md:text-4xl font-black text-slate-800 mb-1 font-serif">100%</div>
                  <div className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-slate-400 font-fancy text-base">Natural Milk</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-black text-slate-800 mb-1 font-serif">50+</div>
                  <div className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-slate-400 font-fancy text-base">Unique Flavors</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-[#FFF9FA]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-20 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-500 via-transparent to-transparent" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black font-serif text-white mb-4 md:mb-6">
                Join the <span className="text-pink-500 font-fancy font-normal lowercase tracking-widest">sweet club</span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg mb-8 md:mb-10 max-w-xl mx-auto">
                Get notified about seasonal flavors, exclusive events, and get 20% off your first online order.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all text-sm md:text-base"
                />
                <button className="whitespace-nowrap bg-pink-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-pink-500 transition-all shadow-xl shadow-pink-900/20 text-sm md:text-base">
                  Subscribe
                </button>
              </form>

              <div className="mt-10 md:mt-12 flex justify-center gap-4 md:gap-6">
                {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                  <motion.a 
                    key={idx}
                    href="#"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="p-3 bg-white/5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Icon className="h-5 w-5 md:h-6 md:w-6" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ProductDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        product={selectedProduct}
      />
    </div>
  );
};

export default Home;
