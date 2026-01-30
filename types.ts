
export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  userImage: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Classic' | 'Special' | 'Vegan' | 'Seasonal';
  color: string;
  reviews: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  addProduct: (product: Omit<Product, 'id' | 'reviews'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addReview: (productId: string, review: Omit<Review, 'id' | 'date' | 'userImage'>) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}
