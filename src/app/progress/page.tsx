'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell, LineChart, Line } from 'recharts';
import { Trophy, Target, Zap, Award, TrendingUp, Calendar, Book } from 'lucide-react';

const mockProgressData = {
  totalProblems: 156,
  correctAnswers: 134,
  accuracy: 85.9,
  streakCount: 12,
  levelsCompleted: 8,
  badges: [
    { name: 'First Steps', description: 'Completed first 10 problems', icon: '🎯', earned: true },
    { name: 'Fraction Master', description: 'Solved 50 fraction problems', icon: '🧮', earned: true },
    { name: 'Perfect Week', description: '7 days of practice in a row', icon: '⭐', earned: true },
    { name: 'Speed Demon', description: 'Solved 10 problems in under 5 minutes', icon: '⚡', earned: false },
    { name: 'Decimal Expert', description: 'Master of decimal conversions', icon: '💯', earned: false },
    { name: 'Visual Learner', description: 'Used all visualization types', icon: '👁️', earned: true },
  ],
  weeklyProgress: [
    { day: 'Mon', problems: 12, accuracy: 83 },
    { day: 'Tue', problems: 8, accuracy: 87 },
    { day: 'Wed', problems: 15, accuracy: 91 },
    { day: 'Thu', problems: 10, accuracy: 78 },
    { day: 'Fri', problems: 18, accuracy: 94 },
    { day: 'Sat', problems: 6, accuracy: 88 },
    { day: 'Sun', problems: 14, accuracy: 89 },
  ],
  topicBreakdown: [
    { name: 'Addition', problems: 45, correct: 41, color: '#3b82f6' },
    { name: 'Subtraction', problems: 38, correct: 33, color: '#ef4444' },
    { name: 'Multiplication', problems: 42, correct: 37, color: '#10b981' },
    { name: 'Division', problems: 31, correct: 23, color: '#f59e0b' },
  ],
  timeSpent: [
    { week: 'Week 1', hours: 3.5 },
    { week: 'Week 2', hours: 4.2 },
    { week: 'Week 3', hours: 5.1 },
    { week: 'Week 4', hours: 4.8 },
  ]
};

export default function ProgressPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  const overallStats = [
    {
      label: 'Total Problems',
      value: mockProgressData.totalProblems,
      icon: Target,
      color: 'bg-blue-500',
      change: '+12 this week'
    },
    {
      label: 'Accuracy Rate',
      value: `${mockProgressData.accuracy}%`,
      icon: TrendingUp,
      color: 'bg-green-500',
      change: '+3.2% improvement'
    },
    {
      label: 'Current Streak',
      value: `${mockProgressData.streakCount} days`,
      icon: Zap,
      color: 'bg-yellow-500',
      change: 'Keep it up!'
    },
    {
      label: 'Levels Completed',
      value: mockProgressData.levelsCompleted,
      icon: Trophy,
      color: 'bg-purple-500',
      change: '2 levels away from next milestone'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Your Progress
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Track your learning journey and celebrate your achievements
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overallStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
            <div className="text-xs text-gray-500">{stat.change}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Weekly Progress Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Weekly Progress</h2>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-600" />
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockProgressData.weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="problems" fill="#3b82f6" name="Problems Solved" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Topic Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Performance by Topic</h2>
          <div className="space-y-4">
            {mockProgressData.topicBreakdown.map((topic, index) => {
              const accuracy = Math.round((topic.correct / topic.problems) * 100);
              return (
                <div key={topic.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">{topic.name}</span>
                    <span className="text-sm text-gray-600">
                      {topic.correct}/{topic.problems} ({accuracy}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      className="h-3 rounded-full"
                      style={{ backgroundColor: topic.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${accuracy}%` }}
                      transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Time Spent Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Book className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Study Time Tracking</h2>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={mockProgressData.timeSpent}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value} hours`, 'Study Time']} />
            <Line 
              type="monotone" 
              dataKey="hours" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Achievements & Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-white rounded-xl shadow-lg p-8"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Award className="w-6 h-6 text-yellow-600" />
          <h2 className="text-xl font-bold text-gray-900">Achievements & Badges</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProgressData.badges.map((badge, index) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + index * 0.1 }}
              className={`p-6 rounded-xl border-2 transition-all ${
                badge.earned
                  ? 'border-yellow-300 bg-yellow-50 shadow-lg'
                  : 'border-gray-200 bg-gray-50 opacity-60'
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className={`font-bold mb-2 ${
                  badge.earned ? 'text-yellow-800' : 'text-gray-600'
                }`}>
                  {badge.name}
                </h3>
                <p className={`text-sm ${
                  badge.earned ? 'text-yellow-700' : 'text-gray-500'
                }`}>
                  {badge.description}
                </p>
                {badge.earned && (
                  <div className="mt-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-200 text-yellow-800">
                      ✓ Earned
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Goals & Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white"
      >
        <h2 className="text-2xl font-bold mb-6">Keep Up the Great Work!</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3">Next Goals:</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Reach 90% accuracy rate</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Complete 15-day streak</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Master division problems</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Recommendations:</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Practice more division problems</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Try the decimal converter</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Use visual manipulatives more</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
