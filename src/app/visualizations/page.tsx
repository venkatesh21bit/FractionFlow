'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Settings, Eye } from 'lucide-react';
import { Fraction } from '@/types';
import { generateRandomFraction } from '@/lib/fractionUtils';
import PieChart from '@/components/visualizations/PieChart';
import NumberLine from '@/components/visualizations/NumberLine';
import BarModel from '@/components/visualizations/BarModel';

const visualizationTypes = [
  { type: 'pie', name: 'Pie Chart', component: PieChart },
  { type: 'numberLine', name: 'Number Line', component: NumberLine },
  { type: 'bar', name: 'Bar Model', component: BarModel },
];

export default function VisualizationsPage() {
  const [currentFraction, setCurrentFraction] = useState<Fraction>({ numerator: 3, denominator: 4 });
  const [selectedVisualization, setSelectedVisualization] = useState('pie');
  const [customFraction, setCustomFraction] = useState({ numerator: 3, denominator: 4 });
  const [showCustomizer, setShowCustomizer] = useState(false);

  const generateNewFraction = () => {
    const newFraction = generateRandomFraction(12, 12);
    setCurrentFraction(newFraction);
    setCustomFraction(newFraction);
  };

  const updateCustomFraction = () => {
    setCurrentFraction(customFraction);
  };

  const VisualizationComponent = visualizationTypes.find(
    v => v.type === selectedVisualization
  )?.component || PieChart;

  return (
    <div className="space-y-8 bg-white min-h-screen py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Visual Fraction Manipulatives
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Explore fractions through interactive visualizations including pie charts, number lines, and bar models
        </p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Visualization Type Selector */}
          <div className="flex items-center space-x-2">
            <Eye className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Visualization:</span>
            <div className="flex space-x-2">
              {visualizationTypes.map((viz) => (
                <button
                  key={viz.type}
                  onClick={() => setSelectedVisualization(viz.type)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedVisualization === viz.type
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {viz.name}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowCustomizer(!showCustomizer)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              <Settings className="w-4 h-4" />
              <span>Customize</span>
            </button>
            <button
              onClick={generateNewFraction}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Random</span>
            </button>
          </div>
        </div>

        {/* Custom Fraction Input */}
        {showCustomizer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 p-4 bg-gray-50 rounded-lg border"
          >
            <div className="flex items-center space-x-4">
              <span className="font-medium text-gray-700">Custom Fraction:</span>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={customFraction.numerator}
                  onChange={(e) => setCustomFraction(prev => ({ ...prev, numerator: parseInt(e.target.value) || 1 }))}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span className="text-2xl font-bold text-gray-600">/</span>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={customFraction.denominator}
                  onChange={(e) => setCustomFraction(prev => ({ ...prev, denominator: parseInt(e.target.value) || 1 }))}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <button
                  onClick={updateCustomFraction}
                  className="px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Current Fraction Display */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-4 bg-white rounded-xl shadow-lg px-8 py-4">
          <span className="text-lg font-medium text-gray-700">Current Fraction:</span>
          <div className="text-4xl font-bold text-blue-600">
            {currentFraction.numerator}/{currentFraction.denominator}
          </div>
          <div className="text-sm text-gray-500">
            ≈ {(currentFraction.numerator / currentFraction.denominator).toFixed(4)}
          </div>
        </div>
      </div>

      {/* Main Visualization */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <motion.div
          key={`${selectedVisualization}-${currentFraction.numerator}-${currentFraction.denominator}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="flex justify-center"
        >
          {selectedVisualization === 'pie' && (
            <PieChart 
              fraction={currentFraction} 
              size={300} 
              color="#3b82f6"
              showLabels={true}
            />
          )}
          {selectedVisualization === 'numberLine' && (
            <NumberLine 
              fraction={currentFraction} 
              width={600} 
              height={120}
              showLabels={true}
            />
          )}
          {selectedVisualization === 'bar' && (
            <BarModel 
              fraction={currentFraction} 
              width={400} 
              height={80}
              color="#10b981"
              showLabels={true}
            />
          )}
        </motion.div>
      </div>

      {/* Comparison Section */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Compare Different Visualizations
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Pie Chart</h3>
            <PieChart 
              fraction={currentFraction} 
              size={200} 
              color="#ef4444"
              showLabels={false}
            />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Number Line</h3>
            <NumberLine 
              fraction={currentFraction} 
              width={300} 
              height={100}
              showLabels={false}
            />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Bar Model</h3>
            <BarModel 
              fraction={currentFraction} 
              width={250} 
              height={60}
              color="#8b5cf6"
              showLabels={false}
            />
          </div>
        </div>
      </div>

      {/* Information Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border border-blue-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Fractions Visually</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-blue-600 mb-2">Pie Charts</h3>
            <p className="text-gray-700 text-sm">
              Show fractions as parts of a whole circle. Great for understanding relative sizes and comparing fractions.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-green-600 mb-2">Number Lines</h3>
            <p className="text-gray-700 text-sm">
              Display fractions as positions on a line. Excellent for understanding fraction order and decimal relationships.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-purple-600 mb-2">Bar Models</h3>
            <p className="text-gray-700 text-sm">
              Represent fractions as shaded rectangles. Perfect for addition, subtraction, and equivalence concepts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
