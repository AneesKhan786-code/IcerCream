
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Settings2, SlidersHorizontal, Search } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import ProductDetailModal from '../components/ProductDetailModal';
import { Product } from '../types';

const Shop: React.FC = () => {
  const { products, addProduct, updateProduct } = useShop();
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Classic', 'Special', 'Vegan', 'Seasonal'];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenModal = (product?: Product) => {
    setEditingProduct(product || null);
    setIsModalOpen(true);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  const handleSaveProduct = (productData: Omit<Product, 'id' | 'reviews'>) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData);
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-20 px-4 md:px-8 min-h-screen bg-[#FFF9FA] overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10 md:mb-16 text-center md:text-left">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-serif text-slate-800">Our Flavors</h1>
            <p className="text-slate-500 font-medium text-base md:text-lg">Choose from our curated collection of artisan ice creams.</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-4">
            <button 
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all ${isAdminMode ? 'bg-slate-800 text-white shadow-xl scale-105' : 'bg-white text-slate-600 border border-slate-100 shadow-sm hover:border-pink-200'}`}
            >
              <Settings2 className="h-4 w-4" /> {isAdminMode ? 'Admin Active' : 'Store Admin'}
            </button>
            {isAdminMode && (
              <motion.button 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={() => handleOpenModal()}
                className="flex items-center gap-2 bg-pink-600 text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-pink-100 hover:bg-pink-700 transition-all"
              >
                <Plus className="h-4 w-4" /> Add Flavor
              </motion.button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-10 md:mb-12">
          <div className="relative flex-grow group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-pink-500 h-5 w-5 transition-colors" />
            <input 
              type="text" 
              placeholder="Search your favorite flavor..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4.5 bg-white border-0 rounded-[1.5rem] shadow-sm focus:ring-2 focus:ring-pink-500 focus:shadow-xl transition-all font-medium text-slate-700"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-4 rounded-2xl font-bold text-sm whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-pink-600 text-white shadow-lg shadow-pink-100' : 'bg-white text-slate-600 border border-slate-100 hover:bg-pink-50 hover:border-pink-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="relative">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  isAdmin={isAdminMode} 
                  onEdit={handleOpenModal}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white/40 rounded-[3rem] border border-dashed border-slate-200 mt-8"
            >
              <div className="bg-pink-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="text-pink-300 h-10 w-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">No flavors found</h2>
              <p className="text-slate-500">Try searching for something else or browse another category.</p>
            </motion.div>
          )}
        </div>

        <ProductModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveProduct}
          editingProduct={editingProduct}
        />

        <ProductDetailModal
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          product={selectedProduct}
        />
      </div>
    </div>
  );
};

export default Shop;
