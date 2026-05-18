import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Github, Chrome, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../context/useStore';
import { toast } from 'react-hot-toast';

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const { setUser } = useStore();
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.password) {
      setUser({ name: formData.name, email: formData.email });
      toast.success('Account created successfully!');
      navigate('/');
    } else {
      toast.error('Please fill in all fields');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl w-full bg-white dark:bg-gray-800 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row-reverse"
      >
        {/* Left Side - Visual */}
        <div className="lg:w-1/2 bg-purple-600 p-12 lg:p-20 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-20 -mb-20 blur-3xl" />
          <div className="relative z-10">
            <Link to="/" className="flex items-center space-x-2 mb-12">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <span className="text-purple-600 font-bold text-xl">A</span>
              </div>
              <span className="text-2xl font-bold">Aura</span>
            </Link>
            <h2 className="text-5xl font-black mb-6 leading-tight">
              Start Your <br /> Tech Journey.
            </h2>
            <p className="text-purple-100 text-lg">
              Join our community of over 50k tech enthusiasts. Get exclusive deals, track orders, and experience premium shopping.
            </p>
          </div>
          <div className="relative z-10 mt-12 pt-12 border-t border-white/20">
            <div className="flex -space-x-4 mb-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-purple-600 overflow-hidden bg-gray-200">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-purple-600 bg-white flex items-center justify-center text-purple-600 font-bold text-xs">
                +2k
              </div>
            </div>
            <p className="font-bold">Trusted by developers and creators worldwide.</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="lg:w-1/2 p-12 lg:p-20">
          <div className="max-w-md mx-auto">
            <h3 className="text-3xl font-black mb-2">Create Account</h3>
            <p className="text-gray-500 mb-10">Sign up in seconds to start shopping.</p>

            <form onSubmit={handleSignup} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold block ml-1">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-purple-500"
                    placeholder="John Doe"
                  />
                  <User className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold block ml-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-purple-500"
                    placeholder="name@example.com"
                  />
                  <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold block ml-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-12 focus:ring-2 focus:ring-purple-500"
                    placeholder="••••••••"
                  />
                  <Lock className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-purple-600 text-white rounded-2xl font-black shadow-xl shadow-purple-200 dark:shadow-none hover:bg-purple-700 transition-all flex items-center justify-center space-x-2 group"
              >
                <span>Create Account</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="relative my-10 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100 dark:border-gray-700"></div></div>
              <span className="relative px-4 bg-white dark:bg-gray-800 text-xs text-gray-400 uppercase font-bold tracking-widest">Or sign up with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-2 py-4 bg-gray-50 dark:bg-gray-900 rounded-2xl font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                <Chrome className="h-5 w-5" />
                <span>Google</span>
              </button>
              <button className="flex items-center justify-center space-x-2 py-4 bg-gray-50 dark:bg-gray-900 rounded-2xl font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                <Github className="h-5 w-5" />
                <span>GitHub</span>
              </button>
            </div>

            <p className="text-center mt-10 text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="text-purple-600 font-bold hover:underline">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
