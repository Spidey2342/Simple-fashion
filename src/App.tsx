import { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, ShoppingBag, Info } from 'lucide-react';
import HomePage from './app/pages/HomePage';

type Tab = 'home' | 'shop' | 'about';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const tabs = [
    { id: 'home' as Tab, label: 'Home', icon: Home },
    { id: 'shop' as Tab, label: 'Shop', icon: ShoppingBag },
    { id: 'about' as Tab, label: 'About', icon: Info },
  ];

  return (
    <div className="size-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Screen Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          {activeTab === 'home' && <HomePage />}
          {activeTab === 'shop' && <ShopScreen />}
          {activeTab === 'about' && <AboutScreen />}
        </motion.div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-[340px] h-[80px] bg-white/80 backdrop-blur-xl rounded-[28px] shadow-[0_10px_30px_rgba(0,0,0,0.12)] flex items-center justify-around px-4">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex flex-col items-center justify-center gap-1 w-20 h-16 cursor-pointer"
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              {/* Active Background Pill */}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-[20px]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              {/* Icon */}
              <tab.icon
                className={`relative z-10 w-6 h-6 transition-colors duration-200 ${
                  activeTab === tab.id ? 'text-white' : 'text-gray-600'
                }`}
              />

              {/* Label */}
              <span
                className={`relative z-10 text-xs font-medium transition-colors duration-200 ${
                  activeTab === tab.id ? 'text-white' : 'text-gray-400'
                }`}
              >
                {tab.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center">
        <Home className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Home
      </h1>
      <p className="text-gray-600 max-w-md text-center">
        Welcome to your home screen. Navigate using the bottom bar.
      </p>
    </div>
  );
}

function ShopScreen() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center">
        <ShoppingBag className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Shop
      </h1>
      <p className="text-gray-600 max-w-md text-center">
        Browse our collection of products and find what you need.
      </p>
    </div>
  );
}

function AboutScreen() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center">
        <Info className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        About
      </h1>
      <p className="text-gray-600 max-w-md text-center">
        Learn more about our story and what we do.
      </p>
    </div>
  );
}