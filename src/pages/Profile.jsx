import React from 'react';
import { useStore } from '../context/useStore';
import { 
  User, 
  Settings, 
  ShoppingBag, 
  MapPin, 
  LogOut, 
  ChevronRight,
  Shield,
  CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const menuItems = [
    { icon: ShoppingBag, label: 'My Orders', desc: 'Track, return or buy again', path: '/orders' },
    { icon: MapPin, label: 'Addresses', desc: 'Saved shipping addresses', path: '#' },
    { icon: CreditCard, label: 'Payments', desc: 'Manage your payment methods', path: '#' },
    { icon: Settings, label: 'Settings', desc: 'Profile, security & more', path: '#' },
    { icon: Shield, label: 'Security', desc: 'Password & authentication', path: '#' },
  ];

  return (
    <div className="premium-container py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* User Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-[3rem] p-10 border border-gray-100 dark:border-gray-700 shadow-sm text-center">
            <div className="w-32 h-32 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white dark:border-gray-700 shadow-lg">
              <User className="h-16 w-16 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-black mb-1">{user.name}</h2>
            <p className="text-gray-500 mb-8">{user.email}</p>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="flex items-center justify-center space-x-2 w-full py-4 bg-gray-50 dark:bg-gray-900 text-red-500 rounded-2xl font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>

          <div className="bg-indigo-600 rounded-[3rem] p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            <h3 className="text-xl font-bold mb-4">Prime Member</h3>
            <p className="text-indigo-100 text-sm mb-6">Enjoy free delivery and exclusive early access to new drops.</p>
            <button className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm">View Benefits</button>
          </div>
        </div>

        {/* Main Menu */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-black mb-10">Account Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems.map((item, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(item.path)}
                className="bg-white dark:bg-gray-800 rounded-[2rem] p-8 border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-between group hover:border-indigo-600 transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-gray-50 dark:bg-gray-900 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-lg mb-1">{item.label}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
              </motion.button>
            ))}
          </div>

          <div className="mt-12 bg-gray-50 dark:bg-gray-800/50 rounded-[3rem] p-10 border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {[1, 2].map(i => (
                <div key={i} className="flex items-center justify-between py-4 border-b dark:border-gray-700 last:border-none">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Order #AG-882{i} Delivered</p>
                      <p className="text-xs text-gray-500">May {10 - i}, 2024</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-indigo-600">View Details</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
