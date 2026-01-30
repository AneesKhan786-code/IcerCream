
import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Edit2, Trash2, Heart, MessageSquare } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import ReviewStars from './ReviewStars';

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onViewDetails?: (product: Product) => void;
  isAdmin?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onViewDetails, isAdmin }) => {
  const { addToCart, deleteProduct } = useShop();

  const avgRating = product.reviews.length > 0 
    ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length 
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      className={`relative group flex flex-col overflow-hidden rounded-[2rem] border border-white shadow-xl shadow-pink-100/50 ${product.color}`}
    >
      <div 
        className="relative aspect-square overflow-hidden bg-white/40 cursor-pointer"
        onClick={() => onViewDetails?.(product)}
      >
        <motion.img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white bg-black/30 backdrop-blur-md rounded-full">
            {product.category}
          </span>
        </div>
        {!isAdmin && (
          <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full text-rose-500 hover:bg-rose-500 hover:text-white transition-colors">
            <Heart className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-xl font-bold text-slate-800 leading-tight">{product.name}</h3>
          <span className="font-bold text-lg text-pink-600">${product.price.toFixed(2)}</span>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <ReviewStars rating={avgRating} size={14} />
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
            ({product.reviews.length} reviews)
          </span>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 mb-6 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto flex gap-2">
          {isAdmin ? (
            <>
              <button 
                onClick={() => onEdit?.(product)}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-800 text-white py-3 rounded-2xl hover:bg-slate-700 transition-colors text-sm font-semibold"
              >
                <Edit2 className="h-4 w-4" /> Edit
              </button>
              <button 
                onClick={() => deleteProduct(product.id)}
                className="p-3 bg-red-100 text-red-600 rounded-2xl hover:bg-red-200 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-800 border-2 border-transparent hover:border-pink-200 py-3 rounded-2xl shadow-lg shadow-pink-100 group-hover:bg-pink-600 group-hover:text-white transition-all font-bold"
              >
                <ShoppingCart className="h-4 w-4" /> Add to Cart
              </button>
              <button 
                onClick={() => onViewDetails?.(product)}
                className="p-3 bg-pink-50 text-pink-600 rounded-2xl hover:bg-pink-100 transition-colors"
                title="View Reviews"
              >
                <MessageSquare className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
