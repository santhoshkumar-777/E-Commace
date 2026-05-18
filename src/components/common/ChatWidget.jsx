import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 bg-white dark:bg-gray-800 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
          >
            <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold">Support Chat</p>
                  <p className="text-xs text-indigo-100">Online | Average response 1m</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-lg transition-all">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="h-64 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none shadow-sm text-sm mb-4">
                Hello! How can we help you today?
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 border-t dark:border-gray-700">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-3 px-4 pr-12 text-sm focus:ring-2 focus:ring-indigo-500"
                />
                <button className="absolute right-2 top-1.5 p-2 bg-indigo-600 text-white rounded-lg">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-indigo-600 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
      >
        <MessageCircle className="h-7 w-7" />
      </button>
    </div>
  );
};

export default ChatWidget;
