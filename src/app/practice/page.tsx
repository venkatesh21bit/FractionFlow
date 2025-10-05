'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, CheckCircle, XCircle, RefreshCw, Star, Target } from 'lucide-react';
import { Fraction, FractionProblem } from '@/types';
import { FractionCalculator, formatFraction } from '@/lib/fractionUtils';
import PieChart from '@/components/visualizations/PieChart';

interface Answer {
  numerator: string;
  denominator: string;
}

export default function PracticePage() {
  const [problems, setProblems] = useState<FractionProblem[]>([]);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState<Answer>({ numerator: '', denominator: '' });
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [difficulty, setDifficulty] = useState('medium');
  const [loading, setLoading] = useState(false);

  const difficultySettings = {
    easy: { maxNum: 5, maxDen: 5, operations: ['add', 'subtract'] },
    medium: { maxNum: 10, maxDen: 10, operations: ['add', 'subtract', 'multiply'] },
    hard: { maxNum: 15, maxDen: 15, operations: ['add', 'subtract', 'multiply', 'divide'] }
  };

  const loadProblems = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/problems?difficulty=${difficulty}&type=fraction&count=5`);
      const data = await response.json();
      setProblems(data.problems);
      setCurrentProblemIndex(0);
      setScore({ correct: 0, total: 0 });
      setShowResult(false);
      setUserAnswer({ numerator: '', denominator: '' });
    } catch (error) {
      console.error('Error loading problems:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblems();
  }, [difficulty]);

  const currentProblem = problems[currentProblemIndex];

  const checkAnswer = () => {
    if (!currentProblem || !userAnswer.numerator || !userAnswer.denominator) return;

    const userFraction: Fraction = {
      numerator: parseInt(userAnswer.numerator),
      denominator: parseInt(userAnswer.denominator)
    };

    const isCorrect = FractionCalculator.equals(userFraction, currentProblem.result!);
    
    setProblems(prev => prev.map((p, i) => 
      i === currentProblemIndex 
        ? { ...p, userAnswer: userFraction, isCorrect }
        : p
    ));

    setScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));

    setShowResult(true);
  };

  const nextProblem = () => {
    if (currentProblemIndex < problems.length - 1) {
      setCurrentProblemIndex(prev => prev + 1);
      setUserAnswer({ numerator: '', denominator: '' });
      setShowResult(false);
    }
  };

  const getOperationSymbol = (operation: string) => {
    switch (operation) {
      case 'add': return '+';
      case 'subtract': return '−';
      case 'multiply': return '×';
      case 'divide': return '÷';
      default: return '+';
    }
  };

  const getOperationName = (operation: string) => {
    switch (operation) {
      case 'add': return 'Addition';
      case 'subtract': return 'Subtraction';
      case 'multiply': return 'Multiplication';
      case 'divide': return 'Division';
      default: return 'Addition';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading practice problems...</p>
        </div>
      </div>
    );
  }

  if (!currentProblem) {
    return (
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Practice Problems</h1>
        <p className="text-xl text-gray-600">No problems available. Please try again.</p>
        <button
          onClick={loadProblems}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Load Problems
        </button>
      </div>
    );
  }

  const isLastProblem = currentProblemIndex === problems.length - 1;
  const progress = ((currentProblemIndex + 1) / problems.length) * 100;

  return (
    <div className="space-y-8 bg-white min-h-screen py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Practice Problems
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Solve fraction problems step by step and improve your skills
        </p>
      </div>

      {/* Progress and Controls */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          {/* Progress */}
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Progress:</span>
            <div className="w-48 bg-gray-200 rounded-full h-3">
              <motion.div
                className="bg-blue-500 h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-sm text-gray-600">
              {currentProblemIndex + 1} / {problems.length}
            </span>
          </div>

          {/* Score */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="font-medium">Score: {score.correct}/{score.total}</span>
            </div>
            <div className="text-sm text-gray-600">
              {score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0}% correct
            </div>
          </div>

          {/* Difficulty Selector */}
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-gray-600" />
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg bg-white"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
      </div>

      {/* Problem Display */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-lg mb-4">
            <PlayCircle className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-800">
              {getOperationName(currentProblem.operation)} Problem
            </span>
          </div>
        </div>

        {/* Visual Problem Display */}
        <div className="flex items-center justify-center space-x-8 mb-8">
          {/* First Fraction */}
          <div className="text-center">
            <div className="mb-4">
              <PieChart 
                fraction={currentProblem.fraction1} 
                size={150} 
                color="#3b82f6"
                showLabels={false}
              />
            </div>
            <div className="text-2xl font-bold text-gray-800">
              {formatFraction(currentProblem.fraction1)}
            </div>
          </div>

          {/* Operation */}
          <div className="text-4xl font-bold text-gray-600">
            {getOperationSymbol(currentProblem.operation)}
          </div>

          {/* Second Fraction */}
          <div className="text-center">
            <div className="mb-4">
              <PieChart 
                fraction={currentProblem.fraction2} 
                size={150} 
                color="#ef4444"
                showLabels={false}
              />
            </div>
            <div className="text-2xl font-bold text-gray-800">
              {formatFraction(currentProblem.fraction2)}
            </div>
          </div>

          {/* Equals */}
          <div className="text-4xl font-bold text-gray-600">=</div>

          {/* Answer Input */}
          <div className="text-center">
            <div className="mb-4 flex flex-col items-center space-y-2">
              <input
                type="number"
                placeholder="?"
                value={userAnswer.numerator}
                onChange={(e) => setUserAnswer(prev => ({ ...prev, numerator: e.target.value }))}
                className="w-20 px-3 py-2 border-2 border-gray-300 rounded-lg text-center text-xl font-bold focus:border-blue-500 focus:outline-none"
                disabled={showResult}
              />
              <div className="w-20 h-1 bg-gray-800 rounded"></div>
              <input
                type="number"
                placeholder="?"
                value={userAnswer.denominator}
                onChange={(e) => setUserAnswer(prev => ({ ...prev, denominator: e.target.value }))}
                className="w-20 px-3 py-2 border-2 border-gray-300 rounded-lg text-center text-xl font-bold focus:border-blue-500 focus:outline-none"
                disabled={showResult}
              />
            </div>
            <div className="text-sm text-gray-600">Your Answer</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          {!showResult ? (
            <motion.button
              onClick={checkAnswer}
              disabled={!userAnswer.numerator || !userAnswer.denominator}
              className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <CheckCircle className="w-5 h-5" />
              <span>Check Answer</span>
            </motion.button>
          ) : (
            <div className="flex space-x-4">
              {!isLastProblem ? (
                <motion.button
                  onClick={nextProblem}
                  className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <PlayCircle className="w-5 h-5" />
                  <span>Next Problem</span>
                </motion.button>
              ) : (
                <motion.button
                  onClick={loadProblems}
                  className="bg-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>New Set</span>
                </motion.button>
              )}
            </div>
          )}
        </div>

        {/* Result Display */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8"
            >
              <div className={`p-6 rounded-lg border-2 ${
                currentProblem.isCorrect 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-center justify-center space-x-3 mb-4">
                  {currentProblem.isCorrect ? (
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  ) : (
                    <XCircle className="w-8 h-8 text-red-600" />
                  )}
                  <span className={`text-xl font-bold ${
                    currentProblem.isCorrect ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {currentProblem.isCorrect ? 'Correct!' : 'Incorrect'}
                  </span>
                </div>

                <div className="text-center space-y-2">
                  <div className="text-lg">
                    <span className="text-gray-700">Correct answer: </span>
                    <span className="font-bold text-gray-900">
                      {formatFraction(currentProblem.result!)}
                    </span>
                  </div>
                  {!currentProblem.isCorrect && (
                    <div className="text-lg">
                      <span className="text-gray-700">Your answer: </span>
                      <span className="font-bold text-gray-900">
                        {formatFraction(currentProblem.userAnswer!)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Correct Answer Visualization */}
                <div className="flex justify-center mt-6">
                  <div className="text-center">
                    <div className="mb-2">
                      <PieChart 
                        fraction={currentProblem.result!} 
                        size={120} 
                        color="#10b981"
                        showLabels={false}
                      />
                    </div>
                    <div className="text-sm text-gray-600">Correct Answer</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Summary at the end */}
      {isLastProblem && showResult && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Practice Complete!</h2>
          <div className="text-xl mb-6">
            Final Score: {score.correct} out of {score.total} correct
            ({Math.round((score.correct / score.total) * 100)}%)
          </div>
          <div className="flex justify-center space-x-4">
            <motion.button
              onClick={loadProblems}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Practice More
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
