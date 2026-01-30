
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import ReviewStars from './ReviewStars';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, isOpen, onClose }) => {
  const { addReview, addToCart } = useShop();
  const [newReview, setNewReview] = useState({ userName: '', comment: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) return null;

  const avgRating = product.reviews.length > 0 
    ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length 
    : 0;

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.userName || !newReview.comment) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      addReview(product.id, newReview);
      setNewReview({ userName: '', comment: '', rating: 5 });
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row"
          >
            {/* Left side: Image & Info */}
            <div className={`md:w-1/2 p-8 ${product.color} flex flex-col`}>
              <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl mb-8">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="mt-auto">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="text-xs font-black uppercase tracking-widest text-pink-600/60 mb-1 block">
                      {product.category}
                    </span>
                    <h2 className="text-4xl font-black font-serif text-slate-800">{product.name}</h2>
                  </div>
                  <span className="text-3xl font-black text-pink-600">${product.price.toFixed(2)}</span>
                </div>
                
                <p className="text-slate-600 font-medium leading-relaxed mb-8">
                  {product.description}
                </p>

                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
                >
                  <ShoppingCart size={20} /> Add to Order
                </button>
              </div>
            </div>

            {/* Right side: Reviews */}
            <div className="md:w-1/2 flex flex-col bg-white">
              <div className="p-8 pb-4 flex justify-between items-center border-b border-slate-50">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Ratings & Reviews</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <ReviewStars rating={avgRating} />
                    <span className="text-sm font-black text-slate-400">{avgRating.toFixed(1)} / 5.0</span>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="h-6 w-6 text-slate-400" />
                </button>
              </div>

              {/* Review List */}
              <div className="flex-grow overflow-y-auto p-8 pt-4 space-y-6 no-scrollbar">
                {product.reviews.length === 0 ? (
                  <div className="text-center py-10">
                    <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Star className="text-slate-200" />
                    </div>
                    <p className="text-slate-400 font-medium">No reviews yet. Be the first!</p>
                  </div>
                ) : (
                  product.reviews.map(review => (
                    <div key={review.id} className="border-b border-slate-50 pb-6 last:border-0">
                      <div className="flex items-center gap-3 mb-2">
                        <img src={review.userImage} className="w-8 h-8 rounded-full" alt={review.userName} />
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm">{review.userName}</h4>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{review.date}</span>
                        </div>
                        <div className="ml-auto">
                          <ReviewStars rating={review.rating} size={12} />
                        </div>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Review Form */}
              <div className="p-8 bg-slate-50/50 border-t border-slate-100">
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rate this flavor</span>
                    <ReviewStars 
                      interactive 
                      rating={newReview.rating} 
                      onSelect={(r) => setNewReview({...newReview, rating: r})} 
                      size={20}
                    />
                  </div>
                  <input 
                    required
                    type="text" 
                    placeholder="Your Name"
                    value={newReview.userName}
                    onChange={(e) => setNewReview({...newReview, userName: e.target.value})}
                    className="w-full bg-white border-0 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-pink-500 transition-all shadow-sm"
                  />
                  <div className="relative">
                    <textarea 
                      required
                      rows={2}
                      placeholder="Share your thoughts..."
                      value={newReview.comment}
                      onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                      className="w-full bg-white border-0 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-pink-500 transition-all shadow-sm resize-none pr-12"
                    />
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="absolute bottom-3 right-3 p-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Loader2: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);

export default ProductDetailModal;
