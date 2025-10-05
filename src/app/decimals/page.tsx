'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, Calculator, Percent, Hash } from 'lucide-react';
import { Fraction } from '@/types';
import { FractionCalculator, formatFraction } from '@/lib/fractionUtils';
import PieChart from '@/components/visualizations/PieChart';

interface ConversionResult {
  result: any;
  steps: string[];
  originalValue: any;
  convertedTo: string;
}

export default function DecimalsPage() {
  const [inputValue, setInputValue] = useState('0.75');
  const [conversionType, setConversionType] = useState<'decimal' | 'fraction' | 'percentage'>('decimal');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [loading, setLoading] = useState(false);
  
  const [customFraction, setCustomFraction] = useState({ numerator: 3, denominator: 4 });

  const handleConvert = async () => {
    setLoading(true);
    try {
      let payload: any;
      
      if (conversionType === 'decimal') {
        // Converting fraction to decimal
        payload = {
          value: customFraction,
          convertTo: 'decimal'
        };
      } else if (conversionType === 'fraction') {
        // Converting decimal to fraction
        payload = {
          value: parseFloat(inputValue),
          convertTo: 'fraction'
        };
      } else {
        // Converting to percentage
        if (inputValue.includes('/')) {
          const [num, den] = inputValue.split('/').map(Number);
          payload = {
            value: { numerator: num, denominator: den },
            convertTo: 'percentage'
          };
        } else {
          payload = {
            value: parseFloat(inputValue),
            convertTo: 'percentage'
          };
        }
      }

      const response = await fetch('/api/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Conversion error:', error);
    } finally {
      setLoading(false);
    }
  };

  const commonDecimals = [
    { decimal: 0.25, fraction: { numerator: 1, denominator: 4 }, percentage: '25%' },
    { decimal: 0.5, fraction: { numerator: 1, denominator: 2 }, percentage: '50%' },
    { decimal: 0.75, fraction: { numerator: 3, denominator: 4 }, percentage: '75%' },
    { decimal: 0.1, fraction: { numerator: 1, denominator: 10 }, percentage: '10%' },
    { decimal: 0.2, fraction: { numerator: 1, denominator: 5 }, percentage: '20%' },
    { decimal: 0.125, fraction: { numerator: 1, denominator: 8 }, percentage: '12.5%' },
  ];

  return (
    <div className="space-y-8 bg-white min-h-screen py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Decimal Workshop
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Convert between fractions, decimals, and percentages with visual step-by-step explanations
        </p>
      </div>

      {/* Conversion Tool */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Interactive Converter</h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Conversion Type Selector */}
          <div className="md:col-span-3">
            <div className="flex justify-center space-x-4 mb-6">
              <button
                onClick={() => setConversionType('fraction')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  conversionType === 'fraction'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Hash className="w-5 h-5" />
                <span>Decimal → Fraction</span>
              </button>
              <button
                onClick={() => setConversionType('decimal')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  conversionType === 'decimal'
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Calculator className="w-5 h-5" />
                <span>Fraction → Decimal</span>
              </button>
              <button
                onClick={() => setConversionType('percentage')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  conversionType === 'percentage'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Percent className="w-5 h-5" />
                <span>To Percentage</span>
              </button>
            </div>
          </div>

          {/* Input Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Input</h3>
            
            {conversionType === 'decimal' ? (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">Fraction</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    min="1"
                    value={customFraction.numerator}
                    onChange={(e) => setCustomFraction(prev => ({ ...prev, numerator: parseInt(e.target.value) || 1 }))}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center"
                  />
                  <span className="text-2xl font-bold text-gray-600">/</span>
                  <input
                    type="number"
                    min="1"
                    value={customFraction.denominator}
                    onChange={(e) => setCustomFraction(prev => ({ ...prev, denominator: parseInt(e.target.value) || 1 }))}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center"
                  />
                </div>
                <div className="text-center">
                  <PieChart fraction={customFraction} size={120} showLabels={false} />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">
                  {conversionType === 'fraction' ? 'Decimal' : 'Value'}
                </label>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={conversionType === 'fraction' ? '0.75' : '0.75 or 3/4'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg text-center font-mono"
                />
              </div>
            )}
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center">
            <ArrowRightLeft className="w-8 h-8 text-gray-400" />
          </div>

          {/* Output Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Output</h3>
            <div className="min-h-[120px] flex items-center justify-center">
              {result ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-2"
                >
                  <div className="text-2xl font-bold text-blue-600">
                    {conversionType === 'decimal' && result.result.decimal}
                    {conversionType === 'fraction' && formatFraction(result.result.fraction)}
                    {conversionType === 'percentage' && result.result.percentage}
                  </div>
                  {conversionType === 'fraction' && result.result.fraction && (
                    <PieChart fraction={result.result.fraction} size={80} showLabels={false} />
                  )}
                </motion.div>
              ) : (
                <div className="text-gray-400 text-center">
                  <Calculator className="w-12 h-12 mx-auto mb-2" />
                  <div>Click Convert to see result</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Convert Button */}
        <div className="text-center">
          <motion.button
            onClick={handleConvert}
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? 'Converting...' : 'Convert'}
          </motion.button>
        </div>

        {/* Steps Display */}
        <AnimatePresence>
          {result && result.steps && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-blue-800 mb-4">Step-by-Step Solution:</h3>
              <ol className="space-y-2">
                {result.steps.map((step, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start space-x-3"
                  >
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="text-blue-700">{step}</span>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Common Conversions Reference */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Common Conversions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {commonDecimals.map((item, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-lg p-4 text-center hover:bg-gray-100 transition-colors cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setInputValue(item.decimal.toString());
                setCustomFraction(item.fraction);
              }}
            >
              <div className="mb-2">
                <PieChart fraction={item.fraction} size={60} showLabels={false} />
              </div>
              <div className="text-sm font-semibold text-gray-800">{formatFraction(item.fraction)}</div>
              <div className="text-xs text-gray-600">{item.decimal}</div>
              <div className="text-xs text-blue-600">{item.percentage}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 border border-green-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Conversion Tips</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-green-600 mb-2">Fraction to Decimal</h3>
            <p className="text-gray-700 text-sm">
              Divide the numerator by the denominator. For example: 3/4 = 3 ÷ 4 = 0.75
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-blue-600 mb-2">Decimal to Fraction</h3>
            <p className="text-gray-700 text-sm">
              Count decimal places and use powers of 10. Then simplify: 0.75 = 75/100 = 3/4
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-purple-600 mb-2">To Percentage</h3>
            <p className="text-gray-700 text-sm">
              Multiply by 100 and add % symbol. For example: 0.75 × 100 = 75%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
