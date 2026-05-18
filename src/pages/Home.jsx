import React from 'react';
import Hero from '../components/home/Hero';
import ProductCard from '../components/product/ProductCard';
import { products } from '../data/products';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, RotateCcw, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const featuredProducts = products.filter(p => p.isFeatured);
  const trendingProducts = products.filter(p => p.isTrending);

  return (
    <div className="space-y-24 pb-24">
      <Hero />

      {/* Features Section */}
      <section className="premium-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On all orders over $100' },
            { icon: Shield, title: 'Secure Payment', desc: '100% secure payment methods' },
            { icon: RotateCcw, title: 'Easy Returns', desc: '30-day money back guarantee' },
            { icon: Zap, title: 'Instant Support', desc: '24/7 dedicated customer care' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center group hover:bg-white dark:hover:bg-gray-800 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="premium-container">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black mb-4">Featured Picks</h2>
            <p className="text-gray-500">Hand-selected premium products for you</p>
          </div>
          <Link to="/products" className="flex items-center space-x-2 text-indigo-600 font-bold hover:underline">
            <span>View All</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner / CTA Section */}
      <section className="premium-container">
        <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 rounded-[3rem] overflow-hidden p-12 lg:p-24 text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
              <circle cx="50" cy="50" r="40" />
            </svg>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
              Upgrade Your Tech <br /> 
              Save up to 40% Off
            </h2>
            <p className="text-xl text-indigo-100 mb-10">
              Don't miss out on our seasonal sale. Limited time offer on all premium audio and wearable devices.
            </p>
            <Link
              to="/products"
              className="inline-flex px-10 py-5 bg-white text-indigo-600 rounded-2xl font-black hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              Explore Sale
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="premium-container">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black mb-4">Trending Now</h2>
            <p className="text-gray-500">What everyone is talking about</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="premium-container">
        <div className="bg-gray-900 dark:bg-black rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden border border-white/5 shadow-2xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px]" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black text-white mb-6">Join the Community</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Subscribe to get exclusive early access to new drops and secret sales.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-gray-500"
              />
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-10 py-4 rounded-2xl transition-all shadow-xl shadow-indigo-500/20">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
