'use client';

import React, { useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { mot        {/* Calculation Area */}
        <div className="bg-white rounded-lg p-6 mb-6 border border-gray-200 shadow-sm">{n, AnimatePresence } from 'framer-motion';
import { Calculator, Plus, Minus, X, Divide, RotateCcw } from 'lucide-react';
import { Fraction, DragItem } from '@/types';
import { FractionCalculator, formatFraction } from '@/lib/fractionUtils';
import { cn } from '@/lib/utils';

interface DraggableNumberProps {
  number: number;
  type: 'numerator' | 'denominator';
  id: string;
}

function DraggableNumber({ number, type, id }: DraggableNumberProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'number',
    item: { type, value: number, id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <motion.div
      ref={drag as any}
      className={cn(
        "w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center cursor-grab font-bold text-lg shadow-lg hover:bg-blue-600 transition-colors",
        isDragging && "opacity-50"
      )}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {number}
    </motion.div>
  );
}

interface DropZoneProps {
  onDrop: (item: DragItem) => void;
  children: React.ReactNode;
  className?: string;
  type: 'numerator' | 'denominator';
}

function DropZone({ onDrop, children, className, type }: DropZoneProps) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'number',
    drop: (item: DragItem) => {
      if (item.type === type) {
        onDrop(item);
      }
    },
    canDrop: (item: DragItem) => item.type === type,
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));

  return (
    <div
      ref={drop as any}
      className={cn(
        "min-h-[60px] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center transition-all",
        isOver && canDrop && "border-green-500 bg-green-50",
        canDrop && "border-blue-400",
        className
      )}
    >
      {children}
    </div>
  );
}

interface FractionDisplayProps {
  fraction: { numerator?: number; denominator?: number };
  onNumeratorDrop: (item: DragItem) => void;
  onDenominatorDrop: (item: DragItem) => void;
  label: string;
}

function FractionDisplay({ fraction, onNumeratorDrop, onDenominatorDrop, label }: FractionDisplayProps) {
  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="text-sm font-medium text-gray-600">{label}</div>
      <div className="flex flex-col items-center space-y-1">
        <DropZone onDrop={onNumeratorDrop} type="numerator" className="w-20 h-14">
          {fraction.numerator !== undefined ? (
            <span className="text-2xl font-bold text-blue-600">{fraction.numerator}</span>
          ) : (
            <span className="text-gray-400">?</span>
          )}
        </DropZone>
        <div className="w-20 h-1 bg-gray-800 rounded"></div>
        <DropZone onDrop={onDenominatorDrop} type="denominator" className="w-20 h-14">
          {fraction.denominator !== undefined ? (
            <span className="text-2xl font-bold text-blue-600">{fraction.denominator}</span>
          ) : (
            <span className="text-gray-400">?</span>
          )}
        </DropZone>
      </div>
    </div>
  );
}

export default function DragDropCalculator() {
  const [fraction1, setFraction1] = useState<{ numerator?: number; denominator?: number }>({});
  const [fraction2, setFraction2] = useState<{ numerator?: number; denominator?: number }>({});
  const [operation, setOperation] = useState<'add' | 'subtract' | 'multiply' | 'divide'>('add');
  const [result, setResult] = useState<Fraction | null>(null);
  const [showSteps, setShowSteps] = useState(false);
  const [steps, setSteps] = useState<string[]>([]);

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const calculate = async () => {
    if (fraction1.numerator && fraction1.denominator && fraction2.numerator && fraction2.denominator) {
      try {
        const response = await fetch('/api/calculate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fraction1: { numerator: fraction1.numerator, denominator: fraction1.denominator },
            fraction2: { numerator: fraction2.numerator, denominator: fraction2.denominator },
            operation
          })
        });
        
        const data = await response.json();
        setResult(data.result);
        setSteps(data.steps);
        setShowSteps(true);
      } catch (error) {
        console.error('Calculation error:', error);
      }
    }
  };

  const reset = () => {
    setFraction1({});
    setFraction2({});
    setResult(null);
    setShowSteps(false);
    setSteps([]);
  };

  const operations = [
    { type: 'add' as const, icon: Plus, label: 'Add', symbol: '+' },
    { type: 'subtract' as const, icon: Minus, label: 'Subtract', symbol: '−' },
    { type: 'multiply' as const, icon: X, label: 'Multiply', symbol: '×' },
    { type: 'divide' as const, icon: Divide, label: 'Divide', symbol: '÷' },
  ];

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
        <div className="flex items-center space-x-2 mb-8">
          <Calculator className="w-8 h-8 text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-800">Drag & Drop Fraction Calculator</h2>
        </div>

        {/* Number Bank */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Number Bank</h3>
          <div className="grid grid-cols-6 md:grid-cols-12 gap-3">
            {numbers.map((num) => (
              <div key={`num-${num}`} className="flex space-x-2">
                <DraggableNumber number={num} type="numerator" id={`num-${num}`} />
                <DraggableNumber number={num} type="denominator" id={`den-${num}`} />
              </div>
            ))}
          </div>
          <div className="text-sm text-gray-700 mt-2">
            Blue numbers can be used as numerators, drag them to the top boxes. 
            Use the same numbers for denominators by dragging to bottom boxes.
          </div>
        </div>

        {/* Calculation Area */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-center space-x-8">
            {/* Fraction 1 */}
            <FractionDisplay
              fraction={fraction1}
              onNumeratorDrop={(item) => setFraction1(prev => ({ ...prev, numerator: item.value }))}
              onDenominatorDrop={(item) => setFraction1(prev => ({ ...prev, denominator: item.value }))}
              label="First Fraction"
            />

            {/* Operation Selector */}
            <div className="flex flex-col items-center space-y-2">
              <div className="text-sm font-medium text-gray-600">Operation</div>
              <div className="grid grid-cols-2 gap-2">
                {operations.map((op) => (
                  <button
                    key={op.type}
                    onClick={() => setOperation(op.type)}
                    className={cn(
                      "w-12 h-12 rounded-lg border-2 flex items-center justify-center transition-all",
                      operation === op.type
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-white border-gray-300 text-gray-600 hover:border-blue-400"
                    )}
                    title={op.label}
                  >
                    <op.icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Fraction 2 */}
            <FractionDisplay
              fraction={fraction2}
              onNumeratorDrop={(item) => setFraction2(prev => ({ ...prev, numerator: item.value }))}
              onDenominatorDrop={(item) => setFraction2(prev => ({ ...prev, denominator: item.value }))}
              label="Second Fraction"
            />

            {/* Equals */}
            <div className="text-3xl font-bold text-gray-600">=</div>

            {/* Result */}
            <div className="flex flex-col items-center space-y-2">
              <div className="text-sm font-medium text-gray-600">Result</div>
              <div className="w-32 h-20 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center">
                {result ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-green-600">
                      {formatFraction(result)}
                    </div>
                    <div className="text-xs text-gray-500">
                      ≈ {FractionCalculator.toDecimal(result).toFixed(3)}
                    </div>
                  </motion.div>
                ) : (
                  <span className="text-gray-400">?</span>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 mt-6">
            <motion.button
              onClick={calculate}
              disabled={!fraction1.numerator || !fraction1.denominator || !fraction2.numerator || !fraction2.denominator}
              className={cn(
                "px-6 py-3 rounded-lg font-semibold transition-all",
                fraction1.numerator && fraction1.denominator && fraction2.numerator && fraction2.denominator
                  ? "bg-blue-500 text-white hover:bg-blue-600 shadow-lg"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Calculate
            </motion.button>
            
            <motion.button
              onClick={reset}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </motion.button>
          </div>
        </div>

        {/* Steps Display */}
        <AnimatePresence>
          {showSteps && steps.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-blue-50 border border-blue-200 rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-blue-800 mb-4">Solution Steps:</h3>
              <ol className="space-y-2">
                {steps.map((step, index) => (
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
    </DndProvider>
  );
}
