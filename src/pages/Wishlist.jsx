import React from 'react';
import { useStore } from '../context/useStore';
import ProductCard from '../components/product/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Wishlist = () => {
  const { wishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="premium-container py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto"
        >
          <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <Heart className="h-10 w-10 text-red-500" />
          </div>
          <h2 className="text-3xl font-black mb-4">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-10">
            Save items you love to your wishlist and they will appear here.
          </p>
          <Link
            to="/products"
            className="inline-flex px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 dark:shadow-none"
          >
            Explore Collection
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="premium-container py-12">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-black">My Wishlist</h1>
        <p className="text-gray-500 font-bold">{wishlist.length} Items</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
