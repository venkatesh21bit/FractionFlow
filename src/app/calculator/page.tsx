import DragDropCalculator from '@/components/calculator/DragDropCalculator';

export default function CalculatorPage() {
  return (
    <div className="space-y-8 bg-white min-h-screen py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Interactive Fraction Calculator
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Drag and drop numbers to build fractions, select operations, and see step-by-step solutions
        </p>
      </div>
      
      <DragDropCalculator />
    </div>
  );
}
