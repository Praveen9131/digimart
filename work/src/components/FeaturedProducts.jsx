import { useState } from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';

const FeaturedProducts = ({ onAddToCart, onToggleWishlist }) => {
  const [wishlist, setWishlist] = useState(new Set());

  const products = [
    {
      id: 1,
      name: 'Premium Logo Pack - Complete Design System',
      price: 149.99,
      originalPrice: 199.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      description: 'Complete logo design system with 100+ variations',
      tag: 'SALE',
      category: 'Design',
    },
    {
      id: 2,
      name: 'Professional Business Card Templates',
      price: 49.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=300&fit=crop',
      description: 'Professional business card templates',
      tag: 'Printing',
      category: 'Printing',
    },
    {
      id: 3,
      name: 'Complete Brand Identity Kit Package',
      price: 299.99,
      originalPrice: 399.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      description: 'Complete brand identity package',
      tag: 'SALE',
      category: 'Design',
    },
    {
      id: 4,
      name: 'High-Quality Banner Printing Service',
      price: 79.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop',
      description: 'High-quality banner designs and printing',
      tag: 'Printing',
      category: 'Printing',
    },
    {
      id: 5,
      name: 'Modern Web Development Template',
      price: 89.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop',
      description: 'Fully responsive React website template',
      tag: null,
      category: 'Web Development',
    },
    {
      id: 6,
      name: 'Premium Stock Photo Collection',
      price: 39.99,
      originalPrice: 59.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop',
      description: 'High-resolution stock photography bundle',
      tag: 'SALE',
      category: 'Photography',
    },
    {
      id: 7,
      name: 'Video Editing Presets Pack',
      price: 69.99,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      description: 'Professional video editing presets',
      tag: null,
      category: 'Video',
    },
    {
      id: 8,
      name: 'E-commerce Website Theme',
      price: 129.99,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      description: 'Complete e-commerce solution template',
      tag: null,
      category: 'Web Development',
    },
  ];

  const handleWishlist = (productId) => {
    const newWishlist = new Set(wishlist);
    if (newWishlist.has(productId)) {
      newWishlist.delete(productId);
    } else {
      newWishlist.add(productId);
    }
    setWishlist(newWishlist);
    if (onToggleWishlist) onToggleWishlist(productId);
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < fullStars
                ? 'fill-[#FFA41C] text-[#FFA41C]'
                : i === fullStars && hasHalfStar
                ? 'fill-[#FFA41C]/50 text-[#FFA41C]/50'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm text-gray-400">({rating})</span>
      </div>
    );
  };

  const getTagColor = (tag) => {
    if (tag === 'SALE') return 'bg-[#CC0C39] text-white';
    if (tag === 'Design') return 'bg-[#007185] text-white';
    if (tag === 'Printing') return 'bg-[#348A96] text-white';
    if (tag === 'Web Development') return 'bg-[#232F3E] text-white';
    if (tag === 'Photography') return 'bg-[#FF6B35] text-white';
    if (tag === 'Video') return 'bg-[#9B59B6] text-white';
    return 'bg-gray-600 text-white';
  };

  return (
    <section id="shop" className="py-12 px-4 sm:px-6 lg:px-8 bg-[#EAEDED]" data-animate>
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-gray-900">
              Featured Products
            </h2>
            <a href="#shop" className="text-[#007185] hover:text-[#C7511F] font-medium text-sm">
              See more →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white border border-gray-200 p-4 rounded-lg hover:shadow-lg transition-all duration-300 relative"
            >
              {/* Tags */}
              <div className="absolute top-2 left-2 right-2 flex justify-between z-10">
                <div className="flex gap-1">
                  {product.tag && (
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getTagColor(product.tag)}`}>
                      {product.tag}
                    </span>
                  )}
                  {product.category && product.category !== product.tag && (
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getTagColor(product.category)}`}>
                      {product.category}
                    </span>
                  )}
                </div>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => handleWishlist(product.id)}
                className="absolute top-2 right-2 z-10 p-1.5 bg-white rounded-full shadow-md hover:scale-110 transition-all duration-300 border border-gray-200"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlist.has(product.id)
                      ? 'fill-[#C7511F] text-[#C7511F]'
                      : 'text-gray-400'
                  }`}
                />
              </button>

              {/* Product Image */}
              <div className="mb-3 rounded overflow-hidden bg-gray-50 aspect-square flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x300/F5F5F5/999999?text=${encodeURIComponent(product.name)}`;
                  }}
                />
              </div>

              {/* Product Info */}
              <h3 className="text-sm font-medium mb-2 text-gray-900 line-clamp-2 min-h-[2.5rem] hover:text-[#C7511F] transition-colors cursor-pointer">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="mb-2 flex items-center gap-1">
                {renderStars(product.rating)}
                <span className="text-xs text-[#007185] hover:text-[#C7511F] ml-1 cursor-pointer">
                  {product.rating}
                </span>
              </div>

              {/* Price */}
              <div className="mb-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#B12704]">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <span className="text-xs text-[#B12704]">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => onAddToCart && onAddToCart(product)}
                className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black font-semibold py-2 px-4 rounded-md text-sm transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        
        {/* View More Products Button */}
        <div className="text-center mt-8">
          <button className="bg-white border-2 border-[#FFA41C] text-[#FFA41C] hover:bg-[#FFA41C] hover:text-white font-semibold px-8 py-3 rounded-md transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

