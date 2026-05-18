import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollProgress from '../components/common/ScrollProgress';
import BackToTop from '../components/common/BackToTop';
import ChatWidget from '../components/common/ChatWidget';
import { useStore } from '../context/useStore';
import { Toaster } from 'react-hot-toast';

const MainLayout = () => {
  const { theme } = useStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Toaster position="top-right" />
      <ScrollProgress />
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <ChatWidget />
      <BackToTop />
      <Footer />
    </div>
  );
};

export default MainLayout;
