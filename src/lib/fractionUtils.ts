import { Fraction } from '@/types';

export class FractionCalculator {
  // Greatest Common Divisor using Euclidean algorithm
  static gcd(a: number, b: number): number {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }

  // Least Common Multiple
  static lcm(a: number, b: number): number {
    return Math.abs(a * b) / this.gcd(a, b);
  }

  // Simplify fraction
  static simplify(fraction: Fraction): Fraction {
    const gcd = this.gcd(fraction.numerator, fraction.denominator);
    return {
      numerator: fraction.numerator / gcd,
      denominator: fraction.denominator / gcd
    };
  }

  // Add fractions
  static add(f1: Fraction, f2: Fraction): Fraction {
    const lcm = this.lcm(f1.denominator, f2.denominator);
    const num1 = f1.numerator * (lcm / f1.denominator);
    const num2 = f2.numerator * (lcm / f2.denominator);
    
    return this.simplify({
      numerator: num1 + num2,
      denominator: lcm
    });
  }

  // Subtract fractions
  static subtract(f1: Fraction, f2: Fraction): Fraction {
    const lcm = this.lcm(f1.denominator, f2.denominator);
    const num1 = f1.numerator * (lcm / f1.denominator);
    const num2 = f2.numerator * (lcm / f2.denominator);
    
    return this.simplify({
      numerator: num1 - num2,
      denominator: lcm
    });
  }

  // Multiply fractions
  static multiply(f1: Fraction, f2: Fraction): Fraction {
    return this.simplify({
      numerator: f1.numerator * f2.numerator,
      denominator: f1.denominator * f2.denominator
    });
  }

  // Divide fractions
  static divide(f1: Fraction, f2: Fraction): Fraction {
    return this.multiply(f1, {
      numerator: f2.denominator,
      denominator: f2.numerator
    });
  }

  // Convert fraction to decimal
  static toDecimal(fraction: Fraction): number {
    return fraction.numerator / fraction.denominator;
  }

  // Convert decimal to fraction
  static fromDecimal(decimal: number, precision: number = 1000000): Fraction {
    const gcd = this.gcd(Math.round(decimal * precision), precision);
    return this.simplify({
      numerator: Math.round(decimal * precision) / gcd,
      denominator: precision / gcd
    });
  }

  // Compare fractions
  static compare(f1: Fraction, f2: Fraction): number {
    const decimal1 = this.toDecimal(f1);
    const decimal2 = this.toDecimal(f2);
    return decimal1 - decimal2;
  }

  // Check if fractions are equal
  static equals(f1: Fraction, f2: Fraction): boolean {
    const simplified1 = this.simplify(f1);
    const simplified2 = this.simplify(f2);
    return simplified1.numerator === simplified2.numerator && 
           simplified1.denominator === simplified2.denominator;
  }

  // Generate equivalent fractions
  static generateEquivalent(fraction: Fraction, count: number = 5): Fraction[] {
    const equivalents: Fraction[] = [];
    for (let i = 2; i <= count + 1; i++) {
      equivalents.push({
        numerator: fraction.numerator * i,
        denominator: fraction.denominator * i
      });
    }
    return equivalents;
  }

  // Check if fraction is proper
  static isProper(fraction: Fraction): boolean {
    return Math.abs(fraction.numerator) < Math.abs(fraction.denominator);
  }

  // Convert improper fraction to mixed number
  static toMixed(fraction: Fraction): { whole: number; fraction: Fraction } {
    const whole = Math.floor(Math.abs(fraction.numerator) / Math.abs(fraction.denominator));
    const remainder = Math.abs(fraction.numerator) % Math.abs(fraction.denominator);
    const sign = (fraction.numerator < 0) !== (fraction.denominator < 0) ? -1 : 1;
    
    return {
      whole: whole * sign,
      fraction: {
        numerator: remainder,
        denominator: Math.abs(fraction.denominator)
      }
    };
  }
}

export function formatFraction(fraction: Fraction): string {
  if (fraction.denominator === 1) {
    return fraction.numerator.toString();
  }
  return `${fraction.numerator}/${fraction.denominator}`;
}

export function generateRandomFraction(maxNumerator: number = 10, maxDenominator: number = 10): Fraction {
  const numerator = Math.floor(Math.random() * maxNumerator) + 1;
  const denominator = Math.floor(Math.random() * maxDenominator) + 1;
  return FractionCalculator.simplify({ numerator, denominator });
}

export function generateRandomProblem(): any {
  const f1 = generateRandomFraction();
  const f2 = generateRandomFraction();
  const operations = ['add', 'subtract', 'multiply', 'divide'] as const;
  const operation = operations[Math.floor(Math.random() * operations.length)];
  
  let result: Fraction;
  switch (operation) {
    case 'add':
      result = FractionCalculator.add(f1, f2);
      break;
    case 'subtract':
      result = FractionCalculator.subtract(f1, f2);
      break;
    case 'multiply':
      result = FractionCalculator.multiply(f1, f2);
      break;
    case 'divide':
      result = FractionCalculator.divide(f1, f2);
      break;
  }
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    fraction1: f1,
    fraction2: f2,
    operation,
    result
  };
}
