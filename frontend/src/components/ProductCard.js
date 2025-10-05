'use client';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState('yellow');

  const colorOptions = {
    yellow: { name: 'Yellow Gold', hex: '#E6CA97' },
    white: { name: 'White Gold', hex: '#D9D9D9' },
    rose: { name: 'Rose Gold', hex: '#E1A4A9' }
  };

  const renderStars = (score) => {
    const stars = [];
    const fullStars = Math.floor(score);
    const decimal = score - fullStars;
    const hasHalfStar = decimal >= 0.3;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <svg key={i} className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="#FFA500">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <svg key={i} className="w-[18px] h-[18px]" viewBox="0 0 24 24">
            <defs>
              <linearGradient id={`grad-${product.name.replace(/\s+/g, '-')}-${i}`}>
                <stop offset="50%" stopColor="#FFA500" />
                <stop offset="50%" stopColor="#E5E7EB" />
              </linearGradient>
            </defs>
            <path fill={`url(#grad-${product.name.replace(/\s+/g, '-')}-${i})`} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      } else {
        stars.push(
          <svg key={i} className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="#E5E7EB">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      }
    }
    return stars;
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      {/* Product Image */}
      <div className="relative w-full aspect-square bg-[#F5F5F5]">
        <img
          src={product.images[selectedColor]}
          alt={product.name}
          className="w-full h-full object-contain p-10"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        {/* Title */}
        <h3 className="montserrat-medium-15 text-black">
          {product.name}
        </h3>

        {/* Price */}
        <div className="montserrat-regular-15 text-black">
          ${product.price.toFixed(2)} USD
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {renderStars(product.popularityOutOfFive)}
          <span className="avenir-book-14 text-gray-600 ml-1">
            {product.popularityOutOfFive}/5
          </span>
        </div>

        {/* Color Name */}
        <div className="avenir-book-12 text-black pt-1">
          {colorOptions[selectedColor].name}
        </div>
        
        {/* Color Buttons */}
{/* Color Buttons */}
<div className="flex gap-3 pt-1">
  {Object.entries(colorOptions).map(([key, color]) => (
    <button
      key={key}
      onClick={() => setSelectedColor(key)}
      style={{ 
        backgroundColor: color.hex,
        width: selectedColor === key ? '30px' : '26px',
        height: selectedColor === key ? '30px' : '26px',
        minWidth: selectedColor === key ? '30px' : '26px',
        minHeight: selectedColor === key ? '30px' : '26px',
        border: selectedColor === key ? '2.5px solid black' : '1px solid rgba(0,0,0,0.15)',
        transition: 'all 0.2s ease'
      }}
      className="rounded-full"
      title={color.name}
      aria-label={`Select ${color.name}`}
    />
  ))}
</div>
      </div>
    </div>
  );
};

export default ProductCard;