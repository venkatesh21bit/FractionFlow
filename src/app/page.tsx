'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Calculator,
  PieChart,
  BarChart3,
  BookOpen,
  Play,
  Award,
  Target,
  Zap
} from 'lucide-react';
import PieChartViz from '@/components/visualizations/PieChart';
import NumberLine from '@/components/visualizations/NumberLine';
import BarModel from '@/components/visualizations/BarModel';

const features = [
  {
    title: 'Drag & Drop Calculator',
    description: 'Interactive fraction calculator with drag-and-drop functionality',
    icon: Calculator,
    href: '/calculator',
    color: 'bg-blue-500',
    demo: { numerator: 3, denominator: 4 }
  },
  {
    title: 'Visual Manipulatives',
    description: 'Pie charts, number lines, and bar models for visual learning',
    icon: PieChart,
    href: '/visualizations',
    color: 'bg-green-500',
    demo: { numerator: 2, denominator: 3 }
  },
  {
    title: 'Decimal Workshop',
    description: 'Convert between fractions, decimals, and percentages',
    icon: BarChart3,
    href: '/decimals',
    color: 'bg-purple-500',
    demo: { numerator: 1, denominator: 2 }
  },
  {
    title: 'Practice Problems',
    description: 'Guided exercises with step-by-step solutions',
    icon: BookOpen,
    href: '/practice',
    color: 'bg-orange-500',
    demo: { numerator: 5, denominator: 8 }
  },
];

const stats = [
  { label: 'Interactive Visualizations', value: '4+', icon: Target },
  { label: 'Practice Problems', value: '100+', icon: BookOpen },
  { label: 'Achievement Badges', value: '15+', icon: Award },
  { label: 'Learning Modes', value: '3', icon: Zap },
];

export default function HomePage() {
  return (
    <div className="space-y-16 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="text-center space-y-8 bg-white py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Master <span className="text-blue-600">Fractions</span> & 
            <span className="text-purple-600"> Decimals</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Interactive learning platform with visual manipulatives, drag-and-drop calculators, 
            and step-by-step solutions to make math engaging and fun.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link href="/calculator">
            <motion.button
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-5 h-5" />
              <span>Start Learning</span>
            </motion.button>
          </Link>
          <Link href="/visualizations">
            <motion.button
              className="bg-white text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-gray-300 hover:border-gray-400 transition-colors flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <PieChart className="w-5 h-5" />
              <span>Try Visualizations</span>
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Demo Visualizations */}
      <section className="bg-white rounded-xl shadow-lg p-8">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Visual Learning Tools</h2>
          <p className="text-gray-700">See fractions come to life with interactive visualizations</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Pie Charts</h3>
            <PieChartViz fraction={{ numerator: 3, denominator: 4 }} size={180} />
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Number Lines</h3>
            <NumberLine fraction={{ numerator: 2, denominator: 3 }} width={300} />
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Bar Models</h3>
            <BarModel fraction={{ numerator: 5, denominator: 8 }} width={250} />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Learning Features</h2>
          <p className="text-gray-700">Everything you need to master fractions and decimals</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <Link href={feature.href}>
                <motion.div
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all cursor-pointer border border-gray-100"
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-700 text-sm">{feature.description}</p>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <h2 className="text-3xl font-bold mb-4">Comprehensive Learning Platform</h2>
          <p className="text-blue-100">Built for students, teachers, and parents</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 + index * 0.1 }}
            >
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-blue-100 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-white rounded-xl shadow-lg p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Learning?</h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of students who have improved their fraction and decimal skills 
            with our interactive learning platform.
          </p>
          <Link href="/calculator">
            <motion.button
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calculator className="w-5 h-5" />
              <span>Try the Calculator</span>
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
