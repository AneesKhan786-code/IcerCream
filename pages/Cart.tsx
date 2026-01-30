
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight, ChevronLeft } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, cartTotal, clearCart, cartCount } = useShop();

  const DELIVERY_FEE = 4.99;
  const FREE_DELIVERY_THRESHOLD = 30.00;
  const isFreeDelivery = cartTotal >= FREE_DELIVERY_THRESHOLD;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartTotal);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm"
        >
          <div className="relative inline-block mb-8">
            <div className="bg-pink-50 w-28 h-28 rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="text-pink-300 h-12 w-12" />
            </div>
          </div>
          <h2 className="text-3xl font-black font-serif text-slate-800 mb-4">Your cart is empty</h2>
          <p className="text-slate-500 mb-10 font-medium leading-relaxed">
            It seems you haven't added any delicious flavors to your scoop yet. Let's fix that!
          </p>
          <Link to="/shop">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-pink-600 text-white px-10 py-5 rounded-[2rem] font-bold text-lg shadow-2xl shadow-pink-100 hover:bg-pink-700 transition-all flex items-center gap-2 mx-auto"
            >
              Browse Flavors <ArrowRight className="h-5 w-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen bg-[#FFF9FA] overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black font-serif text-slate-800 mb-2">Your Cart</h1>
          <p className="text-slate-500 font-medium">You have {cartCount} items in your cart</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cart Items Section */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-6 px-2">
              <h2 className="text-xl font-black font-serif text-slate-800">Cart Items</h2>
              <button 
                onClick={clearCart}
                className="flex items-center gap-1.5 text-slate-400 hover:text-red-500 transition-colors text-sm font-bold"
              >
                <Trash2 size={16} /> Clear All
              </button>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {cart.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white p-4 rounded-3xl shadow-sm border border-slate-50 flex items-center gap-6 group hover:shadow-md transition-shadow"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold text-slate-800 leading-tight">{item.name}</h3>
                      <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">{item.category}</p>
                      <p className="text-pink-500 font-black mt-1">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-3 bg-slate-50 p-1.5 rounded-2xl">
                        <button 
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-full bg-white text-slate-400 shadow-sm flex items-center justify-center hover:bg-pink-50 hover:text-pink-500 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-4 text-center font-black text-slate-800">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-full bg-white text-slate-400 shadow-sm flex items-center justify-center hover:bg-pink-50 hover:text-pink-500 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="w-16 md:w-20 text-right font-black text-slate-800">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Sidebar Section */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-50 sticky top-32">
              <h3 className="text-2xl font-black font-serif text-slate-800 mb-8">Order Summary</h3>
              
              <div className="space-y-5 mb-8">
                <div className="flex justify-between items-center text-slate-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-slate-800 font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-500 font-medium">
                  <span>Delivery</span>
                  <span className="text-slate-800 font-bold">{isFreeDelivery ? 'FREE' : `$${DELIVERY_FEE.toFixed(2)}`}</span>
                </div>
                {!isFreeDelivery && (
                  <p className="text-[11px] font-bold text-pink-500 text-center bg-pink-50/50 py-2 rounded-lg">
                    Add ${remainingForFree.toFixed(2)} more for free delivery!
                  </p>
                )}
              </div>

              <div className="border-t border-slate-100 pt-6 mb-10">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black font-serif text-slate-800">Total</span>
                  <span className="text-3xl font-black text-slate-800">
                    ${(cartTotal + (isFreeDelivery ? 0 : DELIVERY_FEE)).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <Link to="/checkout" className="block w-full">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-pink-500 text-white py-5 rounded-2xl font-black text-lg hover:bg-pink-600 transition-all shadow-xl shadow-pink-100 flex items-center justify-center gap-3"
                  >
                    Proceed to Checkout <ArrowRight size={20} />
                  </motion.button>
                </Link>
                <Link to="/shop" className="block w-full">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white border border-slate-100 text-slate-600 py-5 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center"
                  >
                    Continue Shopping
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
