import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useStore } from '../context/useStore';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Minus,
  Plus,
  ArrowLeft
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import ProductCard from '../components/product/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === parseInt(id));
    setProduct(foundProduct);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="py-20 text-center">Product not found</div>;

  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} ${product.name} added to cart!`);
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="premium-container py-12">
      <Link to="/products" className="inline-flex items-center space-x-2 text-gray-500 hover:text-indigo-600 mb-8 font-medium transition-colors">
        <ArrowLeft className="h-5 w-5" />
        <span>Back to Products</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative group"
        >
          <div className="rounded-[3rem] overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-xl">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="absolute top-6 left-6 space-y-3">
            {product.discount > 0 && (
              <div className="bg-red-500 text-white font-bold px-4 py-2 rounded-2xl shadow-lg">
                Save {product.discount}%
              </div>
            )}
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <div className="flex items-center space-x-2 text-indigo-600 font-bold mb-4">
              <span className="uppercase tracking-widest text-sm">{product.category}</span>
            </div>
            <h1 className="text-5xl font-black mb-4">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`h-5 w-5 ${s <= Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                ))}
                <span className="ml-2 font-bold text-gray-900 dark:text-white">{product.rating}</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500">{product.reviews} Customer Reviews</span>
            </div>
          </div>

          <div className="flex items-baseline space-x-4">
            <span className="text-4xl font-black text-indigo-600 dark:text-indigo-400">
              ${product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-2xl text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-6 pt-6 border-t dark:border-gray-800">
            <div className="flex items-center space-x-6">
              <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-2xl p-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-xl transition-all"
                >
                  <Minus className="h-5 w-5" />
                </button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-xl transition-all"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-none transition-all flex items-center justify-center space-x-3"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  isWishlisted 
                    ? 'border-red-500 bg-red-50 text-red-500' 
                    : 'border-gray-100 dark:border-gray-700 hover:border-red-500 hover:text-red-500'
                }`}
              >
                <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              {[
                { icon: Truck, text: 'Free Delivery' },
                { icon: ShieldCheck, text: '2 Year Warranty' },
                { icon: RotateCcw, text: '30-Day Returns' }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-sm text-gray-500">
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Specifications & Related */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <div>
            <h3 className="text-2xl font-black mb-8">Technical Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.specifications.map((spec, i) => (
                <div key={i} className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-3xl flex justify-between">
                  <span className="text-gray-500 font-medium">{spec.label}</span>
                  <span className="font-bold">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-black mb-8">Related Products</h3>
          <div className="space-y-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
