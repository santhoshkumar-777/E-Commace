import React from 'react';
import { ShoppingBag, Package, Truck, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Orders = () => {
  const orders = [
    {
      id: 'AG-8821',
      date: 'May 10, 2024',
      status: 'Delivered',
      total: 349.98,
      items: [
        { name: 'Quantum Ultra Watch', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=200' },
        { name: 'Sonic Pro Earbuds', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=200' }
      ]
    },
    {
      id: 'AG-8819',
      date: 'May 05, 2024',
      status: 'Shipped',
      total: 129.99,
      items: [
        { name: 'Titan Mechanical Keyboard', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=200' }
      ]
    }
  ];

  return (
    <div className="premium-container py-12">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-black">Order History</h1>
        <div className="flex items-center space-x-2 text-indigo-600 font-bold bg-indigo-50 dark:bg-indigo-900/30 px-4 py-2 rounded-xl">
          <ShoppingBag className="h-5 w-5" />
          <span>{orders.length} Orders</span>
        </div>
      </div>

      <div className="space-y-8">
        {orders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden"
          >
            <div className="p-8 border-b dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50 flex flex-wrap justify-between items-center gap-6">
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Order ID</p>
                  <p className="font-bold">#{order.id}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Date Placed</p>
                  <p className="font-bold">{order.date}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Total Amount</p>
                  <p className="font-bold text-indigo-600">${order.total}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700">
                <div className={`w-2 h-2 rounded-full ${order.status === 'Delivered' ? 'bg-green-500' : 'bg-blue-500'}`} />
                <span className="text-sm font-bold">{order.status}</span>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="flex items-center -space-x-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="w-20 h-20 rounded-2xl border-4 border-white dark:border-gray-800 overflow-hidden shadow-md">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div className="w-20 h-20 rounded-2xl border-4 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-700 flex items-center justify-center font-bold text-gray-500">
                      +{order.items.length - 3}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 justify-end">
                  <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    <span>Track Order</span>
                  </button>
                  <button className="px-6 py-3 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl font-bold text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                    View Details
                  </button>
                </div>
              </div>

              {/* Status Timeline - Small Scale */}
              <div className="mt-8 flex items-center justify-between max-w-lg">
                {[
                  { icon: CheckCircle2, label: 'Placed', done: true },
                  { icon: Package, label: 'Processed', done: true },
                  { icon: Truck, label: 'Shipped', done: order.status !== 'Placed' },
                  { icon: CheckCircle2, label: 'Delivered', done: order.status === 'Delivered' }
                ].map((s, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div className={`p-2 rounded-full ${s.done ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      <s.icon className="h-4 w-4" />
                    </div>
                    <span className={`text-[10px] font-bold ${s.done ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
