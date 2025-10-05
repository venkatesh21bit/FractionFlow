'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Home, 
  Calculator, 
  PieChart, 
  BarChart3, 
  BookOpen,
  Trophy,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Calculator', href: '/calculator', icon: Calculator },
  { name: 'Visualizations', href: '/visualizations', icon: PieChart },
  { name: 'Decimals', href: '/decimals', icon: BarChart3 },
  { name: 'Practice', href: '/practice', icon: BookOpen },
  { name: 'Progress', href: '/progress', icon: Trophy },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <PieChart className="w-6 h-6 text-white" />
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900">FractionMaster</h1>
                <p className="text-xs text-gray-600">Learn Fractions & Decimals</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <motion.div
                    className={cn(
                      "relative flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                      isActive
                        ? "bg-blue-100 text-blue-800"
                        : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                    )}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="hidden md:block">{item.name}</span>
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-blue-500 rounded-lg -z-10"
                        layoutId="activeTab"
                        initial={false}
                        style={{ opacity: 0.1 }}
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center">
            <button className="p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
