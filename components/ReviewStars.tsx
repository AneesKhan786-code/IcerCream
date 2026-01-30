
import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface ReviewStarsProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  onSelect?: (rating: number) => void;
}

const ReviewStars: React.FC<ReviewStarsProps> = ({ rating, size = 16, interactive = false, onSelect }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFull = star <= Math.floor(rating);
        const isHalf = !isFull && star <= Math.ceil(rating);
        
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => onSelect?.(star)}
            className={`${interactive ? 'hover:scale-125 transition-transform' : 'cursor-default'}`}
          >
            {isFull ? (
              <Star 
                size={size} 
                className="fill-yellow-400 text-yellow-400" 
              />
            ) : isHalf ? (
              <StarHalf 
                size={size} 
                className="fill-yellow-400 text-yellow-400" 
              />
            ) : (
              <Star 
                size={size} 
                className="text-slate-200 fill-slate-200" 
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ReviewStars;
