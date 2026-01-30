
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Save } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'>) => void;
  editingProduct?: Product | null;
}

const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, onSave, editingProduct }) => {
  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 0,
    image: '',
    category: 'Classic',
    color: 'bg-pink-50'
  });

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
        image: editingProduct.image,
        category: editingProduct.category,
        color: editingProduct.color
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: 0,
        image: '',
        category: 'Classic',
        color: 'bg-pink-50'
      });
    }
  }, [editingProduct, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const colors = [
    { name: 'Pink', class: 'bg-pink-50' },
    { name: 'Blue', class: 'bg-blue-50' },
    { name: 'Yellow', class: 'bg-yellow-50' },
    { name: 'Emerald', class: 'bg-emerald-50' },
    { name: 'Purple', class: 'bg-purple-50' },
    { name: 'Orange', class: 'bg-orange-50' },
  ];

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
            className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-black font-serif text-slate-800">
                  {editingProduct ? 'Edit Flavor' : 'New Flavor'}
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Flavor Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border-0 rounded-2xl p-4 focus:ring-2 focus:ring-pink-500 transition-all"
                    placeholder="e.g. Pistachio Paradise"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Price ($)</label>
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      value={formData.price || ''}
                      onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      className="w-full bg-slate-50 border-0 rounded-2xl p-4 focus:ring-2 focus:ring-pink-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Category</label>
                    <select 
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full bg-slate-50 border-0 rounded-2xl p-4 focus:ring-2 focus:ring-pink-500 transition-all"
                    >
                      <option>Classic</option>
                      <option>Special</option>
                      <option>Vegan</option>
                      <option>Seasonal</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Image URL</label>
                  <input 
                    required
                    type="url" 
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    className="w-full bg-slate-50 border-0 rounded-2xl p-4 focus:ring-2 focus:ring-pink-500 transition-all"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Card Theme</label>
                  <div className="flex flex-wrap gap-2">
                    {colors.map(c => (
                      <button
                        key={c.class}
                        type="button"
                        onClick={() => setFormData({ ...formData, color: c.class })}
                        className={`w-10 h-10 rounded-xl border-2 transition-all ${c.class} ${formData.color === c.class ? 'border-pink-500 scale-110 shadow-lg' : 'border-transparent'}`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Description</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-50 border-0 rounded-2xl p-4 focus:ring-2 focus:ring-pink-500 transition-all resize-none"
                    placeholder="Tell us about the ingredients and taste..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-pink-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-pink-700 shadow-xl shadow-pink-200 transition-all active:scale-95"
                >
                  <Save className="h-5 w-5" />
                  {editingProduct ? 'Update Flavor' : 'Create Flavor'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
