import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react';
import { useStore } from '../../context/useStore';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      style: {
        borderRadius: '1rem',
        background: '#333',
        color: '#fff',
      },
    });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    if (!isWishlisted) {
      toast.success('Added to wishlist');
    } else {
      toast.error('Removed from wishlist');
    }
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl transition-all duration-500"
    >
      {/* Product Image Container */}
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 space-y-2 pointer-events-none">
          {product.discount > 0 && (
            <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              -{product.discount}%
            </div>
          )}
          {product.isTrending && (
            <div className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              Trending
            </div>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <button
            onClick={handleToggleWishlist}
            className={`p-3 rounded-2xl backdrop-blur-md transition-all ${
              isWishlisted 
                ? 'bg-red-500 text-white' 
                : 'bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-white hover:bg-red-500 hover:text-white'
            }`}
          >
            <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl text-gray-900 dark:text-white hover:bg-indigo-600 hover:text-white transition-all"
          >
            <Eye className="h-5 w-5" />
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">
              {product.category}
            </p>
            <Link to={`/product/${product.id}`}>
              <h3 className="text-lg font-bold group-hover:text-indigo-600 transition-colors">
                {product.name}
              </h3>
            </Link>
          </div>
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{product.rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
              ${product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            className="p-3 bg-gray-100 dark:bg-gray-700 hover:bg-indigo-600 hover:text-white text-gray-900 dark:text-white rounded-2xl transition-all duration-300"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
