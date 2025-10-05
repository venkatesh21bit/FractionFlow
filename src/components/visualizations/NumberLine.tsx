'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Fraction } from '@/types';
import { FractionCalculator } from '@/lib/fractionUtils';

interface NumberLineProps {
  fraction: Fraction;
  width?: number;
  height?: number;
  min?: number;
  max?: number;
  showLabels?: boolean;
  interactive?: boolean;
  onPositionChange?: (position: number) => void;
}

export default function NumberLine({
  fraction,
  width = 400,
  height = 100,
  min = 0,
  max = 2,
  showLabels = true,
  interactive = false,
  onPositionChange
}: NumberLineProps) {
  const decimal = FractionCalculator.toDecimal(fraction);
  const position = ((decimal - min) / (max - min)) * width;
  const lineY = height / 2;
  
  // Generate tick marks
  const ticks = [];
  const numTicks = Math.max(fraction.denominator, 8);
  
  for (let i = 0; i <= numTicks; i++) {
    const tickValue = min + (i / numTicks) * (max - min);
    const tickX = (i / numTicks) * width;
    const isMainTick = i % (numTicks / (max - min)) === 0;
    
    ticks.push(
      <g key={i}>
        <line
          x1={tickX}
          y1={lineY - (isMainTick ? 15 : 8)}
          x2={tickX}
          y2={lineY + (isMainTick ? 15 : 8)}
          stroke="#6b7280"
          strokeWidth={isMainTick ? "2" : "1"}
        />
        {isMainTick && showLabels && (
          <text
            x={tickX}
            y={lineY + 35}
            textAnchor="middle"
            className="text-sm fill-gray-600"
          >
            {tickValue}
          </text>
        )}
      </g>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <svg width={width + 40} height={height + 20} className="overflow-visible">
          {/* Main number line */}
          <line
            x1={0}
            y1={lineY}
            x2={width}
            y2={lineY}
            stroke="#374151"
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          {/* Tick marks */}
          {ticks}
          
          {/* Fraction point */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <circle
              cx={Math.max(0, Math.min(width, position))}
              cy={lineY}
              r="8"
              fill="#ef4444"
              stroke="#fff"
              strokeWidth="2"
              className={interactive ? "cursor-pointer" : ""}
            />
            
            {/* Fraction label */}
            <motion.g
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <rect
                x={Math.max(0, Math.min(width, position)) - 25}
                y={lineY - 45}
                width="50"
                height="25"
                fill="#ef4444"
                rx="5"
              />
              <text
                x={Math.max(0, Math.min(width, position))}
                y={lineY - 28}
                textAnchor="middle"
                className="text-sm fill-white font-semibold"
              >
                {fraction.numerator}/{fraction.denominator}
              </text>
              
              {/* Arrow pointing to the point */}
              <polygon
                points={`${Math.max(0, Math.min(width, position)) - 5},${lineY - 20} ${Math.max(0, Math.min(width, position)) + 5},${lineY - 20} ${Math.max(0, Math.min(width, position))},${lineY - 15}`}
                fill="#ef4444"
              />
            </motion.g>
          </motion.g>
          
          {/* Decimal value indicator */}
          {showLabels && (
            <motion.text
              x={Math.max(0, Math.min(width, position))}
              y={lineY + 55}
              textAnchor="middle"
              className="text-xs fill-gray-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              ≈ {decimal.toFixed(3)}
            </motion.text>
          )}
        </svg>
      </motion.div>
      
      {showLabels && (
        <motion.div
          className="text-center space-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-lg font-semibold text-gray-900">
            Position: {fraction.numerator}/{fraction.denominator}
          </div>
          <div className="text-sm text-gray-700">
            Decimal: {decimal.toFixed(4)} | Percentage: {(decimal * 100).toFixed(1)}%
          </div>
        </motion.div>
      )}
    </div>
  );
}
