export interface Fraction {
  numerator: number;
  denominator: number;
}

export interface FractionProblem {
  id: string;
  fraction1: Fraction;
  fraction2: Fraction;
  operation: 'add' | 'subtract' | 'multiply' | 'divide';
  result?: Fraction;
  userAnswer?: Fraction;
  isCorrect?: boolean;
}

export interface DecimalProblem {
  id: string;
  decimal: number;
  fraction?: Fraction;
  userAnswer?: number | Fraction;
  isCorrect?: boolean;
}

export interface VisualizationType {
  type: 'pie' | 'numberLine' | 'bar' | 'strip' | 'grid';
  fraction: Fraction;
  color?: string;
}

export interface UserProgress {
  totalProblems: number;
  correctAnswers: number;
  accuracy: number;
  streakCount: number;
  levelsCompleted: number;
  badges: string[];
}

export interface DragItem {
  type: 'numerator' | 'denominator';
  value: number;
  id: string;
}
