
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShoppingBag, CreditCard, Truck, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const [isOrdered, setIsOrdered] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    zip: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsOrdered(true);
      clearCart();
    }, 2000);
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-20 overflow-x-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl text-center max-w-lg w-full border border-pink-50"
        >
          <div className="relative inline-block mb-10">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="bg-emerald-100 w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto"
            >
              <CheckCircle2 className="text-emerald-500 h-10 w-10 md:h-12 md:w-12" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-4 -right-4 text-3xl"
            >
              🎉
            </motion.div>
          </div>
          <h2 className="text-3xl md:text-4xl font-black font-serif text-slate-800 mb-4">Order Received!</h2>
          <p className="text-slate-500 mb-10 leading-relaxed font-medium text-sm md:text-base">
            Your sweet treats are being prepared with care and will be out for delivery shortly.
          </p>
          <div className="space-y-4">
            <Link to="/shop" className="block w-full">
              <button className="w-full bg-pink-600 text-white px-8 py-4.5 rounded-[2rem] font-bold text-lg shadow-xl shadow-pink-100 hover:bg-pink-700 transition-all">
                Order More Flavors
              </button>
            </Link>
            <Link to="/" className="block w-full">
              <button className="w-full bg-slate-50 text-slate-600 px-8 py-4.5 rounded-[2rem] font-bold text-lg hover:bg-slate-100 transition-all">
                Back to Home
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-32 pb-20 px-4 md:px-8 min-h-screen bg-[#FFF9FA] overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <Link to="/cart" className="inline-flex items-center gap-2 text-slate-400 font-bold hover:text-pink-600 transition-colors mb-10 group">
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" /> Back to Cart
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Form */}
          <div className="lg:col-span-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-slate-800 mb-10 md:mb-12">Checkout</h1>
            
            <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
              <section className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-white">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-pink-100 p-2.5 rounded-xl"><Truck className="text-pink-600 h-5 w-5" /></div>
                  <h3 className="text-2xl font-bold text-slate-800">Delivery Details</h3>
                </div>
                
                <div className="grid gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        className="w-full bg-slate-50 border-0 rounded-2xl p-4.5 focus:ring-2 focus:ring-pink-500 transition-all text-sm md:text-base"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        value={form.phone}
                        onChange={e => setForm({...form, phone: e.target.value})}
                        className="w-full bg-slate-50 border-0 rounded-2xl p-4.5 focus:ring-2 focus:ring-pink-500 transition-all text-sm md:text-base"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">Street Address</label>
                    <input 
                      required
                      type="text" 
                      value={form.address}
                      onChange={e => setForm({...form, address: e.target.value})}
                      className="w-full bg-slate-50 border-0 rounded-2xl p-4.5 focus:ring-2 focus:ring-pink-500 transition-all text-sm md:text-base"
                      placeholder="123 Sweet Lane"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">City</label>
                      <input 
                        required
                        type="text" 
                        value={form.city}
                        onChange={e => setForm({...form, city: e.target.value})}
                        className="w-full bg-slate-50 border-0 rounded-2xl p-4.5 focus:ring-2 focus:ring-pink-500 transition-all text-sm md:text-base"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 ml-1">ZIP Code</label>
                      <input 
                        required
                        type="text" 
                        value={form.zip}
                        onChange={e => setForm({...form, zip: e.target.value})}
                        className="w-full bg-slate-50 border-0 rounded-2xl p-4.5 focus:ring-2 focus:ring-pink-500 transition-all text-sm md:text-base"
                      />
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-white">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-blue-100 p-2.5 rounded-xl"><CreditCard className="text-blue-600 h-5 w-5" /></div>
                  <h3 className="text-2xl font-bold text-slate-800">Payment (Demo Only)</h3>
                </div>
                <div className="p-6 bg-blue-50/50 rounded-3xl border-2 border-dashed border-blue-200">
                  <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
                    This is a demo store. No actual payment will be processed. Clicking "Place Order" will simulate a successful transaction.
                  </p>
                </div>
              </section>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-pink-600 text-white py-6 rounded-3xl font-black text-xl hover:bg-pink-700 transition-all shadow-2xl shadow-pink-200 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-7 w-7 animate-spin" />
                ) : (
                  <>Place Order - ${cartTotal.toFixed(2)}</>
                )}
              </button>
            </form>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-50">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-slate-800">Order Summary</h3>
                <span className="bg-pink-100 text-pink-600 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">{cart.length} items</span>
              </div>
              
              <div className="space-y-6 max-h-[350px] overflow-y-auto mb-8 pr-2 custom-scrollbar no-scrollbar">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img src={item.image} className="w-16 h-16 rounded-2xl object-cover shrink-0 bg-slate-100" alt={item.name} />
                    <div className="flex-grow min-w-0">
                      <h4 className="font-bold text-slate-800 truncate text-base">{item.name}</h4>
                      <p className="text-slate-400 text-xs font-bold uppercase">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-slate-700 whitespace-nowrap text-base">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-slate-100 pt-8">
                <div className="flex justify-between text-slate-400 text-sm font-bold uppercase tracking-wider">
                  <span>Subtotal</span>
                  <span className="text-slate-600">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm font-bold uppercase tracking-wider">
                  <span>Shipping</span>
                  <span className="text-emerald-500">FREE</span>
                </div>
                <div className="flex justify-between items-center pt-6">
                  <span className="text-2xl font-black font-serif text-slate-800">Total</span>
                  <span className="text-3xl font-black text-pink-600">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-10 flex items-center gap-2 text-[10px] font-bold text-slate-300 uppercase tracking-widest justify-center">
                <ShieldCheck className="h-4 w-4" /> Secure SSL Encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
