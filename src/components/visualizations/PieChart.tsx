'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Fraction } from '@/types';
import { FractionCalculator } from '@/lib/fractionUtils';

interface PieChartProps {
  fraction: Fraction;
  size?: number;
  color?: string;
  showLabels?: boolean;
  interactive?: boolean;
  onClick?: () => void;
}

export default function PieChart({ 
  fraction, 
  size = 200, 
  color = '#3b82f6', 
  showLabels = true,
  interactive = false,
  onClick 
}: PieChartProps) {
  const radius = size / 2 - 10;
  const centerX = size / 2;
  const centerY = size / 2;
  
  const decimal = FractionCalculator.toDecimal(fraction);
  const angle = decimal * 360;
  
  // Calculate path for the filled portion
  const startAngle = -90; // Start from top
  const endAngle = startAngle + angle;
  
  const startAngleRad = (startAngle * Math.PI) / 180;
  const endAngleRad = (endAngle * Math.PI) / 180;
  
  const x1 = centerX + radius * Math.cos(startAngleRad);
  const y1 = centerY + radius * Math.sin(startAngleRad);
  const x2 = centerX + radius * Math.cos(endAngleRad);
  const y2 = centerY + radius * Math.sin(endAngleRad);
  
  const largeArcFlag = angle > 180 ? 1 : 0;
  
  const pathData = [
    `M ${centerX} ${centerY}`,
    `L ${x1} ${y1}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
    'Z'
  ].join(' ');

  // Create segments for visualization
  const segments = [];
  for (let i = 0; i < fraction.denominator; i++) {
    const segmentAngle = 360 / fraction.denominator;
    const segmentStartAngle = -90 + (i * segmentAngle);
    const segmentEndAngle = segmentStartAngle + segmentAngle;
    
    const segmentStartRad = (segmentStartAngle * Math.PI) / 180;
    const segmentEndRad = (segmentEndAngle * Math.PI) / 180;
    
    const sx1 = centerX + radius * Math.cos(segmentStartRad);
    const sy1 = centerY + radius * Math.sin(segmentStartRad);
    const sx2 = centerX + radius * Math.cos(segmentEndRad);
    const sy2 = centerY + radius * Math.sin(segmentEndRad);
    
    const segmentPath = [
      `M ${centerX} ${centerY}`,
      `L ${sx1} ${sy1}`,
      `A ${radius} ${radius} 0 0 1 ${sx2} ${sy2}`,
      'Z'
    ].join(' ');
    
    const isColored = i < fraction.numerator;
    
    segments.push(
      <motion.path
        key={i}
        d={segmentPath}
        fill={isColored ? color : '#f3f4f6'}
        stroke="#e5e7eb"
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: i * 0.1 }}
        className={interactive ? 'cursor-pointer hover:brightness-110' : ''}
      />
    );
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <motion.div
        className={`relative ${interactive ? 'cursor-pointer' : ''}`}
        onClick={onClick}
        whileHover={interactive ? { scale: 1.05 } : {}}
        whileTap={interactive ? { scale: 0.95 } : {}}
      >
        <svg width={size} height={size} className="drop-shadow-md">
          {/* Background circle */}
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="#f9fafb"
            stroke="#e5e7eb"
            strokeWidth="2"
          />
          
          {/* Segment lines */}
          {Array.from({ length: fraction.denominator }, (_, i) => {
            const lineAngle = -90 + (i * 360) / fraction.denominator;
            const lineAngleRad = (lineAngle * Math.PI) / 180;
            const lineX = centerX + radius * Math.cos(lineAngleRad);
            const lineY = centerY + radius * Math.sin(lineAngleRad);
            
            return (
              <line
                key={i}
                x1={centerX}
                y1={centerY}
                x2={lineX}
                y2={lineY}
                stroke="#d1d5db"
                strokeWidth="1"
              />
            );
          })}
          
          {/* Colored segments */}
          {segments}
          
          {/* Center dot */}
          <circle
            cx={centerX}
            cy={centerY}
            r="3"
            fill="#6b7280"
          />
        </svg>
        
        {showLabels && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-center bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 border border-gray-200">
              <div className="text-lg font-bold text-gray-900">
                {fraction.numerator}/{fraction.denominator}
              </div>
              <div className="text-sm text-gray-700">
                {(decimal * 100).toFixed(1)}%
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
      
      {showLabels && (
        <div className="text-center">
          <div className="text-sm text-gray-800">
            {fraction.numerator} out of {fraction.denominator} parts
          </div>
        </div>
      )}
    </div>
  );
}
