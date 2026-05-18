import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-900 animate-pulse">
      <div className="h-16 bg-gray-200 dark:bg-gray-800 mb-8" />
      <div className="premium-container">
        <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-2xl mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-gray-200 dark:bg-gray-800 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
