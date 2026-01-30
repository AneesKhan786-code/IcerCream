
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  // Smoothly scroll to top on route change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-white py-20 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <h2 className="text-3xl font-black font-serif mb-6 flex items-baseline">
          <span className="font-fancy text-pink-500 font-normal tracking-wide text-4xl">dairy</span>
          <span className="ml-1">ice</span>
        </h2>
        <p className="text-slate-400 max-w-sm mb-8 leading-relaxed font-medium">
          Premium artisan ice cream crafted with love using only the finest organic ingredients. Sweetness in every scoop, since 2024.
        </p>
        <div className="flex gap-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition-colors cursor-pointer" />
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6 font-serif">Quick Links</h4>
        <ul className="space-y-4 text-slate-400 font-medium">
          <li><a href="#" className="hover:text-pink-500">About Us</a></li>
          <li><a href="#" className="hover:text-pink-500">Our Flavors</a></li>
          <li><a href="#" className="hover:text-pink-500">Contact</a></li>
          <li><a href="#" className="hover:text-pink-500">Privacy Policy</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6 font-serif">Store Hours</h4>
        <ul className="space-y-4 text-slate-400 font-medium">
          <li>Mon - Fri: 10am - 10pm</li>
          <li>Sat: 9am - 11pm</li>
          <li>Sun: 10am - 9pm</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto border-t border-slate-800 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-slate-500 text-sm font-medium">© 2024 dairyice Premium Ice Cream. All rights reserved.</p>
      <div className="flex gap-8 grayscale opacity-50">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" />
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <ShopProvider>
      <Router>
        <Navbar />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
            <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
            <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </ShopProvider>
  );
};

export default App;
