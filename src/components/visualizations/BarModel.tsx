'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Fraction } from '@/types';
import { FractionCalculator } from '@/lib/fractionUtils';

interface BarModelProps {
  fraction: Fraction;
  width?: number;
  height?: number;
  color?: string;
  showLabels?: boolean;
  orientation?: 'horizontal' | 'vertical';
}

export default function BarModel({
  fraction,
  width = 300,
  height = 60,
  color = '#10b981',
  showLabels = true,
  orientation = 'horizontal'
}: BarModelProps) {
  const decimal = FractionCalculator.toDecimal(fraction);
  
  const segments = [];
  const segmentWidth = orientation === 'horizontal' ? width / fraction.denominator : width;
  const segmentHeight = orientation === 'horizontal' ? height : height / fraction.denominator;
  
  for (let i = 0; i < fraction.denominator; i++) {
    const isColored = i < fraction.numerator;
    const x = orientation === 'horizontal' ? i * segmentWidth : 0;
    const y = orientation === 'horizontal' ? 0 : i * segmentHeight;
    
    segments.push(
      <motion.rect
        key={i}
        x={x}
        y={y}
        width={segmentWidth}
        height={segmentHeight}
        fill={isColored ? color : '#f3f4f6'}
        stroke="#e5e7eb"
        strokeWidth="2"
        rx="4"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: i * 0.1, type: "spring" }}
        className="drop-shadow-sm"
      />
    );
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <svg
          width={width + 20}
          height={height + 20}
          className="drop-shadow-md"
        >
          <g transform="translate(10, 10)">
            {segments}
          </g>
        </svg>
      </motion.div>
      
      {showLabels && (
        <motion.div
          className="text-center space-y-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-lg font-bold text-gray-900">
            {fraction.numerator}/{fraction.denominator}
          </div>
          <div className="text-sm text-gray-700">
            {fraction.numerator} shaded out of {fraction.denominator} parts
          </div>
          <div className="text-xs text-gray-600">
            Decimal: {decimal.toFixed(3)} | Percentage: {(decimal * 100).toFixed(1)}%
          </div>
        </motion.div>
      )}
    </div>
  );
}
