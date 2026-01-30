
import { Product, Review } from './types';

const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Alex Rivera',
    rating: 5,
    comment: 'Absolutely divine! The texture is so smooth.',
    date: '2024-03-15',
    userImage: 'https://i.pravatar.cc/150?u=alex'
  },
  {
    id: 'r2',
    userName: 'Jordan Smith',
    rating: 4,
    comment: 'Great flavor, maybe a bit too sweet for me but still loved it.',
    date: '2024-03-10',
    userImage: 'https://i.pravatar.cc/150?u=jordan'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Vanilla Dream',
    description: 'Classic Madagascar vanilla bean with a creamy velvety finish.',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&q=80&w=800',
    category: 'Classic',
    color: 'bg-yellow-50',
    reviews: [...MOCK_REVIEWS]
  },
  {
    id: '2',
    name: 'Strawberry Bliss',
    description: 'Fresh organic strawberries swirled into sweet cream.',
    price: 5.25,
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=800',
    category: 'Classic',
    color: 'bg-rose-50',
    reviews: [MOCK_REVIEWS[0]]
  },
  {
    id: '3',
    name: 'Midnight Cocoa',
    description: '70% dark Belgian chocolate with fudge chunks.',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800',
    category: 'Special',
    color: 'bg-amber-100',
    reviews: [...MOCK_REVIEWS]
  },
  {
    id: '4',
    name: 'Matcha Zen',
    description: 'Ceremonial grade Japanese matcha with a hint of honey.',
    price: 6.00,
    image: 'https://images.unsplash.com/photo-1505394033323-4241b2111536?auto=format&fit=crop&q=80&w=800',
    category: 'Special',
    color: 'bg-emerald-50',
    reviews: []
  },
  {
    id: '5',
    name: 'Mango Tango',
    description: 'Alphonso mango sorbet - dairy-free and refreshing.',
    price: 4.75,
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&q=80&w=800',
    category: 'Vegan',
    color: 'bg-orange-50',
    reviews: [MOCK_REVIEWS[1]]
  },
  {
    id: '6',
    name: 'Lavender Honey',
    description: 'Wildflower honey infused with dried culinary lavender.',
    price: 6.25,
    image: 'https://images.unsplash.com/photo-1549395156-e0c1fe6fc7a5?auto=format&fit=crop&q=80&w=800',
    category: 'Seasonal',
    color: 'bg-purple-50',
    reviews: [...MOCK_REVIEWS]
  }
];
