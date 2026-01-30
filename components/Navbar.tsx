
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, IceCream, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const { cartCount } = useShop();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
    { path: '/cart', label: 'Cart' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-pink-50 rounded-full flex items-center justify-center transition-transform group-hover:scale-105">
            <IceCream className="text-pink-500 h-6 w-6" />
          </div>
          <div className="flex flex-col md:flex-row md:items-baseline leading-none">
            <span className="text-2xl md:text-3xl font-bold font-fancy text-pink-500">dairy</span>
            <span className="text-xl md:text-2xl font-black font-serif text-slate-800 md:ml-1">ice</span>
          </div>
        </Link>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`font-bold text-sm tracking-wide transition-all relative py-2 ${location.pathname === link.path ? 'text-pink-500' : 'text-slate-500 hover:text-slate-800'}`}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="navUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500 rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Cart Icon Section (Right) */}
        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-pink-50 rounded-full flex items-center justify-center transition-all group-hover:bg-pink-100">
              <ShoppingCart className="text-pink-500 h-5 w-5 md:h-6 md:w-6" />
            </div>
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-black"
              >
                {cartCount}
              </motion.span>
            )}
          </Link>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-4 right-4 mt-4 bg-white rounded-3xl shadow-2xl border border-pink-50 overflow-hidden z-50"
          >
            <div className="flex flex-col p-6 gap-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-4 rounded-2xl font-bold text-lg ${location.pathname === link.path ? 'bg-pink-50 text-pink-500' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
