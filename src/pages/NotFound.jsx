import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Ghost } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="premium-container py-32 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto"
      >
        <div className="w-32 h-32 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-8 relative">
          <Ghost className="h-16 w-16 text-indigo-600 animate-bounce" />
          <div className="absolute -bottom-2 w-20 h-4 bg-black/10 blur-md rounded-full" />
        </div>
        <h1 className="text-8xl font-black text-indigo-600 mb-4">404</h1>
        <h2 className="text-3xl font-black mb-4">Lost in Cyberspace?</h2>
        <p className="text-gray-500 mb-10 text-lg">
          The page you're looking for has vanished into another dimension. Let's get you back to reality.
        </p>
        <Link
          to="/"
          className="inline-flex items-center space-x-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all hover:-translate-y-1"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Go Back Home</span>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
